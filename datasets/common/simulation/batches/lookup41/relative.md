# Relative drawing plans

[These plans](relative.jsonl.gz) are synthetic training data. There are 7,584 independent boards of 10–13 nodes and 2,304 parent groups. Each row has its own initial scene, optional prepared focus and empty conversation history. The ordered intents contain their typed descriptions, expected object IDs, requested edit and tool calls. Top-level hints and calls preserve that order.

The generator crosses four directions, ten anchor types and twelve target filters. Each successful combination has twelve primary actions. The anchor can be a name, the current selection, an attribute combination or a position among nodes of a given type. The target may use another attribute, several attributes, an extremum or an ordinal along the other axis. An object on the opposite side supplies competing evidence. All selection-dependent descriptions occur in the first intent, before focus can change.

| Relative outcome | Rows |
|---|---:|
| Found | 5,760 |
| Missing anchor | 480 |
| Ambiguous anchor | 384 |
| Missing target | 480 |
| Ambiguous target | 480 |

There are 2,167 single requests, 2,702 two-action requests and 2,715 three-action requests. Independent edits use separate objects. Every unresolved reference ends in a question. Of 1,499 requested arrows, 1,359 are drawn and 140 need clarification. There are 129 arrows with both endpoints described relatively.

Board labels mix names, ordinary terms, two-word phrases, invented words, case changes and technical codes. Style is assigned before randomly assigning the node roles. There are 51,447 distinct labels. These constructed scenes still share geometric conventions. They offer no independent evidence of generalization.

Reproduce from wireVM-webmeet commit `f35914a` with `node tools/simulation/lookup41/relative.mjs`. Use `--write` to materialize the archive only when absent. The generator checks all 17,215 typed lookups and commits all 32,931 requested calls through the real executor with supplied literals. It verifies the resulting IDs, lookup status and pending question. All scenes passed. This does not test SOP language reading, neural prediction or the accessibility of pointers from a sentence. No model selected these plans.

The SHA-256 of the compressed archive is `918f3f254b64dab33d743daa56055897cd20aec9df10b68df2247b6744f94485`. The decompressed JSONL digest is `441faf2790f573a1e1c9d63586d40273da83a0182837daade23db30f6aeeda59`.
