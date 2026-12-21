# Live mixed interviews, first pilot

[Read a complete conversation](example.md) or [inspect the counts and exceptions](report.json). The example takes the first complete record in archive order. It quotes the initial question, every visitor message, the actual VM responses and the emitted effect wires. Short acknowledgments such as `arrow.` are verbatim.

**Use this batch for diagnosis.** The collector passed incomplete reference profiles into the author and label filters. Preserve the original calls and rejection reasons so the loss can be measured. Training on the missing observations as if they were deliberate abstentions would reward stopping too early.

## What was collected

The [agenda](../../authors/live-pilot.jsonl) scheduled roles for each turn and a project for each of six returning fictional visitors. The profile tool selected questions from each visitor's prearranged bank. Opus wrote one message after seeing the current question, previous committed conversation, project and actual board. When requested, the same author supplied the drawing edits. A [previously chosen training fact](../../authors/knowledge-pilot.jsonl) supplied the desired lookup and answer for each knowledge detour. The writer supplied the new wording.

SOL saw the current message and public definitions only. It saw neither the actual open question nor the visitor's brief. Its observations were filtered before the VM executed the teaching calls. The recorder checked the result against the intended diagram, factual answer and profile state. This is a training-data audit. No learned policy was assessed.

## What went wrong

The source visitors came from [earlier five-answer interviews](../../../../profiling/interview-v6/adaptive/job-136da51bf6c5.sessions.jsonl). The stored `reference` values describe just the dimensions assigned during those interviews. Each visitor retained only 7–10 scores out of 54. A new, longer interview can reach dimensions outside that subset.

In this collector version, the author request chose the high pole when a reference was missing. The filter then supplied an undefined value for that same dimension, causing it to count as a disagreement. For example, in `live-001` turn 2 the author was asked for the long view and SOL proposed 4 for `horizon`. The dimension was missing from this visitor's saved references. The log says `disagree`. The audit records this as `missingAssignedReference` without changing the log or creating any new labels.

Dimensions proposed by SOL outside the requested ones remain separately counted as `noReference`. They are unverified. A missing observation says nothing about the visitor's actual preference.

## How to verify

From the sibling `wireVM-webmeet` checkout, with Python 3.10 or later, run

```sh
python3 tools/simulation/audit-live.py --check
```

The script uses the [archived requests](../../batches/live-v1/requests.jsonl), [job identifiers](../../batches/live-v1/jobs.json), raw author and SOL responses, [attempts](../../batches/live-v1/attempts.jsonl), [individually saved conversations](../../batches/live-v1/) and [combined archive](../../batches/live-v1/records.jsonl.gz). Running without `--check` regenerates `report.json` and `example.md`. No model runs. Replay of the VM itself is a separate check in `tools/simulation/live.mjs`.

For each committed step the audit compares request digests, prior messages and board, current question ID, its syntax, the reply syntax and the recorded call targets. It checks that a detour does not close the open question and that later answers refer to the same ID. For direct observations the cited syntax wire must belong to the current turn and contain the cited word. The stored evidence and observation must remain present on later turns and in the final state. These checks establish linkage. A human still has to judge the meaning of the language or the quality of a factual answer.

## Measured outcome

All six interviews reached the scheduled length. The writer returned 98 messages, rVSS read all 98, all 98 transactions committed, and no session or prefix was discarded. Of 69 personal answers, 34 also requested drawing edits. The other turns comprised 23 drawing detours and six factual questions. The sketch requests produced 39 nodes, 37 directed links, 15 colour changes and one rename.

| Record | Visitor turns | Tool calls | Personal replies | Retained scores | Detours | Peak positions at STOP |
|---|---:|---:|---:|---:|---:|---:|
| live-001 | 10 | 26 | 7 | 2 | 3 | 602 |
| live-002 | 16 | 42 | 12 | 0 | 4 | 899 |
| live-003 | 8 | 22 | 5 | 1 | 3 | 483 |
| live-004 | 14 | 36 | 10 | 0 | 4 | 822 |
| live-005 | 20 | 52 | 14 | 1 | 6 | 1050 |
| live-006 | 30 | 73 | 21 | 5 | 9 | 1434 |

After the first turn came 235 of 251 tool calls and 327 of 349 decisions including STOP. The median dynamic sequence length at STOP was 527 positions. Of 98 turns, 81 exceeded 256 positions, 51 exceeded 512 and 11 exceeded 1,024. None exceeded 2,048. All 29 detours preserved the open question. There were 28 returns because the visitor in `live-004` drew on turn 8 and asked a factual question on turn 9 before answering on turn 10. Each scheduled conversation ends with a new question pending.

**Only 9 observations survived on 69 personal answers.** Eight were direct and one inferred. Direct observations all had valid current-turn evidence. Sixty answers had no score, nine had one, and none had multiple scores. The eight represented dimensions and 46 missing dimensions are in `profileDirections` and `axesWithoutScores`.

| Audit finding | Count |
|---|---:|
| Primary axes requested without a saved reference | 44 of 69 |
| Optional axes requested without a saved reference | 25 of 34 |
| SOL proposals | 158 |
| Proposals outside the requested dimensions | 101 |
| Proposals on requested dimensions lacking a saved reference | 40 |
| Proposals conflicting with an available reference | 8 |
| Retained proposals | 9 |

The original collector grouped both 40 and 8 under `disagree`. These are separate in `auditedRejections`. Missing references count requested axes even when SOL proposed nothing on that axis. Lost proposals count only actual suggestions.

All six IDs are training visitors reused from the profile cohort. The [editorial situation assignments](../profile-v1/situations.jsonl) cover two household or housing situations, two employment situations, one family situation and one performing arts situation. This pilot supplies no additional independent visitors. All 98 replies are distinct and have zero exact or normalized matches among the 540 visible development replies. Neither split has a reply of 12 words or fewer, so the standard short-message percentage from `tools/pattern-overlap.py` is undefined. This comparison uses no sealed material.
