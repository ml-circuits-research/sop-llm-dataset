#!/usr/bin/env python3
"""Programmatic exact + 5-gram leak check against ALL .jsonl/.jsonl.gz files under cases/.
NEVER prints any evaluation text. Prints only counts and (optionally) filters out colliding rows.

Usage:
  python3 leak-check.py --in RAW_DIR --cases CASES_DIR [--out FILTERED_DIR] [--names NAMES_JSONL]
"""
import argparse, gzip, json, re, sys
from pathlib import Path

WORD_RE = re.compile(r"[a-z0-9]+(?:'[a-z0-9]+)?")
PLACEHOLDER_RE = re.compile(r"\{[A-H]\}")

def load_jsonl(path: Path):
    opener = gzip.open if path.suffix == ".gz" else open
    rows = []
    with opener(path, "rt", encoding="utf-8", errors="ignore") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    rows.append(json.loads(line))
                except json.JSONDecodeError:
                    pass
    return rows

def norm_text(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip().lower()

def tokens(s: str):
    return WORD_RE.findall(s.lower())

def ngrams(toks, n=5):
    if len(toks) < n:
        return ()
    return tuple(tuple(toks[i:i+n]) for i in range(len(toks) - n + 1))

def extract_turn_texts(obj):
    out = []
    if not isinstance(obj, dict):
        return out
    if "turns" in obj and isinstance(obj["turns"], list):
        for t in obj["turns"]:
            if isinstance(t, str):
                out.append(t)
            elif isinstance(t, dict):
                s = t.get("say") or t.get("text") or ""
                if s:
                    out.append(s)
            elif isinstance(t, list):
                s = "".join(seg.get("text", "") if isinstance(seg, dict) else str(seg) for seg in t)
                if s:
                    out.append(s)
    elif "say" in obj and isinstance(obj["say"], str):
        out.append(obj["say"])
    elif "text" in obj and isinstance(obj["text"], str):
        out.append(obj["text"])
    return out

def blank_names(text: str, node_names):
    t = PLACEHOLDER_RE.sub("_", text)
    for name in sorted(node_names, key=len, reverse=True):
        if name and len(name) >= 2:
            t = re.sub(re.escape(name), "_", t, flags=re.I)
    return norm_text(t)

def case_node_names(obj):
    names = set()
    if not isinstance(obj, dict):
        return names
    if isinstance(obj.get("nodes"), list):
        names.update(str(x) for x in obj["nodes"] if x)
    b = obj.get("board")
    if isinstance(b, dict) and isinstance(b.get("nodes"), list):
        names.update(str(x) for x in b["nodes"] if x)
    return names

def build_eval_index(cases_dir: Path):
    exact_raw = set()
    exact_blank = set()
    grams_raw = set()
    grams_blank = set()
    eval_files = 0
    eval_texts = 0
    for p in sorted(cases_dir.rglob("*.jsonl*")):
        rel_parts = p.relative_to(cases_dir).parts
        if "independent" in rel_parts:
            continue
        if not (p.name.endswith(".jsonl") or p.name.endswith(".jsonl.gz")):
            continue
        eval_files += 1
        for obj in load_jsonl(p):
            nn = case_node_names(obj)
            for txt in extract_turn_texts(obj):
                nt = norm_text(txt)
                if not nt:
                    continue
                eval_texts += 1
                exact_raw.add(nt)
                bt = blank_names(txt, nn)
                if bt:
                    exact_blank.add(bt)
                toks = tokens(PLACEHOLDER_RE.sub(" ", txt))
                for g in ngrams(toks, 5):
                    grams_raw.add(g)
                btoks = tokens(re.sub(r"_", " ", bt))
                for g in ngrams(btoks, 5):
                    grams_blank.add(g)
    return eval_files, eval_texts, exact_raw, exact_blank, grams_raw, grams_blank

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--in", dest="in_dir", required=True)
    ap.add_argument("--cases", required=True)
    ap.add_argument("--out", dest="out_dir", default="")
    args = ap.parse_args()

    in_dir = Path(args.in_dir)
    cases_dir = Path(args.cases)
    out_dir = Path(args.out_dir) if args.out_dir else None

    eval_files, eval_texts, exact_raw, exact_blank, grams_raw, grams_blank = build_eval_index(cases_dir)

    if out_dir:
        out_dir.mkdir(parents=True, exist_ok=True)

    stats = {
        "eval_files": eval_files,
        "eval_texts": eval_texts,
        "exact_hits": 0,
        "fivegram_hits": 0,
        "rows_in": 0,
        "rows_kept": 0,
        "rows_dropped": 0,
        "files": {},
    }

    for p in sorted(in_dir.glob("*.jsonl")):
        rows = load_jsonl(p)
        kept = []
        f_exact = 0
        f_gram = 0
        for r in rows:
            stats["rows_in"] += 1
            hit_exact = False
            hit_gram = False
            for txt in extract_turn_texts(r):
                nt = norm_text(txt)
                bt = norm_text(PLACEHOLDER_RE.sub("_", txt))
                if nt in exact_raw or bt in exact_blank:
                    hit_exact = True
                # Check raw tokens (without {A} placeholders) & blanked tokens
                for g in ngrams(tokens(PLACEHOLDER_RE.sub(" ", txt)), 5):
                    if g in grams_raw or g in grams_blank:
                        hit_gram = True
                        break
                if not hit_gram:
                    for g in ngrams(tokens(re.sub(r"_", " ", bt)), 5):
                        if g in grams_raw or g in grams_blank:
                            hit_gram = True
                            break
            if hit_exact:
                f_exact += 1
                stats["exact_hits"] += 1
            if hit_gram:
                f_gram += 1
                stats["fivegram_hits"] += 1
            if hit_exact or hit_gram:
                stats["rows_dropped"] += 1
            else:
                kept.append(r)
                stats["rows_kept"] += 1
        stats["files"][p.name] = {
            "in": len(rows),
            "kept": len(kept),
            "exact_hits": f_exact,
            "fivegram_hits": f_gram,
        }
        if out_dir:
            with (out_dir / p.name).open("w", encoding="utf-8") as out:
                for r in kept:
                    out.write(json.dumps(r, ensure_ascii=False) + "\n")

    print(json.dumps(stats, indent=2))
    if not out_dir and (stats["exact_hits"] > 0 or stats["fivegram_hits"] > 0):
        sys.exit(1)

if __name__ == "__main__":
    main()
