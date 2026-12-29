# `step3-grounded-v51`

100%-verified authored training batch (**15446** kept conversations out of `16800` generated, **1354** excluded to `rejected.jsonl`, seed `20261251`) for Step 3 compact `workingMemory` summary wires and `textVSA`.
Generated purely from clean vocabularies and templates — **zero** evaluation cases read, shown, or copied.

## Slices (100% Real-VM Executed & Board-Verified)

| File | Slice | Kept | Generated | Excluded | Distinct Patterns | Purpose |
| --- | :---: | ---: | ---: | ---: | ---: | --- |
| `authored/slice-a-public-sets.jsonl` | A | 2786 | 3200 | 414 | 762 | Ranked/filtered/projected public sets & plain-noun board filters → `draw-node`/`draw-find`/`draw-group`/`draw-bar`/`draw-arrow`, plus comparative edits |
| `authored/slice-b-nothing-found.jsonl` | B | 527 | 1000 | 473 | 268 | Nothing-found honest refusals (verified `workingMemory.nothings`, board unchanged) |
| `authored/slice-c-conversation-setup.jsonl` | C | 1837 | 2000 | 163 | 714 | Turn 1 declarative told-fact setup (STOP, 0 gender mismatches) vs Turn 2 `draw-discussion`/`draw-node` (50/50 city order, 100% multi-turn replayed) |
| `authored/slice-d-delegation.jsonl` | D | 2379 | 2500 | 121 | 50 | Board negative-taxonomy (24 patterns), bio/KB, time/clock arithmetic, and quantitative comparisons → delegate / STOP |
| `authored/slice-e-register-and-find.jsonl` | E | 2000 | 2000 | 0 | 120 | 2-turn `register.last.value` STOP contrasts (100% multi-turn VM replayed + preserved-object verified) + substring `find` disambiguation |
| `authored/slice-f-topologies.jsonl` | F | 2469 | 2500 | 31 | 29 | Cycles, fan-out, fan-in, disjoint chains, unpunctuated lists, `Add X and Y` split, ordinals (100% per-part VM executed) |
| `authored/slice-g-negation-remarks-rare-quoted.jsonl` | G | 3448 | 3600 | 152 | 256 | `instead of`, `apart from`, autodraw off; remarks; 5 balanced rare ops (24 patterns each); 2-node & 3-node named deletions; quoted use-mention |

Total kept: **15446** verified conversations (**1354** excluded in `rejected.jsonl`).

## Review-10 Overhaul Verification (Opus §4 + Astra §3, §4)

- **Opus §4.1 (50/50 longer-stay city order):** First city longer = **228**, second city longer = **228** (**50.0% / 50.0%**).
- **Opus §4.2 (>= 20 patterns per kind + plain-noun filters + multi-node deletions):** Plain-noun board-filter conversations kept: **314**; 2-node & 3-node named deletions kept: **458** (plus **140** bare-conjunction rows in `rejected.jsonl` tagged `pendingRuntimeRemovalFix: true`, ready for automatic promotion once `wt-rev10-runtime`'s `removal.mjs` fix merges).
- **Opus §4.3 (Relative pronoun gender):** **0** gender mismatches across all rows.
- **Astra §3 (100% real-VM execution + preserved-object verification + all-step `wireTarget`):** **15446/15446** kept rows (**100%**) verified with `wireTarget` on every step `0..calls.length-1` and STOP; **7043** rows verified for untouched preserved objects (e.g. `blue`/`teal` distractor nodes); **2456** multi-turn conversations replayed passing committed session state `t-1 -> t`.
- **Astra §4 (`tool.draw-bar` measure reference & exact bar verification):** **0** rows with `amount = literal.the`; 100% of kept bar-chart rows verified for exact requested bar count, names, order, and numeric values.

## Pattern Counts by Kind (De-named Structural Patterns)

| Kind | Slice | Kept Rows | Distinct Sentence Patterns |
| --- | :---: | ---: | ---: |
| `public-rank-draw-node` | A | 960 | 368 |
| `board-filter-draw-group` | A | 237 | 35 |
| `board-filter-draw-find` | A | 209 | 31 |
| `public-project-capital` | A | 320 | 24 |
| `public-rank-draw-bar` | A | 320 | 190 |
| `public-bio-timeline` | A | 306 | 23 |
| `public-compare-edit` | A | 320 | 71 |
| `public-relation-arrow` | A | 114 | 20 |
| `nothing-empty-geo` | B | 212 | 28 |
| `nothing-unknown-amenity` | B | 246 | 230 |
| `nothing-unknown-kind` | B | 69 | 10 |
| `setup-vs-draw-discussion` | C | 500 | 408 |
| `setup-duration-vs-draw-only` | C | 456 | 165 |
| `setup-correction-vs-draw` | C | 500 | 102 |
| `setup-single-turn-stop` | C | 381 | 39 |
| `delegate-board-neg-taxonomy` | D | 479 | 23 |
| `delegate-kb-bio` | D | 500 | 10 |
| `delegate-calc-time` | D | 500 | 8 |
| `delegate-comparison-question` | D | 400 | 4 |
| `delegate-board-question` | D | 500 | 5 |
| `register-contrast-diff-prop` | E | 250 | 6 |
| `register-contrast-diff-colour` | E | 250 | 6 |
| `register-contrast-arrow` | E | 250 | 6 |
| `register-contrast-shape-to-bg` | E | 250 | 6 |
| `substring-find-disambig` | E | 1000 | 96 |
| `topology-cycle` | F | 386 | 8 |
| `topology-fan-out` | F | 417 | 4 |
| `topology-fan-in` | F | 417 | 4 |
| `topology-disjoint` | F | 417 | 4 |
| `topology-add-pair` | F | 104 | 1 |
| `topology-ordinal` | F | 416 | 4 |
| `topology-unpunct-list` | F | 312 | 4 |
| `neg-instead-of` | G | 300 | 20 |
| `neg-apart-from` | G | 300 | 23 |
| `neg-autodraw-off` | G | 300 | 20 |
| `remark-non-command` | G | 600 | 24 |
| `rare-op-rename` | G | 120 | 24 |
| `rare-op-scale` | G | 115 | 23 |
| `multi-delete-2` | G | 258 | 18 |
| `quoted-mention-label` | G | 625 | 14 |
| `rare-op-layout` | G | 120 | 24 |
| `rare-op-arrow-reverse` | G | 120 | 24 |
| `quoted-use-and-mention` | G | 270 | 6 |
| `rare-op-style-shape` | G | 120 | 24 |
| `multi-delete-3` | G | 200 | 12 |

## Label & `workingMemory` Summary Integrity

- `public-relation-arrow` with `draw-node` + `draw-find` + `draw-arrow`: **114/114**
- `public-project-capital` with 2× `draw-node` + `draw-find` + `draw-arrow`: **320/320**
- `public-rank-*` non-empty exact count in `knowledgeBase`: **1280/1280**
- `public-compare-edit` with 2× `draw-node` + `draw-find` + `draw-set`: **320/320**
- `board-filter-draw-group` with `draw-group`: **237/237**
- Unreplaced `$` placeholders in kept rows: **0**
- Slice G rare ops & multi-delete distribution: `{"rare-op-rename":120,"rare-op-scale":115,"multi-delete-2":258,"rare-op-layout":120,"rare-op-arrow-reverse":120,"rare-op-style-shape":120,"multi-delete-3":200}`
- `buildWorkingMemory` + `summaryWires` checked on **8656** grounded rows across Slices A–D (with summary wires: **7976**, max **5**/row, raw name leaks: **0**).

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-step3-v51.mjs`
- **Status:** 100% verified against Review-10 `workingMemory` and real multi-turn diagram VM execution; ready for `textvsa-v52`.
