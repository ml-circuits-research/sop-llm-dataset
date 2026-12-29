# `vsallm-core-v1`

Oracle-verified multi-turn core reasoning, session memory, correction-confirmation, unit-conversion, and justified-abstention training batch for standalone `vsaLLM` (**Run A · Core** and **Run B · Dialogue**, `vsaLLM/PROPOSAL.md` §3–§6).

- **Author / Generator:** `vsaLLM/training/gen-vsallm-core-v1.mjs` (deterministic Mulberry32 PRNG seed `20261230`), executed and verified **100%** (`2,400 / 2,400` conversations, `0` dropped) through `vsaLLM`'s real 6-step cognitive loop (`Reading -> Retrieval <-> Deduction -> Decision -> Execution -> Update`) with `soplang-nlu` `syntacticChunker` (`chunker-i8.sc.gz`) and `knowledgeBase`.
- **Rows:** `2,400` multi-turn conversations (`9294` turns, `10164` message parts, `22818` decision steps) in `authored/train.jsonl` across **67 everyday domains** (see `manifest.json`).
- **Phrasing Diversity:** Every slice contains **`>= 20` distinct de-lexicalized phrasing patterns** (`min = 69`, `total = 2242` distinct conversation phrasing skeletons across the 8 slices).
- **Sources of wording:** Original everyday English phrasing templates authored directly in `gen-vsallm-core-v1.mjs` across travel stays, parcels, hiking trails, recipes, cables, garden beds, paint tins, workouts, luggage, bridges, soups, lectures, fabrics, harvests, cycling, aquariums, rehearsals, cheeses, planks, podcasts, third-party relatives/colleagues, personal schedules/departures, physical unit conversions, and unobserved personal objects. Zero evaluation cases read, shown, or paraphrased.
- **Validation & Leak Hygiene:**
  - Strictly **`0`** mentions of `Riga` or `Oslo`, and **`0`** 5-gram overlaps with `vsaLLM/PROPOSAL.md` §4.
  - Strictly **`0`** 5-gram or exact-utterance overlaps with `nlu-demo/benchmarks/webmeet/cases/{reasoning,dialogue,context}` or internal sealed holdouts (`reasoning185/fit/holdout-r185.jsonl`, `smalltalk181/fit/holdout.jsonl.gz`).
  - `0` Turn-0 utterance collisions across all `2,400` conversations.
  - Verified with `python3 wireVM-webmeet/tools/check-batch.py` against `nlu-demo/benchmarks/webmeet/cases/reasoning`, `cases/dialogue`, `cases/context`, and root `cases` (`ok`, `0` taught word-for-word leaks).
- **Status:** Active core batch for `vsaLLM` Run A · Core and Run B · Dialogue.

## Composition (`2,400` Conversations across `67` Domains)

1. **`paired_stay_swap_confirm_abstain` (`500` 5-turn conversations, `500` distinct phrasing patterns):**
   - Paired stay duration statements across `64` non-Riga/non-Oslo destinations (`nights`, `days`, `weeks`, prose & digit numbers, full & ellipsized second units) -> comparative follow-up (`@wm.c1`, `longer` / `shorter`) -> reversal/swap correction request -> `tool.session-offer-correction(corr.swap_recent)` -> balanced 50/50 multi-part `"Yes. ...?"` (`250`) and `"No. ...?"` (`250`) confirmation + comparative question -> unsupported subjective assessment abstention (`@wm.n1`).
2. **`paired_quantity_correction_abstain` (`450` 5-turn conversations across `24` everyday domains, `450` distinct phrasing patterns):**
   - Paired measurements across mass, length, volume, and duration -> comparative follow-up (`@wm.c1`) -> `250` swap confirmation flows (`125` accept / `125` reject) + `200` direct value updates (`"Actually X measured Y"` -> recomputed `@wm.c1`) -> unsupported subjective property abstention (`"Which one was tastier?"`, `"Which trail had better scenery?"`, `@wm.n1`).
3. **`single_fact_replace_offer` (`250` 3-turn conversations, `244` distinct phrasing patterns):**
   - Single-slot `tool.session-offer-correction(corr.replace)` -> balanced `"Yes."` / `"No."` `tool.session-apply-correction` + immediate `tool.session-recall`.
4. **`third_party_people` (`350` conversations, `300` distinct phrasing patterns):**
   - Named third-party relatives, neighbours, mentors, and colleagues (`occupations`, `cities`, `hobbies`), covering both inline 2-sentence `"My aunt Clara is a pharmacist. What is Clara's job?"` (`35`) and 4–5 turn remember -> recall -> update -> recall -> unstated-age abstention flows (`315`).
5. **`scheduled_events_and_departures` (`300` 5-turn conversations, `300` distinct phrasing patterns):**
   - Personal appointments and departures (`"The dentist is on Thursday."`, `"My train leaves at seven."`, flights, ferries, lessons, workshops) with a second distractor schedule item, recall, reschedule update, and updated recall.
6. **`unit_conversion_comparison` (`300` conversations across length, mass, duration, and volume, `254` distinct phrasing patterns):**
   - `180` two-turn session-memory unit-converting `@wm.c1` comparisons (`km/meters`, `meters/cm`, `kg/grams`, `weeks/days`, `hours/minutes`, `liters/ml`, `liters/cups`) + `120` direct `tool.reason-calc` unit-converting comparisons and sums.
7. **`incompatible_unit_refusal` (`125` 2-turn conversations, `125` distinct phrasing patterns):**
   - Cross-scale measurements (`hours` vs `kilograms`, `liters` vs `kilometers`, `grams` vs `minutes`, `meters` vs `gallons`, `days` vs `liters`, `miles` vs `pounds`) refusing invalid cross-scale comparison via `@wm.n1` (`incompatible-units`).
8. **`unanswerable_property_abstention` (`125` conversations, `69` distinct phrasing patterns):**
   - Single-turn and 2-turn questions about unobserved private attributes (contents of closed pockets, drawers, envelopes, satchels, briefcases, lockers) abstaining cleanly via `act.no-answer`.
