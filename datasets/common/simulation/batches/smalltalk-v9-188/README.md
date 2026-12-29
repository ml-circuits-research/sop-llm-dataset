# `smalltalk-v9-188`

Everyday conversation, third-party role memory, current-residence statements (strictly separated from origin/birthplace), and multi-turn story-sketch training conversations for `smallTalk` (`models/textVSA/weights/smalltalk.zip`, `smalltalk-v10` menu).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-v9-188.mjs` (deterministic PRNG seed `20261228`).
- **Rows:** `3,032` conversations (`5,696` turns) in `authored/train.jsonl` (see `manifest.json`).
- **Exact Family Counts:** `third_party_memory`: `632`, `diverse_conv`: `1,200`, `origin_and_residence`: `600` (200 residence-only -> `field.city`, 200 origin/birthplace-only -> `facts: []`, 200 origin+current-residence -> current `field.city` only), `multiturn_story_sketch`: `600`.
- **Leakage Check:** Zero 5-gram overlap against eligible `nlu-demo/benchmarks/webmeet/cases/` (strictly excluding `cases/context/independent/`). Verified with `wireVM-webmeet/tools/check-batch.py` (`0/600`, `0/308`, `0/202`).
- **Status:** Active training batch for `smalltalk-p190` (Review #6 / `smalltalk-v10`).
