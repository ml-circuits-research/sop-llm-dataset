# Named remarks and inspection questions

[controls.jsonl.gz](controls.jsonl.gz) contains 2,948 pairs of synthetic training examples for the drawing editor. Both messages mention the same visible node label on the same untouched board. They are alternatives for one turn. Each starts from the original scene, focus and history.

| Turn | Rows | Expected program |
|---|---:|---|
| Observation or personal aside with no request | 2,948 | One acknowledgement via `tool.dialog-reply` with `choice=speech.ack` and `source=user` |
| Question about the node | 2,948 | `tool.draw-find` with the label, followed by `tool.draw-inspect` on the intended node |

For example, one pair for MossWing reads “I thought about moving MossWing yesterday. I like it where it is” and “I'd like to check my notes. What are the settings for MossWing?” The first turn discusses moving a node. It gives no instruction to move it.

## Allocation

The source is the active [plans.jsonl.gz](plans.jsonl.gz). Every non-arrow plan with one target marked `found` contributes a pair. The other source plans comprise 484 arrow requests, 924 ambiguous descriptions and 748 missing references. This allocation uses the annotated lookup status even when the original edit later failed.

The 737 parent families cover 2,948 distinct scenes. Each of the eleven eligible source actions contributes 268 scenes, including selection and inspection. Of the 2,345 distinct target labels, some recur across scenes. There are 1,655 pairs with multiword labels. Only 88 source requests already identify the target by its exact label. The other 2,860 use a different description of the same node. Both members of every new pair use its label.

The two IDs append `-remark` and `-inspect` to the original ID. Keep all rows with their original `parent` in training. The six topics cover appearance (464 pairs), colour (489), narrative (489), position (518), shape (473) and size (515). The English wording is generated from a fixed set of constructions with scene values and a seeded choice per source ID. Some messages omit terminal punctuation. All 5,896 texts are distinct, but they reuse language patterns. Performance on them cannot establish generalization to free conversation.

## Verification and reproduction

From wireVM-webmeet commit `09cd705`, run `node tools/simulation/lookup41/controls.mjs`. The generator verifies an existing archive against the regenerated uncompressed content. It creates a file only when absent. No model selected these calls. The generator checks the source annotations and unique labels. SOP reading, executor replay, confirmation of unchanged boards and admission to a fit are separate steps. Replay of remarks requires a registry that permits the acknowledgement.

| Uncompressed JSONL | SHA-256 |
|---|---|
| Source | `2114a71ba63810d9e3362e686fee95d996bbe67bff5da33785c3f1d5e3b35f2f` |
| Controls | `a46f386450148bd1efb36c45bfc5dfd6f3357fcc5a2779abb3742f52f1a45ae8` |
