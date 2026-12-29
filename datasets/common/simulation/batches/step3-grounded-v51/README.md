# `step3-grounded-v51`

100%-verified authored training batch (**14897** kept conversations out of `16000` generated, **1103** excluded to `rejected.jsonl`, seed `20261251`) for Step 3 compact `workingMemory` summary wires and `textVSA`.
Generated purely from clean vocabularies and templates — **zero** evaluation cases read, shown, or copied.

## Slices (100% Verified & Filtered)

| File | Slice | Kept | Generated | Excluded | Purpose |
| --- | :---: | ---: | ---: | ---: | --- |
| `authored/slice-a-public-sets.jsonl` | A | 2558 | 3000 | 442 | Ranked/filtered/projected public sets → `draw-node`/`draw-find`/`draw-group`/`draw-bar`/`draw-arrow`, plus comparative edits |
| `authored/slice-b-nothing-found.jsonl` | B | 596 | 1000 | 404 | Nothing-found honest refusals (verified `workingMemory.nothings`, board unchanged) |
| `authored/slice-c-conversation-setup.jsonl` | C | 1756 | 2000 | 244 | Turn 1 declarative told-fact setup (STOP) vs Turn 2 `draw-discussion`/`draw-node` (100% multi-turn replayed) |
| `authored/slice-d-delegation.jsonl` | D | 2487 | 2500 | 13 | Board negative-taxonomy, bio/KB, time/clock arithmetic, and quantitative comparisons → delegate / STOP |
| `authored/slice-e-register-and-find.jsonl` | E | 2000 | 2000 | 0 | `register.last.value` STOP contrasts (different prop/colour/shape/arrow) + substring `find` disambiguation |
| `authored/slice-f-topologies.jsonl` | F | 2500 | 2500 | 0 | Cycles, fan-out, fan-in, disjoint chains, unpunctuated lists, `Add X and Y` split, ordinals |
| `authored/slice-g-negation-remarks-rare-quoted.jsonl` | G | 3000 | 3000 | 0 | `instead of`, `apart from`, autodraw off; remarks; 5 balanced rare ops; quoted use-mention |

Total kept: **14897** verified conversations (**1103** excluded in `rejected.jsonl`).

## Label Integrity (Opus §5 + Astra §2)

- `public-relation-arrow` with `draw-node` + `draw-find` + `draw-arrow`: **142/142** (0 truncated)
- `public-compare-edit` with 2× `draw-node` + `draw-find` + `draw-set`: **300/300** (0 truncated)
- `board-filter-draw-group` with `draw-group`: **77/77** (0 truncated)
- Unreplaced `$` placeholders in kept rows: **0**
- Slice G rare ops distribution: `{"rare-op-rename":60,"rare-op-scale":60,"rare-op-layout":60,"rare-op-arrow-reverse":60,"rare-op-style-shape":60}`

## 100% Real `workingMemory` & Executed Board Verification

- `buildWorkingMemory` + `summaryWires` checked on **8327** grounded rows across Slices A–D (real SQLite KB + `syntacticChunker`, never mocked).
- Rows producing compact summary wires: **7715** (max **5** wires/row, cap 6; raw name leaks: **0**).
- Summary wire counts by kind: `{"set":4017,"conclusion":2986,"graph":3980,"turn":5606,"nothing":1211}`.
- Real editor & executed-board checks: **14897/16000** kept (**100%** of kept rows verified; **14897** VM/board-verified, **1327** multi-turn replayed, **1103** excluded to `rejected.jsonl`).
- Rejection breakdown: `{"empty-working-memory-for-filter":94,"incomplete-working-memory-bio-timeline":58,"incomplete-working-memory-relation-facts":58,"unsupported-working-memory-relation":100,"filter-working-memory-mismatch":57,"missing-timeline-nodes":75,"expected-working-memory-nothing":404,"turn-1-duration-node-exec":171,"empty-working-memory-single-turn-setup":71,"empty-working-memory-duration-rank":2,"empty-working-memory-kb-bio":12,"empty-working-memory-board-neg-taxonomy":1}`.

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-step3-v51.mjs`
- **Status:** 100% verified against merged Review-9 `workingMemory` and diagram VM execution; ready for Step 3 training.
