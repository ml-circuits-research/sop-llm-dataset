> **Legacy source format.** For current training use [editor-circuits-v1](../editor-circuits-v1).

# Current request and committed state

The three editor models use a single request and a view of the board and dialogue facts.<br>
The [projection](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/state/dataset.json) changes the state in 19,719 rows, preserving the original response and drawing hash.<br>
Apply this replacement to [editor-dialogue-v1](../../../profiling/assistant/editor-dialogue-v1) before loading the reference extensions.

The partitions remain 642,908 supervised training turns, 18,028 development turns and 23,822 test turns. Another 40,425 training rows only establish state. Never train on those turns. The three folders contain replacements in their original stream order, including rows whose effect hash or input changed. Use the [reconstruction and checking commands](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/state). Keep repeated session identifiers in order across alternate wordings.

* `input` carries the current reading and its literal evidence. The state contains only draw and talk observations.
* A link question stores the known end, the missing end and any competing node IDs. The original directed demonstration supplies the supervised label. At runtime the tool reads only the committed question and the new choice.
* Each row is a complete replacement. `calls`, `trace`, `response` and post-action hashes are supervision and checks. They must remain invisible until execution.
* The original wording and syntax are preserved. The test set had 140 records serialized without separate literal parts. They now use the same deterministic perception as training and live execution.
