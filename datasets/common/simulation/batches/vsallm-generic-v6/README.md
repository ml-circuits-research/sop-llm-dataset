# `vsallm-generic-v6`

Clean public-`train` and sourced SOPLang `knowledgeBase` multi-turn training & validation batch for standalone `vsaLLM` (**V5 Track 1 — Review #15, Review #16 & Review #17**).

- **Generator:** `vsaLLM/training/gen-vsallm-generic-v6.mjs` + `vsaLLM/training/v6-catalog-and-oracles.mjs` (seed `202612306`, zero hardcoded open-class word lists, zero reads of `nlu-demo/benchmarks/webmeet/cases/`).
- **Files & Hashes (`manifest.json`):**
  - `authored/train.jsonl`: **`8000` conversations** (`20766` turns), SHA-256 `92f04e430cbebf4b5bf0499497a5c4fa5326b3c7aaf58c107568c9cd8843d6d0`
  - `authored/val.jsonl`: **`800` conversations** (disjoint whole-conversation validation split, `0` 5-word overlap with `train.jsonl`), SHA-256 `781f0ec085ce9ebe0f854ba8f1bf858d4aa0d2e2021a70bd5b20b396610fb654`
  - `sources.json`: exact SHA-256 hashes & licenses for `DSTC8 SGD train/`, `GoEmotions train.tsv`, `WordNet 3.1`, `VerbNet 3.4`, and `GeoNames/Wikidata` SOPLang catalog shards (`0` BATS, `0` Google analogy, `0` SAT analogies, `0` BIG-bench).

## Per-Family Post-Filter Counts (`train.jsonl` / `val.jsonl`)

| Family | `train` Convs | `train` Turns | `val` Convs | Independent Oracle |
| --- | ---: | ---: | ---: | --- |
| `spatial_2d_coord_oracle` | `1200` | `3296` | `120` | 6-realization non-unit 2D coordinate delta cone check |
| `everyday_setup_verbnet_and_farewell_contrasts` | `2000` | `4940` | `200` | `SGD train` slot check, VerbNet 3.4 recall & farewell guard |
| `graphs_8mode_open_closed_and_weights` | `1600` | `4650` | `160` | Standalone adjacency / BFS / Dijkstra / degree matrix |
| `multiturn_deductive_comparative_kinship_vp` | `1200` | `3048` | `120` | `2^N` truth-model enumeration, strict poset & lineage tree |
| `multiturn_story_arithmetic_verified` | `1000` | `2734` | `100` | Exact `BigInt` per-owner ledger & `mod 720` clock arithmetic |
| `explicit_kb_domains_cycles_and_ellipsis` | `1000` | `2098` | `100` | Live `knowledgeBase` record & focus-expiry verification |
| **Total** | **`8000`** | **`20766`** | **`800`** | **100% live executor + `runCognitiveTurn` verified** |

## Verification & Hygiene Summary
- **Metamorphic entity & premise-order swaps (`Astra §5.5`):** `6297` tested, `5988` passed, `309` inconsistent candidates dropped before acceptance.
- **`3+`-premise single-message deductive/comparative/spatial/graph turns (`Review #17`):** `1166` conversations.
- **Negative farewell contrasts vs true explicit farewells:** `400` negative contrasts (`0` `act.farewell`) vs `0` explicit-particle end-of-conversation farewells.
- **`@wm.*` target rank distribution:** `pos1 = 1467`, `pos2+ = 1482` (`pos1Share = 0.4975`).
- **`check-batch.py` across `vsallm-dev`, `reasoning`, `dialogue`, `context`:** `vsallm-dev=ok (exit 0), reasoning=ok (exit 0), dialogue=ok (exit 0), context=ok (exit 0)`.
