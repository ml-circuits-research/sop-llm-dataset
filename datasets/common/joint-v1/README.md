# Joint training candidates

These files are drafts for the [training plan](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/PLAN.md). They have not been used in the published VSS checkpoints. They are excluded from the pinned editor-circuits-v1 stream.

| Module | File | Rows | Purpose |
|---|---|---:|---|
| diagram | [train](../../diagram/joint-v1/train.jsonl) | 5,000 | Drawing requests, including 1,986 multi-action rows |
| diagram | [links](../../diagram/joint-v1/links.jsonl) | 2,048 | Connections and edits, including 784 multi-action rows |
| knowledge | [train](../../knowledge/joint-v1/train.jsonl) | 1,700 | Factual retrieval, including 240 four-action rows |
| profiling | [memory](../../profiling/joint-v1/memory.jsonl) | 300 | Preferred name and recall |
| common | [visitors](visitors.jsonl) | 10 | Ordered references into module files for the original presentations |

The 121 visitor turns comprise [86 diagram](../../diagram/joint-v1/visitors.jsonl), [30 profiling](../../profiling/joint-v1/visitors.jsonl) and [5 knowledge](../../knowledge/joint-v1/visitors.jsonl) messages. Use the index to reconstruct context in order. Some targets are graphs or signals and some are compact action lists. They are developer examples. Do not use them for independent evaluation.

The 9,169 rows contain 9,163 distinct messages after lowercasing and collapsing whitespace. The public drawing gallery shares ten messages, the Knowledge gallery shares four and the new visitor set shares one (“Layout ring.”). Exact matching does not detect paraphrases. Group the related sessions and graph families before splitting. Keep the public test fixtures outside any training job.

## Rebuild the generated drafts

Run these JavaScript generators from the repository root. They overwrite only their own generated JSONL files. The historical visitor rows are fixed inputs.

```sh
node datasets/diagram/joint-v1/generate.mjs
node datasets/diagram/joint-v1/links.mjs
node datasets/common/joint-v1/generate.mjs
```

Each generated row contains English text and proposed actions with positional values. These are author annotations. For example, frame-name and frame-recall are shorthand. They cannot be supplied directly to the active VM. Resolve each label to reviewed typed calls, add initial and expected worlds, materialize the real SOP readings and replay the calls before training. Record unresolved references, unsupported operations, missing evidence and rejected rows. Never load these annotations into the chat runtime.
