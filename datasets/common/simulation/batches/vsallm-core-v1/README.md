# `vsallm-core-v1`

Oracle-verified & independent-ground-truth-checked multi-turn core reasoning, multi-candidate `workingMemory` reference selection, session memory, correction-confirmation, unit-conversion, mixed public-`knowledgeBase`, and justified-abstention batch for standalone `vsaLLM` (**Run A · Core** and **Run B · Dialogue**, `vsaLLM/PROPOSAL.md` §3–§6).

- **Author / Generator:** `vsaLLM/training/gen-vsallm-core-v1.mjs` (deterministic seeds `20261231` train / `20270109` validation), executed and verified **100%** through `vsaLLM`'s real 6-step cognitive loop (`Reading -> Retrieval <-> Deduction -> Decision -> Execution -> Update`) with `soplang-nlu` `syntacticChunker` (`chunker-i8.sc.gz`), `knowledgeBase`, and independent ground-truth reply + final `sessionState` verification (`0` rejected steps).
- **Splits & Row Counts (see `manifest.json`):**
  - `authored/train.jsonl`: **`2,600` conversations** (`14790` turns), SHA-256 `3ba0438307db713038e57ebc223a94cf68dad39218b7ad84646ea96baaeca3c9` (training split; concrete `@wm.c*`/`@wm.n*` handles aligned to live physical-dimension-guarded Deduction).
  - `authored/val.jsonl`: **`400` conversations** (`2226` turns), SHA-256 `a7c82798636e58318fbc7615c750f56481b61941eb24fe45218ef453bd8f9b92` (**held-out validation split for choosing candidates** — scenario-isolated entity pools + `>= 5` held-out phrasing templates per family, **`0`** sliding 5-gram overlaps with `train.jsonl`).
- **Multi-Offer Clause-Split & Polarity Repair (Astra Review 13 §2):**
  - Stratified multi-offer parity in `single_and_dual_replace_offer`: `train.jsonl` (`single_stay_replace=50, dual_stay_replace=100, triple_stay_replace=100`) and `val.jsonl` (`single_stay_replace=8, dual_stay_replace=16, triple_stay_replace=16`).
  - Whenever `>= 2` offers are open simultaneously, the target entity/city is kept **inside the same confirmation/rejection clause** (`"Yes, apply that for ..."` / `"No, keep ... as it was."`), verified so Part 0 never has to guess an entity appearing only in Part 1, with `0` reject-polarity contradictions.
- **Multi-Candidate `workingMemory` Balance (Opus Review 12 §1.2 & Astra Review 12 §1):**
  - `train.jsonl`: `pos1 = 2188`, `pos2 = 1557`, `pos3+ = 1199` (`total = 4944` `@wm.*` choices; **position #1 share = `44.3%`**, **item `>= 2` share = `55.7%`**).
  - `val.jsonl`: `pos1 = 360`, `pos2 = 224`, `pos3+ = 173` (`total = 757` `@wm.*` choices; **position #1 share = `47.6%`**, **item `>= 2` share = `52.4%`**).
- **Domain Plausibility & Leak Hygiene (Opus Review 12 §1.1, §1.3, §1.4 & Astra Review 12 §2, §3):**
  - Month-scoped stays fit strictly inside a single month (`<= 21` days total); kinship relations agree 100% with given-name gender; everyday natural English noun phrases (`"the black cord"`, `"the cedar crate"`, `0` invented two-word Capitalized-Noun+Modifier names); all **`8 / 8`** incompatible physical-dimension pairs covered; past lived stays and current occupations keep exact tense/aspect fidelity.
  - Mixed `told -> public knowledgeBase -> told` slice verifies **`0`** `@wm.n*` marks on public KB questions after told quantities.
  - Strictly **`0`** mentions of `Riga` or `Oslo`, **`0`** 5-gram overlaps with `vsaLLM/PROPOSAL.md` §4, **`0`** 5-gram overlaps between `train.jsonl` and `val.jsonl`, and **`0`** `check-batch.py` overlaps against `nlu-demo/benchmarks/webmeet/cases/**`.
- **Sources of wording:** Original everyday English phrasing authored in `gen-vsallm-core-v1.mjs`; zero evaluation cases read or paraphrased.
