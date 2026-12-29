# `drawing-topology-v52`

Oracle-verified pure-drawing training batch (**18000** raw conversations, seed `20261252`) targeting the top eligible dev-set failure causes for **`textVSA`** (drawing `smallBrain`).
Generated purely from fresh synthetic vocabularies and structural templates — **zero** evaluation cases read, shown, or copied.

## Slices

| File | Slice | Rows | Targets |
| --- | :---: | ---: | --- |
| `authored/slice1-topologies.jsonl` | 1 | 7500 | Cycles (3–8), disjoint chains (2–3, no spurious cross-edge), fan-in/fan-out, passive/reversed arrows, multi-clause arrow splits |
| `authored/slice2-rare-edits.jsonl` | 2 | 2500 | Rename synonyms, unlink/disconnect keeping nodes, N copies/duplicates, undo/redo/place/stretch/scale/reverse |
| `authored/slice3-spans-lists.jsonl` | 3 | 2200 | Unpunctuated multi-node lists, ordinal nodes, `Add X and Y` split vs literal `X and Y` single labels, informal add phrasing |
| `authored/slice4-remarks-vs-requests.jsonl` | 4 | 1600 | 50/50 balanced nuanced remarks (reported, indecision, hypothetical, rhetorical) vs crisp direct requests |
| `authored/slice5-anaphora-register.jsonl` | 5 | 2600 | Multi-turn anaphora, second-thought delete, `register.last.value` STOP contrasts, prefix/substring `find` disambiguation |
| `authored/slice6-negations-quoted.jsonl` | 6 | 1600 | `instead of`, `apart from`/`except`/`other than`, `autodraw off`, quoted use-mention labels (`"me"`, `"you"`, `"this"`, `"it"`, `"node"`) |

Total: **18000** raw conversations.

## Real Editor Oracle Replay Verification

- Executed in the real editor (`request()`, `syntacticChunker`, `execution(20)`, `wireTarget()`, `tx.step()`, `tx.finish()`).
- Stratified sample: **2602/2602** passed (failed: **0**).
- Per-slice: `{"1":{"checked":690,"passed":690,"failed":0},"2":{"checked":742,"passed":742,"failed":0},"3":{"checked":270,"passed":270,"failed":0},"4":{"checked":240,"passed":240,"failed":0},"5":{"checked":330,"passed":330,"failed":0},"6":{"checked":330,"passed":330,"failed":0}}`.

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-drawing-v52.mjs`
- **Status:** Ready for `textVSA` packing and fit (not pushed / GPU fit not started).
