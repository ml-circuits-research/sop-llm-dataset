# `smalltalk-v9-188`

Multi-turn conversational, third-party memory, origin/residence, and story-sketch training conversations for `smallTalk` (`models/textVSA/weights/smalltalk.zip`, `smalltalk-v9` menu).

- **Author / Generator:** `wireVM-webmeet/tools/reasoning/gen-v9-188.mjs` (deterministic PRNG seed `20261228`).
- **Rows:** `2,655` conversations (`5,365` turns, `3,613` distinct messages, `2,261` distinct patterns) in `authored/train.jsonl` (sha256 `aba22a91573ea62bad522707f5323ab16cb3523afc77d5e393a18e8c75a02eb0`).
- **Leakage Check:** Zero 5-gram overlap against eligible `nlu-demo/benchmarks/webmeet/cases/` (strictly excluding `cases/context/independent/`). Verified with `wireVM-webmeet/tools/check-batch.py` against `cases/dialogue` (`0` taught word for word, `0` with a taught wording).
- **Status:** Updated in Milestone 5 (`diverse_conv` expanded, `origin_and_residence`: `200` distinct convs → `field.city`).
