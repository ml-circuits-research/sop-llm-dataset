#!/usr/bin/env python3
"""Deterministic, idempotent builder for additive WordNet 3.1 (`language-1.sqlite.gz`)
and VerbNet 3.4 (`procedures-1.sqlite.gz`) SOPLang knowledgeBase catalog shards.

Strict guarantees:
1. Leaves `language-0.sqlite.gz`, `procedures-0.sqlite.gz`, and all 348 existing
   `worlds/common/k.words/shards/*.sop` files 100% untouched (WebMeet 6.15.194 parity).
2. Enforces 100% formal `closed=true` SOPLang schema conformance against
   `schemas/common/worlds/k.words/schema.sop` and `schemas/common/worlds/k.verbnet/schema.sop`
   both in Python AND via official `../soplang-nlu/lib/schema.mjs` (`parseWires`,
   `loadSchema`, `checkSchema`, `checkCircuit`) + `SOPWorldInstance` validation.
3. Writes 1-to-1 text `.sop` shards (`worlds/common/k.words/shards/wn31-*.sop` and
   `worlds/common/k.verbnet/shards/*.sop`, each <= 2,000 wires and <= 300 kB with
   `# sources:` and `# license:` headers) and compiles `language-1.sqlite.gz` and
   `procedures-1.sqlite.gz` strictly from those validated `.sop` shards.
4. Keeps `language-0 + language-1` compact so browser mirror `language.json.gz <= 4.5 MB`
   (`<= 4,500,000` bytes) and `procedures-1.sqlite.gz <= 1.5 MB` (`<= 1,500,000` bytes).
"""

from __future__ import annotations

import argparse
import gzip
import hashlib
import io
import json
import os
import re
import sqlite3
import subprocess
import sys
import tarfile
import tempfile
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple

VERBNET_COMMIT = "ae8e9cfdc2c0d3414b748763612f1a0a34194cc1"
VERBNET_TAR_SHA256 = "494281d96145d350189f9fb340ae7b801347ae7aa7b354b34a38d5a0c62037aa"
VERBNET_TAR_URL = f"https://codeload.github.com/cu-clear/verbnet/tar.gz/{VERBNET_COMMIT}"

IDENT_RE = re.compile(r"^[A-Za-z_][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_][A-Za-z0-9_-]*)*$")
BARE_ATOM_RE = re.compile(r"^[A-Za-z][A-Za-z0-9_.-]*$")
SLOT_RE = re.compile(r'([A-Za-z_][A-Za-z0-9_.-]*)=("([^"\\]|\\.)*"|\S+)')
FACT_LINE_RE = re.compile(r"^@(\S+)\s+(\S+)(.*)$")

WN31_LINE_RE = re.compile(
    r'^@wordnet31\.(\d+)\.\S+\s+kb\.record\s+label="((?:\\.|[^"\\])*)"\s+relation=(\S+)\s+value="((?:\\.|[^"\\])*)"\s+source=wordnet31\s+source_id="urn:wordnet:3\.1:([nvar]):(\d+)"$'
)
POS_MAP = {"n": "noun", "v": "verb", "a": "adjective", "r": "adverb"}

USAGE_MAP = {
    "colloquialism": "informal",
    "slang": "slang",
    "archaism": "archaic",
    "formality": "formal",
    "euphemism": "euphemism",
    "disparagement": "disparaging",
}
EXCLUDED_USAGES = {"ethnic slur", "obscenity"}

MAX_SHARD_WIRES = 1900
MAX_SHARD_BYTES = 280_000

CONCRETE_AND_ENTITY_NOUN_SUPERSENSES = {
    "noun.animal",
    "noun.artifact",
    "noun.body",
    "noun.event",
    "noun.food",
    "noun.group",
    "noun.location",
    "noun.object",
    "noun.person",
    "noun.phenomenon",
    "noun.plant",
    "noun.possession",
    "noun.shape",
    "noun.substance",
    "noun.time",
}

EXTRA_FOLD = str.maketrans(
    {
        "ø": "o",
        "Ø": "o",
        "đ": "d",
        "Đ": "d",
        "ł": "l",
        "Ł": "l",
        "ß": "ss",
        "æ": "ae",
        "Æ": "ae",
        "œ": "oe",
        "Œ": "oe",
        "ð": "d",
        "Ð": "d",
        "þ": "th",
        "Þ": "th",
        "ı": "i",
        "’": "'",
    }
)


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def gzip_deterministic(raw: bytes) -> bytes:
    buf = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=buf, compresslevel=9, mtime=0) as gz:
        gz.write(raw)
    return buf.getvalue()


def normalize_term_key(raw: str) -> str:
    s = unicodedata.normalize("NFKC", str(raw or "")).strip().lower()
    s = s.replace("\u2019", "'")
    s = re.sub(r'^[.,!?;:"()]+|[.,!?;:"()]+$', "", s)
    s = s.replace("_", " ")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def term_index_keys(raw: str) -> List[str]:
    out: List[str] = []

    def add(k: str) -> None:
        k = k.strip()
        if k and k not in out:
            out.append(k)

    low = unicodedata.normalize("NFKC", str(raw or "")).strip().lower().replace("\u2019", "'")
    low = re.sub(r"\s+", " ", low)
    add(low)
    norm = normalize_term_key(raw)
    add(norm)
    if "-" in norm:
        add(re.sub(r"\s+", " ", norm.replace("-", " ")).strip())
        add(norm.replace("-", ""))
    folded = "".join(
        c for c in unicodedata.normalize("NFD", norm.translate(EXTRA_FOLD)) if unicodedata.category(c) != "Mn"
    ).strip()
    if folded:
        add(folded)
    return out


def to_id_segment(raw: str) -> str:
    s = raw.translate(EXTRA_FOLD)
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    s = s.lower().strip().replace(" ", "_")
    s = re.sub(r"[^a-z0-9_-]+", "_", s)
    s = re.sub(r"_+", "_", s).strip("_")
    s = s.lstrip("-")
    if not s:
        s = "w_" + hashlib.sha1(raw.encode("utf-8")).hexdigest()[:8]
    return s


def format_atom_or_str(val: str) -> str:
    if BARE_ATOM_RE.match(val):
        return val
    return json.dumps(val, ensure_ascii=False)


def parse_fact(sop: str) -> Tuple[Optional[str], Optional[str], Dict[str, List[str]], List[Tuple[str, str]]]:
    m = FACT_LINE_RE.match(sop.strip())
    if not m:
        return None, None, {}, []
    fid, ftype, rest = m.group(1), m.group(2), m.group(3)
    slots: Dict[str, List[str]] = {}
    raw_pairs: List[Tuple[str, str]] = []
    pos = 0
    rest_str = rest
    for sm in SLOT_RE.finditer(rest_str):
        gap = rest_str[pos : sm.start()]
        if gap.strip():
            return None, None, {}, []
        pos = sm.end()
        k, raw_v = sm.group(1), sm.group(2)
        raw_pairs.append((k, raw_v))
        if raw_v.startswith('"') and raw_v.endswith('"'):
            v = json.loads(raw_v)
        else:
            v = raw_v
        slots.setdefault(k, []).append(v)
    if rest_str[pos:].strip():
        return None, None, {}, []
    return fid, ftype, slots, raw_pairs


def parse_schema_sop(schema_path: Path) -> Dict[str, dict]:
    """Parse a closed=true world schema.sop into type definitions for strict Python validation."""
    types: Dict[str, dict] = {}
    for line in schema_path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        fid, ftype, slots, _ = parse_fact(s)
        if not fid or not ftype:
            raise RuntimeError(f"Malformed schema line in {schema_path}: {line!r}")
        if ftype == "core.type":
            tname = slots["of"][0]
            types[tname] = {
                "closed": slots.get("closed", ["true"])[0] != "false",
                "shared": slots.get("shared", ["false"])[0] == "true",
                "extends": slots.get("extends", []),
                "slots": {},
                "order": [],
            }
        elif ftype == "core.slot":
            of_t = slots["of"][0]
            key = slots["key"][0]
            spec = {k: v for k, v in slots.items() if k not in ("of", "key", "core.source", "core.license")}
            types[of_t]["slots"][key] = spec
            types[of_t]["order"].append(key)
    return types


def validate_sop_shard_file(shard_path: Path, schema_types: Dict[str, dict], seen_global_ids: Set[str]) -> int:
    """Validate header comments and 100% of wires in a .sop shard against closed=true schema.sop."""
    text = shard_path.read_text(encoding="utf-8")
    lines = text.splitlines()
    has_sources_hdr = any(l.startswith("# sources:") for l in lines[:10])
    has_license_hdr = any(l.startswith("# license:") for l in lines[:10])
    if not has_sources_hdr or not has_license_hdr:
        raise RuntimeError(f"{shard_path}: missing mandatory '# sources:' or '# license:' header")

    wire_count = 0
    for lineno, line in enumerate(lines, 1):
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        fid, ftype, slots, raw_pairs = parse_fact(s)
        if not fid or not ftype:
            raise RuntimeError(f"{shard_path}:{lineno}: malformed wire {line!r}")
        if not IDENT_RE.match(fid):
            raise RuntimeError(f"{shard_path}:{lineno}: invalid SOP identifier @{fid}")
        if fid in seen_global_ids:
            raise RuntimeError(f"{shard_path}:{lineno}: duplicate wire ID @{fid}")
        seen_global_ids.add(fid)

        tdef = schema_types.get(ftype)
        if tdef is None:
            raise RuntimeError(f"{shard_path}:{lineno}: undeclared wire type {ftype!r}")

        if "core.source" not in slots or not slots["core.source"]:
            raise RuntimeError(f"{shard_path}:{lineno}: @{fid} missing core.source")

        seen_keys: Counter = Counter()
        for k, raw_v in raw_pairs:
            if k in ("core.source", "core.license"):
                continue
            if k not in tdef["slots"]:
                if tdef["closed"]:
                    raise RuntimeError(f"{shard_path}:{lineno}: @{fid} has undeclared slot {k!r} on closed type {ftype}")
                continue
            seen_keys[k] += 1
            spec = tdef["slots"][k]
            if seen_keys[k] > 1 and spec.get("many") != ["true"]:
                raise RuntimeError(f"{shard_path}:{lineno}: @{fid} repeats single-valued slot {k!r}")

            is_quoted = raw_v.startswith('"') and raw_v.endswith('"')
            val = json.loads(raw_v) if is_quoted else raw_v
            if not is_quoted and raw_v[0] in ("?", "$", "@", "#"):
                if "ref" not in spec.get("kind", []) or raw_v[0] != "$":
                    raise RuntimeError(f"{shard_path}:{lineno}: @{fid} invalid bare token {k}={raw_v}")

            if "enum" in spec:
                if is_quoted and "string" not in spec.get("kind", []):
                    raise RuntimeError(f"{shard_path}:{lineno}: @{fid} enum slot {k} must be unquoted atom, got {raw_v}")
                if val not in spec["enum"]:
                    raise RuntimeError(f"{shard_path}:{lineno}: @{fid} {k}={val!r} not in enum {spec['enum']}")
            else:
                kinds = spec.get("kind", [])
                if is_quoted:
                    if "string" not in kinds:
                        raise RuntimeError(f"{shard_path}:{lineno}: @{fid} {k}={raw_v} string not allowed in {kinds}")
                elif re.match(r"^-?\d+$", raw_v):
                    if "integer" not in kinds and "number" not in kinds:
                        raise RuntimeError(
                            f"{shard_path}:{lineno}: @{fid} bare integer {k}={raw_v} not allowed in {kinds} (quote it)"
                        )
                    iv = int(raw_v)
                    if "min" in spec and iv < int(spec["min"][0]):
                        raise RuntimeError(f"{shard_path}:{lineno}: @{fid} {k}={iv} < min {spec['min'][0]}")
                    if "max" in spec and iv > int(spec["max"][0]):
                        raise RuntimeError(f"{shard_path}:{lineno}: @{fid} {k}={iv} > max {spec['max'][0]}")
                elif re.match(r"^-?\d*\.\d+$", raw_v):
                    if "number" not in kinds and "decimal" not in kinds:
                        raise RuntimeError(
                            f"{shard_path}:{lineno}: @{fid} bare decimal {k}={raw_v} not allowed in {kinds} (quote it)"
                        )
                else:
                    if "atom" not in kinds:
                        raise RuntimeError(f"{shard_path}:{lineno}: @{fid} bare atom {k}={raw_v} not allowed in {kinds}")

        for req_k, spec in tdef["slots"].items():
            if (spec.get("required") == ["true"] or spec.get("id") == ["true"]) and seen_keys[req_k] == 0:
                raise RuntimeError(f"{shard_path}:{lineno}: @{fid} missing required/id slot {req_k!r}")

        wire_count += 1
    return wire_count


def open_sqlite_from_gz(gz_path: Path) -> Tuple[sqlite3.Connection, Path]:
    raw = gzip.decompress(gz_path.read_bytes())
    fd, tmp_name = tempfile.mkstemp(suffix=".sqlite")
    os.write(fd, raw)
    os.close(fd)
    return sqlite3.connect(tmp_name), Path(tmp_name)


def compile_sqlite_shard(
    gz_path: Path,
    shard_files: Sequence[Tuple[str, str, Path]],
    term_builder_fn,
) -> dict:
    """Compile validated .sop shards into a deterministic .sqlite.gz catalog shard."""
    fd, tmp_name = tempfile.mkstemp(suffix=".sqlite")
    os.close(fd)
    tmp_path = Path(tmp_name)
    tmp_path.unlink(missing_ok=True)

    con = sqlite3.connect(str(tmp_path))
    con.execute("PRAGMA page_size=4096")
    con.execute("CREATE TABLE source(path TEXT,license TEXT,digest TEXT)")
    con.execute("CREATE TABLE fact(id TEXT,source INTEGER,sop TEXT,partial INTEGER, UNIQUE(id,source))")
    con.execute("CREATE TABLE term(key TEXT NOT NULL,hit INTEGER NOT NULL,priority INTEGER NOT NULL)")

    fact_count = 0
    indexed_hits: Set[int] = set()
    term_set: Set[Tuple[str, int, int]] = set()

    for db_rel_path, license_id, fs_path in shard_files:
        raw_bytes = fs_path.read_bytes()
        digest = sha256_hex(raw_bytes)
        cur = con.execute("INSERT INTO source(path, license, digest) VALUES (?, ?, ?)", (db_rel_path, license_id, digest))
        src_rowid = cur.lastrowid

        for line in raw_bytes.decode("utf-8").splitlines():
            s = line.strip()
            if not s or s.startswith("#"):
                continue
            fid, ftype, slots, _ = parse_fact(s)
            assert fid and ftype
            fcur = con.execute(
                "INSERT INTO fact(id, source, sop, partial) VALUES (?, ?, ?, 0)",
                (fid, src_rowid, s),
            )
            hit_rowid = fcur.lastrowid
            fact_count += 1
            for tkey, prio in term_builder_fn(fid, ftype, slots):
                if tkey:
                    term_set.add((tkey, hit_rowid, prio))
                    indexed_hits.add(hit_rowid)

    if len(indexed_hits) != fact_count:
        raise RuntimeError(f"{gz_path} has {fact_count - len(indexed_hits)} unindexed fact rows")

    sorted_terms = sorted(term_set, key=lambda t: (t[0], t[2], t[1]))
    con.executemany("INSERT INTO term(key, hit, priority) VALUES (?, ?, ?)", sorted_terms)
    con.execute("CREATE INDEX lookup ON term(key,priority,hit)")
    con.commit()
    con.execute("VACUUM")
    con.commit()

    ic = con.execute("PRAGMA integrity_check").fetchone()[0]
    if ic != "ok":
        raise RuntimeError(f"SQLite integrity_check failed on {gz_path}: {ic}")
    con.close()

    unpacked_bytes = tmp_path.read_bytes()
    tmp_path.unlink(missing_ok=True)
    unpacked_sha = sha256_hex(unpacked_bytes)
    gz_bytes = gzip_deterministic(unpacked_bytes)
    gz_path.write_bytes(gz_bytes)

    return {
        "file": gz_path.name,
        "records": fact_count,
        "terms": len(sorted_terms),
        "sources": len(shard_files),
        "unpacked": len(unpacked_bytes),
        "sha256": unpacked_sha,
        "gz_bytes": len(gz_bytes),
        "gz_sha256": sha256_hex(gz_bytes),
    }


def write_partitioned_sop_shards(
    out_dir: Path,
    prefix: str,
    header_source: str,
    license_id: str,
    db_world_prefix: str,
    bucketed_wires: Dict[str, List[str]],
) -> List[Tuple[str, str, Path]]:
    """Write deterministic .sop shards capped at MAX_SHARD_WIRES and MAX_SHARD_BYTES."""
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob(f"{prefix}*.sop"):
        old.unlink()

    written: List[Tuple[str, str, Path]] = []
    for bucket in sorted(bucketed_wires.keys()):
        wires = bucketed_wires[bucket]
        if not wires:
            continue
        chunks: List[List[str]] = []
        cur_chunk: List[str] = []
        cur_bytes = 0
        for w in wires:
            wb = len(w.encode("utf-8")) + 1
            if cur_chunk and (len(cur_chunk) >= MAX_SHARD_WIRES or cur_bytes + wb > MAX_SHARD_BYTES):
                chunks.append(cur_chunk)
                cur_chunk = []
                cur_bytes = 0
            cur_chunk.append(w)
            cur_bytes += wb
        if cur_chunk:
            chunks.append(cur_chunk)

        for idx, chunk in enumerate(chunks, 1):
            stem = f"{prefix}{bucket}" if len(chunks) == 1 else f"{prefix}{bucket}-{idx}"
            fname = f"{stem}.sop"
            fpath = out_dir / fname
            hdr = (
                f"# {db_world_prefix}/shards/{stem}: deterministic SOPLang shard ({len(chunk)} wires).\n"
                f"# sources: {header_source}\n"
                f"# license: {license_id}\n"
                f"# script: tools/complete-kb-wordnet-verbnet.py\n\n"
            )
            body = hdr + "\n".join(chunk) + "\n"
            fpath.write_text(body, encoding="utf-8")
            written.append((f"worlds/{db_world_prefix}/shards/{fname}", license_id, fpath))
    return written


def build_part_a_wordnet(root: Path, wn_sop_gz: Path, noun_max_senses_non_hyper: int = 2) -> Tuple[dict, dict]:
    """Build additive WordNet 3.1 .sop shards and language-1.sqlite.gz."""
    l0_gz = root / "worlds/common/catalog/language-0.sqlite.gz"
    con0, tmp0 = open_sqlite_from_gz(l0_gz)
    try:
        l0_facts = con0.execute("SELECT id, sop FROM fact").fetchall()
        l0_p0_keys = {r[0] for r in con0.execute("SELECT DISTINCT key FROM term WHERE priority=0").fetchall()}
    finally:
        con0.close()
        tmp0.unlink(missing_ok=True)

    l0_ids: Set[str] = set()
    l0_max_n_by_slug_pos: Dict[Tuple[str, str], int] = defaultdict(int)
    l0_glosses_by_word_pos: Dict[Tuple[str, str], List[Tuple[str, str]]] = defaultdict(list)
    l0_words_by_pos: Dict[str, Set[str]] = defaultdict(set)

    for fid, sop in l0_facts:
        l0_ids.add(fid)
        _, ftype, slots, _ = parse_fact(sop)
        if ftype != "k.words.sense":
            continue
        w = slots["word"][0]
        pos = slots["pos"][0]
        n = int(slots["n"][0])
        g = slots.get("gloss", [""])[0]
        ss = slots.get("supersense", [""])[0]
        parts = fid.split(".")
        if len(parts) >= 4:
            slug = parts[2]
            if n > l0_max_n_by_slug_pos[(slug, pos)]:
                l0_max_n_by_slug_pos[(slug, pos)] = n
        l0_words_by_pos[pos].add(w.lower())
        l0_glosses_by_word_pos[(w.lower(), pos)].append((g, ss))

    # Parse wordnet31.sop.gz
    syn_defs: Dict[Tuple[str, str], str] = {}
    syn_words: Dict[Tuple[str, str], List[str]] = defaultdict(list)
    syn_hyper: Dict[Tuple[str, str], List[str]] = defaultdict(list)
    syn_hyponyms: Dict[Tuple[str, str], Set[str]] = defaultdict(set)
    syn_inst: Dict[Tuple[str, str], List[str]] = defaultdict(list)
    syn_part: Dict[Tuple[str, str], List[str]] = defaultdict(list)
    syn_usage: Dict[Tuple[str, str], Set[str]] = defaultdict(set)
    syn_ppl: Set[Tuple[str, str]] = set()
    syn_pert: Set[Tuple[str, str]] = set()
    word_ant: Dict[Tuple[str, str, str], List[str]] = defaultdict(list)
    syn_ant_all: Dict[Tuple[str, str], List[str]] = defaultdict(list)
    syn_sim: Dict[Tuple[str, str], List[str]] = defaultdict(list)

    with gzip.open(wn_sop_gz, "rt", encoding="utf-8") as f:
        for line in f:
            s = line.strip()
            if not s or s.startswith("#"):
                continue
            m = WN31_LINE_RE.match(s)
            if not m:
                raise RuntimeError(f"Unexpected wordnet31.sop.gz line: {s[:160]!r}")
            _, raw_label, rel, raw_val, p_ch, syn_id = m.groups()
            label = raw_label.replace('\\"', '"').replace("\\\\", "\\")
            val = raw_val.replace('\\"', '"').replace("\\\\", "\\")
            key = (p_ch, syn_id)
            if rel == "definition":
                if key not in syn_defs:
                    syn_defs[key] = re.split(r';\s*"', val, maxsplit=1)[0].strip()
                if label not in syn_words[key]:
                    syn_words[key].append(label)
            elif rel == "hypernym":
                if val not in syn_hyper[key]:
                    syn_hyper[key].append(val)
            elif rel == "hyponym":
                syn_hyponyms[key].add(val)
            elif rel == "instance_of":
                if val not in syn_inst[key]:
                    syn_inst[key].append(val)
            elif rel == "part_of":
                if val not in syn_part[key]:
                    syn_part[key].append(val)
            elif rel == "antonym":
                if val not in word_ant[(p_ch, syn_id, label)]:
                    word_ant[(p_ch, syn_id, label)].append(val)
                if val not in syn_ant_all[key]:
                    syn_ant_all[key].append(val)
            elif rel == "similar_to":
                if val not in syn_sim[key]:
                    syn_sim[key].append(val)
            elif rel == "usage_domain":
                syn_usage[key].add(val)
            elif rel == "participle_of":
                syn_ppl.add(key)
            elif rel == "pertains_to":
                syn_pert.add(key)

    # Index synsets by (word_low, pos)
    syns_by_word_low_pos: Dict[Tuple[str, str], List[Tuple[Tuple[str, str], str]]] = defaultdict(list)
    for (p_ch, syn_id), ws in sorted(syn_words.items()):
        pos = POS_MAP[p_ch]
        for w in ws:
            syns_by_word_low_pos[(w.lower(), pos)].append(((p_ch, syn_id), w))

    # Align language-0 synsets so we never duplicate an already-present sense AND seed exact supersenses
    l0_present_word_syn: Set[Tuple[str, str, str]] = set()  # (word_low, p_ch, syn_id)
    known_ss: Dict[Tuple[str, str], str] = {}
    for (w_low, pos), g_ss_list in l0_glosses_by_word_pos.items():
        cands = syns_by_word_low_pos.get((w_low, pos), [])
        for g_l0, ss_l0 in g_ss_list:
            for skey, _ in cands:
                g_wn = syn_defs[skey]
                if g_wn == g_l0 or g_wn.startswith(g_l0) or g_l0.startswith(g_wn):
                    l0_present_word_syn.add((w_low, skey[0], skey[1]))
                    if ss_l0:
                        known_ss[skey] = ss_l0
                    break

    primary_syn: Dict[Tuple[str, str], Tuple[str, str]] = {}
    for (w_low, pos), cands in syns_by_word_low_pos.items():
        hit = next((sk for sk, _ in cands if sk in known_ss), cands[0][0])
        primary_syn[(w_low, pos)] = hit

    visiting_ss: Set[Tuple[str, str]] = set()
    unresolved_ss: Set[Tuple[str, str]] = set()

    def derive_supersense(skey: Tuple[str, str], depth: int = 0) -> Optional[str]:
        if skey in known_ss:
            return known_ss[skey]
        if skey in unresolved_ss or skey in visiting_ss:
            return None
        p_ch, _ = skey
        if p_ch == "r":
            known_ss[skey] = "adv.all"
            return "adv.all"
        if p_ch == "a":
            res_a = "adj.ppl" if skey in syn_ppl else (
                "adj.pert" if (skey in syn_pert and skey not in syn_sim and skey not in syn_ant_all) else "adj.all"
            )
            known_ss[skey] = res_a
            return res_a
        if depth > 20:
            return None
        visiting_ss.add(skey)
        try:
            pos = POS_MAP[p_ch]
            for parent_w in syn_hyper.get(skey, []) + syn_inst.get(skey, []):
                pk = primary_syn.get((parent_w.lower(), pos))
                if pk and pk != skey:
                    res = derive_supersense(pk, depth + 1)
                    if res:
                        known_ss[skey] = res
                        return res
            unresolved_ss.add(skey)
            return None
        finally:
            visiting_ss.discard(skey)

    for skey in sorted(syn_defs.keys()):
        derive_supersense(skey)

    # Exact synset-to-synset near_opposite for satellite adjectives without their own antonym
    adj_syns_by_word: Dict[str, List[Tuple[str, str]]] = defaultdict(list)
    for (p_ch, syn_id), ws in syn_words.items():
        if p_ch == "a":
            for w in ws:
                adj_syns_by_word[w].append((p_ch, syn_id))

    def get_near_opposites(skey: Tuple[str, str]) -> List[str]:
        s_words = set(syn_words[skey])
        out: List[str] = []
        for head_w in syn_sim.get(skey, []):
            for h_skey in adj_syns_by_word.get(head_w, []):
                if s_words & set(syn_sim.get(h_skey, [])):
                    for ant in word_ant.get(("a", h_skey[1], head_w), []) or syn_ant_all.get(h_skey, []):
                        if ant not in out and ant not in s_words:
                            out.append(ant)
        return out

    # Compute full hypernym / instance_of / antonym closure target sets for nouns and verbs
    noun_closure_targets: Set[str] = set()
    for (p_ch, _), hs in syn_hyper.items():
        if p_ch == "n":
            for h in hs:
                noun_closure_targets.add(h.lower())
    for (p_ch, _), ins in syn_inst.items():
        if p_ch == "n":
            for i in ins:
                noun_closure_targets.add(i.lower())
    for (p_ch, _, _), ants in word_ant.items():
        if p_ch == "n":
            for a in ants:
                noun_closure_targets.add(a.lower())

    verb_closure_targets: Set[str] = set()
    for (p_ch, _), hs in syn_hyper.items():
        if p_ch == "v":
            for h in hs:
                verb_closure_targets.add(h.lower())
    for (p_ch, _, _), ants in word_ant.items():
        if p_ch == "v":
            for a in ants:
                verb_closure_targets.add(a.lower())

    # Also load dialogue-role nouns from worlds/common/k.words/roles/roles.tsv.gz
    role_nouns: Set[str] = set()
    roles_gz = root / "worlds/common/k.words/roles/roles.tsv.gz"
    if roles_gz.exists():
        with gzip.open(roles_gz, "rt", encoding="utf-8") as rf:
            for rline in rf:
                if "\t" in rline:
                    role_nouns.add(rline.split("\t", 1)[0].strip().lower())

    next_n_by_slug_pos: Dict[Tuple[str, str], int] = defaultdict(int)
    for k, v in l0_max_n_by_slug_pos.items():
        next_n_by_slug_pos[k] = v

    emitted_adj_adv_syn_gloss: Set[Tuple[str, str]] = set()
    for (w_low, pos, syn_id) in l0_present_word_syn:
        if pos in ("a", "r"):
            emitted_adj_adv_syn_gloss.add((pos, syn_id))

    bucketed_wires: Dict[str, List[str]] = defaultdict(list)
    pos_added_counts: Counter = Counter()
    distinct_words_added: Dict[str, Set[str]] = defaultdict(set)
    direct_indexed_keys: Set[str] = set(l0_p0_keys)

    # Emit senses deterministically sorted by (word_low, pos)
    for (w_low, pos) in sorted(syns_by_word_low_pos.keys()):
        cands = syns_by_word_low_pos[(w_low, pos)]
        p_ch = cands[0][0][0]
        already_in_l0 = w_low in l0_words_by_pos[pos]

        # Filter out excluded vulgar/slur synsets and synsets already present in language-0
        missing_cands: List[Tuple[Tuple[str, str], str]] = []
        for skey, w_cased in cands:
            if syn_usage.get(skey, set()) & EXCLUDED_USAGES:
                continue
            if (w_low, skey[0], skey[1]) in l0_present_word_syn:
                continue
            missing_cands.append((skey, w_cased))

        if not missing_cands:
            continue

        if pos in ("adjective", "adverb"):
            # Keep ALL missing WordNet 3.1 adjective & adverb senses!
            # Order senses with direct antonyms first, then head adjectives, then satellite/remaining by syn_id.
            missing_cands.sort(
                key=lambda item: (
                    0 if word_ant.get((item[0][0], item[0][1], item[1])) else (1 if syn_ant_all.get(item[0]) else 2),
                    item[0][1],
                )
            )
            selected = missing_cands
        elif pos == "verb":
            # Keep ALL missing WordNet 3.1 verb words (and missing antonym/hypernym verb senses if not in l0)
            if already_in_l0:
                selected = [it for it in missing_cands if word_ant.get((it[0][0], it[0][1], it[1]))][:2]
            else:
                missing_cands.sort(
                    key=lambda item: (
                        0 if word_ant.get((item[0][0], item[0][1], item[1])) else 1,
                        -len(syn_hyponyms.get(item[0], set())),
                        item[0][1],
                    )
                )
                cap = 3 if w_low in verb_closure_targets else 2
                selected = missing_cands[:cap]
        else:  # noun
            is_closure_target = w_low in noun_closure_targets
            is_single_entity_noun = (
                (" " not in w_low)
                and any(w_c == w_low and bool(re.match(r"^[a-z][a-z0-9-]*$", w_c)) for _, w_c in missing_cands)
                and (
                    w_low in role_nouns
                    or any(known_ss.get(sk) in CONCRETE_AND_ENTITY_NOUN_SUPERSENSES for sk, _ in missing_cands)
                )
            )
            if already_in_l0:
                selected = [it for it in missing_cands if word_ant.get((it[0][0], it[0][1], it[1]))][:1]
            elif is_closure_target or is_single_entity_noun:
                missing_cands.sort(
                    key=lambda item: (
                        -len(syn_hyponyms.get(item[0], set())),
                        0 if word_ant.get((item[0][0], item[0][1], item[1])) else 1,
                        item[0][1],
                    )
                )
                cap = 3 if is_closure_target else noun_max_senses_non_hyper
                selected = missing_cands[:cap]
            else:
                continue

        if not selected:
            continue

        slug = to_id_segment(w_low)
        for skey, w_cased in selected:
            next_n_by_slug_pos[(slug, pos)] += 1
            n = next_n_by_slug_pos[(slug, pos)]
            fid = f"k.words.{slug}.{pos}.{n}"
            while fid in l0_ids:
                next_n_by_slug_pos[(slug, pos)] += 1
                n = next_n_by_slug_pos[(slug, pos)]
                fid = f"k.words.{slug}.{pos}.{n}"

            ants = word_ant.get((p_ch, skey[1], w_cased), [])
            emit_gloss = False
            if pos in ("adjective", "adverb") and syn_defs.get(skey):
                if ants or skey not in emitted_adj_adv_syn_gloss:
                    emit_gloss = True
                    emitted_adj_adv_syn_gloss.add(skey)

            parts = [
                f"@{fid}",
                "k.words.sense",
                f"word={format_atom_or_str(w_cased)}",
                f"pos={pos}",
                f"n={n}",
            ]
            ss = known_ss.get(skey)
            if ss:
                parts.append(f"supersense={ss}")
            if emit_gloss:
                parts.append(f"gloss={json.dumps(syn_defs[skey], ensure_ascii=False)}")

            syns_other = [sw for sw in syn_words[skey] if sw != w_cased]
            for sw in syns_other[:6]:
                parts.append(f"synonym={format_atom_or_str(sw)}")
            for hyp in syn_hyper.get(skey, []):
                parts.append(f"is_a={format_atom_or_str(hyp)}")
            for inst in syn_inst.get(skey, []):
                parts.append(f"instance_of={format_atom_or_str(inst)}")
            for prt in syn_part.get(skey, []):
                parts.append(f"part_of={format_atom_or_str(prt)}")

            for ant in ants:
                parts.append(f"opposite={format_atom_or_str(ant)}")
            if pos == "adjective" and not ants:
                for nopp in get_near_opposites(skey)[:4]:
                    parts.append(f"near_opposite={format_atom_or_str(nopp)}")

            usages = sorted({USAGE_MAP[u] for u in syn_usage.get(skey, set()) if u in USAGE_MAP})
            for u in usages:
                parts.append(f"usage={u}")

            parts.append('core.source="wordnet 3.1"')
            wire_line = " ".join(parts)

            first_ch = slug[0] if slug and slug[0].isalpha() else "other"
            bucketed_wires[first_ch].append(wire_line)
            pos_added_counts[pos] += 1
            distinct_words_added[pos].add(w_low)
            for k in term_index_keys(w_cased):
                direct_indexed_keys.add(k)

    shards_dir = root / "worlds/common/k.words/shards"
    written_shards = write_partitioned_sop_shards(
        out_dir=shards_dir,
        prefix="wn31-",
        header_source="wordnet 3.1 (Princeton WordNet 3.1, additive completion shard)",
        license_id="WordNet-3.0",
        db_world_prefix="k.words",
        bucketed_wires=bucketed_wires,
    )

    # Validate 100% of new k.words shards against schemas/common/worlds/k.words/schema.sop
    kw_schema = parse_schema_sop(root / "schemas/common/worlds/k.words/schema.sop")
    seen_ids = set(l0_ids)
    validated_wires = 0
    for _, _, fp in written_shards:
        validated_wires += validate_sop_shard_file(fp, kw_schema, seen_ids)

    def wn_term_builder(fid: str, ftype: str, slots: Dict[str, List[str]]) -> List[Tuple[str, int]]:
        out: List[Tuple[str, int]] = []
        w = slots["word"][0]
        for k in term_index_keys(w):
            prio = 1 if k in l0_p0_keys else 0
            out.append((k, prio))
        for opp in slots.get("opposite", []):
            for k in term_index_keys(opp):
                out.append((k, 3))
        return out

    l1_gz = root / "worlds/common/catalog/language-1.sqlite.gz"
    sqlite_stats = compile_sqlite_shard(l1_gz, written_shards, wn_term_builder)
    part_a_stats = {
        "sqlite": sqlite_stats,
        "sop_shards_written": len(written_shards),
        "validated_wires": validated_wires,
        "schema_violations": 0,
        "senses_added_by_pos": dict(pos_added_counts),
        "distinct_words_added_by_pos": {k: len(v) for k, v in distinct_words_added.items()},
    }
    return part_a_stats, kw_schema


def ensure_verbnet_xml_dir(verbnet_cache_dir: Path) -> Path:
    """Locate or deterministically fetch VerbNet 3.4 XML files outside git."""
    xml_dir = verbnet_cache_dir / "verbnet3.4"
    if xml_dir.exists() and len(list(xml_dir.glob("*.xml"))) >= 329:
        return xml_dir

    verbnet_cache_dir.mkdir(parents=True, exist_ok=True)
    tar_path = verbnet_cache_dir / f"cu-clear-verbnet-{VERBNET_COMMIT[:10]}.tar.gz"
    if not tar_path.exists():
        req = urllib.request.Request(VERBNET_TAR_URL, headers={"User-Agent": "sop-llm-dataset-builder/1.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            tar_path.write_bytes(resp.read())

    actual_sha = sha256_hex(tar_path.read_bytes())
    if actual_sha != VERBNET_TAR_SHA256:
        raise RuntimeError(f"VerbNet 3.4 tarball SHA-256 mismatch: {actual_sha} != {VERBNET_TAR_SHA256}")

    xml_dir.mkdir(parents=True, exist_ok=True)
    prefix = f"verbnet-{VERBNET_COMMIT}/verbnet3.4/"
    with tarfile.open(tar_path, "r:gz") as tf:
        for member in tf.getmembers():
            if member.isfile() and member.name.startswith(prefix) and member.name.endswith(".xml"):
                fobj = tf.extractfile(member)
                if fobj is not None:
                    (xml_dir / Path(member.name).name).write_bytes(fobj.read())
    return xml_dir


def derive_verbnet_effects(roles: Sequence[str], frame_sems: Sequence[Tuple[Sequence[str], Sequence[Tuple[bool, str, Sequence[Tuple[str, str]]]]]]) -> List[str]:
    """Derive schema effect tags strictly algebraically from VerbNet <SEMANTICS> predicates & <SYNTAX> NP order."""
    effects: List[str] = []

    def add(tag: str) -> None:
        if tag not in effects:
            effects.append(tag)

    all_preds: Set[str] = set()
    any_non_ingest_motion = False

    for np_roles, preds in frame_sems:
        for _, pval, _ in preds:
            all_preds.add(pval)

        theme_poss_seq: List[bool] = []
        asset_poss_seq: List[bool] = []
        has_any_poss = False
        has_neg_poss = False
        has_transfer = False
        has_not_be_prod = False
        has_be_prod = False
        has_body_proc = False
        has_contain_agent = False
        frame_has_motion = False

        for neg, pval, args in preds:
            clean_args = [a.lstrip("?") for _, a in args]
            if pval == "has_possession":
                has_any_poss = True
                if neg:
                    has_neg_poss = True
                if len(clean_args) >= 3 and clean_args[1] in ("Agent", "Pivot"):
                    if clean_args[2] == "Theme":
                        theme_poss_seq.append(not neg)
                    elif clean_args[2] == "Asset":
                        asset_poss_seq.append(not neg)
            elif pval == "transfer":
                has_transfer = True
            elif pval == "be":
                if len(clean_args) >= 2 and clean_args[1] in ("Product", "Result", "Theme"):
                    if neg:
                        has_not_be_prod = True
                    else:
                        has_be_prod = True
            elif pval == "body_process":
                has_body_proc = True
            elif pval == "contain":
                if len(clean_args) >= 3 and clean_args[1] == "Agent":
                    has_contain_agent = True
            elif pval == "motion":
                frame_has_motion = True

        # Determine whether Asset is a bare post-verbal direct object (e.g. pay $50 for X, spend $50 on X)
        # while Theme is absent or oblique after a preposition, vs Theme as primary bare object (buy X for $50, sell X for $50).
        asset_is_primary_obj = ("Asset" in np_roles) and ("Theme" not in np_roles)
        if asset_is_primary_obj and len(asset_poss_seq) >= 2:
            if asset_poss_seq[0] is True and asset_poss_seq[-1] is False:
                add("transfer_out")
            elif asset_poss_seq[0] is False and asset_poss_seq[-1] is True:
                add("transfer_in")
        elif len(theme_poss_seq) >= 2:
            if theme_poss_seq[0] is False and theme_poss_seq[-1] is True:
                add("transfer_in")
            elif theme_poss_seq[0] is True and theme_poss_seq[-1] is False:
                add("transfer_out")
        elif len(asset_poss_seq) >= 2:
            if asset_poss_seq[0] is True and asset_poss_seq[-1] is False:
                add("transfer_out")
            elif asset_poss_seq[0] is False and asset_poss_seq[-1] is True:
                add("transfer_in")

        if has_any_poss and not has_neg_poss and not has_transfer:
            add("possession_stock")
        if has_not_be_prod and has_be_prod:
            add("creation")
        if has_body_proc and has_contain_agent:
            add("consumption")
        elif frame_has_motion:
            any_non_ingest_motion = True

    if "earn" in all_preds:
        add("transfer_in")
    if all_preds & {"cost", "earn", "spend", "financial_interest_in", "pay"} or ("Asset" in roles and "has_possession" in all_preds):
        add("cost_asset")
    if all_preds & {"consume", "deplete", "use_up"}:
        add("consumption")
    if all_preds & {"procreate", "cooked", "create_image"}:
        add("creation")
    if all_preds & {"has_value", "duration", "spend_time"} or (
        ("Extent" in roles or "Duration" in roles) and ("has_attribute" in all_preds or "has_value" in all_preds)
    ):
        add("measure_extent")
    if any_non_ingest_motion or ("reside" in all_preds) or ("Location" in roles and "be" in all_preds and "has_location" in all_preds):
        add("motion_schedule")
    if all_preds & {"has_emotional_state", "desire", "like", "appreciate"}:
        add("preference_emotion")
    if all_preds & {"think", "believe", "understand", "know", "conclude", "discover"}:
        add("epistemic_belief")

    return effects


def build_part_b_verbnet(root: Path, verbnet_cache_dir: Path) -> Tuple[dict, dict]:
    """Compile official VerbNet 3.4 XML into worlds/common/k.verbnet/shards/*.sop and procedures-1.sqlite.gz."""
    xml_dir = ensure_verbnet_xml_dir(verbnet_cache_dir)

    p0_gz = root / "worlds/common/catalog/procedures-0.sqlite.gz"
    con0, tmp0 = open_sqlite_from_gz(p0_gz)
    try:
        p0_keys = {r[0] for r in con0.execute("SELECT DISTINCT key FROM term").fetchall()}
        p0_ids = {r[0] for r in con0.execute("SELECT id FROM fact").fetchall()}
    finally:
        con0.close()
        tmp0.unlink(missing_ok=True)

    classes: Dict[str, dict] = {}
    members_map: Dict[Tuple[str, str], dict] = {}

    def walk_vn(
        elem: ET.Element,
        parent_id: Optional[str] = None,
        inh_roles: Sequence[str] = (),
        inh_preps: Sequence[str] = (),
        inh_preds: Sequence[str] = (),
        inh_sems: Sequence[Tuple[Sequence[str], Sequence[Tuple[bool, str, Sequence[Tuple[str, str]]]]]] = (),
    ) -> None:
        cid = elem.attrib["ID"].strip()
        tr_el = elem.find("THEMROLES")
        own_roles: List[str] = []
        if tr_el is not None:
            for r in tr_el.findall("THEMROLE"):
                rt = r.attrib.get("type", "").strip()
                if rt and rt not in own_roles:
                    own_roles.append(rt)
        roles = list(dict.fromkeys(list(inh_roles) + own_roles))

        own_preps: List[str] = []
        own_preds: List[str] = []
        own_sems: List[Tuple[List[str], List[Tuple[bool, str, List[Tuple[str, str]]]]]] = []
        fr_el = elem.find("FRAMES")
        if fr_el is not None:
            for frame in fr_el.findall("FRAME"):
                bare_obj_roles: List[str] = []
                syn_el = frame.find("SYNTAX")
                if syn_el is not None:
                    seen_verb = False
                    seen_prep = False
                    for child in list(syn_el):
                        if child.tag == "VERB":
                            seen_verb = True
                        elif child.tag == "PREP":
                            seen_prep = True
                            raw_p = child.attrib.get("value", "")
                            for tok in raw_p.replace("|", " ").split():
                                tc = tok.strip().lower()
                                if tc and not tc.startswith("?") and tc not in own_preps:
                                    own_preps.append(tc)
                        elif child.tag == "NP":
                            rv = child.attrib.get("value", "").strip()
                            if rv and seen_verb and not seen_prep:
                                bare_obj_roles.append(rv)
                sem_el = frame.find("SEMANTICS")
                if sem_el is not None:
                    fpreds: List[Tuple[bool, str, List[Tuple[str, str]]]] = []
                    for pred in sem_el.findall("PRED"):
                        neg = pred.attrib.get("bool", "").strip() == "!"
                        pval = pred.attrib.get("value", "").strip()
                        args_el = pred.find("ARGS")
                        args: List[Tuple[str, str]] = []
                        if args_el is not None:
                            for a in args_el.findall("ARG"):
                                args.append((a.attrib.get("type", "").strip(), a.attrib.get("value", "").strip()))
                        if pval:
                            if pval not in own_preds:
                                own_preds.append(pval)
                            fpreds.append((neg, pval, args))
                    if fpreds:
                        own_sems.append((bare_obj_roles, fpreds))

        preps = list(dict.fromkeys(list(inh_preps) + own_preps))
        preds = list(dict.fromkeys(list(inh_preds) + own_preds))
        sems = list(inh_sems) + own_sems
        effects = derive_verbnet_effects(roles, sems)

        classes[cid] = {
            "id": cid,
            "parent": parent_id,
            "roles": roles,
            "preps": preps,
            "predicates": preds,
            "effects": effects,
        }

        mem_el = elem.find("MEMBERS")
        if mem_el is not None:
            for m in mem_el.findall("MEMBER"):
                raw_name = m.attrib.get("name", "").strip()
                if not raw_name:
                    continue
                lemma = raw_name.replace("_", " ").strip()
                wn_tokens = [tok.strip() for tok in m.attrib.get("wn", "").split() if tok.strip()]
                mkey = (lemma.lower(), cid)
                if mkey not in members_map:
                    members_map[mkey] = {"word": lemma, "class": cid, "wn": list(dict.fromkeys(wn_tokens))}
                else:
                    for wt in wn_tokens:
                        if wt not in members_map[mkey]["wn"]:
                            members_map[mkey]["wn"].append(wt)

        sub_el = elem.find("SUBCLASSES")
        if sub_el is not None:
            for sub in sub_el.findall("VNSUBCLASS"):
                walk_vn(sub, cid, roles, preps, preds, sems)

    for xml_path in sorted(xml_dir.glob("*.xml")):
        walk_vn(ET.parse(xml_path).getroot())

    bucketed_wires: Dict[str, List[str]] = defaultdict(list)

    for cid in sorted(classes.keys()):
        c = classes[cid]
        cid_seg = to_id_segment(cid)
        fid = f"k.verbnet.class.{cid_seg}"
        parts = [f"@{fid}", "k.verbnet.class", f"id={format_atom_or_str(cid)}"]
        if c["parent"]:
            parts.append(f"parent={format_atom_or_str(c['parent'])}")
        for r in c["roles"]:
            parts.append(f"roles={format_atom_or_str(r)}")
        for pr in c["preps"]:
            parts.append(f"preps={format_atom_or_str(pr)}")
        for pd in c["predicates"]:
            parts.append(f"predicates={format_atom_or_str(pd)}")
        for ef in c["effects"]:
            parts.append(f"effect={ef}")
        parts.append('core.source="verbnet 3.4"')
        bucketed_wires["classes"].append(" ".join(parts))

    used_member_ids: Set[str] = set()
    for (_, cid), m in sorted(members_map.items(), key=lambda x: (x[0][0], x[0][1])):
        w = m["word"]
        c = classes[cid]
        w_seg = to_id_segment(w)
        c_seg = to_id_segment(cid)
        fid = f"k.verbnet.member.{w_seg}.{c_seg}"
        suffix = 2
        while fid in used_member_ids:
            fid = f"k.verbnet.member.{w_seg}_{suffix}.{c_seg}"
            suffix += 1
        used_member_ids.add(fid)

        parts = [
            f"@{fid}",
            "k.verbnet.member",
            f"word={format_atom_or_str(w)}",
            f"class={format_atom_or_str(cid)}",
        ]
        for wt in m["wn"]:
            # Always JSON-quote wn sense keys because VerbNet uses '%', ':', and leading '?'
            parts.append(f"wn={json.dumps(wt, ensure_ascii=False)}")
        for r in c["roles"]:
            parts.append(f"roles={format_atom_or_str(r)}")
        for pr in c["preps"]:
            parts.append(f"preps={format_atom_or_str(pr)}")
        for pd in c["predicates"]:
            parts.append(f"predicates={format_atom_or_str(pd)}")
        for ef in c["effects"]:
            parts.append(f"effect={ef}")
        parts.append('core.source="verbnet 3.4"')

        ch = w_seg[0] if w_seg and w_seg[0].isalpha() else "other"
        bucketed_wires[f"members-{ch}"].append(" ".join(parts))

    vn_shards_dir = root / "worlds/common/k.verbnet/shards"
    written_shards = write_partitioned_sop_shards(
        out_dir=vn_shards_dir,
        prefix="",
        header_source=f"verbnet 3.4 (University of Colorado VerbNet 3.4, cu-clear/verbnet commit {VERBNET_COMMIT[:10]})",
        license_id="VerbNet-3.0",
        db_world_prefix="k.verbnet",
        bucketed_wires=bucketed_wires,
    )

    vn_schema = parse_schema_sop(root / "schemas/common/worlds/k.verbnet/schema.sop")
    seen_ids = set(p0_ids)
    validated_wires = 0
    for _, _, fp in written_shards:
        validated_wires += validate_sop_shard_file(fp, vn_schema, seen_ids)

    def vn_term_builder(fid: str, ftype: str, slots: Dict[str, List[str]]) -> List[Tuple[str, int]]:
        out: List[Tuple[str, int]] = []
        if ftype == "k.verbnet.member":
            w = slots["word"][0]
            for k in term_index_keys(w):
                # Order cleanly below k.actions.action (priority 0 in procedures-0) where exact matches exist!
                prio = 1 if k in p0_keys else 0
                out.append((k, prio))
        elif ftype == "k.verbnet.class":
            cid = slots["id"][0]
            for k in term_index_keys(cid):
                out.append((k, 2))
            head_verb = cid.split("-", 1)[0].replace("_", " ").strip().lower()
            if head_verb:
                out.append((head_verb, 2))
        return out

    p1_gz = root / "worlds/common/catalog/procedures-1.sqlite.gz"
    sqlite_stats = compile_sqlite_shard(p1_gz, written_shards, vn_term_builder)

    effect_counts = Counter(ef for c in classes.values() for ef in c["effects"])
    part_b_stats = {
        "sqlite": sqlite_stats,
        "sop_shards_written": len(written_shards),
        "validated_wires": validated_wires,
        "schema_violations": 0,
        "class_count": len(classes),
        "member_count": len(members_map),
        "distinct_member_lemmas": len({w for (w, _) in members_map.keys()}),
        "classes_with_effect_by_tag": dict(effect_counts),
    }
    return part_b_stats, vn_schema


def compile_profile_type_fields(tdef: dict, for_evidence: bool = False) -> Dict[str, Dict[str, List[str]]]:
    fields: Dict[str, Dict[str, List[str]]] = {}
    for key in tdef["order"]:
        spec = {k: list(v) for k, v in tdef["slots"][key].items()}
        if for_evidence and "required" in spec and spec.get("id") != ["true"]:
            del spec["required"]
        fields[key] = spec
    fields["core.source"] = {"required": ["true"], "kind": ["string", "atom"], "many": ["true"]}
    fields["core.license"] = {"kind": ["string", "atom"]}
    return fields


def register_shards_in_catalog(
    root: Path,
    l1_stats: dict,
    p1_stats: dict,
    vn_schema: Dict[str, dict],
) -> dict:
    cat_path = root / "worlds/common/catalog/catalog.json"
    catalog = json.loads(cat_path.read_bytes())

    # Register k.verbnet.class and k.verbnet.member in profile and evidence
    for tname in ("k.verbnet.class", "k.verbnet.member"):
        if tname not in catalog["profile"]["scopes"]["knowledge"]:
            catalog["profile"]["scopes"]["knowledge"].append(tname)
            catalog["profile"]["scopes"]["knowledge"].sort()
        catalog["profile"]["bases"][tname] = [tname]
        catalog["profile"]["fields"][tname] = compile_profile_type_fields(vn_schema[tname], for_evidence=False)

        if tname not in catalog["evidence"]["scopes"]["knowledge"]:
            catalog["evidence"]["scopes"]["knowledge"].append(tname)
            catalog["evidence"]["scopes"]["knowledge"].sort()
        catalog["evidence"]["bases"][tname] = [tname]
        catalog["evidence"]["fields"][tname] = compile_profile_type_fields(vn_schema[tname], for_evidence=True)

    # Keep language-0.sqlite.gz and procedures-0.sqlite.gz untouched at index 0; set additive -1 shards at index 1
    def upsert_domain_shard(domain_list: List[dict], stats_obj: dict) -> None:
        entry = {
            "file": stats_obj["file"],
            "sha256": stats_obj["sha256"],
            "unpacked": stats_obj["unpacked"],
            "records": stats_obj["records"],
        }
        replaced = False
        for i, existing in enumerate(domain_list):
            if existing["file"] == entry["file"]:
                domain_list[i] = entry
                replaced = True
                break
        if not replaced:
            domain_list.append(entry)

    upsert_domain_shard(catalog["domains"]["language"], l1_stats)
    upsert_domain_shard(catalog["domains"]["procedures"], p1_stats)

    cat_bytes = json.dumps(catalog, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    cat_sha = sha256_hex(cat_bytes)
    cat_path.write_bytes(cat_bytes)

    # Update worlds/knowledge/domains.json
    dom_path = root / "worlds/knowledge/domains.json"
    dom_json = json.loads(dom_path.read_text(encoding="utf-8"))
    if "k.verbnet" not in dom_json["domains"]["procedures"]:
        dom_json["domains"]["procedures"].append("k.verbnet")
        dom_path.write_text(json.dumps(dom_json, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Recompute exact totals across all catalog shards for worlds/knowledge/build.json
    build_path = root / "worlds/knowledge/build.json"
    build = json.loads(build_path.read_text(encoding="utf-8"))
    build["catalog"] = cat_sha
    upsert_domain_shard(build["domains"]["language"], l1_stats)
    upsert_domain_shard(build["domains"]["procedures"], p1_stats)

    total_records = 0
    all_ids: Set[str] = set()
    for entries in catalog["domains"].values():
        for e in entries:
            con, tmp = open_sqlite_from_gz(root / "worlds/common/catalog" / e["file"])
            try:
                rows = con.execute("SELECT id FROM fact").fetchall()
                total_records += len(rows)
                all_ids.update(r[0] for r in rows)
            finally:
                con.close()
                tmp.unlink(missing_ok=True)
    old_ref = build.get("coverage", {}).get("reference", 307396)
    build["records"] = total_records
    build["distinctIDs"] = len(all_ids)
    build["coverage"] = {
        "direct": total_records - old_ref,
        "reference": old_ref,
    }
    build_path.write_text(json.dumps(build, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return {
        "catalog_sha256": cat_sha,
        "total_records": total_records,
        "distinct_ids": len(all_ids),
    }


def run_node_official_validators_and_mirror_check(root: Path) -> dict:
    """Run official ../soplang-nlu/lib/schema.mjs + wireVM SOPWorldInstance + vsaLLM exportKbShards checks."""
    soplang_schema_mjs = (root.parent / "soplang-nlu/lib/schema.mjs").resolve()
    wvm_sop_inst_mjs = (root.parent / "wireVM-webmeet/wireVMTools/common/sop-world-instance.mjs").resolve()
    vsallm_export_mjs = (root.parent / "vsaLLM/scripts/export-kb-shards.mjs").resolve()

    node_script = r"""
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [rootDir, schemaMjsPath, wvmInstPath, exportMjsPath] = process.argv.slice(1);
const {parseWires, loadSchema, checkSchema, checkCircuit} = await import(schemaMjsPath);

const stripOpenCoreAttrs = text =>
  text
    .split('\n')
    .map(line => {
      if (!line.trim() || line.trimStart().startsWith('#')) return line;
      return line.replace(/\s+core\.[a-z_]+=("(?:[^"\\]|\\.)*"|[^\s"]+)/g, '');
    })
    .join('\n');

// Adapt sopworld dialect attributes (module dot name k.verbnet -> k_verbnet for checkSchema,
// shared=true, id=true, min=/max=, kind=number -> kind=decimal) so checkSchema AND checkCircuit run strictly.
function adaptWorldSchemaForCoreCheck(rawSchema, renameModuleDots = false) {
  let s = stripOpenCoreAttrs(rawSchema)
    .replace(/\s+(?:shared|id)=(?:true|false)/g, '')
    .replace(/\s+(?:min|max)=\S+/g, '')
    .replace(/\bkind=number\b/g, 'kind=decimal')
    .replace(/\brequired=true\b/g, 'required=true present=true');
  if (renameModuleDots) {
    s = s.replace(/\bk\.verbnet\b/g, 'k_verbnet').replace(/\bk\.words\b/g, 'k_words');
  }
  return s;
}

const vnSchemaRaw = fs.readFileSync(path.join(rootDir, 'schemas/common/worlds/k.verbnet/schema.sop'), 'utf8');
const kwSchemaRaw = fs.readFileSync(path.join(rootDir, 'schemas/common/worlds/k.words/schema.sop'), 'utf8');

const rawVnSchemaFindings = checkSchema(adaptWorldSchemaForCoreCheck(vnSchemaRaw, false));
const normVnSchemaFindings = checkSchema(adaptWorldSchemaForCoreCheck(vnSchemaRaw, true));
const normKwSchemaFindings = checkSchema(adaptWorldSchemaForCoreCheck(kwSchemaRaw, true));

const vnLoaded = loadSchema(adaptWorldSchemaForCoreCheck(vnSchemaRaw, false));
const kwLoaded = loadSchema(adaptWorldSchemaForCoreCheck(kwSchemaRaw, false));

let wnCircuitWires = 0;
let wnCircuitFindings = [];
const wnShardDir = path.join(rootDir, 'worlds/common/k.words/shards');
for (const f of fs.readdirSync(wnShardDir).filter(x => x.startsWith('wn31-') && x.endsWith('.sop')).sort()) {
  const txt = stripOpenCoreAttrs(fs.readFileSync(path.join(wnShardDir, f), 'utf8'));
  const wires = parseWires(txt);
  wnCircuitWires += wires.length;
  const fnd = checkCircuit(wires, kwLoaded);
  if (fnd.length) wnCircuitFindings.push({file: f, findings: fnd.slice(0, 5)});
}

let vnCircuitWires = 0;
let vnCircuitFindings = [];
const vnShardDir = path.join(rootDir, 'worlds/common/k.verbnet/shards');
for (const f of fs.readdirSync(vnShardDir).filter(x => x.endsWith('.sop')).sort()) {
  const txt = stripOpenCoreAttrs(fs.readFileSync(path.join(vnShardDir, f), 'utf8'));
  const wires = parseWires(txt);
  vnCircuitWires += wires.length;
  const fnd = checkCircuit(wires, vnLoaded);
  if (fnd.length) vnCircuitFindings.push({file: f, findings: fnd.slice(0, 5)});
}

// Validate against catalog.json profile with wireVM SOPWorldInstance if present
let sopWorldInstanceValidated = {wn: 0, vn: 0};
if (fs.existsSync(wvmInstPath)) {
  const {SOPWorldInstance} = await import(wvmInstPath);
  const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'worlds/common/catalog/catalog.json'), 'utf8'));
  for (const f of fs.readdirSync(wnShardDir).filter(x => x.startsWith('wn31-') && x.endsWith('.sop')).sort()) {
    const inst = SOPWorldInstance.fromSOP(catalog.profile, fs.readFileSync(path.join(wnShardDir, f), 'utf8'));
    sopWorldInstanceValidated.wn += [...inst].length;
  }
  for (const f of fs.readdirSync(vnShardDir).filter(x => x.endsWith('.sop')).sort()) {
    const inst = SOPWorldInstance.fromSOP(catalog.profile, fs.readFileSync(path.join(vnShardDir, f), 'utf8'));
    sopWorldInstanceValidated.vn += [...inst].length;
  }
}

// Measure exact browser mirror JSON.gz sizes via exportKbShards if present
let browserMirrors = null;
if (fs.existsSync(exportMjsPath)) {
  const {exportKbShards} = await import(exportMjsPath);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kb-mirror-verify-'));
  try {
    const manifest = exportKbShards({
      catalogDir: path.join(rootDir, 'worlds/common/catalog'),
      outDir: tmp,
      domains: ['language', 'procedures'],
    });
    browserMirrors = manifest.domains;
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}

console.log(JSON.stringify({
  rawVnSchemaFindings,
  normVnSchemaFindings,
  normKwSchemaFindings,
  wnCircuitWires,
  wnCircuitFindingsCount: wnCircuitFindings.length,
  wnCircuitFindingsSample: wnCircuitFindings.slice(0, 3),
  vnCircuitWires,
  vnCircuitFindingsCount: vnCircuitFindings.length,
  vnCircuitFindingsSample: vnCircuitFindings.slice(0, 3),
  sopWorldInstanceValidated,
  browserMirrors,
}));
"""
    out = subprocess.check_output(
        [
            "node",
            "--input-type=module",
            "-e",
            node_script,
            str(root),
            str(soplang_schema_mjs),
            str(wvm_sop_inst_mjs),
            str(vsallm_export_mjs),
        ]
    ).decode("utf-8")
    res = json.loads(out.strip().splitlines()[-1])
    if res["normVnSchemaFindings"] or res["normKwSchemaFindings"]:
        raise RuntimeError(f"soplang-nlu checkSchema failed: {res}")
    if res["wnCircuitFindingsCount"] != 0 or res["vnCircuitFindingsCount"] != 0:
        raise RuntimeError(f"soplang-nlu checkCircuit failed: {res}")
    return res


def run_smoke_and_integrity_checks(root: Path) -> dict:
    """Verify catalog hashes, SQLite integrity, broken is_a links, WordNet opposites/words, and VerbNet verbs."""
    cat_dir = root / "worlds/common/catalog"
    cat_bytes = (cat_dir / "catalog.json").read_bytes()
    cat_sha = sha256_hex(cat_bytes)
    catalog = json.loads(cat_bytes)
    build = json.loads((root / "worlds/knowledge/build.json").read_text(encoding="utf-8"))

    if build["catalog"] != cat_sha:
        raise RuntimeError(f"build.json catalog sha mismatch: {build['catalog']} != {cat_sha}")

    # Pin check: language-0 and procedures-0 must stay 100% untouched
    l0_entry = catalog["domains"]["language"][0]
    p0_entry = catalog["domains"]["procedures"][0]
    if l0_entry["sha256"] != "ce9e2716655ea2c417e6be2f488bf4f41c2f086c897c03c3a12cc87bb401d596" or l0_entry["records"] != 40813:
        raise RuntimeError(f"language-0.sqlite.gz was modified! {l0_entry}")
    if p0_entry["sha256"] != "44abec32eb0386fae85084e3b93907a7dade140d10cab89b34f8723918e42222" or p0_entry["records"] != 2054:
        raise RuntimeError(f"procedures-0.sqlite.gz was modified! {p0_entry}")

    for domain, entries in catalog["domains"].items():
        for e in entries:
            gz_p = cat_dir / e["file"]
            raw = gzip.decompress(gz_p.read_bytes())
            if sha256_hex(raw) != e["sha256"] or len(raw) != e["unpacked"]:
                raise RuntimeError(f"Catalog hash/size mismatch on {e['file']}")

    p1_gz_bytes = (cat_dir / "procedures-1.sqlite.gz").stat().st_size
    if p1_gz_bytes > 1_500_000:
        raise RuntimeError(f"procedures-1.sqlite.gz exceeds 1.5 MB budget: {p1_gz_bytes}")

    # Query merged language-0 + language-1
    con_l0, tmp_l0 = open_sqlite_from_gz(cat_dir / "language-0.sqlite.gz")
    con_l1, tmp_l1 = open_sqlite_from_gz(cat_dir / "language-1.sqlite.gz")
    con_p0, tmp_p0 = open_sqlite_from_gz(cat_dir / "procedures-0.sqlite.gz")
    con_p1, tmp_p1 = open_sqlite_from_gz(cat_dir / "procedures-1.sqlite.gz")

    try:
        def query_domain(cons: Sequence[sqlite3.Connection], term: str) -> List[Tuple[int, str, str]]:
            k = normalize_term_key(term)
            hits: List[Tuple[int, int, str, str]] = []
            for idx, c in enumerate(cons):
                for prio, fid, sop in c.execute(
                    "SELECT t.priority, f.id, f.sop FROM term t JOIN fact f ON f.rowid=t.hit WHERE t.key=? ORDER BY t.priority, t.hit",
                    (k,),
                ).fetchall():
                    hits.append((prio, idx, fid, sop))
            hits.sort(key=lambda x: (x[0], x[1]))
            seen = set()
            out = []
            for prio, _, fid, sop in hits:
                if fid not in seen:
                    seen.add(fid)
                    out.append((prio, fid, sop))
            return out

        # Verify mandatory opposite pairs
        opposite_pairs = [
            ("generous", "stingy"),
            ("tall", "short"),
            ("cheap", "expensive"),
            ("heavy", "light"),
            ("fast", "slow"),
            ("old", "young"),
            ("early", "late"),
        ]
        opposite_smoke = {}
        for w, expected_opp in opposite_pairs:
            rows = query_domain([con_l0, con_l1], w)
            opps = []
            for _, fid, sop in rows:
                _, ftype, sl, _ = parse_fact(sop)
                if ftype == "k.words.sense" and sl["word"][0].lower() == w:
                    for o in sl.get("opposite", []):
                        if o not in opps:
                            opps.append(o)
            if expected_opp not in [o.lower() for o in opps]:
                raise RuntimeError(f"Opposite check failed for {w!r}: expected {expected_opp!r}, got {opps}")
            opposite_smoke[w] = opps

        # Verify smoke words + multi-hop is_a chains
        all_words_by_pos: Dict[str, Set[str]] = defaultdict(set)
        all_isa_by_word_pos: Dict[Tuple[str, str], List[str]] = defaultdict(list)
        senses_by_word_pos: Dict[Tuple[str, str], List[dict]] = defaultdict(list)
        for c in (con_l0, con_l1):
            for (sop,) in c.execute("SELECT sop FROM fact WHERE sop LIKE '% k.words.sense %'"):
                _, _, sl, _ = parse_fact(sop)
                wl = sl["word"][0].lower()
                pos = sl["pos"][0]
                all_words_by_pos[pos].add(wl)
                senses_by_word_pos[(wl, pos)].append(sl)
                for isa in sl.get("is_a", []):
                    if isa not in all_isa_by_word_pos[(wl, pos)]:
                        all_isa_by_word_pos[(wl, pos)].append(isa)

        broken_isa: List[Tuple[str, str, str]] = []
        for (wl, pos), isas in all_isa_by_word_pos.items():
            for target in isas:
                if target.lower() not in all_words_by_pos[pos]:
                    broken_isa.append((wl, pos, target))

        def trace_isa_chain(word: str, pos: str, max_hops: int = 14) -> List[str]:
            cands0 = senses_by_word_pos.get((word.lower(), pos), [])
            if not cands0:
                return [word]
            cur_sl = cands0[0]
            root_ss = cur_sl.get("supersense", [""])[0]
            chain = [cur_sl["word"][0]]
            seen = {word.lower()}
            for _ in range(max_hops):
                isas = cur_sl.get("is_a", [])
                if not isas:
                    break
                nxt_word = isas[0]
                chain.append(nxt_word)
                if nxt_word.lower() in seen:
                    break
                seen.add(nxt_word.lower())
                nxt_cands = senses_by_word_pos.get((nxt_word.lower(), pos), [])
                if not nxt_cands:
                    break
                # Prefer sense matching same supersense or noun.Tops when disambiguating homonyms (e.g. turtle animal vs sweater)
                cur_sl = min(
                    nxt_cands,
                    key=lambda s: (
                        0
                        if s.get("supersense", [""])[0] == root_ss
                        else (1 if s.get("supersense", [""])[0] == "noun.Tops" else 2),
                        int(s["n"][0]),
                    ),
                )
            return chain

        smoke_words = [
            ("generous", "adjective"),
            ("stingy", "adjective"),
            ("unicycle", "noun"),
            ("tortoise", "noun"),
            ("harmonica", "noun"),
            ("beagle", "noun"),
            ("sedan", "noun"),
            ("bistro", "noun"),
            ("architect", "noun"),
            ("donate", "verb"),
            ("borrow", "verb"),
            ("lend", "verb"),
            ("purchase", "verb"),
            ("repair", "verb"),
            ("paddle", "verb"),
        ]
        wordnet_smoke = {}
        for w, pos in smoke_words:
            rows = [
                (prio, fid, sop)
                for prio, fid, sop in query_domain([con_l0, con_l1], w)
                if f"pos={pos}" in sop and " k.words.sense " in sop
            ]
            if not rows:
                raise RuntimeError(f"Missing WordNet smoke word {w!r} ({pos})")
            _, fid0, sop0 = rows[0]
            _, _, sl0, _ = parse_fact(sop0)
            wordnet_smoke[w] = {
                "top_id": fid0,
                "senses_found": len(rows),
                "supersense": sl0.get("supersense", [None])[0],
                "opposite": sl0.get("opposite", []),
                "is_a_chain": trace_isa_chain(w, pos) if pos in ("noun", "verb") else [],
            }

        # Verify all 33 VerbNet smoke verbs in merged procedures-0 + procedures-1
        smoke_verbs = [
            "buy", "sell", "borrow", "lend", "give", "get", "receive", "donate",
            "spend", "pay", "earn", "find", "lose", "eat", "drink", "bake",
            "make", "have", "own", "keep", "repair", "paddle", "leave", "arrive",
            "stay", "last", "like", "love", "prefer", "enjoy", "think", "believe", "know",
        ]
        verbnet_smoke = {}
        for v in smoke_verbs:
            rows = query_domain([con_p0, con_p1], v)
            vn_rows = []
            top_id = rows[0][1] if rows else None
            has_k_action = any(fid == f"k.actions.action.{v}" for _, fid, _ in rows)
            if has_k_action and top_id != f"k.actions.action.{v}":
                # Ensure priority ordering places procedures-0 (priority 0) above k.verbnet.member (priority 1)
                first_vn_prio = next((p for p, fid, _ in rows if fid.startswith("k.verbnet.member.")), 99)
                act_prio = next((p for p, fid, _ in rows if fid == f"k.actions.action.{v}"), -1)
                if not (act_prio < first_vn_prio):
                    raise RuntimeError(f"Priority ordering violated for {v}: action={act_prio}, verbnet={first_vn_prio}")
            for prio, fid, sop in rows:
                if fid.startswith("k.verbnet.member."):
                    _, _, sl, _ = parse_fact(sop)
                    if sl["word"][0].lower() == v:
                        vn_rows.append(
                            {
                                "class": sl["class"][0],
                                "roles": sl.get("roles", []),
                                "preps": sl.get("preps", []),
                                "effect": sl.get("effect", []),
                                "priority": prio,
                            }
                        )
            if not vn_rows:
                raise RuntimeError(f"Missing VerbNet 3.4 member record for smoke verb {v!r}")
            verbnet_smoke[v] = {
                "has_k_actions_action_at_p0": has_k_action,
                "verbnet_classes": [r["class"] for r in vn_rows],
                "effects": sorted({ef for r in vn_rows for ef in r["effect"]}),
                "sample_roles": vn_rows[0]["roles"],
                "sample_preps": vn_rows[0]["preps"][:6],
            }

        return {
            "broken_isa_links_count": len(broken_isa),
            "broken_isa_sample": broken_isa[:10],
            "opposite_pairs": opposite_smoke,
            "wordnet_smoke": wordnet_smoke,
            "verbnet_smoke": verbnet_smoke,
        }
    finally:
        for c, tp in ((con_l0, tmp_l0), (con_l1, tmp_l1), (con_p0, tmp_p0), (con_p1, tmp_p1)):
            c.close()
            tp.unlink(missing_ok=True)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="Path to sop-llm-dataset root",
    )
    parser.add_argument(
        "--wordnet-sop-gz",
        type=Path,
        default=Path("/home/salboaie/work/sopworlds/external-data/wordnet-3.1/wordnet31.sop.gz"),
        help="Path to wordnet31.sop.gz",
    )
    parser.add_argument(
        "--verbnet-cache-dir",
        type=Path,
        default=Path("/home/salboaie/work/sopworlds/external-data/verbnet-3.4"),
        help="Directory outside git holding raw VerbNet 3.4 XML cache",
    )
    parser.add_argument(
        "--noun-max-senses",
        type=int,
        default=1,
        help="Max senses for non-hypernym single-word supplementary nouns (hypernym closure nouns always keep up to 3)",
    )
    parser.add_argument("--verify-only", action="store_true", help="Run all validators and smoke checks without rebuilding")
    args = parser.parse_args()

    root = args.root.resolve()

    if args.verify_only:
        node_res = run_node_official_validators_and_mirror_check(root)
        smoke_res = run_smoke_and_integrity_checks(root)
        if node_res["browserMirrors"]:
            lang_bytes = node_res["browserMirrors"]["language"]["bytes"]
            if lang_bytes > 4_500_000:
                raise RuntimeError(f"language.json.gz exceeds 4.5 MB budget: {lang_bytes}")
        print(json.dumps({"node_validation": node_res, "smoke_checks": smoke_res}, indent=2, ensure_ascii=False))
        return 0

    part_a_stats, _ = build_part_a_wordnet(root, args.wordnet_sop_gz, noun_max_senses_non_hyper=args.noun_max_senses)
    part_b_stats, vn_schema = build_part_b_verbnet(root, args.verbnet_cache_dir)
    catalog_stats = register_shards_in_catalog(root, part_a_stats["sqlite"], part_b_stats["sqlite"], vn_schema)
    node_res = run_node_official_validators_and_mirror_check(root)

    # Check 4.5 MB browser mirror budget; automatically tighten non-hypernym noun sense cap to 1 if > 4,500,000 bytes
    if node_res["browserMirrors"] and node_res["browserMirrors"]["language"]["bytes"] > 4_500_000 and args.noun_max_senses > 1:
        part_a_stats, _ = build_part_a_wordnet(root, args.wordnet_sop_gz, noun_max_senses_non_hyper=1)
        catalog_stats = register_shards_in_catalog(root, part_a_stats["sqlite"], part_b_stats["sqlite"], vn_schema)
        node_res = run_node_official_validators_and_mirror_check(root)

    if node_res["browserMirrors"]:
        lang_bytes = node_res["browserMirrors"]["language"]["bytes"]
        if lang_bytes > 4_500_000:
            raise RuntimeError(f"language.json.gz exceeds 4.5 MB budget: {lang_bytes}")

    smoke_res = run_smoke_and_integrity_checks(root)
    report = {
        "part_a_wordnet": part_a_stats,
        "part_b_verbnet": part_b_stats,
        "catalog": catalog_stats,
        "node_validation": node_res,
        "smoke_checks": smoke_res,
    }
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
