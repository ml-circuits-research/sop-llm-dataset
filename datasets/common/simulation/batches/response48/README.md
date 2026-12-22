# Opus profile invitations and follow-up replies

The training candidate retains every attempt. All user messages assigned in this round were written by Claude Code Opus through the pworker subscription. [Opening assignments and receipts](../backward31/subscription/entryauthor49/) cover 540 greetings and 540 requests to be interviewed. [Reply assignments and receipts](../backward31/subscription/responseauthor48/) cover 54 profile questions, seven possible outcomes and ten writing directions per outcome. There were 49 packets. The earlier conversation starters are reused only to establish context for a reply.

| Archive | Assigned | Accepted by replay | Target turns after overlap check |
|---|---:|---:|---:|
| [Opening](entry/summary.json) | 1,080 | 1,076 | 1,056 |
| [No evidence](neutral/summary.json) | 540 | 534 | 534 |
| [Decline](refusal/summary.json) | 540 | 539 | 539 |
| [Five score levels](infer/summary.json) | 2,700 | 2,672 | 2,672 |

Each records.jsonl.gz includes failed attempts, the initial board, complete tool transactions and both sides of the dialogue where execution succeeded. The actual interview tool asks the assigned question using its bank tie order. Its wording and SOP reading are checked. The writer's assigned intent is weak supervision. A successful replay verifies execution and pointers. It cannot validate a psychological interpretation.

These are training-side inputs, including the first-voice probes, with no independent accuracy claim. [Split registry](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/models/splits.json) · [Public overlap and manifests](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tests/lineage/simulation/response48). Two greeting variants overlap visible development wording. Both parent families are retained here and excluded from the interactive training projection. Six declines match earlier training text. The overlap audit lists the exact sources checked. No sealed prompts were consulted.

## Reproduce from receipts

From wireVM-webmeet use the scripts in [tools/simulation/response48](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tools/simulation/response48). Run assign.mjs and entry49.mjs with Node to verify the allocations. Invoke collect.mjs with a new absolute output directory and the argument entry for openers, then with a separate directory and no extra argument for replies. No new author call is needed.

For the archived board representation, run replay.sh via pworker from the workspace root, passing the matching absolute directory and one of entry, neutral, refusal or infer. This reads and executes the full plan and checks each accepted transaction again during packing.

For training, use the interactive projection. From wireVM-webmeet, run exposure.py, then the following per kind in a pworker job with a fresh absolute work directory. This adds the same initial layout wire as the browser, replays the plan and recomputes every pointer. It requires identical user and assistant syntax, calls, published wires and history. The first question is context for reply training and has its own independent opening pack.

```sh
node tools/simulation/response48/interactive.mjs "$kind" "$work/$kind"
python3 -B tools/simulation/conversationPlans38/pack.py "$work/$kind" "$work/packed/$kind"
```

These records did not participate in the balanced45 fits. A projection with and without the layout represents the same underlying examples and must never be counted twice.
