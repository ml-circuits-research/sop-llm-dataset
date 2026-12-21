# Questions and follow-ups · E78

The answers modules adapt [SODA, Kim et al., Allen Institute for AI](https://huggingface.co/datasets/allenai/soda/tree/fdc848ab0183208ea7808206c91c724414d0a071). The source [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) terms and [attribution](../../../README.md#attribution) apply. The source conversations are synthetic. No replies were commissioned for these experiments.

The train (0–99), dev (100–119) and test (120–144) files index four consecutive alternating turns. The last sentence of the second turn matches a question in the certified toolVSS inventory. The standalone flag indicates that the entire second turn matches an inventory question. Module, uid and zero-based question index link back to the original readings. Text has been normalized and segmented in the source modules. Cases from the same conversation can overlap.

The overlap module compares a bot-produced question on an E75 input with the recorded next speaker's turn. The probes module records the actual toolVSS replies to controlled test inputs, distinct from the archived speaker's replies. The aligned-syntax module preserves the reader outputs for the twelve continuations after an exactly matched question. See the [measurement and limitations](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e78_answers).
