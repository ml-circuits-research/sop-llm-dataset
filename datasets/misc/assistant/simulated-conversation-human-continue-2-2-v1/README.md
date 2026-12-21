# Open conversations

The human model improvises using the visible board and earlier visible messages. Its private inspiration is a first speaker opening from the training partition of [SODA by Kim et al., Allen Institute for AI](https://huggingface.co/datasets/allenai/soda/tree/fdc848ab0183208ea7808206c91c724414d0a071), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Each brief records its source and an interest. Neither role receives a target state.

The assistant has the current request and public state. It emits one SOP call per decision. The executor supplies the real results, answer and subsequent state. The objectives table stores attribution only. A session may end without achieving anything in particular. The training unit is one committed request with its own current world and tool sequence. Rolled-back actions stay in the trace only. Successful execution does not guarantee conversational correctness.

Training only. Never include this module in evaluation. See edition.json for the models, protocol=sop-result-teacher-memory, source revision, reader and cost. The manifests cover one-line compressed CSV records, including public contexts at each decision.

A seed of the form `continue-S-O` resumes existing training conversations from the open edition of shard S at ranked offset O. The parent descriptor in each brief identifies the source, its digests and its session. The continuation contains new turns only. Replay the original committed programs first. The continuation loader verifies every saved world and marks all inherited requests as context only. Never score or supervise the inherited requests a second time.

## Interrupted run and reconstruction

Only previously committed training conversations supply context. The saved continuation includes diagnostic failures. End of credit is a collection boundary, never an assistant action or a training target. See edition.json for the attempted, stopped and unstarted sessions.

The contexts table stores four SHA-256 digests per decision. The complete SOP snapshots are reconstructed by sop-wireVM experiments/simulated_conversation/curate.py Edition.rows("contexts"). Start with the public_context of the turn. After each accepted action append the action and result, each separated by one newline. A rejection appends nothing. The saved world stays equal to before until commit, when it becomes after. The decoder checks all four digests on each step. All other tables retain the original bytes.
