#!/usr/bin/env python3
"""Deterministic, idempotent repair of public knowledge catalog shards (189).

Repairs:
1. 93 Siberian/Asian rivers filed under Europe (lon > 60) in europe.sop + 4
   matching k.geo.numbers.river.{Lena,Ob,Amur,Kolyma} rows in numbers.sop and
   places-2.sqlite.gz (keeping k.geo.river.Irtysh.europe ID to avoid colliding
   with k.geo.river.Irtysh.asia). Updates corresponding `term` rows europe->asia.
2. Removes bogus area=1666591 from k.geo.island.Illa_des_Bosc in
   islands-europe.sop and places-2.sqlite.gz.
3. Updates Denmark capital København -> Copenhagen in k.geo.country.DNK,
   k.geo.city.DNK.K_benhavn, and k.geo.derived.capital_of.K_benhavn.Denmark
   (plus flips k.geo.word.city.DNK.par.K_benhavn in europe.sop), preserving BOTH
   "københavn" and "copenhagen" in places-2.sqlite.gz `term` table and
   catalog.json["labels"], and indexes diacritic-folded + English/label aliases
   in places-2.sqlite.gz `term` table.
4. Adds data-driven scale= metadata (validated against basics-0.sqlite.gz
   k.values.scale IDs) on numeric/orderable k.kinds.relation rows in
   worlds/common/k.kinds/shards/relations-*.sop and taxonomy-0.sqlite.gz.

Updates source.digest, fact.sop, term, worlds/common/catalog/catalog.json,
and worlds/knowledge/build.json, then runs schema + semantic verifications.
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
import sys
import tempfile
import unicodedata
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

SLOT_RE = re.compile(r'([A-Za-z_][A-Za-z0-9_.]*)=("([^"\\]|\\.)*"|\S+)')
FACT_LINE_RE = re.compile(r"^@(\S+)\s+(\S+)(.*)$")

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

NUMBERS_RIVERS_TO_ASIA = {
    "k.geo.numbers.river.Lena",
    "k.geo.numbers.river.Ob",
    "k.geo.numbers.river.Amur",
    "k.geo.numbers.river.Kolyma",
}

# Data-driven mapping from k.kinds.relation (type, key) -> valid k.values.scale name.
# Every scale name is validated against basics-0.sqlite.gz before patching.
RELATION_SCALES: Dict[Tuple[str, str], str] = {
    # Geography
    ("k.geo.city", "population"): "amount",
    ("k.geo.country", "population"): "amount",
    ("k.geo.country", "area"): "size",
    ("k.geo.continent", "area_about"): "size",
    ("k.geo.desert", "area_about"): "size",
    ("k.geo.island", "area"): "size",
    ("k.geo.lake", "area_about"): "size",
    ("k.geo.sea", "area_about"): "size",
    ("k.geo.river", "length_about"): "length",
    ("k.geo.mountain", "elevation"): "height",
    # City records
    ("k.city-records.city", "population"): "amount",
    ("k.city-records.city", "elevation"): "height",
    ("k.city-records.country", "population_source"): "amount",
    ("k.city-records.country", "area_source"): "size",
    # Animals
    ("k.animals.animal", "legs"): "amount",
    ("k.animals.class", "legs"): "amount",
    # Attributes
    ("k.attributes.number", "legs"): "amount",
    ("k.attributes.number", "sides"): "amount",
    ("k.attributes.number", "size_about"): "size",
    ("k.attributes.number", "speed_about"): "speed",
    ("k.attributes.number", "weight_about"): "weight",
    ("k.attributes.range", "count"): "amount",
    ("k.attributes.thing", "wheels"): "amount",
    ("k.attributes.typical", "weight"): "weight",
    # Biographies (signed integer birth_year_source & formatted birth_year; no death_year in schema)
    ("k.biographies.person", "birth_year_source"): "age",
    ("k.biographies.person", "birth_year"): "age",
    # Body
    ("k.body.part", "amount_about"): "amount",
    ("k.body.part", "child_count"): "amount",
    ("k.body.part", "count"): "amount",
    ("k.body.part", "count_about"): "amount",
    ("k.body.part", "count_per_part"): "amount",
    ("k.body.part", "length_about"): "length",
    ("k.body.part", "temperature_about"): "temperature",
    ("k.body.part", "weight_about"): "weight",
    # Commonsense & scenes
    ("k.commonsense.thing", "usually_count"): "amount",
    ("k.scenes.has", "count"): "amount",
    # People
    ("k.people.kind", "height_about"): "height",
    ("k.people.given_name", "holders"): "amount",
    # Shapes
    ("k.shapes.shape", "corners"): "amount",
    ("k.shapes.shape", "edges"): "amount",
    ("k.shapes.shape", "faces"): "amount",
    ("k.shapes.shape", "sides"): "amount",
    # Space
    ("k.space.body", "age_years_about"): "age",
    ("k.space.body", "diameter_about"): "size",
    ("k.space.body", "distance_about"): "distance",
    ("k.space.body", "light_years_about"): "distance",
    ("k.space.body", "moons"): "amount",
    ("k.space.body", "moons_about"): "amount",
    ("k.space.body", "temperature_about"): "temperature",
    # Styles & values
    ("k.styles.filter", "brightness"): "brightness",
    ("k.styles.theme", "width"): "width",
    ("k.values.scale", "steps"): "amount",
    ("k.values.shade", "lightness"): "brightness",
    # Time
    ("k.time.cycle", "length"): "length",
    ("k.time.duration", "count"): "amount",
    ("k.time.duration", "count_about"): "amount",
    ("k.time.month", "days"): "amount",
    ("k.time.month", "leap_days"): "amount",
}


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def fold_key(s: str) -> str:
    s = s.translate(EXTRA_FOLD)
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    return s.lower().strip()


def parse_fact(sop: str) -> Tuple[Optional[str], Optional[str], Dict[str, List[str]]]:
    m = FACT_LINE_RE.match(sop.strip())
    if not m:
        return None, None, {}
    fid, ftype, rest = m.group(1), m.group(2), m.group(3)
    slots: Dict[str, List[str]] = {}
    for sm in SLOT_RE.finditer(rest):
        k, raw_v = sm.group(1), sm.group(2)
        if raw_v.startswith('"') and raw_v.endswith('"'):
            v = raw_v[1:-1].replace('\\"', '"').replace("\\\\", "\\")
        else:
            v = raw_v
        slots.setdefault(k, []).append(v)
    return fid, ftype, slots


def first_slot(slots: Dict[str, List[str]], key: str) -> Optional[str]:
    vals = slots.get(key)
    return vals[0] if vals else None


def source_db_to_fs(root: Path, db_path: str) -> Path:
    if db_path.startswith("worlds/"):
        cand = root / "worlds" / "common" / db_path[len("worlds/") :]
        if cand.exists():
            return cand
    return root / db_path


def gzip_deterministic(raw: bytes) -> bytes:
    buf = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=buf, compresslevel=9, mtime=0) as gz:
        gz.write(raw)
    return buf.getvalue()


def open_sqlite_from_gz(gz_path: Path) -> Tuple[sqlite3.Connection, Path]:
    raw = gzip.decompress(gz_path.read_bytes())
    fd, tmp_name = tempfile.mkstemp(suffix=".sqlite")
    os.write(fd, raw)
    os.close(fd)
    con = sqlite3.connect(tmp_name)
    return con, Path(tmp_name)


def dump_sqlite_to_gz(con: sqlite3.Connection, tmp_path: Path, gz_path: Path) -> Tuple[str, int, str]:
    con.commit()
    con.execute("VACUUM")
    con.commit()
    con.close()
    raw = tmp_path.read_bytes()
    unpacked_sha = sha256_hex(raw)
    unpacked_len = len(raw)
    gz_bytes = gzip_deterministic(raw)
    gz_path.write_bytes(gz_bytes)
    tmp_path.unlink(missing_ok=True)
    return unpacked_sha, unpacked_len, sha256_hex(gz_bytes)


def validate_fact_schema(sop: str, profile_fields: Dict[str, Dict[str, Dict[str, List[str]]]]) -> List[str]:
    fid, ftype, slots = parse_fact(sop)
    errors: List[str] = []
    if not fid or not ftype:
        return [f"Malformed fact line: {sop!r}"]
    schema = profile_fields.get(ftype)
    if schema is None:
        return [f"{fid}: unknown type {ftype}"]

    for slot_name, spec in schema.items():
        vals = slots.get(slot_name, [])
        if spec.get("required") == ["true"] and not vals:
            errors.append(f"{fid}: missing required slot {slot_name}")
        if spec.get("many") != ["true"] and len(vals) > 1:
            errors.append(f"{fid}: slot {slot_name} has multiple values {vals}")
        for v in vals:
            if "enum" in spec and v not in spec["enum"]:
                errors.append(f"{fid}: slot {slot_name}={v!r} not in enum {spec['enum']}")
            kinds = spec.get("kind")
            if kinds:
                if "number" in kinds or "integer" in kinds:
                    try:
                        num = float(v)
                    except ValueError:
                        if "atom" not in kinds and "string" not in kinds:
                            errors.append(f"{fid}: slot {slot_name}={v!r} is not numeric")
                        continue
                    if "integer" in kinds and "number" not in kinds and not num.is_integer():
                        errors.append(f"{fid}: slot {slot_name}={v!r} is not an integer")
                    if "min" in spec and num < float(spec["min"][0]):
                        errors.append(f"{fid}: slot {slot_name}={v!r} < min {spec['min'][0]}")
                    if "max" in spec and num > float(spec["max"][0]):
                        errors.append(f"{fid}: slot {slot_name}={v!r} > max {spec['max'][0]}")

    for slot_name in slots:
        if slot_name not in schema:
            errors.append(f"{fid}: undeclared slot {slot_name}")
    return errors


def patch_europe_river_line(line: str) -> Tuple[str, bool]:
    fid, ftype, slots = parse_fact(line)
    if ftype == "k.geo.river" and fid and fid.startswith("k.geo.river."):
        if first_slot(slots, "continent") == "Europe":
            lon_s = first_slot(slots, "lon")
            if lon_s is not None and float(lon_s) > 60.0:
                new_line = line.replace(" continent=Europe", " continent=Asia", 1)
                if new_line != line:
                    return new_line, True
    return line, False


def patch_numbers_river_line(line: str) -> Tuple[str, bool]:
    fid, ftype, slots = parse_fact(line)
    if fid in NUMBERS_RIVERS_TO_ASIA and first_slot(slots, "continent") == "Europe":
        new_line = line.replace(" continent=Europe", " continent=Asia", 1)
        if new_line != line:
            return new_line, True
    return line, False


def patch_illa_des_bosc_line(line: str) -> Tuple[str, bool]:
    fid, _, slots = parse_fact(line)
    if fid == "k.geo.island.Illa_des_Bosc" and "area" in slots:
        new_line = re.sub(r"\s+area=1666591(?=\s|$)", "", line, count=1)
        if new_line != line:
            return new_line, True
    return line, False


def patch_denmark_line(line: str) -> Tuple[str, bool]:
    fid, _, slots = parse_fact(line)
    if fid == "k.geo.country.DNK" and first_slot(slots, "capital") == "København":
        return line.replace(" capital=København", " capital=Copenhagen", 1), True
    if fid in ("k.geo.city.DNK.K_benhavn", "k.geo.derived.capital_of.K_benhavn.Denmark"):
        if first_slot(slots, "name") == "København":
            return line.replace(" name=København", " name=Copenhagen", 1), True
    if fid == "k.geo.word.city.DNK.par.K_benhavn":
        if first_slot(slots, "text") == "Copenhagen" and first_slot(slots, "means") == "København":
            new_line = line.replace(" text=Copenhagen means=København", " text=København means=Copenhagen", 1)
            if new_line != line:
                return new_line, True
    return line, False


def patch_relation_line(line: str) -> Tuple[str, bool, Optional[str]]:
    fid, ftype, slots = parse_fact(line)
    if ftype != "k.kinds.relation":
        return line, False, None
    rel_type = first_slot(slots, "type")
    rel_key = first_slot(slots, "key")
    if not rel_type or not rel_key:
        return line, False, None
    scale = RELATION_SCALES.get((rel_type, rel_key))
    if not scale:
        return line, False, None
    if "scale" in slots:
        if first_slot(slots, "scale") == scale:
            return line, False, fid
        new_line = re.sub(r"(\sscale=)\S+", rf"\1{scale}", line, count=1)
        return new_line, (new_line != line), fid
    if " found=" in line:
        new_line = line.replace(" found=", f" scale={scale} found=", 1)
        return new_line, True, fid
    raise RuntimeError(f"Unexpected k.kinds.relation format without found=: {line}")


def patch_sop_file(path: Path, line_fn) -> Tuple[int, str]:
    raw_text = path.read_text(encoding="utf-8")
    ends_nl = raw_text.endswith("\n")
    lines = raw_text.splitlines()
    changed = 0
    out: List[str] = []
    for line in lines:
        new_line, did_change = line_fn(line)
        if did_change:
            changed += 1
        out.append(new_line)
    new_text = "\n".join(out) + ("\n" if ends_nl else "")
    new_bytes = new_text.encode("utf-8")
    if changed > 0:
        path.write_bytes(new_bytes)
    return changed, sha256_hex(new_bytes)


def load_valid_scales(catalog_dir: Path) -> set[str]:
    con, tmp = open_sqlite_from_gz(catalog_dir / "basics-0.sqlite.gz")
    scales: set[str] = set()
    for (sop,) in con.execute("SELECT sop FROM fact WHERE sop LIKE '% k.values.scale %'"):
        _, _, slots = parse_fact(sop)
        nm = first_slot(slots, "name")
        if nm:
            scales.add(nm)
    con.close()
    tmp.unlink(missing_ok=True)
    return scales


def update_catalog_labels(catalog: dict) -> int:
    labels: List[List[str]] = catalog["labels"]
    src_id = "k.geo.word.city.DNK.par.K_benhavn"
    changed = 0
    new_labels: List[List[str]] = []
    seen = set()
    had_dk_entry = False
    for entry in labels:
        if entry == ["places", "copenhagen", "københavn", src_id]:
            had_dk_entry = True
            for repl in (
                ["places", "københavn", "copenhagen", src_id],
                ["places", "copenhagen", "copenhagen", src_id],
            ):
                t = tuple(repl)
                if t not in seen:
                    new_labels.append(repl)
                    seen.add(t)
            changed += 1
        else:
            t = tuple(entry)
            if t not in seen:
                new_labels.append(entry)
                seen.add(t)
    if not had_dk_entry:
        for repl in (
            ["places", "københavn", "copenhagen", src_id],
            ["places", "copenhagen", "copenhagen", src_id],
        ):
            t = tuple(repl)
            if t not in seen:
                new_labels.append(repl)
                seen.add(t)
                changed += 1
    catalog["labels"] = new_labels
    return changed


def repair_places_2(root: Path, catalog: dict, stats: dict) -> Tuple[str, int, str, List[str]]:
    p2_path = root / "worlds/common/catalog/places-2.sqlite.gz"
    con, tmp = open_sqlite_from_gz(p2_path)
    profile_fields = catalog["profile"]["fields"]
    modified_sops: List[str] = []

    # 1. Patch source .sop files
    eu_sop = root / "worlds/common/k.geo/shards/europe.sop"
    num_sop = root / "worlds/common/k.geo/shards/numbers.sop"
    isl_sop = root / "worlds/common/k.geo/shards/islands-europe.sop"
    der_sop = root / "worlds/common/k.geo/shards/derived.sop"

    def eu_line_fn(line: str) -> Tuple[str, bool]:
        l1, c1 = patch_europe_river_line(line)
        l2, c2 = patch_denmark_line(l1)
        return l2, (c1 or c2)

    eu_changed, eu_digest = patch_sop_file(eu_sop, eu_line_fn)
    num_changed, num_digest = patch_sop_file(num_sop, patch_numbers_river_line)
    isl_changed, isl_digest = patch_sop_file(isl_sop, patch_illa_des_bosc_line)
    der_changed, der_digest = patch_sop_file(der_sop, patch_denmark_line)

    stats["sop_changes"] = {
        "europe.sop": eu_changed,
        "numbers.sop": num_changed,
        "islands-europe.sop": isl_changed,
        "derived.sop": der_changed,
    }

    # Update source.digest for patched shards only when changed
    db_dirty = False
    for db_path, digest in [
        ("worlds/k.geo/shards/europe.sop", eu_digest),
        ("worlds/k.geo/shards/numbers.sop", num_digest),
        ("worlds/k.geo/shards/islands-europe.sop", isl_digest),
        ("worlds/k.geo/shards/derived.sop", der_digest),
    ]:
        cur = con.execute("UPDATE source SET digest=? WHERE path=? AND digest<>?", (digest, db_path, digest))
        if cur.rowcount > 0:
            db_dirty = True

    # 2. Patch fact rows in places-2.sqlite.gz
    river_asia_ids: List[int] = []
    numbers_asia_ids: List[int] = []
    illa_count = 0
    denmark_ids: Dict[str, int] = {}

    for rowid, fid, sop in con.execute("SELECT rowid, id, sop FROM fact ORDER BY rowid").fetchall():
        new_sop = sop
        new_sop, c_r = patch_europe_river_line(new_sop)
        new_sop, c_n = patch_numbers_river_line(new_sop)
        new_sop, c_i = patch_illa_des_bosc_line(new_sop)
        new_sop, c_d = patch_denmark_line(new_sop)

        if fid == "k.geo.river.Irtysh.europe" or c_r:
            _, _, sl = parse_fact(new_sop)
            if first_slot(sl, "continent") == "Asia" and fid.startswith("k.geo.river.") and float(first_slot(sl, "lon") or "0") > 60:
                river_asia_ids.append(rowid)
        if fid in NUMBERS_RIVERS_TO_ASIA:
            numbers_asia_ids.append(rowid)
        if fid in ("k.geo.country.DNK", "k.geo.city.DNK.K_benhavn", "k.geo.derived.capital_of.K_benhavn.Denmark"):
            denmark_ids[fid] = rowid

        if new_sop != sop:
            if c_i:
                illa_count += 1
            con.execute("UPDATE fact SET sop=? WHERE rowid=?", (new_sop, rowid))
            db_dirty = True
            modified_sops.append(new_sop)
            errs = validate_fact_schema(new_sop, profile_fields)
            if errs:
                raise RuntimeError(f"Schema validation failed after patch: {errs}")

    # 3. Update `term` table
    existing_terms = set(con.execute("SELECT key, hit, priority FROM term").fetchall())

    def add_term(key: str, hit: int, priority: int) -> int:
        k = key.lower().strip()
        if not k:
            return 0
        t = (k, hit, priority)
        if t in existing_terms:
            return 0
        con.execute("INSERT INTO term(key, hit, priority) VALUES (?, ?, ?)", t)
        existing_terms.add(t)
        return 1

    # 3a. River continent term update: europe -> asia for the 93 + 4 rows
    river_terms_updated = 0
    for rowid in sorted(set(river_asia_ids + numbers_asia_ids)):
        eur_rows = con.execute("SELECT priority FROM term WHERE hit=? AND key='europe'", (rowid,)).fetchall()
        for (prio,) in eur_rows:
            con.execute("DELETE FROM term WHERE hit=? AND key='europe' AND priority=?", (rowid, prio))
            existing_terms.discard(("europe", rowid, prio))
            add_term("asia", rowid, prio)
            river_terms_updated += 1

    # 3b. Denmark: preserve both københavn and copenhagen (and folded kobenhavn)
    dk_terms_added = 0
    for fid, rowid in sorted(denmark_ids.items()):
        prio = -1 if fid == "k.geo.country.DNK" else -2
        for alias in ("copenhagen", "københavn", "kobenhavn"):
            dk_terms_added += add_term(alias, rowid, prio)

    # 3c. Diacritic-folded aliases for all existing term entries in places-2
    folded_terms_added = 0
    for key, hit, prio in sorted(existing_terms):
        fk = fold_key(key)
        if fk and fk != key:
            folded_terms_added += add_term(fk, hit, prio)

    # 3d. Comma-suffix base aliases (e.g., "Washington, D.C." -> "washington")
    comma_terms_added = 0
    for rowid, fid, sop in con.execute(
        "SELECT rowid, id, sop FROM fact WHERE id LIKE 'k.geo.country.%' OR id LIKE 'k.geo.city.%' OR id LIKE 'k.geo.derived.capital_of.%'"
    ).fetchall():
        _, _, sl = parse_fact(sop)
        for field, prio in (("name", -2), ("capital", -1)):
            for v in sl.get(field, []):
                if "," in v:
                    base = v.split(",", 1)[0].strip()
                    if base:
                        comma_terms_added += add_term(base, rowid, prio)
                        fb = fold_key(base)
                        if fb and fb != base.lower():
                            comma_terms_added += add_term(fb, rowid, prio)

    # 3e. Country capital_source cross-record aliases (e.g., "Andorra la Vella" -> AND, "Washington" -> USA)
    fact_by_id: Dict[str, Tuple[int, str]] = {}
    geo_country_by_iso3: Dict[str, Tuple[int, str, Dict[str, List[str]]]] = {}
    for rowid, fid, sop in con.execute("SELECT rowid, id, sop FROM fact").fetchall():
        fact_by_id[fid] = (rowid, sop)
        if fid.startswith("k.geo.country."):
            _, _, sl = parse_fact(sop)
            iso3 = first_slot(sl, "code")
            if iso3:
                geo_country_by_iso3[iso3] = (rowid, fid, sl)

    capital_source_terms_added = 0
    for rowid, fid, sop in con.execute("SELECT rowid, id, sop FROM fact WHERE id LIKE 'k.city-records.country.%'").fetchall():
        _, _, sl = parse_fact(sop)
        iso3 = first_slot(sl, "iso3_source")
        cap_src = first_slot(sl, "capital_source")
        if not iso3 or not cap_src or iso3 not in geo_country_by_iso3:
            continue
        gc_rowid, _, gc_sl = geo_country_by_iso3[iso3]
        cap_key = cap_src.lower().strip()
        fcap_key = fold_key(cap_src)
        capital_source_terms_added += add_term(cap_key, gc_rowid, -1)
        if fcap_key and fcap_key != cap_key:
            capital_source_terms_added += add_term(fcap_key, gc_rowid, -1)
        # Also mirror capital_source onto k.city-records.country itself for direct lookup
        capital_source_terms_added += add_term(cap_key, rowid, 1)
        if fcap_key and fcap_key != cap_key:
            capital_source_terms_added += add_term(fcap_key, rowid, 1)
        # If it is a spelling/diacritic/punctuation match for a k.geo.country capital, mirror onto city/derived
        for gc_cap in gc_sl.get("capital", []):
            if fold_key(gc_cap) == fcap_key or fold_key(gc_cap.split(",")[0]) == fcap_key or (iso3 == "DNK" and cap_key == "copenhagen"):
                for target_fid, (t_rowid, t_sop) in fact_by_id.items():
                    if target_fid.startswith(f"k.geo.city.{iso3}.") or target_fid.startswith("k.geo.derived.capital_of."):
                        _, _, t_sl = parse_fact(t_sop)
                        if (
                            fold_key(first_slot(t_sl, "name") or "") == fold_key(gc_cap)
                            and fold_key(first_slot(t_sl, "country") or "") == fold_key(first_slot(gc_sl, "name") or "")
                        ):
                            capital_source_terms_added += add_term(cap_key, t_rowid, -2)
                            if fcap_key and fcap_key != cap_key:
                                capital_source_terms_added += add_term(fcap_key, t_rowid, -2)

    # 3f. catalog.json["labels"] places aliases (scoped to city vs country records)
    by_key: Dict[str, List[Tuple[int, str, int]]] = {}
    rowid_to_id = {r[0]: r[1] for r in con.execute("SELECT rowid, id FROM fact").fetchall()}
    for key, hit, prio in existing_terms:
        by_key.setdefault(key, []).append((hit, rowid_to_id[hit], prio))

    label_terms_added = 0
    for domain, alias, means, src_id in catalog["labels"]:
        if domain != "places":
            continue
        ak = alias.lower().strip()
        fak = fold_key(alias)
        mk = means.lower().strip()
        fmk = fold_key(means)
        targets = by_key.get(mk) or by_key.get(fmk) or []
        is_city = "city" in src_id
        is_country = "country" in src_id or src_id.startswith("k.geo.word.")
        for hit, fid, prio in targets:
            allow = False
            if is_city and fid.startswith(
                ("k.geo.city.", "k.geo.derived.capital_of.", "k.geo.country.", "k.city-records.city.", "k.city-records.country.")
            ):
                allow = True
            elif is_country and fid.startswith(
                ("k.geo.country.", "k.geo.psys2.country.", "k.geo.borders.", "k.city-records.country.")
            ):
                allow = True
            if allow:
                label_terms_added += add_term(ak, hit, prio)
                if fak and fak != ak:
                    label_terms_added += add_term(fak, hit, prio)

    # Rebuild deterministic lookup index order only if rows changed
    term_dirty = (
        river_terms_updated
        + dk_terms_added
        + folded_terms_added
        + comma_terms_added
        + capital_source_terms_added
        + label_terms_added
    ) > 0
    if term_dirty:
        all_terms = sorted(existing_terms, key=lambda t: (t[0], t[2], t[1]))
        con.execute("DROP INDEX IF EXISTS lookup")
        con.execute("DELETE FROM term")
        con.executemany("INSERT INTO term(key, hit, priority) VALUES (?, ?, ?)", all_terms)
        con.execute("CREATE INDEX lookup ON term(key,priority,hit)")
        db_dirty = True

    if db_dirty:
        unpacked_sha, unpacked_len, gz_sha = dump_sqlite_to_gz(con, tmp, p2_path)
    else:
        con.close()
        tmp.unlink(missing_ok=True)
        gz_bytes = p2_path.read_bytes()
        raw = gzip.decompress(gz_bytes)
        unpacked_sha, unpacked_len, gz_sha = sha256_hex(raw), len(raw), sha256_hex(gz_bytes)

    stats["places2"] = {
        "rivers_europe_to_asia_count": len(river_asia_ids),
        "numbers_rivers_europe_to_asia_count": len(numbers_asia_ids),
        "river_terms_europe_to_asia": river_terms_updated,
        "illa_des_bosc_area_removed": illa_count,
        "denmark_terms_added": dk_terms_added,
        "folded_terms_added": folded_terms_added,
        "comma_base_terms_added": comma_terms_added,
        "capital_source_terms_added": capital_source_terms_added,
        "label_terms_added": label_terms_added,
        "total_terms": len(existing_terms),
        "modified_fact_rows_schema_checked": len(modified_sops),
    }
    return unpacked_sha, unpacked_len, gz_sha, modified_sops


def repair_taxonomy_0(root: Path, catalog: dict, valid_scales: set[str], stats: dict) -> Tuple[str, int, str, List[str]]:
    # Validate all configured scales against basics-0.sqlite.gz
    bad_scales = sorted({s for s in RELATION_SCALES.values() if s not in valid_scales})
    if bad_scales:
        raise RuntimeError(f"Invalid k.values.scale IDs in RELATION_SCALES: {bad_scales}")

    t0_path = root / "worlds/common/catalog/taxonomy-0.sqlite.gz"
    con, tmp = open_sqlite_from_gz(t0_path)
    profile_fields = catalog["profile"]["fields"]
    modified_sops: List[str] = []

    before_scale = con.execute(
        "SELECT COUNT(*) FROM fact WHERE sop LIKE '% k.kinds.relation %' AND sop LIKE '%scale=%'"
    ).fetchone()[0]

    # Patch every relation shard on disk & update source.digest
    db_dirty = False
    rel_sources = con.execute(
        "SELECT rowid, path FROM source WHERE path LIKE 'worlds/k.kinds/shards/relations-%.sop' ORDER BY path"
    ).fetchall()
    sop_changed_files: Dict[str, int] = {}
    for src_rowid, db_path in rel_sources:
        fs_path = source_db_to_fs(root, db_path)
        if not fs_path.exists():
            continue
        raw_text = fs_path.read_text(encoding="utf-8")
        ends_nl = raw_text.endswith("\n")
        lines = raw_text.splitlines()
        out: List[str] = []
        changed = 0
        for line in lines:
            new_line, did_change, _ = patch_relation_line(line)
            if did_change:
                changed += 1
            out.append(new_line)
        new_bytes = ("\n".join(out) + ("\n" if ends_nl else "")).encode("utf-8")
        new_dig = sha256_hex(new_bytes)
        if changed > 0:
            fs_path.write_bytes(new_bytes)
            sop_changed_files[fs_path.name] = changed
        cur = con.execute("UPDATE source SET digest=? WHERE rowid=? AND digest<>?", (new_dig, src_rowid, new_dig))
        if cur.rowcount > 0:
            db_dirty = True

    # Patch fact rows in taxonomy-0.sqlite.gz
    db_changed = 0
    seen_target_ids: set[str] = set()
    for rowid, fid, sop in con.execute(
        "SELECT rowid, id, sop FROM fact WHERE sop LIKE '% k.kinds.relation %' ORDER BY rowid"
    ).fetchall():
        new_sop, did_change, matched_fid = patch_relation_line(sop)
        if matched_fid:
            seen_target_ids.add(matched_fid)
        if did_change:
            errs = validate_fact_schema(new_sop, profile_fields)
            if errs:
                raise RuntimeError(f"Schema validation failed on {fid}: {errs}")
            con.execute("UPDATE fact SET sop=? WHERE rowid=?", (new_sop, rowid))
            db_dirty = True
            modified_sops.append(new_sop)
            db_changed += 1

    after_scale = con.execute(
        "SELECT COUNT(*) FROM fact WHERE sop LIKE '% k.kinds.relation %' AND sop LIKE '%scale=%'"
    ).fetchone()[0]
    total_rels = con.execute(
        "SELECT COUNT(*) FROM fact WHERE sop LIKE '% k.kinds.relation %'"
    ).fetchone()[0]

    if db_dirty:
        unpacked_sha, unpacked_len, gz_sha = dump_sqlite_to_gz(con, tmp, t0_path)
    else:
        con.close()
        tmp.unlink(missing_ok=True)
        gz_bytes = t0_path.read_bytes()
        raw = gzip.decompress(gz_bytes)
        unpacked_sha, unpacked_len, gz_sha = sha256_hex(raw), len(raw), sha256_hex(gz_bytes)
    stats["taxonomy0"] = {
        "total_relations": total_rels,
        "scale_count_before": before_scale,
        "scale_count_after": after_scale,
        "db_rows_updated": db_changed,
        "sop_files_updated": sop_changed_files,
        "matched_target_relations": len(seen_target_ids),
        "configured_target_relations": len(RELATION_SCALES),
    }
    return unpacked_sha, unpacked_len, gz_sha, modified_sops


def update_catalog_and_build(
    root: Path,
    catalog: dict,
    updates: Dict[str, Tuple[str, int]],
) -> Tuple[str, str]:
    # updates: {"places-2.sqlite.gz": (unpacked_sha, unpacked_len), ...}
    for domain, entries in catalog["domains"].items():
        for entry in entries:
            if entry["file"] in updates:
                entry["sha256"], entry["unpacked"] = updates[entry["file"]]

    cat_bytes = json.dumps(catalog, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    cat_sha = sha256_hex(cat_bytes)
    cat_out = root / "worlds/common/catalog/catalog.json"
    cat_out.write_bytes(cat_bytes)

    build_path = root / "worlds/knowledge/build.json"
    build = json.loads(build_path.read_text(encoding="utf-8"))
    old_cat_sha = build["catalog"]
    build["catalog"] = cat_sha
    for domain, entries in build["domains"].items():
        for entry in entries:
            if entry["file"] in updates:
                entry["sha256"], entry["unpacked"] = updates[entry["file"]]
    build_path.write_text(json.dumps(build, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return old_cat_sha, cat_sha


def verify_all(root: Path) -> dict:
    report: dict = {}
    cat_path = root / "worlds/common/catalog/catalog.json"
    cat_bytes = cat_path.read_bytes()
    cat_sha = sha256_hex(cat_bytes)
    cat = json.loads(cat_bytes)
    build = json.loads((root / "worlds/knowledge/build.json").read_text(encoding="utf-8"))
    profile_fields = cat["profile"]["fields"]

    # 8. Hash & unpacked size check for all shards referenced in catalog.json & build.json
    hash_errors: List[str] = []
    if build["catalog"] != cat_sha:
        hash_errors.append(f"build.json catalog={build['catalog']} != actual={cat_sha}")
    shard_checks = {}
    for domain, entries in cat["domains"].items():
        for e in entries:
            gz_path = root / "worlds/common/catalog" / e["file"]
            raw = gzip.decompress(gz_path.read_bytes())
            h = sha256_hex(raw)
            if h != e["sha256"] or len(raw) != e["unpacked"]:
                hash_errors.append(f"{e['file']}: actual=({h}, {len(raw)}) != catalog=({e['sha256']}, {e['unpacked']})")
            if e["file"] in ("places-2.sqlite.gz", "taxonomy-0.sqlite.gz"):
                shard_checks[e["file"]] = {
                    "unpacked_sha256": h,
                    "unpacked_bytes": len(raw),
                    "gz_sha256": sha256_hex(gz_path.read_bytes()),
                    "gz_bytes": gz_path.stat().st_size,
                }
    report["hash_check"] = {"ok": len(hash_errors) == 0, "errors": hash_errors, "shards": shard_checks}

    con_p2, p2_tmp = open_sqlite_from_gz(root / "worlds/common/catalog/places-2.sqlite.gz")
    con_b0, b0_tmp = open_sqlite_from_gz(root / "worlds/common/catalog/basics-0.sqlite.gz")
    con_t0, t0_tmp = open_sqlite_from_gz(root / "worlds/common/catalog/taxonomy-0.sqlite.gz")

    try:
        # 1. source.digest + schema validity check for all modified shards
        digest_errors: List[str] = []
        for name, con in (("places-2", con_p2), ("taxonomy-0", con_t0)):
            for db_path, dig in con.execute("SELECT path, digest FROM source").fetchall():
                fp = source_db_to_fs(root, db_path)
                if fp.exists():
                    actual = sha256_hex(fp.read_bytes())
                    if actual != dig:
                        digest_errors.append(f"{name}:{db_path}: db={dig} != fs={actual}")
        schema_errors: List[str] = []
        for (sop,) in con_p2.execute(
            "SELECT sop FROM fact WHERE id LIKE 'k.geo.river.%' OR id LIKE 'k.geo.numbers.river.%' OR id='k.geo.island.Illa_des_Bosc' OR id IN ('k.geo.country.DNK','k.geo.city.DNK.K_benhavn','k.geo.derived.capital_of.K_benhavn.Denmark')"
        ).fetchall():
            schema_errors.extend(validate_fact_schema(sop, profile_fields))
        for (sop,) in con_t0.execute("SELECT sop FROM fact WHERE sop LIKE '% k.kinds.relation %' AND sop LIKE '%scale=%'").fetchall():
            schema_errors.extend(validate_fact_schema(sop, profile_fields))
        report["schema_and_digests"] = {
            "ok": not digest_errors and not schema_errors,
            "digest_errors": digest_errors,
            "schema_errors": schema_errors,
        }

        # Check zero remaining European rivers with lon > 60
        bad_rivers = []
        for fid, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.river.%' OR id LIKE 'k.geo.numbers.river.%'").fetchall():
            _, _, sl = parse_fact(sop)
            if first_slot(sl, "continent") == "Europe":
                lon = first_slot(sl, "lon")
                if lon is not None and float(lon) > 60:
                    bad_rivers.append(fid)
                if fid in NUMBERS_RIVERS_TO_ASIA:
                    bad_rivers.append(fid)

        # 2. Top 5 European capitals by population
        eu_caps = set()
        for _, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.country.%'").fetchall():
            _, _, sl = parse_fact(sop)
            if first_slot(sl, "continent") == "Europe":
                co = first_slot(sl, "name")
                for cap in sl.get("capital", []):
                    eu_caps.add((co, cap))
        cap_pops = []
        for fid, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.city.%'").fetchall():
            _, _, sl = parse_fact(sop)
            nm, co, pop = first_slot(sl, "name"), first_slot(sl, "country"), first_slot(sl, "population")
            if (co, nm) in eu_caps and pop:
                cap_pops.append((int(float(pop)), nm, co))
        top5_caps = [nm for _, nm, _ in sorted(cap_pops, reverse=True)[:5]]
        report["top5_european_capitals"] = {
            "ok": top5_caps == ["Moscow", "Paris", "London", "Madrid", "Berlin"],
            "rows": [{"name": nm, "country": co, "population": p} for p, nm, co in sorted(cap_pops, reverse=True)[:5]],
        }

        # 3. Top 5 European rivers by length
        eu_rivers = []
        for fid, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.numbers.river.%'").fetchall():
            _, _, sl = parse_fact(sop)
            if first_slot(sl, "continent") == "Europe" and first_slot(sl, "length_about"):
                eu_rivers.append((float(first_slot(sl, "length_about")), first_slot(sl, "name"), fid))
        top5_riv_names = [nm for _, nm, _ in sorted(eu_rivers, reverse=True)[:5]]
        forbidden_riv = {"Lena", "Ob", "Amur", "Kolyma"}
        report["top5_european_rivers"] = {
            "ok": not bad_rivers and not (set(top5_riv_names) & forbidden_riv),
            "remaining_europe_lon_gt_60_or_numbers": bad_rivers,
            "rows": [{"name": nm, "length_about": l, "id": fid} for l, nm, fid in sorted(eu_rivers, reverse=True)[:5]],
        }

        # 4. Top 5 world islands by area
        islands = []
        for fid, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.island.%'").fetchall():
            _, _, sl = parse_fact(sop)
            if first_slot(sl, "area"):
                islands.append((float(first_slot(sl, "area")), first_slot(sl, "name"), fid))
        top5_isl = [nm for _, nm, _ in sorted(islands, reverse=True)[:5]]
        report["top5_world_islands"] = {
            "ok": top5_isl == ["Greenland", "New Guinea", "Borneo", "Madagascar", "Baffin Island"],
            "rows": [{"name": nm, "area": a, "id": fid} for a, nm, fid in sorted(islands, reverse=True)[:5]],
        }

        # 5. Denmark capital = Copenhagen, searchable by Denmark, Copenhagen, København
        dnk_sop = con_p2.execute("SELECT sop FROM fact WHERE id='k.geo.country.DNK'").fetchone()[0]
        _, _, dnk_sl = parse_fact(dnk_sop)
        dnk_cap = first_slot(dnk_sl, "capital")
        search_hits = {}
        for q in ("denmark", "copenhagen", "københavn", "kobenhavn", "reykjavik", "brasilia", "chisinau", "asuncion", "andorra la vella", "washington", "pretoria"):
            rows = con_p2.execute(
                "SELECT f.id, t.priority FROM term t JOIN fact f ON t.hit=f.rowid WHERE t.key=? ORDER BY t.priority, f.id",
                (q,),
            ).fetchall()
            search_hits[q] = len(rows)
        dnk_ok = (
            dnk_cap == "Copenhagen"
            and search_hits["denmark"] > 0
            and search_hits["copenhagen"] >= 3
            and search_hits["københavn"] >= 3
            and all(search_hits[k] > 0 for k in search_hits)
        )
        # Also confirm catalog.json["labels"] contains both københavn and copenhagen
        dk_labels = [e for e in cat["labels"] if e[0] == "places" and e[1] in ("københavn", "copenhagen")]
        report["denmark_and_aliases"] = {
            "ok": dnk_ok and len(dk_labels) == 2,
            "capital": dnk_cap,
            "labels": dk_labels,
            "term_hit_counts": search_hits,
        }

        # 6. Unified country join check across all 4 places-2 country record types + basics-0 currency
        currencies = set()
        for (sop,) in con_b0.execute("SELECT sop FROM fact WHERE sop LIKE '% k.units.currency %'").fetchall():
            _, _, sl = parse_fact(sop)
            c = first_slot(sl, "code")
            if c:
                currencies.add(c)
        geo_c = {first_slot(parse_fact(sop)[2], "code"): parse_fact(sop)[2] for _, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.country.%'")}
        psys_c = {fid.split(".")[-1]: parse_fact(sop)[2] for fid, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.psys2.country.%'")}
        cr_c = {}
        for _, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.city-records.country.%'"):
            sl = parse_fact(sop)[2]
            iso3 = first_slot(sl, "iso3_source")
            if iso3:
                cr_c[iso3] = sl
        bord_c = {fid.split(".")[-1]: parse_fact(sop)[2] for fid, sop in con_p2.execute("SELECT id, sop FROM fact WHERE id LIKE 'k.geo.borders.%'")}
        j_cr = sum(1 for k in geo_c if k in cr_c)
        j_psys = sum(1 for k in geo_c if k in cr_c and first_slot(cr_c[k], "country_code") in psys_c)
        j_bord = sum(1 for k in geo_c if k in bord_c)
        j_curr = sum(1 for k in geo_c if k in cr_c and first_slot(cr_c[k], "currency_code_source") in currencies)
        report["country_join"] = {
            "ok": len(geo_c) == 238 and j_cr == 231 and j_psys == 231 and j_bord == 233 and j_curr == 230,
            "k_geo_country": len(geo_c),
            "k_geo_psys2_country": len(psys_c),
            "k_city_records_country": len(cr_c),
            "k_geo_borders": len(bord_c),
            "basics0_currencies": len(currencies),
            "joined_geo_to_city_records": j_cr,
            "joined_geo_to_psys2": j_psys,
            "joined_geo_to_borders": j_bord,
            "joined_geo_to_basics0_currency": j_curr,
        }

        # 7. Scale coverage and valid scale ID check
        valid_scales = {first_slot(parse_fact(sop)[2], "name") for (sop,) in con_b0.execute("SELECT sop FROM fact WHERE sop LIKE '% k.values.scale %'")}
        total_rels = con_t0.execute("SELECT COUNT(*) FROM fact WHERE sop LIKE '% k.kinds.relation %'").fetchone()[0]
        scale_rows = con_t0.execute("SELECT id, sop FROM fact WHERE sop LIKE '% k.kinds.relation %' AND sop LIKE '%scale=%'").fetchall()
        invalid_scales = []
        by_scale: Dict[str, int] = {}
        for fid, sop in scale_rows:
            sc = first_slot(parse_fact(sop)[2], "scale")
            if sc not in valid_scales:
                invalid_scales.append((fid, sc))
            by_scale[sc or ""] = by_scale.get(sc or "", 0) + 1
        report["relation_scales"] = {
            "ok": not invalid_scales and len(scale_rows) > 12,
            "total_relations": total_rels,
            "with_scale": len(scale_rows),
            "invalid_scales": invalid_scales,
            "by_scale": dict(sorted(by_scale.items())),
        }
    finally:
        for con, tp in ((con_p2, p2_tmp), (con_b0, b0_tmp), (con_t0, t0_tmp)):
            con.close()
            tp.unlink(missing_ok=True)

    report["all_ok"] = all(v["ok"] for k, v in report.items() if isinstance(v, dict) and "ok" in v)
    return report


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent, help="sop-llm-dataset root/worktree")
    parser.add_argument("--base-catalog", type=Path, default=None, help="Baseline catalog.json if worlds/common/catalog/catalog.json does not yet exist")
    parser.add_argument("--verify-only", action="store_true", help="Only run verification checks")
    args = parser.parse_args()

    root = args.root.resolve()
    cat_out = root / "worlds/common/catalog/catalog.json"

    if args.verify_only:
        report = verify_all(root)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["all_ok"] else 1

    if args.base_catalog is not None:
        base_cat_path = args.base_catalog
    elif cat_out.exists():
        base_cat_path = cat_out
    else:
        # Read-only fallback to sibling wireVM-webmeet dist catalog.json
        base_cat_path = root.parent.parent / "wireVM-webmeet/dist/build/knowledge/catalog.json"
        if not base_cat_path.exists():
            base_cat_path = root.parent / "wireVM-webmeet/dist/build/knowledge/catalog.json"
    if not base_cat_path.exists():
        raise FileNotFoundError(f"Could not locate baseline catalog.json (tried {base_cat_path})")

    old_cat_bytes = base_cat_path.read_bytes()
    old_cat_sha = sha256_hex(old_cat_bytes)
    catalog = json.loads(old_cat_bytes)
    valid_scales = load_valid_scales(root / "worlds/common/catalog")

    stats: dict = {
        "old_catalog_sha256": old_cat_sha,
        "labels_updated": update_catalog_labels(catalog),
    }

    p2_sha, p2_len, p2_gz_sha, _ = repair_places_2(root, catalog, stats)
    t0_sha, t0_len, t0_gz_sha, _ = repair_taxonomy_0(root, catalog, valid_scales, stats)

    old_build_cat_sha, new_cat_sha = update_catalog_and_build(
        root,
        catalog,
        {
            "places-2.sqlite.gz": (p2_sha, p2_len),
            "taxonomy-0.sqlite.gz": (t0_sha, t0_len),
        },
    )
    stats["old_build_catalog_sha256"] = old_build_cat_sha
    stats["new_catalog_sha256"] = new_cat_sha
    stats["updated_shards"] = {
        "places-2.sqlite.gz": {"unpacked_sha256": p2_sha, "unpacked": p2_len, "gz_sha256": p2_gz_sha},
        "taxonomy-0.sqlite.gz": {"unpacked_sha256": t0_sha, "unpacked": t0_len, "gz_sha256": t0_gz_sha},
    }

    report = verify_all(root)
    print(json.dumps({"stats": stats, "verify": report}, indent=2, ensure_ascii=False))
    return 0 if report["all_ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
