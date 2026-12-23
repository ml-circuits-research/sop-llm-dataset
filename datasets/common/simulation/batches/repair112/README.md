# repair112: the executed rows the public model was trained on

Training only. The wireVSS model on the page since 23 December, `repair112`, was fitted on 127 packs, 233,128 rows. This folder holds the text those packs were made from, so that the packed tensors in `wireVM-webmeet/runs/` can be rebuilt and never need to be kept.

| | |
| --- | --- |
| What | One line per executed request: the message, its SOP reading, the drawing before and after, the tool calls, the reply and the earlier turns. |
| Who wrote | The writers and builders of the earlier batches (`lookup41`, `order74`, `pairs96`, `paths100`, `graphs112` and others). The field `origin` or `writer` of each row names them. |
| Files | 88 files in `episodes/`, one per pack, gzip of the `scene.jsonl` the pack was built from. `manifest.json` gives for each file its hash, its rows, the pack it feeds and the hash of the plain text, which equals the `accepted` hash recorded in the pack. |
| Rows | 178,856 lines for 178,773 packed rows. A pack leaves out the rows its own exclusion list names. |
| Status | Recovered on 23 December from `wireVM-webmeet/runs/`, where this text had been left outside git. Not rewritten, not filtered. |

## Not here yet

39 packs, 54,355 rows, were built by earlier pipelines that kept no `scene.jsonl`: profile and Knowledge conversations, the first drawing plans and the relabelled patches of the long-message study. Their text is in the batches their row ids name (`conversationPlans38`, `exchanges-v1`, `interrupted39`, `live-v*`, `pairs39` and others), in the format of that time. They are not yet matched to their packs row by row.

| Pack | Rows |
| --- | ---: |
| `trunk59/s1/bound54-exchanges-v1` | 9150 |
| `interrupted39` | 4270 |
| `long102/a/collected/packs/patch-002` | 3201 |
| `live50/infer` | 2672 |
| `conversationPlans38/infer` | 2118 |
| `trunk59/s1/relabel54-mass38-name39-fresh` | 1997 |
| `conversationPlans38/observeFast` | 1989 |
| `conversationPlans38/multi` | 1826 |
| `conversationPlans38/neutral` | 1720 |
| `long102/a/collected/packs/patch-001` | 1654 |
| `long102/a/collected/packs/patch-003` | 1630 |
| `long102/a/collected/packs/patch-014` | 1467 |
| `long102/a/collected/packs/patch-016` | 1437 |
| `long102/a/collected/packs/patch-017` | 1434 |
| `long102/a/collected/packs/patch-018` | 1433 |
| `long102/a/collected/packs/patch-020` | 1433 |
| `long102/a/collected/packs/patch-019` | 1426 |
| `long102/a/collected/packs/patch-021` | 1413 |
| `long102/a/collected/packs/patch-015` | 1403 |
| `long102/a/collected/packs/patch-065` | 1342 |
| `long102/a/collected/packs/patch-066` | 1342 |
| `long102/a/collected/packs/patch-067` | 1341 |
| `long102/a/collected/packs/patch-068` | 1341 |
| `long102/a/collected/packs/patch-025` | 1287 |
| `openings86/paired/trunk59-s1-live50-entry` | 969 |
| `relabel54/mass38-rename39` | 658 |
| `live50/refusal` | 539 |
| `live50/neutral` | 534 |
| `conversationPlans38/refusal` | 432 |
| `trunk59/s1/mass38-factsPlans38` | 327 |
| `conversationPlans38/supplement` | 140 |
| `conversationPlans38/multiFill` | 125 |
| `long102/a/collected/packs/patch-008` | 111 |
| `long102/a/collected/packs/patch-010` | 74 |
| `relabel54/mass38-drawSchema39` | 58 |
| `mass38/pairs39-revision` | 40 |
| `conversationPlans38/multiShort` | 20 |
| `trunk59/b/changed-0` | 2 |
| `trunk59/s1/conversationPlans38-knowledge` | 0 |
