# Training requests for multiword drawing labels

All 100 parent families are assigned to training. Each planned eight fresh boards with a single rename. Labels are assigned before writing the requests. Across each family six have two words, one has three and one has four. The assigned reference identifies the node by its existing name, colour, shape or position. The writer received the current board and intended change without the typed program.

## What to use

- [accepted.jsonl](accepted.jsonl) contains 659 training turns from 100 families. Each turn retains the original board, author receipt, message, SOP reading, typed program, expected board, assistant reply, its SOP reading and action and stop targets.
- [groups.jsonl](groups.jsonl) records all assignments including failures. Keep whole families together. The fields `how` and `quoted` are the requested wording styles, without an independent semantic check.
- [failed.jsonl](failed.jsonl) retains 41 unreachable name pointers and the 100 missing messages from [the eighth packet](../renameauthor39/part-7.jsonl). The subscription limit prevented that packet from returning messages.
- [replay.jsonl.gz](replay.jsonl.gz) contains all 800 reader and editor records, including rejected cases. [report.json](report.json) has counts and hashes of uncompressed files. [renameauthor39](../renameauthor39) stores the original Opus command receipts.
- The generator, writing prompt and replay procedure live in `wireVM-webmeet/tools/simulation/rename39`. The original typed boards and effects are in `wireVM-webmeet/tests/lineage/simulation/rename39`.

## How often a full name is available

The existing rVSS reader supplied all 659 usable labels through `syntax.nominal`. In every other returned message the individual words had pointers but the complete name did not. The executor only accepted the exact preassigned whole pointer.

| Assigned new name | Planned | Readings | Complete name and matching effect | Individual words only |
|---|---:|---:|---:|---:|
| Two words | 600 | 517 | 490 | 27 |
| Three words | 100 | 94 | 85 | 9 |
| Four words | 100 | 89 | 84 | 5 |
| All | 800 | 700 | 659 | 41 |

Pworker job `gpu-0187529cee93` checked typed plans and `gpu-08ce88314060` replayed the archived messages. None of these counts measure policy accuracy. The author was asked to preserve exact text, case and spacing. Spontaneous visitors might use less predictable labels. There is one author model and the worlds use simple rows with distinct properties.
