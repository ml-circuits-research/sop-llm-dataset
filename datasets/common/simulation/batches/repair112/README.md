# repair112: the executed rows the public model was trained on

Training only. The wireVSS model on the page since 23 December, `repair112`, was fitted on 127 packs, 233,128 rows. This folder holds the text those packs were made from, so that the packed tensors in `wireVM-webmeet/runs/` can be rebuilt and never need to be kept.

| | |
| --- | --- |
| What | One line per executed request: the message, its SOP reading, the drawing before and after, the tool calls, the reply and the earlier turns. |
| Who wrote | The writers and builders of the earlier batches (`lookup41`, `order74`, `pairs96`, `paths100`, `graphs112` and others). The field `origin` or `writer` of each row names them. |
| Files | 106 files in `episodes/`, one per pack, gzip of the `scene.jsonl` the pack was built from. `manifest.json` gives for each file its hash, its rows, the pack it feeds and the hash of the plain text, which equals the `accepted` hash recorded in the pack. |
| Rows | 178,856 lines for 203,542 packed rows. A pack leaves out the rows its own exclusion list names. |
| Status | Recovered on 23 December from `wireVM-webmeet/runs/`, where this text had been left outside git. Not rewritten, not filtered. |

## In other batches of this repository

21 packs, 29,586 rows, were built by earlier pipelines from files that are already in this repository, in the batch that wrote them: whole conversations, plans or messages, not one line per request. Every row id of 20 packs, 20,436 rows, was found in the file named below. The pack of `exchanges-v1`, 9,150 rows, records no row ids; its turns are in `exchanges-v1/turns.jsonl.gz`. The pack `conversationPlans38-knowledge` is empty. Paths are relative to `batches/`.

These rows get the format of this folder when all packs are rebuilt for the next encoding, through one program.

| Pack | Rows | Found by id | File |
| --- | ---: | ---: | --- |
| `trunk59/s1/bound54-exchanges-v1` | 9150 | – | `exchanges-v1/turns.jsonl.gz` |
| `interrupted39` | 4270 | 4270 | `interrupted39/assignments.jsonl.gz` |
| `live50/infer` | 2672 | 2672 | `backward31/subscription/responseauthor48/plans.jsonl` |
| `conversationPlans38/infer` | 2118 | 2118 | `backward31/subscription/inferauthor38/messages.jsonl` |
| `trunk59/s1/relabel54-mass38-name39-fresh` | 1997 | 1997 | `backward31/subscription/findauthor39/messages.jsonl` |
| `conversationPlans38/observeFast` | 1989 | 1989 | `backward31/subscription/observe38/plans.jsonl` |
| `conversationPlans38/multi` | 1826 | 1826 | `backward31/subscription/multiaxis38/plans.jsonl` |
| `conversationPlans38/neutral` | 1720 | 1720 | `backward31/subscription/neutralauthor39/messages.jsonl` |
| `openings86/paired/trunk59-s1-live50-entry` | 969 | 969 | `backward31/subscription/entryauthor49/plans.jsonl` |
| `relabel54/mass38-rename39` | 658 | 658 | `backward31/subscription/renameauthor39/messages.jsonl` |
| `live50/refusal` | 539 | 539 | `backward31/subscription/responseauthor48/plans.jsonl` |
| `live50/neutral` | 534 | 534 | `backward31/subscription/responseauthor48/plans.jsonl` |
| `conversationPlans38/refusal` | 432 | 432 | `backward31/subscription/neutralauthor39/messages.jsonl` |
| `trunk59/s1/mass38-factsPlans38` | 327 | 327 | `factsPlans38/accepted.jsonl.gz` |
| `conversationPlans38/supplement` | 140 | 140 | `backward31/subscription/observeplus38/plans.jsonl` |
| `conversationPlans38/multiFill` | 125 | 125 | `backward31/subscription/multifill38/plans.jsonl` |
| `relabel54/mass38-drawSchema39` | 58 | 58 | `backward31/subscription/drawschema39/replay.jsonl.gz` |
| `mass38/pairs39-revision` | 40 | 40 | `backward31/subscription/pairsauthor39/messages.jsonl` |
| `conversationPlans38/multiShort` | 20 | 20 | `backward31/subscription/multishort38/plans.jsonl` |
| `trunk59/b/changed-0` | 2 | 2 | `backward31/subscription/drawsingles38/replay.jsonl.gz` |
| `trunk59/s1/conversationPlans38-knowledge` | 0 | – | – |
