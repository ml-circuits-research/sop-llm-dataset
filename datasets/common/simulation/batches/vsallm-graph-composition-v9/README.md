# Matched graph conversations for vsaLLM

Training material only. Astra authored the deterministic generator in `vsaLLM/training/gen-graph-composition.mjs` on 31 December 2026. It uses invented names, fixed English sentence forms and no external model. It varies graph shape, order, direction of mention and question. It is deliberately controlled and cannot establish generalization to free wording.

There are 504 proposed worlds with 2–6 undirected connections. Each has the very same sentences in three forms. One message includes both the facts and the question, two messages separate them, and the last variant puts each statement in its own message. The common ID prefix keeps each trio together. Chain, branch, cycle, star and disconnected graphs cover reachability, shortest distance and neighbor counts. Unproved reachability is unknown.

The generator checks five-word overlap with evaluation text, runs the labeled plans through the real reader and executor, checks each write and final ordered endpoints and compares the result to an independent all-pairs calculation. Unrelated statements require separate decisions. One failure excludes the entire trio. The first reason per world is recorded in the manifest.

- `authored/train.jsonl` contains 486 accepted conversations across 162 worlds. They are eligible for the opt-in `--graph-composition` pack.
- `rejected/train.jsonl` contains all 1,026 other conversations across 342 worlds for diagnosis only. These include 45 worlds removed by the overlap check. Do not train on them or present them to a writer.

Run `node training/gen-graph-composition.mjs --verify` from vsaLLM to regenerate and compare without overwriting. The fixed seed is 3126129. This describes replay and verification only. Neither eligibility nor correct replay implies a fitted model can execute these plans.
