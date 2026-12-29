# `reasoning-v9-188`

Oracle-verified multi-turn reasoning, KB follow-on, identity/residence separation, object-property memory, story-overrides-KB, location-rule exceptions, temporal movement stories, existential syllogisms, `kb.other` / `kb.currency`, and unanswerable abstention training conversations for the separate `reasoning` policy (`models/textVSA/weights/reasoning.zip`, `smalltalk-v10` menu with explicit `arg.none`).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-v9-188.mjs` (deterministic PRNG seed `20261228`), verified against `wireVM-webmeet/models/textVSA/weights/commonsense.json.gz` (`51,284` triples + `153` CLDR 48 currencies, `381.9 KB`) and `solveReasonQuery`.
- **Rows:** `10,897` conversations (`19,948` turns, `12,073` distinct messages, `8,186` distinct patterns) in `authored/train.jsonl` (sha256 `5632602c86b5ba59...` — see `manifest.json`).
- **Validation:** `bad_kb = 0` (every `tool.knowledge-find` + `tool.knowledge-get` tuple validated against `catalog.json`), hard quota assertions on every generator loop, zero 5-gram overlap against eligible `nlu-demo/benchmarks/webmeet/cases/` (strictly excluding `cases/context/independent/`). Verified with `wireVM-webmeet/tools/check-batch.py` against `cases/dialogue` (`0/600`, `0/308`), `cases/context/knowledge163` (`0/202`), and `cases/reasoning` (`0/316` `heldout`, `0/320` `external-public`, `0/400` `academic-verbatim`).
- **Status:** Regenerated for `reason-s14` prep (`smalltalk-v10`, Astra #1 / Opus 2c / `kbfo` plural canonicalization).

## S14 Prep Updates (29 December 2026)
- **Astra #1 (`pet_unknown_contrast`):** Replaced false `field.hobby` lookups with `act: 'no-answer', topic: 'pets', calls: []` (`200` rows, including `58` with `known.hobby` set).
- **Paired `hobby_known_contrast`:** Added `100` rows where `known.hobby` is set and asking about the visitor's hobby looks up `field.hobby`.
- **Opus 2c (`tag_question_check`):** Added `400` balanced oracle-verified tag questions (`200` TRUE / `200` FALSE, `0` `tool.reason-assert`) mapped to `tool.reason-kb` + `tool.reason-query(op=rop.check)` + `tool.reason-render(format=rout.explain)`.
- **`kb_to_reason_followon` plural canonicalization:** Turn 0 `tool.knowledge-find` keeps verbatim surface query (`ostriches`), while Turn 1/2 `tool.reason-kb`/`tool.reason-query` use canonical singular lemma (`ostrich`) matching `knowledgeFocus.term` in both `pack-talk.mjs` and live `dialog.mjs`.

## Exact Family Counts (`authored/train.jsonl`)
- `commonsense_used_for`: `320` · `commonsense_at_loc`: `320` · `commonsense_isa`: `240` · `commonsense_isa_neg`: `76`
- `comparative_transitive`: `477` · `narrative_calc`: `386`
- `either_or_scoped`: `100` · `either_or_two_person`: `140`
- `quant_isa_some`: `120` · `quant_isa_all`: `120` · `quant_isa_no`: `120` · `quant_prop_some`: `40` · `quant_prop_all`: `40` · `quant_prop_no`: `40`
- `quant_existential_syllogism`: `240`
- `category_e_property_memory`: `480` · `multiclause_and_person`: `480`
- `story_entity_override_kb`: `360` · `location_rule_with_exception`: `300` · `unanswerable_no_quantities`: `240` · `non_motion_story_negative`: `180` · `modus_ponens`: `192`
- `third_party_lookup`: `175` · `unasked_field_lookup`: `1,111` · `multi_known_lookup`: `300` · `pet_unknown_contrast`: `200` · `hobby_known_contrast`: `100`
- `tag_question_check`: `400` (`200` TRUE / `200` FALSE)
- `origin_and_residence`: `400`
- `temporal_movement_stories`: `600`
- `kb_to_reason_followon`: `800`
- `kb_single_turn_refresh`: `600`
- `kb_other`: `350`
- `kb_currency`: `250`
- `wh_object_property_memory`: `600`
