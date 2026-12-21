# Drawing edits during a dialogue

Training only. These are synthetic interleavings of existing training requests. Every transition was replayed with the JavaScript executor. The original partitions, targets and utterances are intact. No owner chats or model evaluation requests occur in this module.

There are 6,027 source conversations, 128 drawings, 50,475 request contexts and 9,099 distinct case-folded, whitespace-normalised texts. Every listed request has at least ten earlier committed user messages and 102–177 public world wires before the current user turn. There are 50,459 distinct tuples of public prefix, text and syntax. Sixteen repetitions have identical labels, answers and subsequent public states. The same instruction often occurs in different circumstances.

## How to reconstruct a session

* Verify the parent edition in [editor-board-histories-v1](../editor-board-histories-v1) and the uncompressed table digests. Recreate the common training stream from [editor-context-v1](../../../profiling/assistant/editor-context-v1). Match the original dialogue by its SHA-256 over one recipe JSON line excluding the newline.
* Start with an empty drawing. Apply the parent board's first `cut` commands on that board, in ordinal order. These are earlier context. Then follow rows for the recipe in `step` order, without resetting the clock or memory. For `dialog`, `origin` indexes the dialogue recipe. For `edit`, `origin` is a zero-based parent board ordinal and its verified call already points at the correct objects. The donor supplies the original text and soplang-nlu reading.
* `point` identifies the return to the conversation. `gap` is the number of intervening edits. Rows with `resume=1` mark exactly one return per recipe. Check the SHA-256 digests of public wires before and after each request and the executor response. The public state is the SOP serialization of context wires separated by newlines without a trailing newline. `positions` includes the current request and all decisions through STOP.
* `first_source_operation` counts the original calls before translation to the 66-operation menu. At training time rebuild pointers through the executor. Never feed a digest, target, response, merged transcript or subsequent state to the policy.

The simulator checks the original response and every assertion, entity, mention and pending question with adjusted turn numbers. Every edit must reproduce the expected drawing and leave dialogue memory intact. This checks state preservation under these particular detours. It cannot certify the original semantic label or the naturalness of the transition. Only 621 distinct formulations appear at the 6,027 returns. The 770 possessive requests use just two texts. The 23,897 intervening edits reuse 933 source sessions. Do not count them as independent human edits or automatically weight them by repetition.

See the [reproduction guide](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/world_context) for the exact generator and comparison. Source file hashes are in edition.json.
