> **Legacy source format.** For current training use [editor-circuits-v1](../../../common/assistant/editor-circuits-v1).

# Training boards with independent arrow order and destination position

We checked how the intended arrow was chosen in all 25,831 training requests from the studio-connections module.<br>
The third arrow was never the target. After rebuilding the scenes, the first, second and third arrows are targeted 8,614, 8,578 and 8,639 times.<br>
Use this optional replacement for training and keep the original editor-v2 development and test sessions. The three fitted models compared on 16 December used the original boards.

## Scope

Replace each original training row for `studio-connections` by the row with the same `source, session, turn`. The total training size stays at 345,324 turns. Use the existing editor-v2 constants. This module supplies a complete replacement for every affected training row, including the board, target calls, execution trace, reply, state and SVG fingerprints. Its [manifest](manifest.csv.gz) covers files with a header and at most 999 records.

The text and rVSS readings stay fixed. Both requests about a given board see the same new board. Independent seeded permutations determine the positions of the destination nodes and the insertion order of their three arrows. A request still refers to the same named objects. Each call is regenerated from its task, executed and checked. All nine combinations of vertical position and arrow order appear, and every operation uses all three arrow identifiers. This removes one source of bias in training. Any resulting quality gain still needs to be measured.

## Combining with new wording

Enable `reorder_connections=True` in the [shared training loader](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/paraphrases/training.py). The wording records refer to the old scenes. Use the calls belonging to the replacement board. Of the 529 alternative requests in this module's [wording snapshot](https://github.com/ml-circuits-research/sop-llm-dataset/commit/1f68eb0e), 298 required different identifiers. All 529 replayed successfully. Use fresh model inputs and caches for these data.

[Construction and verification](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/revision/comparison#choosing-the-right-arrow) · [Distribution](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/revision/comparison/connection-order.json) · [Original data](../editor-v2)
