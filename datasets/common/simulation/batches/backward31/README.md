# Drawing supervision from complete board changes

Training only. The table counts requests, including failed attempts. A match requires an independent SOL interpretation to reproduce the entire goal through the executor. Admission also requires SOP reachability, no literal overlap with the public drawing development cases, and success of both siblings of a paired history. All training material is visible to developers.

| Writer and nodes | Planned | Written | Matched | Admitted | Unique messages | Syntax shapes | Twin pairs |
|---|---:|---:|---:|---:|---:|---:|---:|
| all | 1008 | 905 | 849 | 846 | 821 | 591 | 23 |
| opus | 504 | 432 | 432 | 429 | 405 | 339 | 23 |
| opus4 | 168 | 168 | 168 | 165 | 154 | 144 | 11 |
| opus6 | 168 | 168 | 168 | 168 | 156 | 141 | 12 |
| opus10 | 168 | 96 | 96 | 96 | 96 | 93 | 0 |
| qwen | 504 | 473 | 417 | 417 | 416 | 279 | 0 |
| qwen4 | 168 | 156 | 139 | 139 | 139 | 106 | 0 |
| qwen6 | 168 | 156 | 139 | 139 | 139 | 113 | 0 |
| qwen10 | 168 | 161 | 139 | 139 | 139 | 117 | 0 |

Unique messages and syntax shapes count the admitted final requests. A shape keeps rVSS sentence and wire order, types, slot names, value kinds and references. It masks literal and atomic values. This is a structural diversity measure. The intended reference style is an author brief, with no independent guarantee that every writer followed it.

## Cost per accepted request

| Group | Generator ms | Writer calls | Writer ms | Checker calls | Checker ms |
|---|---:|---:|---:|---:|---:|
| all | 12.224 | 0.142 | 2002.164 | 0.108 | 1055.394 |
| opus | 12.053 | 0.14 | 1791.095 | 0.102 | 998.07 |
| opus4 | 10.446 | 0.121 | 1779.878 | 0.102 | 1010.719 |
| opus6 | 10.26 | 0.119 | 1823.389 | 0.102 | 994.701 |
| opus10 | 17.954 | 0.208 | 1753.857 | 0.1 | 982.226 |
| qwen | 12.4 | 0.144 | 2219.307 | 0.114 | 1114.369 |
| qwen4 | 12.4 | 0.144 | 2829.427 | 0.112 | 1102.822 |
| qwen6 | 12.4 | 0.144 | 2264.259 | 0.112 | 1088.35 |
| qwen10 | 12.4 | 0.144 | 1564.235 | 0.117 | 1151.934 |

Generator time is allocated uniformly by board. Charge a failed batch too. Split batch costs evenly across its planned branches. Request times include waiting and can overlap. They are neither wall time nor billable computation. [Manifest](manifest.json) gives usage where returned, counts, statuses, pworker IDs and input hashes. No assumption about money per token.

## Evidence

[Goals](goals.jsonl) include original boards, changes, and actual previous replies. [Jobs](jobs) preserve every writer and checker prompt and return. [Requests](requests.jsonl) and [readings](readings.jsonl) record the submitted text and pinned rVSS syntax. [Verification](verification.jsonl) retains the decision on every branch. Hashes of raw scenes preserve object key insertion order. Match uses deep equality of the entire scene, independent of key order. [Accepted](accepted.jsonl) alone supplies the first training pilot. The subscription supplements are separate.

The writer and verifier can agree on an unnatural sentence. The 10-node Opus outages affect comparisons. The original shapes and number of board changes are limited. This is a measure of data production and carries no credit for a VSS prediction.
