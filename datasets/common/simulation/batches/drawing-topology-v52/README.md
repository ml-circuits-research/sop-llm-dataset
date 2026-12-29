# `drawing-topology-v52`

Oracle-verified pure-drawing training batch (**18800** raw conversations, seed `20261252`) targeting the top eligible dev-set failure causes for **`textVSA`** (drawing `smallBrain`).
Generated purely from fresh synthetic vocabularies and structural templates — **zero** evaluation cases read, shown, or copied.

## Slices

| File | Slice | Rows | Targets |
| --- | :---: | ---: | --- |
| `authored/slice1-topologies.jsonl` | 1 | 7500 | Cycles (3–8), disjoint chains (2–3, no spurious cross-edge), fan-in/fan-out, passive/reversed arrows, multi-clause arrow splits |
| `authored/slice2-rare-edits.jsonl` | 2 | 2500 | Rename synonyms, unlink/disconnect keeping nodes, N copies/duplicates, undo/redo/place/stretch/scale/reverse |
| `authored/slice3-spans-lists.jsonl` | 3 | 2200 | Unpunctuated multi-node lists, ordinal nodes, `Add X and Y` split vs literal `X and Y` single labels, informal add phrasing |
| `authored/slice4-remarks-vs-requests.jsonl` | 4 | 1600 | 50/50 balanced nuanced remarks (reported, indecision, hypothetical, rhetorical) vs crisp direct requests |
| `authored/slice5-anaphora-register.jsonl` | 5 | 3400 | Multi-turn anaphora, second-thought delete, `register.last.value` STOP contrasts, prefix/substring `find` disambiguation |
| `authored/slice6-negations-quoted.jsonl` | 6 | 1600 | `instead of`, `apart from`/`except`/`other than`, `autodraw off`, quoted use-mention labels (`"me"`, `"you"`, `"this"`, `"it"`, `"node"`) |

Total: **18800** raw conversations.

## Real Editor Oracle Replay Verification

- Executed in the real editor (`request()`, `syntacticChunker`, `execution(20)`, `conversationRegister: true`, `wireTarget()`, `tx.step()`, `tx.finish()`).
- Full 100% verification: **18800/18800** passed (failed: **0**).
- `anaphora-the-other`: diverse multi-template coverage (colour, shape, size across `the other one` / `the remaining one`), zero dead template overwrites, zero ungrammatical `"a rounded"` strings.
- `register-stop-contrast`: **1,600** 2-turn STOP/different-op contrast pairs balancing `drawing-v50-189/same-again-register`'s 1,600 positive 2-turn pairs **1:1** across `colour`, `shape`, `size`, `background`, and `delete`.
- Per-slice: `{"1":{"checked":7500,"passed":7500,"failed":0},"2":{"checked":2500,"passed":2500,"failed":0},"3":{"checked":2200,"passed":2200,"failed":0},"4":{"checked":1600,"passed":1600,"failed":0},"5":{"checked":3400,"passed":3400,"failed":0},"6":{"checked":1600,"passed":1600,"failed":0}}`.

- **Generator:** `wireVM-webmeet/tools/simulation/starts162/gen-drawing-v52.mjs`
- **Status:** Ready for `textVSA` packing and fit (not pushed / GPU fit not started).
