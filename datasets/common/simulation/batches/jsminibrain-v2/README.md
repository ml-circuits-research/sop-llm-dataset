# `jsminibrain-v2`

Oracle-verified SOPLang `js-ir` program synthesis, 1–2-wire draft-check-repair, and minimal-counterexample execution-feedback repair training batch for standalone **`jsMiniBrain`** (`jsMiniBrain.md` Revision 4, Points B & C).

- **Status:** Training split (`0` overlap with `nlu-demo/benchmarks/webmeet/cases/jsminibrain-dev`, `vsallm-dev`, `WebMeet`, and sealed `MBPP` test `IDs 11–510`; `0` `MultiPL-E` rows).
- **Generators & Verifiers (`vsaLLM` branch `exp/jsminibrain`):**
  1. `training/compile-public-datasets-to-sop.py` & `training/compile-js-ast-to-sop.mjs` (`acorn` offline AST -> `js-ir` `.sop` compiler)
  2. `training/verify-gate0-datasets.mjs` (`soplang-nlu/lib/schema.mjs` `checkSchema` & `checkCircuit` = `0` errors; `100.00%` 3-way replay equivalence across direct SOPLang wire execution `preview.mjs`, clean human-readable exported JS, and step-budgeted `__tick()` JS)
  3. `training/generate-jsminibrain-v2-corpus.mjs` (14-family compositional JS synthesis + 1–2-wire draft-check-repair trajectories)
  4. `training/replay-jsminibrain.mjs` (6-step Cognitive Architecture replayer: `Reading -> Retrieval <-> Deduction -> Decision -> Execution -> Update`; reads `authored/train.jsonl.gz` directly via `node:zlib`)

## Files & Row Counts (see `manifest.json`)

| File | Rows (Episodes) | Verified Decisions | Compressed Bytes | Uncompressed Bytes | SHA-256 |
| --- | ---: | ---: | ---: | ---: | --- |
| `authored/train.jsonl.gz` | **7,093** | **84,592** | 1,156,861 | 22,832,291 | `fd29afb6bff7db93e0cf76be51c70b91ac1838f7d26cd4c2c15b0042d13665da` |

## Episode & Licence Breakdown

- **By Episode Kind:**
  - `construction` (from-scratch synthesis + `run-checks -> submit -> STOP`): **2619**
  - `draft_check_repair` (imperfect draft fails `tool.js-run-checks` on counterexample and repairs 1–2 wires before `submit`): **3017**
  - `repair` (standalone minimal-counterexample continuation repair): **1445**
  - Whole-menu coverage (`bind_arg`, `wrap_branch`, `delete_node`, `knowledge_lookup`, `ask_ambiguity`): **12**
- **By Upstream Source & Licence (see `sources.json`):**
  - `MBPP` official train subset (`IDs 601–974` pre-split -> 300 train IDs; **CC BY 4.0**): **992** episodes (upstream prompt duplicate `mbpp-704` === sealed `mbpp-248` excluded).
  - `APPS` official train introductory callable subset (`codeparrot/apps`; **MIT**): **4836** episodes.
  - `compositional-js-v2` programmatic JS curriculum compiled via `acorn` (**MIT**): **1265** episodes.
- **Zero-Leak Verification:** `python3 wireVM-webmeet/tools/check-batch.py` returns `ok` (`0` overlaps) against `nlu-demo/benchmarks/webmeet/cases/jsminibrain-dev`, `vsallm-dev`, `reasoning`, `dialogue`, `context`, and sealed `MBPP 11–510`. Packed tensor shards stay strictly outside git in `runs/pack-jsminibrain-v2/`.
