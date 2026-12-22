# Five boards per near-name training plan

[neighbours45.jsonl.gz](neighbours45.jsonl.gz) expands 2,858 training IDs from [neighbours.jsonl.gz](neighbours.jsonl.gz) to 14,290 fresh boards. The 920 original parents are unchanged. Each source ID contributes five worlds indexed from 0 through 4. No visitor texts are included.

- Join `expansion.source` to the original row ID. Every child ID appends `-w` and its index. All siblings stay together in training.
- Join counterfactual arms on both `neighbour.source` and `expansion.index`. Each of the 7,145 resulting pairs deliberately shares the requested label and a very similar distractor label. The two arms exchange their positions on the board. Each pair gets fresh labels and rename values. Other labels can contain previously seen words.
- The archive contains 5,120 boards with at least one arrow. The new addresses are reflected in lookup targets, arrow endpoints and requested edits. Explicit side and ordinal constraints preserve order where needed. Colour and shape permutations leave referenced values fixed. Coordinates, spacing, physical order where unconstrained and storage order vary.
- Pairs share a seed and their worlds are related. These are training examples, not independent evaluation observations. Neither visitor intent nor executor success has been measured here. The separate writing and admission stages must verify syntax, lookup status, ordered calls and resulting state.

Run `node tools/simulation/lookup41/neighbours45.mjs` from wireVM-webmeet via pworker. Job `gpu-986890911e6e` created the archive. The exported `expand(rows)` takes the complete training allocation including both arms. It returns five fresh rows per input row, in input order. With an existing archive the command verifies its uncompressed digest.

| Uncompressed JSONL | SHA-256 |
|---|---|
| Source | `43ff5660d577c02ee577e225ce2794357bea5944cfc21764530397bd8ff3f57a` |
| Expanded | `9e0e2e9b1f0ed9d6a57ff4e49bf25190fac34dbe043641ac3346ad1fb23f2055` |

Job `gpu-9820b49ab4bc` reproduced the uncompressed digest and verified each assigned object role after readdressing. All 14,290 scene hashes are distinct. The expanded boards and rename arguments contain 88,065 distinct case-folded full strings with zero full-string overlap with the source labels and rename arguments. No model or editor ran in either job.
