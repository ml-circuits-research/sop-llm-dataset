# `reasoning-v9-188`

Oracle-verified multi-turn reasoning, KB follow-on, identity/residence separation, object-property memory, story-overrides-KB, location-rule exceptions, temporal movement stories, existential syllogisms, `kb.other` / `kb.currency`, and unanswerable abstention training conversations for the separate `reasoning` policy (`models/textVSA/weights/reasoning.zip`, `smalltalk-v10` menu with explicit `arg.none`).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-v9-188.mjs` (deterministic PRNG seed `20261228`), verified against `wireVM-webmeet/models/textVSA/weights/commonsense.json.gz` (`51,284` triples + `153` CLDR 48 currencies, `381.9 KB`) and `solveReasonQuery`.
- **Rows:** `10,340` conversations (`19,416` turns, `11,720` distinct messages, `7,923` distinct patterns) in `authored/train.jsonl` (sha256 `cfafbb6a22d6c10e...` — see `manifest.json`).
- **Validation:** `bad_kb = 0` (every `tool.knowledge-find` + `tool.knowledge-get` tuple validated against `catalog.json`), hard quota assertions on every generator loop, zero 5-gram overlap against eligible `nlu-demo/benchmarks/webmeet/cases/` (strictly excluding `cases/context/independent/`). Verified with `wireVM-webmeet/tools/check-batch.py` against `cases/dialogue` (`0/600`, `0/308`) and `cases/context/knowledge163` (`0/202`).
- **Status:** Active training batch for `reason-s13` (Review #6 / `smalltalk-v10`).

## Exact Family Counts (`authored/train.jsonl`)
- `commonsense_used_for`: `320` · `commonsense_at_loc`: `320` · `commonsense_isa`: `240` · `commonsense_isa_neg`: `76`
- `comparative_transitive`: `468` (40% single-message) · `narrative_calc`: `395`
- `either_or_scoped`: `100` · `either_or_two_person`: `140` (~33% single-message)
- `quant_isa_some`: `120` · `quant_isa_all`: `120` · `quant_isa_no`: `120` · `quant_prop_some`: `40` · `quant_prop_all`: `40` · `quant_prop_no`: `40` (~33% single-message)
- `quant_existential_syllogism`: `240` (67% single-message, `"Some A are B. All B are C. Are some/all A C?"`)
- `category_e_property_memory`: `480` · `multiclause_and_person`: `480` (rotated by `mcTries`, 8+ non-eval pronoun wordings, ~33% single-message, solver-verified)
- `story_entity_override_kb`: `360` · `location_rule_with_exception`: `300` · `unanswerable_no_quantities`: `240` · `non_motion_story_negative`: `180` · `modus_ponens`: `192`
- `third_party_lookup`: `182` · `unasked_field_lookup`: `1,097` · `multi_known_lookup`: `300` · `pet_unknown_contrast`: `150`
- `origin_and_residence`: `400` (current residence strictly separated from origin/birthplace; origin alone leaves `field.city` unset)
- `temporal_movement_stories`: `600` (`rop.temporal`, 1–5 moves, 50% single-message, 60% transitive person-carries-object)
- `kb_to_reason_followon`: `800` (`500` `knowledge.general` + surface plural nouns + `300` two-entity earlier-subject)
- `kb_single_turn_refresh`: `600` (`knowledge.general` for animals, `direction.value` for `kb.population`/`kb.legs`/`kb.habitat`/`kb.sound`/`kb.baby`)
- `kb_other`: `350` (off-schema attributes -> honest `"I know X, but I don’t have that on record about it."`)
- `kb_currency`: `250` (CLDR 48 `direction.out` + `direction.in`)
- `wh_object_property_memory`: `600`
