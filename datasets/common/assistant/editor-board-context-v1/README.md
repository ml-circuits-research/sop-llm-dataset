> **Legacy source format.** For current training use [editor-circuits-v1](../editor-circuits-v1).

# Independent boards during dialogue training

We changed only the initial board for 107,498 training sessions whose programs contain dialogue operations exclusively.<br>
The generator executed 165,398 affected turns and checked the unchanged tool events, message evidence and replies.<br>
Use this optional overlay on [the reference edition](../../../profiling/assistant/editor-reference-v1/). Do not append these rows to the training examples.

## Rebuild

In the order of the original stream, consume one replacement per training session when every row is supervised and all calls are dialogue calls. Check the source, session, turn count and SHA-256 of the original initial state. Start that session with the supplied `initial_state`. Replay its original syntax and tool calls to obtain subsequent states. Keep the development and test sessions, any mixed drawing session, and context-only sequences unchanged.

The overlay stores a single initial board per affected session. Each board has zero to eight nodes. Labels and colours come from the training partition. Names and colours are sampled independently of the dialogue topic. No turns were duplicated. The totals remain 730,491 supervised training examples, 20,670 development requests and 29,097 test requests. The separate [pronoun panel](../../../profiling/assistant/editor-reference-people-test-v1/) remains exclusively for evaluation.

See [the frozen manifest and counts](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/backgrounds/dataset.json), [reconstruction code](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/backgrounds/prepare.py) and [commands](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/backgrounds). The manifest hashes are for the uncompressed CSV bytes.
