#!/usr/bin/env python3
"""Deterministic, idempotent builder for additive encyclopedic SOPLang knowledgeBase catalog shards:
  - `places-3.sqlite.gz` (YAGO 4.6 places: countries, cities, rivers, mountains, lakes, islands, places)
  - `biography-1.sqlite.gz` (YAGO 4.6 notable people)
  - `general-1.sqlite.gz` (all 118 PubChem chemical elements + YAGO 4.6 works, orgs, events, awards, taxa, languages, products, concepts)
  (automatically split into additional numbered shards if any compressed file would exceed 35 MB)

Strict integrity guarantees:
1. Leaves ALL existing catalog shards (`places-0..2`, `biography-0`, `general-0`, `basics-0`, `taxonomy-0`,
   `language-0..1`, `procedures-0..1`, `art-0`, `design-0`, `geometry-0..3`, `metadata-0..1`) 100% untouched.
2. Zero evaluation leakage: selects YAGO 4.6 entities STRICTLY by objective Wikipedia `siteLinks` count,
   fact richness, and presence of an English label (NEVER reads any evaluation case set!).
3. Priority hierarchy:
   - Existing curated shards keep priority `-2 / -1 / 0 / 1`.
   - All 118 PubChem chemical elements (`k.encyclopedia.element`) get priority `1` on `name`, `3` on `symbol`.
   - YAGO 4.6 entities (`k.encyclopedia.entity`) get priority `2` on primary `name` (and diacritic-folded form),
     priority `3` on cleaned English `alt_name` aliases.
4. Enforces formal `closed=true` schema validation against `schemas/common/worlds/k.encyclopedia/schema.sop`
   via `../soplang-nlu/lib/schema.mjs` (`loadSchema`, `checkSchema`, `checkCircuit`) with 0 errors.
5. Writes 1-to-1 `.sop` text shard(s) for PubChem (`worlds/common/k.encyclopedia/shards/elements.sop`) and
   compiles deterministic SQLite shards (`mtime=0`, `compresslevel=9`) registered in `worlds/common/catalog/catalog.json`.
"""

from __future__ import annotations

import argparse
import csv
import gzip
import hashlib
import heapq
import io
import json
import os
import re
import sqlite3
import subprocess
import sys
import tempfile
import time
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Set, Tuple

EXTRA_FOLD = str.maketrans(
    {
        "ø": "o", "Ø": "o",
        "đ": "d", "Đ": "d",
        "ł": "l", "Ł": "l",
        "ß": "ss",
        "æ": "ae", "Æ": "ae",
        "œ": "oe", "Œ": "oe",
        "ð": "d", "Ð": "d",
        "þ": "th", "Þ": "th",
        "ı": "i",
        "’": "'",
    }
)

MAX_COMPRESSED_BYTES = 35 * 1024 * 1024  # cleanly under 40 MB budget
MAX_MULTI_VALUES = 6
MAX_ALT_NAMES = 6

# Exact predicate term IDs verified in yago-4.6/full-sop-sqlite-v3/components/facts/facts/knowledge.sqlite
PRED_SITE_LINKS = 2
PRED_POPULATION = 7
PRED_CURRENCY = 9
PRED_ALT_NAME = 11
PRED_START_DATE = 20
PRED_TYPE = 24
PRED_LABEL = 26
PRED_OFFICIAL_LANG = 28
PRED_LOCATION = 35
PRED_CAPITAL = 46
PRED_DEMONYM = 55
PRED_LEADER = 62
PRED_MEMBER_OF = 66
PRED_PART_OF = 108
PRED_AREA = 109
PRED_NEIGHBOR = 112
PRED_HIGHEST_POINT = 122
PRED_SAME_AS = 127
PRED_OWL_SAME_AS = 5
PRED_NAMED_AFTER = 133
PRED_DEATH_PLACE = 168
PRED_SPOUSE = 170
PRED_NATIONALITY = 176
PRED_BIRTH_DATE = 193
PRED_DEATH_DATE = 195
PRED_AWARD = 200
PRED_GENDER = 226
PRED_BIRTH_PLACE = 228
PRED_WORKS_FOR = 249
PRED_ALUMNI_OF = 257
PRED_PERFORMER = 283
PRED_NOTABLE_WORK = 299
PRED_INSTRUMENT = 323
PRED_FIELD_OF_WORK = 364
PRED_MANUFACTURER = 401
PRED_IN_LANG = 407
PRED_CREATOR = 411
PRED_MUSIC_BY = 527
PRED_PARENT_TAXON = 553
PRED_OWNED_BY = 1041
PRED_ELEVATION = 1079
PRED_STUDENT_OF = 1105
PRED_END_DATE = 1193
PRED_PUBLISHER = 1452
PRED_ABOUT = 1460
PRED_MATERIAL = 1580
PRED_LENGTH = 1629
PRED_FLOWS_INTO = 2004
PRED_DIRECTOR = 3486
PRED_WINNER = 10618

FACT_PRED_TO_SLOT: Dict[int, Tuple[str, str]] = {
    # (slot_name, mode: 'int'|'float'|'year_date'|'ref_multi'|'str_multi'|'str_one')
    PRED_POPULATION: ("population", "int"),
    PRED_AREA: ("area", "float"),
    PRED_ELEVATION: ("elevation", "float"),
    PRED_LENGTH: ("length", "float"),
    PRED_CAPITAL: ("capital", "ref_multi"),
    PRED_CURRENCY: ("currency", "ref_multi"),
    PRED_OFFICIAL_LANG: ("official_language", "ref_multi"),
    PRED_DEMONYM: ("demonym", "str_multi"),
    PRED_NEIGHBOR: ("neighbour", "ref_multi"),
    PRED_FLOWS_INTO: ("flows_into", "ref_multi"),
    PRED_HIGHEST_POINT: ("highest_point", "ref_multi"),
    PRED_LOCATION: ("located_in", "ref_multi"),
    PRED_BIRTH_DATE: ("birth_date", "year_date"),
    PRED_BIRTH_PLACE: ("birth_place", "ref_multi"),
    PRED_DEATH_DATE: ("death_date", "year_date"),
    PRED_DEATH_PLACE: ("death_place", "ref_multi"),
    PRED_NATIONALITY: ("nationality", "ref_multi"),
    PRED_GENDER: ("gender", "ref_one"),
    PRED_ALUMNI_OF: ("alumni_of", "ref_multi"),
    PRED_WORKS_FOR: ("works_for", "ref_multi"),
    PRED_FIELD_OF_WORK: ("field_of_work", "ref_multi"),
    PRED_NOTABLE_WORK: ("notable_work", "ref_multi"),
    PRED_AWARD: ("award", "ref_multi"),
    PRED_CREATOR: ("creator", "ref_multi"),
    PRED_DIRECTOR: ("director", "ref_multi"),
    PRED_MUSIC_BY: ("music_by", "ref_multi"),
    PRED_PERFORMER: ("performer", "ref_multi"),
    PRED_PUBLISHER: ("publisher", "ref_multi"),
    PRED_MANUFACTURER: ("manufacturer", "ref_multi"),
    PRED_MATERIAL: ("material", "ref_multi"),
    PRED_OWNED_BY: ("owned_by", "ref_multi"),
    PRED_MEMBER_OF: ("member_of", "ref_multi"),
    PRED_PARENT_TAXON: ("parent_taxon", "ref_multi"),
    PRED_INSTRUMENT: ("instrument", "ref_multi"),
    PRED_SPOUSE: ("spouse", "ref_multi"),
    PRED_STUDENT_OF: ("student_of", "ref_multi"),
    PRED_LEADER: ("leader", "ref_multi"),
    PRED_WINNER: ("winner", "ref_multi"),
    PRED_IN_LANG: ("in_language", "ref_multi"),
    PRED_ABOUT: ("about", "ref_multi"),
    PRED_PART_OF: ("part_of", "ref_multi"),
    PRED_NAMED_AFTER: ("named_after", "ref_multi"),
    PRED_START_DATE: ("start_date", "date_one"),
    PRED_END_DATE: ("end_date", "date_one"),
}

ALL_WANTED_PREDS: Set[int] = set(FACT_PRED_TO_SLOT.keys()) | {
    PRED_SITE_LINKS,
    PRED_TYPE,
    PRED_LABEL,
    PRED_ALT_NAME,
    PRED_OWL_SAME_AS,
    PRED_SAME_AS,
}

# Mapping from YAGO/schema.org taxonomy classes to canonical k.encyclopedia.entity kind
# Order matters: more specific classes checked before broader ancestors.
CLASS_TO_KIND_PRIORITY: List[Tuple[str, str]] = [
    ("Person", "person"),
    ("Human", "person"),
    ("Country", "country"),
    ("Sovereign_state", "country"),
    ("City", "city"),
    ("Big_city", "city"),
    ("Metropolis", "city"),
    ("Municipality", "city"),
    ("Town", "city"),
    ("Village", "city"),
    ("Capital_city", "city"),
    ("Human_settlement", "city"),
    ("River", "river"),
    ("Stream", "river"),
    ("Waterway", "river"),
    ("Mountain", "mountain"),
    ("Mountain_range", "mountain"),
    ("Volcano", "mountain"),
    ("Lake", "lake"),
    ("BodyOfWater", "place"),
    ("Sea", "place"),
    ("Ocean", "place"),
    ("Island", "island"),
    ("Continent", "place"),
    ("AdministrativeArea", "place"),
    ("Place", "place"),
    ("Book", "book"),
    ("Novel", "book"),
    ("Literary_work", "book"),
    ("Written_work", "book"),
    ("Movie", "film"),
    ("Film", "film"),
    ("TVSeries", "film"),
    ("Television_series", "film"),
    ("MusicRecording", "music"),
    ("MusicAlbum", "music"),
    ("MusicComposition", "music"),
    ("Song", "music"),
    ("Album", "music"),
    ("CreativeWork", "work"),
    ("CollegeOrUniversity", "university"),
    ("University", "university"),
    ("EducationalOrganization", "university"),
    ("Corporation", "company"),
    ("Company", "company"),
    ("Business", "company"),
    ("Organization", "organization"),
    ("Event", "event"),
    ("Award", "award"),
    ("Taxon", "taxon"),
    ("Language", "language"),
    ("Product", "product"),
    ("Chemical_element", "concept"),
    ("BioChemEntity", "concept"),
]
CLASS_RANK = {cls: i for i, (cls, _) in enumerate(CLASS_TO_KIND_PRIORITY)}
CLASS_KIND = dict(CLASS_TO_KIND_PRIORITY)

CONTINENT_NAMES = {
    "Africa", "Antarctica", "Asia", "Europe", "North America", "South America", "Oceania", "Australia"
}


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def gzip_deterministic(raw: bytes) -> bytes:
    buf = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=buf, compresslevel=9, mtime=0) as gz:
        gz.write(raw)
    return buf.getvalue()


def fold_diacritics(s: str) -> str:
    s = s.translate(EXTRA_FOLD)
    nfkd = unicodedata.normalize("NFKD", s)
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch))


def normalize_term_key(raw: str) -> str:
    s = str(raw or "").strip().lower()
    s = s.replace("_", " ")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def sop_quote(val: str) -> str:
    s = str(val).replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ").replace("\r", " ").replace("\t", " ")
    return f'"{s}"'


def make_slug(raw: str, max_len: int = 80) -> str:
    s = fold_diacritics(raw).lower()
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")
    if not s:
        s = "item"
    if len(s) > max_len:
        h = hashlib.sha256(raw.encode("utf-8")).hexdigest()[:8]
        s = s[: max_len - 9].rstrip("_") + "_" + h
    return s


def clean_yago_name(lex: str) -> str:
    s = str(lex or "").strip()
    if s.endswith("_generic_instance"):
        s = s[: -len("_generic_instance")]
    s = s.replace("_", " ")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def is_clean_english_label(s: str) -> bool:
    if not s or len(s) > 120:
        return False
    # Exclude template/list/category noise & purely symbolic titles
    if s.startswith(("List of ", "Category:", "Template:", "Wikipedia:", "Portal:", "Module:")):
        return False
    if not re.search(r"[A-Za-z]", s):
        return False
    # Must be mostly Latin script characters (allows accented European letters)
    ascii_latin = sum(1 for c in s if ord(c) < 0x0250)
    if ascii_latin / max(1, len(s)) < 0.8:
        return False
    return True


def parse_year(raw: str) -> Optional[str]:
    m = re.match(r"^(-?\d{1,4})(?:-\d{2}-\d{2})?", str(raw or "").strip())
    if not m:
        return None
    y = int(m.group(1))
    if y == 0:
        return None
    return f"{abs(y)} BCE" if y < 0 else str(y)


def load_yago_subclass_parents(tax_db_path: Path) -> Dict[str, List[str]]:
    t0 = time.time()
    con = sqlite3.connect(f"file:{tax_db_path}?mode=ro", uri=True)
    try:
        # predicate id=2 is rdfs:subClassOf in taxonomy/knowledge.sqlite
        # Cache term lexicals only for class terms referenced in subClassOf edges
        edges: List[Tuple[int, int]] = []
        term_ids: Set[int] = set()
        for s, o in con.execute("SELECT subject, object FROM occurrence WHERE predicate=2"):
            edges.append((s, o))
            term_ids.add(s)
            term_ids.add(o)
        # Map needed terms via temp scan (3.2M rows in taxonomy, super fast)
        id_to_lex: Dict[int, str] = {}
        for tid, kind, a, lex in con.execute("SELECT id, kind, a, lexical FROM term WHERE kind=1"):
            if tid in term_ids and a in (1, 3) and lex:
                id_to_lex[tid] = lex
        parents: Dict[str, List[str]] = defaultdict(list)
        for s, o in edges:
            sl = id_to_lex.get(s)
            ol = id_to_lex.get(o)
            if sl and ol and sl != ol:
                parents[sl].append(ol)
        print(f"[taxonomy] loaded {len(parents)} class nodes ({len(edges)} subClassOf edges) in {time.time()-t0:.1f}s", file=sys.stderr)
        return parents
    finally:
        con.close()


def make_kind_classifier(parents: Dict[str, List[str]]):
    cache: Dict[str, Optional[Tuple[int, str]]] = {}

    def classify_single_type(cls_name: str) -> Optional[Tuple[int, str]]:
        if cls_name in cache:
            return cache[cls_name]
        if cls_name in CLASS_RANK:
            res = (CLASS_RANK[cls_name], CLASS_KIND[cls_name])
            cache[cls_name] = res
            return res
        # BFS up to depth 8
        best: Optional[Tuple[int, str]] = None
        seen = {cls_name}
        frontier = [(cls_name, 0)]
        while frontier:
            cur, depth = frontier.pop(0)
            if depth >= 8:
                continue
            for p in parents.get(cur, ()):
                if p in seen:
                    continue
                seen.add(p)
                if p in CLASS_RANK:
                    cand = (CLASS_RANK[p], CLASS_KIND[p])
                    if best is None or cand[0] < best[0]:
                        best = cand
                elif depth + 1 < 8:
                    frontier.append((p, depth + 1))
        cache[cls_name] = best
        return best

    def classify(types: Sequence[str]) -> str:
        best: Optional[Tuple[int, str]] = None
        for t in types:
            cand = classify_single_type(t)
            if cand is not None and (best is None or cand[0] < best[0]):
                best = cand
        return best[1] if best is not None else "concept"

    return classify


def build_pubchem_elements(csv_path: Path) -> Tuple[List[Tuple[str, str, List[Tuple[str, int]]]], List[str]]:
    """Return (records=[(id, sop_line, [(term_key, priority), ...])], sop_file_lines)."""
    records = []
    sop_lines = [
        "# k.encyclopedia/shards/elements: all 118 chemical elements from PubChem periodic table.",
        "# sources: pubchem-elements 2026-12-10 (NCBI PubChem Periodic Table of Elements)",
        "# license: Public-Domain (US Government work, 17 U.S.C. 105)",
        "# script: tools/build-kb-encyclopedia.py",
        "",
    ]
    with csv_path.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            name = row["Name"].strip()
            symbol = row["Symbol"].strip()
            atomic_number = int(row["AtomicNumber"].strip())
            atomic_weight_raw = row["AtomicWeight"].strip()
            state = row["StandardState"].strip()
            group_block = row["GroupBlock"].strip()
            slug = make_slug(name)
            fid = f"k.encyclopedia.element.{slug}"
            desc = (
                f"{name} (symbol {symbol}) is chemical element number {atomic_number}"
                + (f", standard state {state.lower()}" if state else "")
                + (f", {group_block.lower()}" if group_block else "")
                + "."
            )
            parts = [
                f"@{fid} k.encyclopedia.element",
                f"name={sop_quote(name)}",
                f"symbol={sop_quote(symbol)}",
                f"atomic_number={atomic_number}",
            ]
            if atomic_weight_raw:
                try:
                    w = float(atomic_weight_raw)
                    parts.append(f"atomic_weight={format_sop_number(w)}")
                except ValueError:
                    pass
            if state:
                parts.append(f"standard_state={sop_quote(state)}")
            if group_block:
                parts.append(f"group_block={sop_quote(group_block)}")
            parts.append(f"description={sop_quote(desc)}")
            parts.append('core.source="pubchem-elements 2026-12-10"')
            sop = " ".join(parts)
            sop_lines.append(sop)

            terms: List[Tuple[str, int]] = []
            nk = normalize_term_key(name)
            terms.append((nk, 1))
            fk = fold_diacritics(nk)
            if fk != nk:
                terms.append((fk, 1))
            sym_k = normalize_term_key(symbol)
            if sym_k and sym_k != nk:
                # Keep chemical symbols at priority 3 so single-letter symbols ('c', 'o', 'a', 'i') never override common words
                terms.append((sym_k, 3))
            # Also allow British/common spelling alias for aluminum/sulphur if encountered naturally? No — stay strictly PubChem source spelling!
            records.append((fid, sop, terms))
    return records, sop_lines


def load_existing_catalog_ids(catalog_dir: Path) -> Tuple[Set[str], Dict[str, Set[str]]]:
    """Read existing shard IDs & primary names (read-only) so we deduplicate cleanly."""
    cat = json.loads((catalog_dir / "catalog.json").read_text(encoding="utf-8"))
    existing_ids: Set[str] = set()
    existing_names_by_domain: Dict[str, Set[str]] = defaultdict(set)
    for dom in ("places", "biography", "general", "basics", "taxonomy"):
        for item in cat["domains"].get(dom, []):
            fname = item["file"]
            # Skip our own output shards if re-running idempotently
            if fname in ("places-3.sqlite.gz", "biography-1.sqlite.gz", "general-1.sqlite.gz") or re.match(
                r"^(places-[3-9]|biography-[1-9]|general-[1-9])\.sqlite\.gz$", fname
            ):
                continue
            p = catalog_dir / fname
            if not p.exists():
                continue
            raw = gzip.decompress(p.read_bytes()) if fname.endswith(".gz") else p.read_bytes()
            with tempfile.NamedTemporaryFile(suffix=".sqlite") as tf:
                tf.write(raw)
                tf.flush()
                con = sqlite3.connect(f"file:{tf.name}?mode=ro", uri=True)
                for (fid,) in con.execute("SELECT id FROM fact"):
                    existing_ids.add(fid)
                for (k,) in con.execute("SELECT DISTINCT key FROM term WHERE priority <= 1"):
                    existing_names_by_domain[dom].add(k)
                con.close()
    print(
        f"[dedup] loaded {len(existing_ids)} existing IDs across curated shards",
        file=sys.stderr,
    )
    return existing_ids, existing_names_by_domain


def extract_yago_top_entities(
    facts_db_path: Path,
    tax_parents: Dict[str, List[str]],
    per_domain_count: int = 60_000,
    min_sitelinks: int = 6,
    min_facts: int = 2,
) -> Tuple[List[dict], Counter]:
    """Deterministic balanced extraction from YAGO 4.6 facts/knowledge.sqlite:
    Pass 1: Scan `occurrence` for `siteLinks` + factual predicate count per entity.
    Pass 2: Collect `rdf:type` for top candidate pool (by siteLinks DESC, factCount DESC),
            classify into domains (`biography`, `places`, `general`), and keep top
            `per_domain_count` (+20% buffer) per domain purely by objective `(siteLinks DESC, factCount DESC)`.
    Pass 3: Collect all wanted predicate edges ONLY for the balanced selected pool.
    Pass 4: Resolve term rows by PK (`term.id`) and assemble clean records.
    """
    t0 = time.time()
    con = sqlite3.connect(f"file:{facts_db_path}?mode=ro", uri=True)
    try:
        site_term_by_subj: Dict[int, int] = {}
        fact_count_by_subj: Dict[int, int] = defaultdict(int)
        n_rows = 0
        for s, pr, ob in con.execute("SELECT subject, predicate, object FROM occurrence"):
            n_rows += 1
            if pr == PRED_SITE_LINKS:
                site_term_by_subj[s] = ob
            elif pr in FACT_PRED_TO_SLOT:
                fact_count_by_subj[s] += 1
        print(
            f"[yago pass1] scanned {n_rows:,} occurrences in {time.time()-t0:.1f}s; "
            f"{len(site_term_by_subj):,} subjects with siteLinks",
            file=sys.stderr,
        )

        t1 = time.time()
        wanted_sl_terms = {
            sl_tid for s, sl_tid in site_term_by_subj.items()
            if fact_count_by_subj.get(s, 0) >= min_facts
        }
        sl_val: Dict[int, int] = {}
        unique_sl = sorted(wanted_sl_terms)
        for i in range(0, len(unique_sl), 500):
            chunk = unique_sl[i : i + 500]
            ph = ",".join("?" * len(chunk))
            for tid, lex in con.execute(f"SELECT id, lexical FROM term WHERE id IN ({ph})", chunk):
                try:
                    sl_val[tid] = int(lex)
                except (TypeError, ValueError):
                    pass

        candidates: List[Tuple[int, int, int]] = []
        for s, sl_tid in site_term_by_subj.items():
            fc = fact_count_by_subj.get(s, 0)
            if fc < min_facts:
                continue
            sl = sl_val.get(sl_tid, 0)
            if sl < min_sitelinks:
                continue
            candidates.append((sl, fc, -s))
        print(
            f"[yago pass1b] {len(candidates):,} candidates meet siteLinks>={min_sitelinks} & facts>={min_facts} ({time.time()-t1:.1f}s)",
            file=sys.stderr,
        )
        # Pool top 600,000 globally so every domain (`biography`, `places`, `general`) gets a rich top-60k!
        pool_n = min(len(candidates), max(600_000, per_domain_count * 10))
        pool_tuples = heapq.nlargest(pool_n, candidates) if len(candidates) > pool_n else sorted(candidates, reverse=True)
        pool_set: Set[int] = {-neg_s for _, _, neg_s in pool_tuples}
        del site_term_by_subj, fact_count_by_subj, candidates

        # Pass 2: collect rdf:type only for pool_set to balance across biography/places/general
        t2 = time.time()
        pool_types: Dict[int, List[int]] = defaultdict(list)
        type_tids: Set[int] = set()
        for s, ob in con.execute(f"SELECT subject, object FROM occurrence WHERE predicate={PRED_TYPE}"):
            if s in pool_set:
                lst = pool_types[s]
                if len(lst) < 6:
                    lst.append(ob)
                    type_tids.add(ob)
        type_lex: Dict[int, str] = {}
        type_list = sorted(type_tids)
        for i in range(0, len(type_list), 900):
            chunk = type_list[i : i + 900]
            ph = ",".join("?" * len(chunk))
            for tid, kind, a, lex in con.execute(f"SELECT id, kind, a, lexical FROM term WHERE id IN ({ph})", chunk):
                if kind == 1 and a in (1, 5) and lex:
                    type_lex[tid] = lex

        classify_kind = make_kind_classifier(tax_parents)
        keep_per_dom = int(per_domain_count * 1.25)
        by_dom_tuples: Dict[str, List[Tuple[int, int, int]]] = {"biography": [], "places": [], "general": []}
        for tup in pool_tuples:
            s = -tup[2]
            t_names = [type_lex[tid] for tid in pool_types.get(s, ()) if tid in type_lex]
            k = classify_kind(t_names)
            dom = domain_of_kind(k)
            if len(by_dom_tuples[dom]) < keep_per_dom:
                by_dom_tuples[dom].append(tup)
            if all(len(v) >= keep_per_dom for v in by_dom_tuples.values()):
                break
        print(
            f"[yago pass2] balanced pool in {time.time()-t2:.1f}s: "
            f"{ {d: len(v) for d, v in by_dom_tuples.items()} }",
            file=sys.stderr,
        )
        del pool_types, type_tids, type_lex, pool_set, pool_tuples

        selected_tuples: List[Tuple[int, int, int]] = (
            by_dom_tuples["biography"] + by_dom_tuples["places"] + by_dom_tuples["general"]
        )
        selected_tuples.sort(reverse=True)
        selected_set: Set[int] = {-neg_s for _, _, neg_s in selected_tuples}

        # Pass 3: collect all wanted facts for selected_set
        t3 = time.time()
        subj_triples: Dict[int, Dict[int, List[int]]] = {s: defaultdict(list) for s in selected_set}
        needed_terms: Set[int] = set(selected_set)
        for s, pr, ob in con.execute("SELECT subject, predicate, object FROM occurrence"):
            if s in selected_set and pr in ALL_WANTED_PREDS:
                if pr == PRED_SITE_LINKS:
                    continue
                lst = subj_triples[s][pr]
                cap = 25 if pr in (PRED_ALT_NAME, PRED_LABEL, PRED_TYPE) else 12
                if len(lst) < cap:
                    lst.append(ob)
                    needed_terms.add(ob)
        print(
            f"[yago pass3] collected triples for {len(selected_set):,} entities ({len(needed_terms):,} unique terms) in {time.time()-t3:.1f}s",
            file=sys.stderr,
        )

        # Pass 4: resolve all needed terms by primary key in chunks
        t4 = time.time()
        term_info: Dict[int, Tuple[int, Optional[int], Optional[int], Optional[str]]] = {}
        needed_list = sorted(needed_terms)
        for i in range(0, len(needed_list), 900):
            chunk = needed_list[i : i + 900]
            ph = ",".join("?" * len(chunk))
            for tid, kind, a, b, lex in con.execute(
                f"SELECT id, kind, a, b, lexical FROM term WHERE id IN ({ph})", chunk
            ):
                term_info[tid] = (kind, a, b, lex)
        print(f"[yago pass4] resolved {len(term_info):,} term rows in {time.time()-t4:.1f}s", file=sys.stderr)

        # Assemble structured entity records respecting per_domain_count cap
        entities: List[dict] = []
        kind_counts: Counter = Counter()
        dom_counts: Counter = Counter()
        seen_slugs: Set[str] = set()

        for sl, fc, neg_s in selected_tuples:
            s = -neg_s
            s_info = term_info.get(s)
            if not s_info or s_info[0] != 1 or s_info[1] != 1 or not s_info[3]:
                continue
            yago_local = s_info[3]
            if yago_local.endswith("_generic_instance"):
                continue

            triples = subj_triples.get(s, {})
            yago_types: List[str] = []
            for ob in triples.get(PRED_TYPE, ()):
                ti = term_info.get(ob)
                if ti and ti[0] == 1 and ti[1] in (1, 5) and ti[3]:
                    raw_t = ti[3]
                    if raw_t not in yago_types:
                        yago_types.append(raw_t)
            kind = classify_kind(yago_types)
            dom = domain_of_kind(kind)
            if dom_counts[dom] >= per_domain_count:
                continue

            # Prefer English rdfs:label (`b == 7`), else clean YAGO local name
            en_label = ""
            for ob in triples.get(PRED_LABEL, ()):
                ti = term_info.get(ob)
                if ti and ti[0] == 3 and ti[1] == 12 and ti[2] == 7 and ti[3]:
                    cand = ti[3].strip()
                    if is_clean_english_label(cand):
                        en_label = cand
                        break
            if not en_label:
                cand = clean_yago_name(yago_local)
                if is_clean_english_label(cand):
                    en_label = cand
            if not en_label:
                continue

            # Extract Wikidata Q-ID (`sameAs` -> atom 4 `http://www.wikidata.org/entity/`)
            qid = ""
            for pr_same in (PRED_OWL_SAME_AS, PRED_SAME_AS):
                for ob in triples.get(pr_same, ()):
                    ti = term_info.get(ob)
                    if ti and ti[0] == 1 and ti[1] == 4 and ti[3] and re.match(r"^Q\d+$", ti[3]):
                        qid = ti[3]
                        break
                if qid:
                    break

            base_slug = make_slug(yago_local, max_len=72)
            slug = base_slug
            if slug in seen_slugs:
                slug = f"{base_slug}_{qid.lower()}" if qid else f"{base_slug}_{s}"
            if slug in seen_slugs:
                continue
            seen_slugs.add(slug)

            alt_names: List[str] = []
            norm_primary = normalize_term_key(en_label)
            for ob in triples.get(PRED_ALT_NAME, ()):
                ti = term_info.get(ob)
                if ti and ti[0] == 3 and ti[1] == 12 and ti[2] == 7 and ti[3]:
                    alt = ti[3].strip()
                    if alt and len(alt) >= 3 and is_clean_english_label(alt):
                        if normalize_term_key(alt) != norm_primary and alt not in alt_names:
                            alt_names.append(alt)
                            if len(alt_names) >= MAX_ALT_NAMES:
                                break

            slots: Dict[str, object] = {}
            continents: List[str] = []
            n_fact_slots = 0
            for pr_id, (slot_name, mode) in FACT_PRED_TO_SLOT.items():
                obs = triples.get(pr_id)
                if not obs:
                    continue
                if mode == "int":
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[3]:
                            try:
                                v = int(float(ti[3].lstrip("+")))
                                if v >= 0:
                                    slots[slot_name] = v
                                    n_fact_slots += 1
                                    break
                            except ValueError:
                                pass
                elif mode == "float":
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[3]:
                            try:
                                v = float(ti[3].lstrip("+"))
                                if slot_name in ("area", "length") and v < 0:
                                    continue
                                slots[slot_name] = round(v, 4)
                                n_fact_slots += 1
                                break
                            except ValueError:
                                pass
                elif mode == "year_date":
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[3]:
                            raw_d = ti[3].strip()
                            slots[slot_name] = raw_d[:32]
                            yr = parse_year(raw_d)
                            if yr:
                                yr_slot = slot_name.replace("_date", "_year")
                                slots[yr_slot] = yr
                            n_fact_slots += 1
                            break
                elif mode == "date_one":
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[3]:
                            slots[slot_name] = ti[3].strip()[:32]
                            n_fact_slots += 1
                            break
                elif mode == "ref_one":
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[0] == 1 and ti[1] == 1 and ti[3]:
                            val = clean_yago_name(ti[3])
                            if val:
                                slots[slot_name] = val[:80]
                                n_fact_slots += 1
                                break
                elif mode == "ref_multi":
                    vals: List[str] = []
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[0] == 1 and ti[1] == 1 and ti[3]:
                            val = clean_yago_name(ti[3])
                            if val and val not in vals and is_clean_english_label(val):
                                vals.append(val[:80])
                                if slot_name == "located_in" and val in CONTINENT_NAMES and val not in continents:
                                    continents.append(val)
                                if len(vals) >= MAX_MULTI_VALUES:
                                    break
                    if vals:
                        slots[slot_name] = vals
                        n_fact_slots += 1
                elif mode == "str_multi":
                    vals = []
                    for ob in obs:
                        ti = term_info.get(ob)
                        if ti and ti[0] == 3 and ti[1] == 12 and ti[2] in (7, None) and ti[3]:
                            val = ti[3].strip()
                            if val and val not in vals and is_clean_english_label(val):
                                vals.append(val[:60])
                                if len(vals) >= MAX_MULTI_VALUES:
                                    break
                    if vals:
                        slots[slot_name] = vals
                        n_fact_slots += 1

            if continents and "continent" not in slots:
                slots["continent"] = continents
            if kind == "place" and ("flows_into" in slots or "length" in slots):
                kind = "river"
            if n_fact_slots < min_facts:
                continue

            clean_types = [clean_yago_name(t)[:60] for t in yago_types[:3] if is_clean_english_label(clean_yago_name(t))]
            desc_bits = []
            if clean_types:
                desc_bits.append(clean_types[0])
            if kind == "person":
                by = slots.get("birth_year")
                dy = slots.get("death_year")
                nat = slots.get("nationality")
                if isinstance(nat, list) and nat:
                    desc_bits.append(f"from {nat[0]}")
                if by and dy:
                    desc_bits.append(f"({by}–{dy})")
                elif by:
                    desc_bits.append(f"(b. {by})")
            elif isinstance(slots.get("located_in"), list) and slots["located_in"]:
                desc_bits.append(f"in {slots['located_in'][0]}")
            description = f"{en_label}: " + " ".join(desc_bits) + "." if desc_bits else ""

            entities.append(
                {
                    "fid": f"k.encyclopedia.entity.{slug}",
                    "name": en_label,
                    "kind": kind,
                    "qid": qid,
                    "site_links": sl,
                    "yago_type": clean_types,
                    "alt_name": alt_names,
                    "description": description,
                    "slots": slots,
                }
            )
            kind_counts[kind] += 1
            dom_counts[dom] += 1

        print(
            f"[yago] assembled {len(entities):,} clean balanced entities ({dict(dom_counts)}): {dict(kind_counts.most_common())}",
            file=sys.stderr,
        )
        return entities, kind_counts
    finally:
        con.close()


def format_sop_number(val: float) -> str:
    s = f"{val:.4f}".rstrip("0").rstrip(".")
    return "0" if s in ("", "-0") else s


def entity_to_sop_and_terms(ent: dict) -> Tuple[str, str, List[Tuple[str, int]]]:
    parts = [
        f"@{ent['fid']} k.encyclopedia.entity",
        f"name={sop_quote(ent['name'])}",
        f"kind={ent['kind']}",
    ]
    if ent["qid"]:
        parts.append(f"qid={sop_quote(ent['qid'])}")
    parts.append(f"site_links={ent['site_links']}")
    for yt in ent["yago_type"]:
        parts.append(f"yago_type={sop_quote(yt)}")
    for alt in ent["alt_name"]:
        parts.append(f"alt_name={sop_quote(alt)}")
    if ent["description"]:
        parts.append(f"description={sop_quote(ent['description'])}")
    for slot_name, val in ent["slots"].items():
        if isinstance(val, list):
            for v in val:
                parts.append(f"{slot_name}={sop_quote(v)}")
        elif isinstance(val, (int, float)):
            if isinstance(val, int):
                parts.append(f"{slot_name}={val}")
            else:
                parts.append(f"{slot_name}={format_sop_number(val)}")
        else:
            parts.append(f"{slot_name}={sop_quote(str(val))}")
    parts.append('core.source="yago 4.6.0"')
    sop = " ".join(parts)

    terms_map: Dict[str, int] = {}

    def add_term(raw_key: str, prio: int):
        nk = normalize_term_key(raw_key)
        if not nk or len(nk) < 2:
            return
        if nk not in terms_map or prio < terms_map[nk]:
            terms_map[nk] = prio
        fk = fold_diacritics(nk)
        if fk and fk != nk and (fk not in terms_map or prio < terms_map[fk]):
            terms_map[fk] = prio

    # Primary name at priority 2 (strictly below curated priority -2/-1/0/1 shards!)
    add_term(ent["name"], 2)
    # Strip trailing parenthetical disambiguation (e.g. "Mercury (planet)" -> "mercury") at priority 3!
    m_paren = re.match(r"^(.+?)\s*\([^)]+\)$", ent["name"])
    if m_paren and len(m_paren.group(1).strip()) >= 3:
        add_term(m_paren.group(1).strip(), 3)
    for alt in ent["alt_name"]:
        add_term(alt, 3)

    return ent["fid"], sop, sorted(terms_map.items())


def domain_of_kind(kind: str) -> str:
    if kind == "person":
        return "biography"
    if kind in ("country", "city", "river", "mountain", "lake", "island", "place"):
        return "places"
    return "general"


def write_sqlite_shard(
    out_path: Path,
    source_rows: List[Tuple[str, str, str]],
    records: List[Tuple[str, str, List[Tuple[str, int]], int]],
) -> dict:
    """Write deterministic SQLite shard matching exact `fact` + `term` + `lookup` schema."""
    with tempfile.NamedTemporaryFile(suffix=".sqlite", delete=False) as tf:
        tmp_path = Path(tf.name)
    try:
        if tmp_path.exists():
            tmp_path.unlink()
        con = sqlite3.connect(str(tmp_path))
        con.execute("PRAGMA page_size=4096")
        con.execute("PRAGMA journal_mode=OFF")
        con.execute("PRAGMA synchronous=OFF")
        con.execute("CREATE TABLE source(path TEXT,license TEXT,digest TEXT)")
        con.execute("CREATE TABLE fact(id TEXT,source INTEGER,sop TEXT,partial INTEGER, UNIQUE(id,source))")
        con.execute("CREATE TABLE term(key TEXT NOT NULL,hit INTEGER NOT NULL,priority INTEGER NOT NULL)")

        for src_path, lic, dig in source_rows:
            con.execute("INSERT INTO source(path,license,digest) VALUES(?,?,?)", (src_path, lic, dig))

        # Insert in sorted ID order for deterministic rowids & compression
        records_sorted = sorted(records, key=lambda r: r[0])
        term_rows: List[Tuple[str, int, int]] = []
        cur = con.cursor()
        for rowid, (fid, sop, terms, src_idx) in enumerate(records_sorted, start=1):
            cur.execute(
                "INSERT INTO fact(rowid,id,source,sop,partial) VALUES(?,?,?,?,0)",
                (rowid, fid, src_idx, sop),
            )
            for k, p in terms:
                term_rows.append((k, rowid, p))
        cur.executemany("INSERT INTO term(key,hit,priority) VALUES(?,?,?)", term_rows)
        con.execute("CREATE INDEX lookup ON term(key,priority,hit)")
        con.execute("ANALYZE")
        con.commit()
        con.execute("VACUUM")
        con.close()

        raw = tmp_path.read_bytes()
        gz = gzip_deterministic(raw)
        out_path.write_bytes(gz)
        return {
            "file": out_path.name,
            "sha256": sha256_hex(gz),
            "unpacked": len(raw),
            "compressed": len(gz),
            "records": len(records_sorted),
            "terms": len(term_rows),
        }
    finally:
        tmp_path.unlink(missing_ok=True)


def write_chunked_domain_shards(
    catalog_dir: Path,
    domain: str,
    start_idx: int,
    source_rows: List[Tuple[str, str, str]],
    records: List[Tuple[str, str, List[Tuple[str, int]], int]],
) -> List[dict]:
    """Write 1 or more shards for `domain` starting at `start_idx`, guaranteeing each <= MAX_COMPRESSED_BYTES."""
    if not records:
        return []
    out_meta: List[dict] = []
    # Estimate chunk size: ~55,000 rich YAGO records comfortably stays ~10-20 MB compressed
    chunk_size = 60_000
    idx = start_idx
    pos = 0
    while pos < len(records):
        end = min(len(records), pos + chunk_size)
        fname = f"{domain}-{idx}.sqlite.gz"
        meta = write_sqlite_shard(catalog_dir / fname, source_rows, records[pos:end])
        if meta["compressed"] > MAX_COMPRESSED_BYTES and end - pos > 10_000:
            # Halve chunk and retry so every shard is cleanly under 40 MB
            (catalog_dir / fname).unlink(missing_ok=True)
            chunk_size = max(10_000, (end - pos) // 2)
            continue
        out_meta.append(meta)
        print(
            f"[shard] {fname}: {meta['records']:,} records, {meta['terms']:,} terms, "
            f"{meta['unpacked']/1e6:.2f} MB raw, {meta['compressed']/1e6:.2f} MB gz",
            file=sys.stderr,
        )
        pos = end
        idx += 1
    return out_meta


def verify_schema_and_circuits_with_soplang_nlu(
    root: Path,
    sample_sop_lines: List[str],
    elements_sop_path: Path,
) -> dict:
    """Validate k.encyclopedia/schema.sop + elements.sop + sampled YAGO circuits via official soplang-nlu/lib/schema.mjs."""
    schema_mjs = (root.parent.parent.parent / "soplang-nlu/lib/schema.mjs").resolve()
    if not schema_mjs.exists():
        schema_mjs = Path("/home/salboaie/work/sopworlds/soplang-nlu/lib/schema.mjs")

    with tempfile.NamedTemporaryFile("w", suffix=".sop", delete=False, encoding="utf-8") as tf:
        tf.write("# Sampled k.encyclopedia.entity circuits for formal checkCircuit verification\n")
        for line in sample_sop_lines:
            tf.write(line + "\n")
        sample_path = Path(tf.name)

    node_script = r"""
import fs from 'node:fs';
const [schemaPath, elemPath, samplePath, schemaMjsPath] = process.argv.slice(1);
const {parseWires, loadSchema, checkSchema, checkCircuit} = await import(schemaMjsPath);

const stripOpenCoreAttrs = text =>
  text
    .split('\n')
    .map(line => {
      if (!line.trim() || line.trimStart().startsWith('#')) return line;
      return line.replace(/\s+core\.[a-z_]+=("(?:[^"\\]|\\.)*"|[^\s"]+)/g, '');
    })
    .join('\n');

// Explicit sopworld dialect adaptation (matches complete-kb-wordnet-verbnet.py):
//   - strip core.* open metadata attrs
//   - strip shared=true / id=true / min= / max=
//   - map kind=number -> kind=decimal
//   - map required=true -> required=true present=true
//   - rename dotted module name k.encyclopedia -> k_encyclopedia for checkSchema identifier rule
function adaptWorldSchemaForCoreCheck(rawSchema, renameModuleDots = false) {
  let s = stripOpenCoreAttrs(rawSchema)
    .replace(/\s+(?:shared|id)=(?:true|false)/g, '')
    .replace(/\s+(?:min|max)=\S+/g, '')
    .replace(/\bkind=number\b/g, 'kind=integer kind=decimal')
    .replace(/\brequired=true\b/g, 'required=true present=true');
  if (renameModuleDots) {
    s = s.replace(/\bk\.encyclopedia\b/g, 'k_encyclopedia');
  }
  return s;
}

const rawSchema = fs.readFileSync(schemaPath, 'utf8');
const schemaFindings = checkSchema(adaptWorldSchemaForCoreCheck(rawSchema, true));
const loaded = loadSchema(adaptWorldSchemaForCoreCheck(rawSchema, false));

const elemWires = parseWires(stripOpenCoreAttrs(fs.readFileSync(elemPath, 'utf8')));
const elemFindings = checkCircuit(elemWires, loaded);

const sampleWires = parseWires(stripOpenCoreAttrs(fs.readFileSync(samplePath, 'utf8')));
const sampleFindings = checkCircuit(sampleWires, loaded);

console.log(JSON.stringify({
  schemaFindings,
  elemWires: elemWires.length,
  elemFindings,
  sampleWires: sampleWires.length,
  sampleFindingsCount: sampleFindings.length,
  sampleFindings: sampleFindings.slice(0, 10),
}));
"""
    try:
        out = subprocess.check_output(
            [
                "node",
                "--input-type=module",
                "-e",
                node_script,
                str(root / "schemas/common/worlds/k.encyclopedia/schema.sop"),
                str(elements_sop_path),
                str(sample_path),
                str(schema_mjs),
            ],
            text=True,
        )
        res = json.loads(out.strip().splitlines()[-1])
        if res["schemaFindings"]:
            raise RuntimeError(f"checkSchema failed: {res['schemaFindings']}")
        if res["elemFindings"]:
            raise RuntimeError(f"elements.sop checkCircuit failed: {res['elemFindings']}")
        if res["sampleFindingsCount"]:
            raise RuntimeError(f"entity sample checkCircuit failed: {res['sampleFindings']}")
        return res
    finally:
        sample_path.unlink(missing_ok=True)


def register_in_catalog(catalog_dir: Path, new_domain_shards: Dict[str, List[dict]]) -> dict:
    cat_path = catalog_dir / "catalog.json"
    cat = json.loads(cat_path.read_text(encoding="utf-8"))
    for dom, metas in new_domain_shards.items():
        # Preserve all existing curated shards (filter out only prior encyclopedia shard names)
        existing = [
            e for e in cat["domains"].get(dom, [])
            if not re.match(r"^(places-[3-9]|biography-[1-9]|general-[1-9])\.sqlite\.gz$", e["file"])
        ]
        for m in metas:
            existing.append(
                {
                    "file": m["file"],
                    "sha256": m["sha256"],
                    "unpacked": m["unpacked"],
                    "records": m["records"],
                }
            )
        cat["domains"][dom] = existing
    # Raise maxFacts to 64 to match vsaLLM contract
    cat["maxFacts"] = max(int(cat.get("maxFacts", 32)), 64)
    raw = (json.dumps(cat, separators=(",", ":"), ensure_ascii=False) + "\n").encode("utf-8")
    cat_path.write_bytes(raw)
    return {"catalog_sha256": sha256_hex(raw), "catalog_bytes": len(raw)}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument(
        "--yago-dir",
        type=Path,
        default=Path("/home/salboaie/work/sopworlds/external-data/yago-4.6/full-sop-sqlite-v3"),
    )
    parser.add_argument(
        "--pubchem-csv",
        type=Path,
        default=Path("/home/salboaie/work/sopworlds/external-data/pubchem-elements-2026-12-10/elements.csv"),
    )
    parser.add_argument("--per-domain-count", type=int, default=60_000)
    parser.add_argument("--min-sitelinks", type=int, default=6)
    parser.add_argument("--min-facts", type=int, default=2)
    args = parser.parse_args()

    t_all = time.time()
    root = args.root.resolve()
    catalog_dir = root / "worlds/common/catalog"
    shard_dir = root / "worlds/common/k.encyclopedia/shards"
    shard_dir.mkdir(parents=True, exist_ok=True)

    # 1. Build PubChem 118 chemical elements (Public Domain)
    elem_records, elem_sop_lines = build_pubchem_elements(args.pubchem_csv)
    elem_sop_path = shard_dir / "elements.sop"
    elem_sop_text = "\n".join(elem_sop_lines) + "\n"
    elem_sop_path.write_text(elem_sop_text, encoding="utf-8")
    pubchem_sha = sha256_hex(args.pubchem_csv.read_bytes())

    # 2. Load existing curated IDs for strict deduplication
    existing_ids, _ = load_existing_catalog_ids(catalog_dir)

    # 3. Extract top-N YAGO 4.6 encyclopedic entities objectively by siteLinks + factCount
    tax_db = args.yago_dir / "components/taxonomy/taxonomy/knowledge.sqlite"
    facts_db = args.yago_dir / "components/facts/facts/knowledge.sqlite"
    tax_parents = load_yago_subclass_parents(tax_db)
    entities, kind_counts = extract_yago_top_entities(
        facts_db,
        tax_parents,
        per_domain_count=args.per_domain_count,
        min_sitelinks=args.min_sitelinks,
        min_facts=args.min_facts,
    )
    yago_manifest_sha = json.loads((args.yago_dir / "state.json").read_text(encoding="utf-8")).get("releaseManifestSha256", "")

    # 4. Partition records into domains (`places`, `biography`, `general`)
    domain_records: Dict[str, List[Tuple[str, str, List[Tuple[str, int]], int]]] = {
        "places": [],
        "biography": [],
        "general": [],
    }
    # Add all 118 PubChem elements into `general` (source idx 1)
    for fid, sop, terms in elem_records:
        if fid not in existing_ids:
            domain_records["general"].append((fid, sop, terms, 1))

    sample_sops: List[str] = []
    skipped_dupes = 0
    for ent in entities:
        fid, sop, terms = entity_to_sop_and_terms(ent)
        if fid in existing_ids:
            skipped_dupes += 1
            continue
        dom = domain_of_kind(ent["kind"])
        domain_records[dom].append((fid, sop, terms, 2))
        if len(sample_sops) < 2000:
            sample_sops.append(sop)

    # 5. Formal SOPLang schema & circuit verification (0 errors required!)
    verify_res = verify_schema_and_circuits_with_soplang_nlu(root, sample_sops, elem_sop_path)
    print(f"[verify] soplang-nlu checkSchema & checkCircuit PASSED: {verify_res}", file=sys.stderr)

    # 6. Write deterministic SQLite shards (places-3+, biography-1+, general-1+)
    source_rows = [
        ("worlds/common/k.encyclopedia/shards/elements.sop", "Public-Domain", pubchem_sha),
        ("external-data/yago-4.6/full-sop-sqlite-v3/components/facts/facts/knowledge.sqlite", "CC-BY-4.0", yago_manifest_sha),
    ]
    general_source_rows = source_rows
    yago_only_source_rows = [source_rows[1]]

    # Remap source index=1 for places/biography (only YAGO source)
    places_recs = [(fid, sop, terms, 1) for fid, sop, terms, _ in domain_records["places"]]
    bio_recs = [(fid, sop, terms, 1) for fid, sop, terms, _ in domain_records["biography"]]
    gen_recs = domain_records["general"]

    new_shards = {
        "places": write_chunked_domain_shards(catalog_dir, "places", 3, yago_only_source_rows, places_recs),
        "biography": write_chunked_domain_shards(catalog_dir, "biography", 1, yago_only_source_rows, bio_recs),
        "general": write_chunked_domain_shards(catalog_dir, "general", 1, general_source_rows, gen_recs),
    }

    # 7. Register in catalog.json (leaving all curated shard entries untouched!)
    cat_res = register_in_catalog(catalog_dir, new_shards)

    # 8. Write manifest & summary report inside worlds/common/k.encyclopedia/
    report = {
        "schema": "schemas/common/worlds/k.encyclopedia/schema.sop",
        "sources": [
            {
                "name": "PubChem Periodic Table of Elements",
                "version": "2026-12-10",
                "license": "Public-Domain (17 U.S.C. 105)",
                "sha256": pubchem_sha,
                "records": len(elem_records),
            },
            {
                "name": "YAGO 4.6.0 (full-sop-sqlite-v3)",
                "version": "4.6.0",
                "license": "CC-BY-4.0",
                "releaseManifestSha256": yago_manifest_sha,
                "selectionRule": f"objective balanced top {args.per_domain_count} entities per domain (biography, places, general) by (siteLinks DESC, factCount DESC, id ASC) with siteLinks>={args.min_sitelinks}, facts>={args.min_facts}, clean English Latin label",
                "records": len(entities),
                "skippedDuplicateIds": skipped_dupes,
            },
        ],
        "kindCounts": dict(kind_counts.most_common()),
        "shards": new_shards,
        "catalog": cat_res,
        "soplangVerification": verify_res,
        "dialectAdaptations": [
            "strip open core.* metadata attrs (core.source)",
            "strip sopworld-only slot flags shared=true/false, id=true/false, min=, max=",
            "map kind=number -> kind=integer kind=decimal",
            "map required=true -> required=true present=true",
            "rename dotted module name k.encyclopedia -> k_encyclopedia for checkSchema identifier check",
        ],
        "elapsedSec": round(time.time() - t_all, 1),
    }
    (root / "worlds/common/k.encyclopedia/manifest.json").write_text(
        json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
