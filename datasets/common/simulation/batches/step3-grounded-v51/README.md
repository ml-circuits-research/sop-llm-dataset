# `step3-grounded-v51`

100%-verified authored training batch (**14872** kept conversations out of `16000` generated, **1128** excluded to `rejected.jsonl`, seed `20261251`) for Step 3 compact `workingMemory` summary wires and `textVSA`.
Generated purely from clean vocabularies and templates — **zero** evaluation cases read, shown, or copied.

## Slices (100% Verified & Filtered)

| File | Slice | Kept | Generated | Excluded | Purpose |
| --- | :---: | ---: | ---: | ---: | --- |
| `authored/slice-a-public-sets.jsonl` | A | 2533 | 3000 | 467 | Ranked/filtered/projected public sets → `draw-node`/`draw-find`/`draw-group`/`draw-bar`/`draw-arrow`, plus comparative edits |
| `authored/slice-b-nothing-found.jsonl` | B | 600 | 1000 | 400 | Nothing-found honest refusals (verified `workingMemory.nothings`, board unchanged) |
| `authored/slice-c-conversation-setup.jsonl` | C | 1754 | 2000 | 246 | Turn 1 declarative told-fact setup (STOP) vs Turn 2 `draw-discussion`/`draw-node` (100% multi-turn replayed) |
| `authored/slice-d-delegation.jsonl` | D | 2485 | 2500 | 15 | Board negative-taxonomy, bio/KB, time/clock arithmetic, and quantitative comparisons → delegate / STOP |
| `authored/slice-e-register-and-find.jsonl` | E | 2000 | 2000 | 0 | `register.last.value` STOP contrasts (different prop/colour/shape/arrow) + substring `find` disambiguation |
| `authored/slice-f-topologies.jsonl` | F | 2500 | 2500 | 0 | Cycles, fan-out, fan-in, disjoint chains, unpunctuated lists, `Add X and Y` split, ordinals |
| `authored/slice-g-negation-remarks-rare-quoted.jsonl` | G | 3000 | 3000 | 0 | `instead of`, `apart from`, autodraw off; remarks; 5 balanced rare ops; quoted use-mention |

Total kept: **14872** verified conversations (**1128** excluded in `rejected.jsonl`).

## Label Integrity (Opus §5 + Astra §2)

- `public-relation-arrow` with `draw-node` + `draw-find` + `draw-arrow`: **108/108** (0 truncated, 100% `wireTarget`-verified)
- `public-project-capital` with 2× `draw-node` + `draw-find` + `draw-arrow`: **300/300** (0 truncated, 100% `wireTarget`-verified)
- `public-rank-*` non-empty in `knowledgeBase` (0 `dialog-reply` refusals): **1500/1500**
- `public-compare-edit` with 2× `draw-node` + `draw-find` + `draw-set`: **300/300** (0 truncated)
- `board-filter-draw-group` with `draw-group`: **77/77** (0 truncated)
- Unreplaced `$` placeholders in kept rows: **0**
- Slice G rare ops distribution: `{"rare-op-rename":60,"rare-op-scale":60,"rare-op-layout":60,"rare-op-arrow-reverse":60,"rare-op-style-shape":60}`

## 100% Real `workingMemory` & Executed Board Verification

- `buildWorkingMemory` + `summaryWires` checked on **8332** grounded rows across Slices A–D (real SQLite KB + `syntacticChunker`, never mocked).
- Rows producing compact summary wires: **7715** (max **5** wires/row, cap 6; raw name leaks: **0**).
- Summary wire counts by kind: `{"set":4018,"conclusion":2992,"graph":4003,"turn":5607,"nothing":1005}`.
- Real editor & executed-board checks: **14872/16000** kept (**100%** of kept rows verified; **14872** VM/board-verified, **1332** multi-turn replayed, **1128** excluded to `rejected.jsonl`).
- Rejection breakdown: `{"empty-working-memory-for-filter":95,"incomplete-working-memory-bio-timeline":60,"missing-timeline-nodes":73,"incomplete-working-memory-relation-facts":192,"filter-working-memory-mismatch":47,"expected-working-memory-nothing":400,"turn-1-duration-node-exec":166,"empty-working-memory-single-turn-setup":78,"empty-working-memory-duration-rank":2,"empty-working-memory-kb-bio":14,"empty-working-memory-board-neg-taxonomy":1}`.

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-step3-v51.mjs`
- **Status:** 100% verified against merged Review-9 `workingMemory` and diagram VM execution; ready for Step 3 training.
