# `vsallm-core-v1`

Oracle-verified & independent-ground-truth-checked multi-turn core reasoning, multi-candidate `workingMemory` reference selection, session memory, correction-confirmation, unit-conversion, mixed public-`knowledgeBase`, and justified-abstention batch for standalone `vsaLLM` (**Run A · Core** and **Run B · Dialogue**, `vsaLLM/PROPOSAL.md` §3–§6).

- **Author / Generator:** `vsaLLM/training/gen-vsallm-core-v1.mjs` (deterministic seeds `20261231` train / `20270109` validation), executed and verified **100%** through `vsaLLM`'s real 6-step cognitive loop (`Reading -> Retrieval <-> Deduction -> Decision -> Execution -> Update`) with `soplang-nlu` `syntacticChunker` (`chunker-i8.sc.gz`), `knowledgeBase`, and independent ground-truth reply + final `sessionState` verification (`0` rejected steps).
- **Splits & Row Counts (see `manifest.json`):**
  - `authored/train.jsonl`: **`2,600` conversations** (`13530` turns), SHA-256 `32d91744695a93916e30090f983da590d66f9c147eb88ec56b374a1767ffc2fd` (training split).
  - `authored/val.jsonl`: **`400` conversations** (`2109` turns), SHA-256 `a6fcf180fbe38a6d5cb681f59d6d317ba51fcce776797d35617d84774e3bce83` (**held-out validation split for choosing candidates** — scenario-isolated entity pools + `>= 5` held-out phrasing templates per family, **`0`** sliding 5-gram overlaps with `train.jsonl`).
- **Multi-Candidate `workingMemory` Balance (Opus Review 12 §1.2 & Astra Review 12 §1):**
  - `train.jsonl`: `pos1 = 2363`, `pos2 = 1409`, `pos3+ = 1178` (`total = 4950` `@wm.*` choices; **position #1 share = `47.7%`**, **item `>= 2` share = `52.3%`**).
  - `val.jsonl`: `pos1 = 369`, `pos2 = 210`, `pos3+ = 179` (`total = 758` `@wm.*` choices; **position #1 share = `48.7%`**, **item `>= 2` share = `51.3%`**).
- **Domain Plausibility & Leak Hygiene (Opus Review 12 §1.1, §1.3, §1.4 & Astra Review 12 §2, §3):**
  - Month-scoped stays fit strictly inside a single month (`<= 21` days total); kinship relations agree 100% with given-name gender; everyday natural English noun phrases (`"the black cord"`, `"the cedar crate"`, `0` invented two-word Capitalized-Noun+Modifier names); all **`8 / 8`** incompatible physical-dimension pairs covered; past lived stays and current occupations keep exact tense/aspect fidelity.
  - Mixed `told -> public knowledgeBase -> told` slice verifies **`0`** `@wm.n*` marks on public KB questions after told quantities.
  - Strictly **`0`** mentions of `Riga` or `Oslo`, **`0`** 5-gram overlaps with `vsaLLM/PROPOSAL.md` §4, **`0`** 5-gram overlaps between `train.jsonl` and `val.jsonl`, and **`0`** `check-batch.py` overlaps against `nlu-demo/benchmarks/webmeet/cases/**`.
- **Sources of wording:** Original everyday English phrasing authored in `gen-vsallm-core-v1.mjs`; zero evaluation cases read or paraphrased.
