# Independent diagram edits in one message

The [generator and executor replay](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tools/simulation/composition60) start from a board and a typed plan. The two splits each contain every ordered sequence of length one to four using colour, size, shape, rename, node creation and directed connection. Both splits cover the same operation sequences on different boards. The same six writers also receive the writer-transfer scenes with separate development instructions. No writer-transfer scene is eligible for training. The [split register](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/models/splits.json) keeps them out of training.

- Each request targets distinct original objects. A creation uses a fresh name. The generator checks the steps individually and together, with lookup and with the assigned object IDs. The first scene layout produced overlaps, preserved in `initial-overlaps.json`. The stored plans use a wider layout.
- The [author packets](../backward31/subscription/composeauthor60) carry training instructions and typed changes for each scene. Claude Code Opus packet 1 took two turns and failed the single-turn contract. The original and its [retry](../backward31/subscription/composeretry60) are preserved. Only the retry enters replay.
- Each writer's compressed records include the request, the reader output when available, attempted bindings, final state and assistant reply on success. The corresponding JSON counts failures and pins the reader, plan and packet digests. The raw digest covers uncompressed lines.
- Accepted means that the assigned plan is representable and produced the original effect. Whether the wording faithfully expresses the plan remains a separate question. Only accepted rows are used in the compose71 training schedule. The validation records count executor replays, separate from learned policy predictions.

## Training split

Each writer received the same 1,554 plans before replay. The six submissions cover all 1,554 parents after verification. Every rejected record is retained. The [schedule](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/tests/lineage/simulation/compose71/schedule.json) assigns each parent equal weight, shared between writers and divided across decisions.

| Author | Accepted | Rejected | Receipts |
|---|---:|---:|---|
| [opus](opus.json) | 1461 | 93 | [pworker](../backward31/subscription/composeauthor60) |
| [sonnet](sonnet.json) | 1495 | 59 | [pworker](../backward31/subscription/sonnetcompose60) |
| [haiku](haiku.json) | 1522 | 32 | [pworker](../backward31/subscription/haikucompose60) |
| [sol](sol.json) | 1504 | 50 | [pworker](../backward31/subscription/composeauthor60) |
| [terra](terra.json) | 1467 | 87 | [pworker](../backward31/subscription/terracompose60) |
| [luna](luna.json) | 1359 | 195 | [pworker](../backward31/subscription/lunacompose60) |
