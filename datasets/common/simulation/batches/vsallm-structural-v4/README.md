# `vsallm-structural-v4`

Multi-turn oracle-verified structural training batch for standalone `vsaLLM` (**V3 — 197-Role De-Lexicalized Template `workingMemory` & 6 Structural Phenomena**), covering multi-sentence premise turns (`2–4` declarative sentences per turn with `tool.reason-assert` per sentence), indexed entity designators (`Entity 0`, `Station 3`, `Item 4`, `Point 2`, `Unit B`, `Relay 5`, `Beacon 6`), CLUTRR-style narrative embedded NP possessive & appositive kinship (`"<X>'s <kin>, <Y>, ..."` and `"<X> and his/her <kin> <Y> ..."`), conjunctive rule deduction (`"All <adj1>, <adj2> things are <adj3>."` and `"If someone is <adj1> and <adj2> then they are <adj3>."`, both full-match `yes` and partial-match open-world `unknown`), declarative single-number rate setup turns (`tool.session-remember` ONLY — zero premature single-number self-addition — followed by multi-turn `session-recall -> reason-calc(mul) -> reason-render`), and meta-framed truth/claim queries (`"Judging strictly from those premises, state yes, no, or unknown: <S> is [not] <P>."`).

- **Author / Generator:** `vsaLLM/training/gen-vsallm-v3-aug.mjs` (deterministic seed `202612303`, `--per-slice 400`), replayed end-to-end through `soplang-nlu` `syntacticChunker` (`chunker-i8.sc.gz`), `knowledgeBase`, `replayConversation`, and symbolic ground-truth oracle checks (`0` rejected steps, `0` `host.rejection` targets).
- **Files & Row Counts (see `manifest.json`):**
  - `authored/train.jsonl`: **`2400` conversations** (`4800` turns), SHA-256 `ac989fbd2296bb63fc973811ba7fa7e542ea111ef734257be12b63c8adedd9fd` (training split).
- **6-Slice Breakdown (`400` oracle-verified conversations per slice):**
  1. `multi_sentence_assertions`: **`400` conversations** (multi-sentence taxonomic syllogisms & multi-entity object movements per turn).
  2. `indexed_entity_designators`: **`400` conversations** (alphanumeric designators `Entity 0..8`, `Station 0..8`, `Unit A..H` in word-graph reachability without measured-quantity confusion).
  3. `narrative_embedded_kinship`: **`400` conversations** (2-hop narrative kinship embedded in possessive/appositive noun phrases verified against `inferKinshipClosure`).
  4. `conjunctive_deduction_rules`: **`400` conversations** (2-antecedent conjunctive universal rules tested on both full-satisfaction `yes` and single-antecedent open-world `unknown`).
  5. `declarative_rate_story_arithmetic`: **`400` conversations** (declarative rate setup stored cleanly via `session-remember`, multiplied on Turn 2 via `@v*` `value.quantity` chaining).
  6. `framing_clause_queries`: **`400` conversations** (meta-framed positive, negated, and open-world unknown deductive queries).
- **Corpus-Diet & Zero-Leak Hygiene:**
  - Max exact normalized sentence repeat: `10 <= 10` (below the `15` packer diet cap).
  - **`0` 5-word overlaps** verified via `wireVM-webmeet/tools/check-batch.py` and exhaustive sliding 5-gram scan against `nlu-demo/benchmarks/webmeet/cases/vsallm-dev/**`, `vsaLLM/eval/independent-everyday-val.jsonl`, `nlu-demo/benchmarks/webmeet/cases/**` (`109` files, `126,910` 5-grams), `opus-review.md`, `astra-review.md`, `astra-opinion.md`, and `jsMiniBrain.md`.
- **Sources of wording:** Fresh programmatic English structural templates authored in `gen-vsallm-v3-aug.mjs` using synthetic entity/item pools disjoint from evaluation sets; zero evaluation cases or review sentences inspected, copied, or paraphrased.
