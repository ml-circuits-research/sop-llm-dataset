# `step3-grounded-v51`

Raw authored training batch (`16,000` conversations, seed `20261251`) for Step 3 compact `inferred.summary` wires and `textvsa-v51`.
Generated purely from clean vocabularies and templates — **zero** evaluation cases read, shown, or copied.

## Slices

| File | Slice | Rows | Purpose |
| --- | :---: | ---: | --- |
| `authored/slice-a-public-sets.jsonl` | A | 3000 | Ranked/filtered/projected public sets → `draw-node`/`draw-find`/`draw-group`/`draw-bar`/`draw-arrow`, plus comparative edits |
| `authored/slice-b-nothing-found.jsonl` | B | 1000 | Nothing-found honest refusals (empty geographic/amenity records, board unchanged) |
| `authored/slice-c-conversation-setup.jsonl` | C | 2000 | Turn 1 declarative told-fact setup (STOP / no `draw-sketch`) vs Turn 2 `draw-discussion`/`draw-node` |
| `authored/slice-d-delegation.jsonl` | D | 2500 | Board negative-taxonomy, bio/KB, time/clock arithmetic, and quantitative comparisons → delegate / STOP |
| `authored/slice-e-register-and-find.jsonl` | E | 2000 | `register.last.value` STOP contrasts (different prop/colour/shape/arrow) + substring `find` disambiguation |
| `authored/slice-f-topologies.jsonl` | F | 2500 | Cycles, fan-out, fan-in, disjoint chains, unpunctuated lists, `Add X and Y` split, ordinals |
| `authored/slice-g-negation-remarks-rare-quoted.jsonl` | G | 3000 | `instead of`, `apart from`, autodraw off; remarks; rare ops; quoted use-mention (`"me"`, `"you"`, `"this"`, `"it"`) |

Total: **16000** raw conversations.

## Real Grounded-Context & Editor Verification

- `prepareGroundedContext` + `summaryWires` checked on **8500** rows across Slices A–D (real SQLite KB + `syntacticChunker`, never mocked).
- Rows producing compact `inferred.summary` wires: **6359** (max **5** wires/row, cap 6; raw name leaks: **0**).
- Summary wire counts by kind: `{"nothing":789,"set":3234,"conclusion":2172,"graph":2570,"turn":4290}`.
- Real editor `request()` checks: **220/220** passed (failed: **0**).

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-step3-v51.mjs`
- **Status:** Ready to pack & fit `textvsa-v51` with `WEBMEET_GROUNDED=1` (do NOT push / GPU fit not started).
