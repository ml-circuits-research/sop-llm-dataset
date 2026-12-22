# Claude Code diagram training supplements

Training only, with complete histories kept together. Opus ran via the installed Claude Code agent through an explicit pworker job. Its prompt was a packet of fictional diagrams without tool names, program or final label. The separate pworker SOL job received the original board and user messages. It could see the preceding actual response when present. It could never see the requested goal. No VSS prediction is being graded in these numbers.

| Cohort | Planned final requests | Exact independently executed scenes | Admitted | Distinct final texts | rVSS shapes |
|---|---:|---:|---:|---:|---:|
| [Previously failed author calls](retry/manifest.json) | 72 | 72 | 71 | 59 | 55 |
| [Two histories and one common follow-up](memory/manifest.json) | 384 | 384 | 384 | 181 | 81 |
| [One or two changes](multiple/manifest.json) | 960 | 958 | 957 | 957 | 634 |

The retry reuses failed training seeds. Never replace the original attempt or add the retry to an already measured fit. Memory includes 192 pairs on 192 different starting diagrams. Both branches must pass independently. Their shared final message deliberately hides which object is meant without history. A pair can still be solved using an earlier visitor mention alone. The multiple cohort has 670 accepted two-edit and 287 accepted single-edit requests. One request was unsupported by the checker, one produced a different board, and one had no usable rVSS input. Author and checker agreement can overstate how well the request resembles ordinary use.

Each manifest retains the pworker checker identity, Claude model, total measured submission times, per-admission costs and hashes. The times sum concurrent requests and include waiting. The retry does not incur the original diagram generation cost a second time. A structural shape masks literal and atomic values in the final rVSS reading. Raw author messages are in inputs.jsonl and part files. The blind prompts and returns are in jobs. The JSONL files verification and accepted contain every final decision and the admitted training subset. Earlier user messages, their syntax, prior calls, tool replies and board snapshots are in the history of each admitted follow-up.

[pworker author command](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tools/simulation/backward31) · [Execution IDs](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/tests/lineage/simulation/backward31/subscriptions.json)

## Second wording for each double edit

The [timeline writer](timeline/manifest.json) sees the same 670 approved training parents with both changes. Its middle frame presents the later board difference first. The author and the blind checker never see the other request. Of 670 new texts, SOL reproduced 667 end scenes. One more request had no usable SOP reading. All 666 admitted rewordings elicited the opposite action order from the blind checker, with 511 distinct final syntax shapes. Each pair has one shared underlying goal. Keep both descriptions together in training.

## What if the user already names the target?

[Named controls](control/manifest.json) preserve both prior exchanges from 192 pairs. The next request names a third node directly. 384 of 384 branches passed blind verification, with 192 distinct final requests and 168 syntax shapes. The intended scene is identical across both histories. Training on these controls makes it possible to measure whether references become less reliable when a last request sometimes overrides an earlier inspection.

## Existing objects versus new labels

[Balanced references](balanced/manifest.json) started from 1,080 parent boards. On 432 of these, a second request uses the same colour or shape as a new node name. The blind reader receives neither that alternative nor the planned reference manner.

| Intended reference | Proposed | Scene and manner recovered | Admitted with sibling |
|---|---:|---:|---:|
| Name | 360 | 360 | 360 |
| Position | 360 | 359 | 358 |
| Existing colour | 360 | 359 | 358 |
| New label | 432 | 430 | 429 |

All 1,512 descriptions were written. 1,509 reached the right scene, 1,508 also used the intended reference. Keeping only complete siblings leaves 1,505 including 429 matched pairs. The remaining descriptions were kept as failures. The row is horizontal throughout.

## Constructing a process diagram in a conversation

[Training conversations, paired variants and replays](stories/README.md) start from blank boards and include the actual editor replies. The [independent development panel](https://github.com/ml-circuits-research/nlu-demo/tree/main/benchmarks/webmeet/cases/context/stories35) uses separate authors and different commands.
