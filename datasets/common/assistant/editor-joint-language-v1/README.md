# Two things in one message

Each row continues a known history with two requests, or a statement and a request. The four families ask for both speakers’ names, revisit a person’s name and city, give a new city and ask for a name, or correct a city and ask for a name. Each eligible target produces **two supported replies** in the same transaction. One successful first answer is insufficient.

| Split | Attempted | Eligible | Distinct texts | Previous turns | Public wires before syntax | Total positions |
|---|---:|---:|---:|---:|---:|---:|
| train | 800 | 680 | 570 | 62–114 | 113–175 | 153–225 |
| dev | 240 | 216 | 185 | 47–51 | 117–120 | 151–177 |

Only `train.csv.gz` with `disposition=candidate` can contribute to learning. `dev.csv.gz` with `disposition=probe` is a diagnostic on separate sessions with the same four intent families. The 43 eligible dev requests with wording found in this training overlay are marked separately. This panel does not measure unprompted human language. The two subscription models wrote and cross-checked examples on both sides.

* The training key is the SHA-256 recipe ID from [interleaved returns](../editor-interleaved-v1). A [single request](../../../profiling/assistant/editor-return-language-v1) can share that prefix. These are alternatives. Do not append one after the other.
* Development keys hash the serialized source session line without LF in the pinned dev file. `board` identifies the development drawing history. Restore both through the same JS executor as in training. `point` is the original zero-based session index. `prior_turns` includes inserted edits.
* Give the policy only public state and the current syntax, then each executed result in order. `calls` are targets. `answers`, `sources`, `shown` and after hashes are checks. Keep all verification metadata, including family, private from the policy.
* Eligibility requires independent peer agreement, rVSS syntax and successful JS replay of both supported results in the policy window. Keep rejected proposals for audit. The verifier does not certify every paraphrase as unambiguous.

See `edition.json` for prompts, input digests, split, reader and menu. `packets.csv.gz` traces the writing and checking jobs through PWorker. Subscription cost is unknown. [Reproduction code](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/world_context) starts with joint_source.py. No test prompts or owner chats are included.
