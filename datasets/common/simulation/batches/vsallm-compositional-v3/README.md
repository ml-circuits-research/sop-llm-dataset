# `vsallm-compositional-v3`

Multi-turn oracle-verified compositional training batch for standalone `vsaLLM` (**Step 3 — Astra Opinion §1–§6 & 11-Family Compositional Coverage**), covering prepared `@wm.f*` (`wm.fact`) candidate selection, personal & booking slot updates, paired multi-offer confirmations & `corr.retract`, reusable `@v*` (`value.quantity`) 2-value & 2-species KB+calc circuits (`min`/`max`, non-commutative `sub`, reverse `@b2`-before-`@b1`), 1–4 hop kinship chains, open-world rules & quantifier deduction, temporal & size/fit transitive comparisons, `bAbI 1–3` moved objects (`before X`) & `ToMi` 1st/2nd-order multi-agent beliefs, word-described graphs (reachability & shortest-path step distance), 2D spatial chains & inverse queries, public `knowledgeBase` lookups after told persona facts (`0` `@wm.n*` marks), and `WordNet 3.1` / `ConceptNet` verbal/lexical reasoning.

- **Author / Generator:** `vsaLLM/training/gen-vsallm-compositional-v3.mjs` (deterministic seed `20261231`), verified end-to-end through `soplang-nlu` `syntacticChunker` (`chunker-i8.sc.gz`), `knowledgeBase`, `replayConversation`, and independent ground-truth assertions (`0` rejected steps, `0` `host.rejection` targets, `0` ungrounded spans).
- **Files & Row Counts (see `manifest.json`):**
  - `authored/train.jsonl`: **`3600` conversations** (`11721` turns), SHA-256 `940114010af584054bcf4e1a8df3f2cfa95dd1dc26ce26b01e4b706520bdf146` (training split).
- **11-Slice Breakdown (`>= 5` held-out phrasing templates per slice reserved strictly outside `train.jsonl`):**
  1. `prepared_wm_fact_and_persona`: **`430` conversations** (`628` distinct normalized skeletons; `5` held-out templates).
  2. `slot_and_multioffer_corrections`: **`350` conversations** (`723` distinct normalized skeletons; `5` held-out templates).
  3. `compositional_value_chaining_calc`: **`450` conversations** (`705` distinct normalized skeletons; `5` held-out templates).
  4. `kinship_chains`: **`340` conversations** (`1219` distinct normalized skeletons; `5` held-out templates).
  5. `rules_open_world_deduction`: **`340` conversations** (`1169` distinct normalized skeletons; `5` held-out templates).
  6. `time_and_size_comparisons`: **`300` conversations** (`821` distinct normalized skeletons; `5` held-out templates).
  7. `moved_objects_and_beliefs`: **`350` conversations** (`1754` distinct normalized skeletons; `5` held-out templates).
  8. `graphs_in_words`: **`300` conversations** (`961` distinct normalized skeletons; `5` held-out templates).
  9. `spatial_2d_relations`: **`300` conversations** (`882` distinct normalized skeletons; `5` held-out templates).
  10. `public_kb_after_persona`: **`240` conversations** (`361` distinct normalized skeletons; `5` held-out templates).
  11. `verbal_lexical_reasoning`: **`200` conversations** (`302` distinct normalized skeletons; `5` held-out templates).
- **`@wm.*` Position Balance, Corpus-Diet & Zero-Leak Hygiene:**
  - Batch `@wm.*` target rank distribution: `pos1Share = 0.3607 <= 0.50` (`{"pos1":1137,"pos2":641,"pos3Plus":1374,"total":3152}`).
  - Max exact normalized sentence repeat: `10 <= 10` (below the `15` packer diet cap), `0` Turn-0 collisions against `vsallm-core-v1` and `vsallm-everyday-v2`, and `0` `@wm.n*` marks on public `knowledgeBase` turns.
  - `0` sliding 5-gram overlaps and `0` `check-batch.py` overlaps against `nlu-demo/benchmarks/webmeet/cases/**` (including `vsallm-dev/**`), `eval/independent-everyday-val.jsonl`, `vsallm-core-v1/authored/val.jsonl`, `opus-review.md`, `astra-review.md`, `astra-opinion.md`, and `PROPOSAL.md`.
- **Sources of wording:** Fresh programmatic everyday English phrasing templates & public `WordNet 3.1` / `ConceptNet` ontology queries authored in `gen-vsallm-compositional-v3.mjs`; zero evaluation cases or review sentences inspected, copied, or paraphrased.
