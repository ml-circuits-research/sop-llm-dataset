# Encyclopedic Knowledge World (`k.encyclopedia`)

Additive, provenance-bearing encyclopedic entities and periodic table elements that extend `knowledge.places`, `knowledge.biography`, and `knowledge.general` without modifying any curated shard (`places-0..2`, `biography-0`, `general-0`, `basics-0`, `taxonomy-0`, `language-0..1`, `procedures-0..1`).

## Sources & Licenses

1. **NCBI PubChem Periodic Table of Elements (`2026-12-10`)**
   - License: **Public Domain** (U.S. Government work, 17 U.S.C. 105)
   - Coverage: All **118 chemical elements** (`k.encyclopedia.element`), 1-to-1 text shard in `shards/elements.sop`.
   - Catalog shard: `worlds/common/catalog/general-1.sqlite.gz` (all 118 elements + 59,882 entities; overflow 118 entities in `general-2.sqlite.gz`).
   - Term priority: primary `name` at priority `1`; chemical `symbol` at priority `3` (so single-letter symbols never override common words).

2. **YAGO 4.6.0 (`full-sop-sqlite-v3`)**
   - License: **CC-BY-4.0** (YAGO team, Telecom Paris)
   - Coverage: **180,000** English-labeled encyclopedic entities (`k.encyclopedia.entity`), balanced **60,000 per domain** (`biography`, `places`, `general`).
   - Selection rule: strictly objective `(siteLinks DESC, factCount DESC, id ASC)` among entities with `siteLinks >= 6`, `>= 2` structured factual predicates, and a clean English Latin label. Zero evaluation case sets were read during selection or construction.
   - Catalog shards: `places-3.sqlite.gz`, `biography-1.sqlite.gz`, `general-1.sqlite.gz` + `general-2.sqlite.gz` (each well under 40 MB compressed).
   - Term priority: primary `name` (and diacritic-folded form) at priority `2` (strictly below curated priority `-2 / -1 / 0 / 1` shards); cleaned English `alt_name` aliases and stripped parenthetical titles at priority `3`.

## Schema & Verification

- Schema: `schemas/common/worlds/k.encyclopedia/schema.sop` (`closed=true`).
- Rebuilt deterministically by `tools/build-kb-encyclopedia.py`.
- Validated with `soplang-nlu/lib/schema.mjs` (`checkSchema`, `loadSchema`, `checkCircuit`) with `0` errors. Explicit sopworld dialect adaptations are recorded in `manifest.json`.
