# `reasoning-v9-188`

Oracle-verified multi-turn reasoning, KB follow-on, identity/residence separation, object-property memory, story-overrides-KB, location-rule exceptions, temporal movement stories, existential syllogisms, `kb.other` / `kb.currency`, and unanswerable abstention training conversations for the separate `reasoning` policy (`models/textVSA/weights/reasoning.zip`, `smalltalk-v10` menu with explicit `arg.none`).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-v9-188.mjs` (deterministic PRNG seed `20261228`), verified against `wireVM-webmeet/models/textVSA/weights/commonsense.json.gz` (`51,284` triples + `153` CLDR 48 currencies, `381.9 KB`) and `solveReasonQuery`.
- **Rows:** `14,253` conversations (`24,362` turns) in `authored/train.jsonl` (see `manifest.json`).
- **Validation:** `bad_kb = 0` (every `tool.knowledge-find` + `tool.knowledge-get` tuple validated against `catalog.json`), hard quota, Review-#9, and Astra #10 §2 assertions (`0` Turn-0 `(say, known, drawn)` call-plan collisions, `0` interrogative `frame-set`, `0` Turn-0 double same-subject `rel.at_loc`, `100%` multi-known `>= 2` seeded fields on visitor lookups), zero 5-gram overlap against eligible `nlu-demo/benchmarks/webmeet/cases/` (strictly excluding independent evaluation sets). Verified with `wireVM-webmeet/tools/check-batch.py` against all `nlu-demo/benchmarks/webmeet/cases` suites (`ok`, `0` leaks).
- **Status:** Regenerated for Review #10 (`reason-s16` Turn-0 collision elimination, Astra #10 §2).

## Review #10 Turn-0 Collision Elimination (29 December 2026)
- **Astra #10 §2 (`identity_and_kb_anaphora_refresh` & `kb_to_reason_followon`):** Unified Turn-0 factual entity introductions (`"Share facts about Bern."`, `"What is Slovakia?"`, `"Tell me about robins."`, etc.) to emit the complete `tool.knowledge-find` + `tool.knowledge-get` call plan matching `kb_single_turn_refresh` (`kb.country` for cities, `kb.capital` for countries, `kb.habitat` / `kb.eats` for animals; `dialog.mjs` sets `session.knowledgeFocus` on `find+get`), reducing Turn-0 `(say, known, drawn)` call-plan collisions from `21` to **`0`** (enforced by generator assertion).

## S16 Hygiene & Relation-Balance Updates (29 December 2026)
- **`multiclause_and_person` (`720`):** Fixed `Math.floor(mcTries / 4) % 2` inside `kind === 0` (eliminating unreachable positive branches) and replaced `kind === 2` conflicting Turn-0 double `rel.at_loc` with `rel.made_of` + `rel.has_part`.
- **`rel.has_part` & `rel.made_of` balance:** Corrected 5 `"have feathers/scales/roots/fur/wings"` specs in `tag_question_syllogism` from `rel.has_prop` to `rel.has_part`, added solver-verified `commonsense_has_part` (`320`) and `commonsense_made_of` (`85`), and expanded `wh_object_property_memory` (`600 → 750`) with `has_part` WH/yes-no questions.
- **Multi-known visitor lookup seeding (`A_visitor_memory: 300`, `unasked_field_lookup: 1,084`, `multi_known_lookup: 300`, `pet_unknown_contrast: 600`, `hobby_known_contrast: 300`):** Seeded `2–4` distractor `known` fields across all 8 visitor fields so `tool.frame-lookup` cannot rely on a single-known-field state shortcut.
- **Single-turn factual & unknown-entity routing (`kb_single_turn_refresh: 600 → 960`, `cold_knowledge_refresh: 600 → 240`):** Kept single-turn factual `"What is <Place/Animal>?"` (`tool.knowledge-find` + 1 `tool.knowledge-get`) and `240` unknown-entity lookups strictly on `tool.knowledge-find` instead of routing them to `cold_knowledge_refresh` `tool.reason-kb`.
- **Interrogative `frame-set` removal (`identity_and_kb_anaphora_refresh: 600`):** Removed `"Can I refer to you as <Name>?"` interrogative `tool.frame-set` prompts (`0` interrogative fact writes).

## S15 Prep Updates (29 December 2026)
- **`pet_unknown_contrast` (`200 → 600`):** Half 1-turn seeded across all 5 visitor fields (`name`, `work`, `city`, `hobby`, `likes`) plus multi-field mixes, half 2-turn live conversations (`act: 'no-answer', topic: 'pets', calls: []`; never `field.hobby`).
- **`hobby_known_contrast` (`100 → 300`):** Half 1-turn seeded, half 2-turn live lookups of `field.hobby` with distractor fields.
- **`tag_question_check` + `tag_question_syllogism` (`400 + 500`):** Added oracle-verified `['spider', 'is_a', 'arachnid']`, `['bee', 'is_a', 'insect']`, `['fly', 'is_a', 'insect']` to single-turn KB tag checks, plus `500` multi-sentence premise+tag-question rows (`250` TRUE / `250` FALSE/unentailed across `at_loc`, `has_prop`, `capable_of`, 1-message and 2-turn) mapping `"..., right?"` after premises to `reason-query(rop.check)` + `reason-render`.
- **`identity_and_kb_anaphora_refresh` (`600`):** `180` assistant naming (`tool.frame-set`), `120` assistant name lookup (`tool.frame-lookup`), `120` assistant name confirmation (`tool.frame-confirm`), `180` 2-turn KB pronoun follow-ons (`it`/`its`/`there` validated against `KB_VALID`).
- **`cold_knowledge_refresh` (`600`):** Balanced oracle-verified single-turn commonsense questions across `is_a`, `has_prop`, `capable_of` (`yes`, `no`, `unknown`).
- **`multiclause_and_person` (`480 → 720`):** Boosted multi-clause entity and pronoun follow-up coverage.
- **`kb_to_reason_followon` oracle update:** Updated `salmon`, `shark`, and `trout` negative capability checks from `fly` (`unknown` under current `commonsense.json.gz`) to `photosynthesize` (`no`).

## S14 Prep Updates (29 December 2026)
- **Astra #1 (`pet_unknown_contrast`):** Replaced false `field.hobby` lookups with `act: 'no-answer', topic: 'pets', calls: []` (`200` rows, including `58` with `known.hobby` set).
- **Paired `hobby_known_contrast`:** Added `100` rows where `known.hobby` is set and asking about the visitor's hobby looks up `field.hobby`.
- **Opus 2c (`tag_question_check`):** Added `400` balanced oracle-verified tag questions (`200` TRUE / `200` FALSE, `0` `tool.reason-assert`) mapped to `tool.reason-kb` + `tool.reason-query(op=rop.check)` + `tool.reason-render(format=rout.explain)`.
- **`kb_to_reason_followon` plural canonicalization:** Turn 0 `tool.knowledge-find` keeps verbatim surface query (`ostriches`), while Turn 1/2 `tool.reason-kb`/`tool.reason-query` use canonical singular lemma (`ostrich`) matching `knowledgeFocus.term` in both `pack-talk.mjs` and live `dialog.mjs`.

## Exact Family Counts (`authored/train.jsonl`)
- `commonsense_used_for`: `320` · `commonsense_at_loc`: `320` · `commonsense_has_part`: `320` · `commonsense_made_of`: `85` · `commonsense_isa`: `240` · `commonsense_isa_neg`: `76`
- `comparative_transitive`: `471` · `narrative_calc`: `386`
- `either_or_scoped`: `100` · `either_or_two_person`: `140`
- `quant_isa_some`: `120` · `quant_isa_all`: `120` · `quant_isa_no`: `120` · `quant_prop_some`: `40` · `quant_prop_all`: `40` · `quant_prop_no`: `40`
- `quant_existential_syllogism`: `240`
- `category_e_property_memory`: `480` · `multiclause_and_person`: `720`
- `story_entity_override_kb`: `360` · `location_rule_with_exception`: `300` · `unanswerable_no_quantities`: `240` · `non_motion_story_negative`: `180` · `modus_ponens`: `192`
- `third_party_lookup`: `189` · `unasked_field_lookup`: `1,064` · `multi_known_lookup`: `300` · `A_visitor_memory`: `300` · `pet_unknown_contrast`: `600` · `hobby_known_contrast`: `300`
- `tag_question_check`: `400` (`200` TRUE / `200` FALSE) · `tag_question_syllogism`: `500` (`250` TRUE / `250` FALSE/unentailed)
- `identity_and_kb_anaphora_refresh`: `600` · `cold_knowledge_refresh`: `240`
- `origin_and_residence`: `400`
- `temporal_movement_stories`: `600`
- `kb_to_reason_followon`: `800`
- `kb_single_turn_refresh`: `960`
- `kb_other`: `350`
- `kb_currency`: `250`
- `wh_object_property_memory`: `750`
