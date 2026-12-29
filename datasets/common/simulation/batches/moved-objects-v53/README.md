# `moved-objects-v53`

Oracle-verified Review #11 training batch addressing the moved-object regression in `reason-s16` (Opus #11 §3) and unanswerable unknown-property abstentions (Astra #11 §7) for the `reasoning` `smallBrain` (`models/textVSA/weights/reasoning.zip`, `smalltalk-v10` menu).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-moved-objects-v53.mjs` (deterministic PRNG seed `20261229`), executed and verified **100%** against `wireVMTools/misc/reasoning/solver.mjs` (`solveReasonQuery`, `applyReasonAssert`), `wireVMTools/misc/reasoning/explain.mjs` (`renderReasoning`), `models/textVSA/smalltalk.mjs` (`executeReasonPlan`, `dialogSayContract`), `models/textVSA/weights/commonsense.json.gz`, and `tools/simulation/starts162/pack-talk.mjs --turn-invariant true --per-sentence` (`0` dropped rows).
- **Rows:** `2,400` conversations in `authored/train.jsonl` (see `manifest.json`).
- **Sources of wording:** Original everyday household, office, and garden English phrasing templates authored directly in `gen-moved-objects-v53.mjs` (`36` movement templates across `16` everyday action verbs, `14` initial-placement templates, `8` distractor-persistence templates, `36` current/prior/start question templates, and `42` unknown-property abstention templates). Zero evaluation cases read, shown, or paraphrased.
- **Validation & Leak Hygiene:**
  - `0` 5-gram overlaps against `runs/v51/probe-review6.mjs`, `opus-review.md`, `astra-review.md`, internal holdouts (`smalltalk181/fit/holdout.jsonl.gz`, `reasoning185/fit/holdout-r185.jsonl`), and eligible development cases.
  - `0` Turn-0 `(say, known, drawn)` collisions; max exact sentence repeat across the entire batch is `2`.
  - Verified with `python3 wireVM-webmeet/tools/check-batch.py` against `nlu-demo/benchmarks/webmeet/cases/reasoning`, `cases/dialogue`, `cases/context`, and root `cases` (`ok`, `0` leaks).
- **Status:** Ready for `reason-s17` rebalanced corpus (`tools/reasoning/build-reason-s17-corpus.mjs`).

## Composition (`2,400` Conversations)

1. **`temporal_movement_stories` (`1,800` conversations):**
   - **Hop depth:** `600` 1-hop, `600` 2-hop, and `600` 3-hop object movements across `48` everyday household/office/garden objects and `40` rooms/places.
   - **Verbs (`36` templates across all `16` everyday movement verbs):** *move, bring, carry, take, put, leave, pack, hand, shift, relocate, drop off, wheel, slide, toss, store, place* (present and past narrative tenses).
   - **Distractor objects that stayed put:** `900` stories (`50%`) include a second everyday object placed in another room that stays put while the target object moves (`150` stories query the unmoved distractor object directly; `750` query the moved object in the presence of the distractor).
   - **Turn layout & questions:** Balanced `50%` single-message stories (verified for `100%` per-sentence splitting) and `50%` multi-turn dialogues (`2–6` turns), covering `"Where is X right now?"` (`rop.temporal` + `rel.at_loc`), `"Where did X start?"` / `"Where was X before?"` / `"Where was X right before the <dest>?"` (`rop.temporal` + `rel.before`), two-question `"Where is X now?"` → `"Where was X before?"` follow-ups, and Yes/No current & prior location checks.
2. **`C_unanswerable` unknown-property abstentions (`600` conversations, Astra #11 §7):**
   - `100` conversations each across `6` everyday unrecorded-attribute categories (`500` single-turn across empty and multi-known visitor states + `100` two-turn follow-ups after a mundane `rel.at_loc` premise), all verified to have `verdict === 'unknown'` in `commonsense` and mapped cleanly to `act.no-answer` (`calls: []`) rather than nearest-entity `tool.knowledge-get`:
     - `unknown_weight_dimension` (`100`): unrecorded weight/mass/thickness of arbitrary stones, pebbles, planks, twigs, cushions.
     - `unknown_visual_attribute` (`100`): colour, pattern, or brand of an unmentioned neighbour's or passerby's bicycle, umbrella, curtain, mailbox.
     - `unknown_noncommercial_price` (`100`): retail price or fee of clouds, breezes, shadows, puddles, sunbeams, raindrops.
     - `unknown_natural_serial` (`100`): serial number, barcode, or licence plate of trees, wildflowers, squirrels, seashells.
     - `unknown_stranger_detail` (`100`): exact birthday, shoe size, middle name, or phone number of an unnamed stranger or commuter.
     - `unknown_closed_measurement` (`100`): exact temperature, humidity, or speck/scratch count inside a closed drawer, trunk, mailbox, or pocket.
