# `drawing-topology-v52`

Oracle-verified pure-drawing training batch (**19255** kept conversations out of `19400` generated, seed `20261252`) targeting the top eligible dev-set failure causes for **`textVSA`** (drawing `smallBrain`).
Generated purely from fresh synthetic vocabularies and structural templates — **zero** evaluation cases read, shown, or copied.

## Slices

| File | Slice | Kept Rows | Targets |
| --- | :---: | ---: | --- |
| `authored/slice1-topologies.jsonl` | 1 | 7500 | Cycles (3–8), disjoint chains (2–3, no spurious cross-edge), fan-in/fan-out, passive/reversed arrows, multi-clause arrow splits |
| `authored/slice2-rare-edits.jsonl` | 2 | 2955 | Rename synonyms, unlink/disconnect keeping nodes, N copies/duplicates, undo/redo/place/stretch/scale/reverse, **2-node & 3-node named deletions** |
| `authored/slice3-spans-lists.jsonl` | 3 | 2200 | Unpunctuated multi-node lists, ordinal nodes, `Add X and Y` split vs literal `X and Y` single labels, informal add phrasing |
| `authored/slice4-remarks-vs-requests.jsonl` | 4 | 1600 | 50/50 balanced nuanced remarks (reported, indecision, hypothetical, rhetorical) vs crisp direct requests |
| `authored/slice5-anaphora-register.jsonl` | 5 | 3400 | Multi-turn anaphora, second-thought delete, `register.last.value` STOP contrasts, prefix/substring `find` disambiguation |
| `authored/slice6-negations-quoted.jsonl` | 6 | 1600 | `instead of`, `apart from`/`except`/`other than`, `autodraw off`, quoted use-mention labels (`"me"`, `"you"`, `"this"`, `"it"`, `"node"`) |

Total kept: **19255** oracle-verified conversations (plus **145** bare-conjunction multi-node deletion rows in `rejected.jsonl` tagged `pendingRuntimeRemovalFix: true`, ready for automatic promotion once `wt-rev10-runtime`'s `removal.mjs` fix merges).

## Per-Part `installCircuits` & Real Editor Oracle Replay Verification (Astra #10 §5 + Opus #10 §2a)

- Executed part-by-part via `chunkProjector(messageReading(...)).parts` identically to Live Chat `models/common/circuit-policy.mjs` (`request()`, `syntacticChunker`, `execution(20)`, `conversationRegister: true`, `wireTarget()` on every step and STOP, passing Part `k`'s committed scene/session into Part `k+1`, requiring `tool.draw-find` to reference prior-part nodes).
- Full 100% verification: **19255/19255** active rows passed (unexpected failures: **0**).
- Per-part execution telemetry: **22814** turns executed (**3370** multi-part turns split into **27700** total parts; **6093** prior-part node `draw-find` references verified).
- Multi-node named deletions (Opus §2a): **455** 2-node & 3-node named deletion conversations verified & kept across 24 distinct templates (preserving untouched `blue`/`teal` nodes), plus **145** bare-conjunction rows awaiting `wt-rev10-runtime` `removal.mjs` merge.
- `register-stop-contrast`: **1,600** 2-turn STOP/different-op contrast pairs balancing `drawing-v50-189/same-again-register`'s 1,600 positive 2-turn pairs **1:1** across `colour`, `shape`, `size`, `background`, and `delete`.
- Per-slice: `{"1":{"checked":7500,"passed":7500,"failed":0,"pendingRemovalFix":0},"2":{"checked":3100,"passed":2955,"failed":0,"pendingRemovalFix":145},"3":{"checked":2200,"passed":2200,"failed":0,"pendingRemovalFix":0},"4":{"checked":1600,"passed":1600,"failed":0,"pendingRemovalFix":0},"5":{"checked":3400,"passed":3400,"failed":0,"pendingRemovalFix":0},"6":{"checked":1600,"passed":1600,"failed":0,"pendingRemovalFix":0}}`.

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-drawing-v52.mjs`
- **Status:** Ready for `textVSA` packing and fit (not pushed / GPU fit not started).
