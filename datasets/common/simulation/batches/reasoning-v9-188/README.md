# `reasoning-v9-188`

Oracle-verified multi-turn reasoning, KB follow-on, identity/origin, object-property memory, story-overrides-KB, location-rule exceptions, and unanswerable abstention training conversations for the separate `reasoning` policy (`models/textVSA/weights/reasoning.zip`, `smalltalk-v9` menu).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-v9-188.mjs` (deterministic PRNG seed `20261228`), verified against `wireVM-webmeet/models/textVSA/weights/commonsense.json.gz` (`50,125` triples, sha256 `3d3a61a43f72dc1a8719daade952ca7e7438a11871c5e144160522ba83df8b72`) and `solveReasonQuery`.
- **Rows:** `7,844` conversations (`15,935` turns, `8,646` distinct messages, `6,455` distinct patterns) in `authored/train.jsonl` (sha256 `58df2b358c5089d51c681068e5e1d6a44b1674e137f16367f945330a5bbbc951`).
- **Leakage Check:** Zero 5-gram overlap against eligible `nlu-demo/benchmarks/webmeet/cases/` (strictly excluding `cases/context/independent/`). Verified with `wireVM-webmeet/tools/check-batch.py` against `cases/dialogue` and `cases/context/knowledge163` (`0` taught word for word, `0` with a taught wording).
- **Status:** Active training batch for `reason-s12` (WebMeet `6.8.187`).

## Milestone 5 / Opus #5 + Astra #5 Additions
- `modus_ponens` (`192` distinct): grammatical, oracle-verified rules (`wings->fly`, `ticket->board`, `key->enter`, `frost->icy`, `rust->brittle`, etc.).
- `multi_known_lookup` (`300`): deduplicated across `(say, known)` combinations.
- `multiclause_and_person` (`480`): solver-verified (including `openQuery` `rel.is_a`), 2–3 facts per turn, pronoun follow-ups (`he`/`she`), and 2-person queries.
- `story_entity_override_kb` (`360`): multi-fact story assertions about familiar animals (`at_loc` + `has_part`) queried via `tool.reason-query` rather than `tool.knowledge-find`.
- `location_rule_with_exception` (`300`): `rel.implies(hab, prop)` + `rel.has_prop(exc, prop, mod.neg)` + `rel.at_loc`, verified for both `exc -> no` and `mem -> yes`.
- `unanswerable_no_quantities` (`240`): unanswerable quantity/time/fact questions without prior numbers trained to abstain (`verdict: 'unknown'`, no spurious `tool.reason-calc`).
- `origin_and_residence` (`400`): `"I come from Peru."` / `"Where am I from?"` → `field.city`, with unknown-field contrasts (`field.likes`, `field.work`).
- `kb_to_reason_followon` (`800`): `500` `knowledge-find` (+ `knowledge-get`) followed by pronoun taxonomic/capability queries (`register.kf.term`), plus `300` two-entity follow-ons asking about the **earlier** entity.
- `kb_single_turn_refresh` (`201`): leak-free `knowledge.places` and `knowledge.taxonomy` single-turn lookups.
- `wh_object_property_memory` (`600`): B2/B3/B4-aligned WH material/location, subkind entailment (`gold -> metal`, `navy -> blue`), and same-leaf-place room contrast (`cellar` vs `kitchen`).
