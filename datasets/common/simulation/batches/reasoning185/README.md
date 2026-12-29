# reasoning185: Slice-1 Clean Everyday Reasoning Training Batch

28 December 2026. Clean **Slice 1** training conversations for WebMeet `smallTalk` / reasoning (5 reasoning ops `tool.reason-assert`, `tool.reason-scope`, `tool.reason-kb`, `tool.reason-query`, `tool.reason-render`, plus assistant identity, two-party confirmation, `knowledgeFocus` anaphora, and dialogue/board safety).

**Slice 1 Scope:** Focuses cleanly on end-to-end syllogisms + cold general knowledge + dialogue/board safety before expanding to Slice 2 (probabilistic `explicit_pct`, temporal/bAbI, epistemic Sally-Anne, deontic). Old noisy Slice-2 files (`probabilistic.jsonl`, `temporal-state.jsonl`, `epistemic-belief.jsonl`, `deontic-alethic.jsonl`, etc.) were removed from `authored/`.

**Generator:** `wireVM-webmeet-reason/tools/reasoning/build-slice1.mjs` (deterministic seeded Node script, explicit everyday English allowlist only, 0 obscure WordNet/DOID words, 0 external LLM subprocesses, no evaluation cases shown to writers).

## Files (9,865 train + 1,046 dev holdout)

| File | Family | Rows |
| --- | --- | ---: |
| `authored/syllogism-deductive.jsonl` | 1–4 hop syllogisms (single & multi-turn), default+exception, open-world Unknown, direct & disjoint contradictions | 4,500 |
| `authored/cold-knowledge.jsonl` | Oracle-verified cold commonsense & unknown entities (backed by `commonsense.json.gz`) | 2,200 |
| `authored/identity-and-anaphora.jsonl` | Assistant naming/lookup, 2-party `frame-confirm`, `hasKnowledgeFocus=yes` 2-turn `it` anaphora | 1,624 |
| `authored/dialogue-board-safety.jsonl` | Personal `frame-set` contrast, meta-repair, social courtesy, `mentionsBoardNode=yes` drawing-pass guard | 1,541 |
| `fit/holdout-r185.jsonl` | Stratified development holdout across all 4 Slice-1 families (not an independent test) | 1,046 |

## Quality & Oracle Verification

- **Real-tool oracle:** Every generated row passed `syntacticChunker` (`chunker-i8.sc.gz`) + `encodeTalkTurn` + `findLiteralWire` + real `executeReasonPlan` / `solver.mjs` / concise `renderReasoning`. Drop rate: **0.06%** (14 dropped of 23637 generated).
- **Everyday vocabulary only:** Explicit allowlist of everyday count nouns, animals, plants, professions, foods, materials, vehicles, tools, adjectives, and verbs (**0** obscure WordNet/DOID words).
- **Grammar invariants:** Every `Y` in `is_a` is a concrete count noun; adjectives use `has_prop`; **0** discourse adverbs (`Roughly`, `Given`, `Suppose`, `Assume`, `Actually`, `Honestly`, `Wait`) bound as `subject`/`object`.
- **Concise replies:** `Unknown` renders strictly as `"I don’t know."`; known verdicts render as 1 crisp natural sentence with no raw bracketed source tags.
- **Disjoint leak check:** Checked against all files under `nlu-demo/benchmarks/webmeet/cases/` (including `heldout.jsonl`, `external-public.jsonl`, `academic-verbatim.jsonl`, and `cases/context/`). 2727 candidate rows skipped for overlap. **0** overlap between `authored/*.jsonl` and `fit/holdout-r185.jsonl` (grouped & deduplicated by normalized turns + initial context before splitting).
- **Status:** Slice-1 training data; `fit/holdout-r185.jsonl` is strictly disjoint internal dev holdout; `cases/reasoning/heldout.jsonl` is development material; `cases/reasoning/academic-verbatim.jsonl` (400 unmodified HuggingFace rows) is strictly independent.

- Also includes `authored/v42-knowledge.jsonl` (`11,333 → 11,332` KB rows restored from `runs/v45/v42-knowledge.jsonl` for reproducible `knowledge163` / Type E training) and `authored/slice2-solver-skills.jsonl` (`3,200` rows).
- **S16 Deterministic Scrub (`wireVM-webmeet/tools/reasoning/scrub-and-audit-talk-data.mjs`, 29 December 2026):** Repaired `2,323` multi-`knowledge-get` (`2–3` gets) rows in `authored/v42-knowledge.jsonl` to `1` canonical `tool.knowledge-get`, seeded `2–4` deterministic distractor `known` fields on `566` single-known Turn-0 user `frame-lookup` rows in `authored/identity-and-anaphora.jsonl` (`3,930 → 3,896`), removed `36` exact dev-set prompt overlaps (`34` in `identity-and-anaphora.jsonl`, `1` in `v42-knowledge.jsonl`, `1` in `dialogue-board-safety.jsonl`), and stripped spurious `dialog-say` labels from all tool turns across `authored/*.jsonl` while leaving `fit/holdout-r185.jsonl` untouched. Verified idempotent (`0` remaining defects) and `0` leaks (`0 taught word for word`) via `check-batch.py`.
- **Review #10 Turn-0 Collision Canonicalization (Astra #10 §2, 29 December 2026):** Normalized `batch.t1` → `batch.1` on `tool.knowledge-get` in `authored/v42-knowledge.jsonl`, unified `tool.reason-kb` `kbdom.general` → `kbdom.taxonomy` in `authored/cold-knowledge.jsonl`, and canonicalized `s2-id-kb_place-*` place lookups in `authored/identity-and-anaphora.jsonl` to `tool.knowledge-find` + `tool.knowledge-get` while leaving `authored/slice2-solver-skills.jsonl` untouched on disk and canonicalizing cross-batch Turn-0 call-plan collisions in `reason-s16-train.jsonl` (`0` Turn-0 collisions globally).
