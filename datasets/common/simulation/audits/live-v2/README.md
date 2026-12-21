# Mixed interviews with complete visitor profiles

[Read the first complete dialogue and its recorded effects](example.md) or [inspect the counts and exceptions](report.json). The dialogue keeps the visitor's wording and the actual VM responses, including terse acknowledgments. The annotations quote selected wires from each recorded step. These are training examples. No learned policy chose the calls.

## What changed

The [first pilot](../live-v1/README.md) used a subset of each visitor's profile from an [earlier five-answer interview](../../../../profiling/interview-v6/adaptive/job-136da51bf6c5.sessions.jsonl). That subset contained only 7–10 scores. This collector used the original 54 assigned scores for every visitor. The audit reruns the deterministic planner in `tools/interview/briefs.mjs` and checks all six profiles against the [collection digest](../../batches/live-v2/jobs.json), the earlier scores, brief and question order. It checks the actual directions sent to the writer, including the request that failed later. No assigned direction was missing.

These are fictional visitors with scores assigned by the planner. A consistent assignment does not establish that someone's words reveal those scores. The same six training visitors, projects and [schedule of turn types](../../authors/live-pilot.jsonl) appear in both pilots. The messages were written afresh. Keep each visitor's variations in one split. Comparing the pilots cannot isolate the effect of changing the references.

## Where the labels come from

The profile tool chose an open question from a prearranged bank. The [Opus writer](../../batches/live-v2/job-c12bee3fdee6.author.jsonl) saw that exact question, the project, the committed history, the visible board and the [private instructions](../../batches/live-v2/requests.jsonl). Each answer had one requested direction and sometimes a second, optional one. Opus supplied both the message and any intended edits. Each factual detour rephrased a [preselected training question](../../authors/knowledge-pilot.jsonl). The audit checks the emitted drawing effects against the instructions and the factual response and proof references against the archive.

[SOL](../../batches/live-v2/job-474f755e43fd.jsonl) saw the current reply and public definitions only. It had no access to the question, prior turns or private profile. The audit decodes the A/B choices and strengths, reruns the offline filter in `tools/interview/observations.mjs` and compares every accepted call and rejection with the archive. Only the requested dimensions were eligible on that reply. The score had to agree in direction with the plan. SOL supplied the strength. A direct observation also required the cited word on a syntax wire of that same reply. Inferences have no source wire.

The audit checks question and reply syntax, prior history and state digests, each call and its output, the still-open question across interruptions, and persistence of the answers, observations and direct evidence in subsequent contexts and the final state. The checks establish consistency with the record. They cannot judge whether the interpretation or the fact was correct.

## Reproduce the audit

From the sibling `wireVM-webmeet` checkout, with Python 3.10 or later and Node installed, run

```sh
python3 tools/simulation/audit-live-v2.py --check
```

Omit `--check` to regenerate the report and the example. The script reuses the checks from `audit-live.py` and `audit-profile.py`, reads the [record archive](../../batches/live-v2/records.jsonl.gz) and compares it with the [per-session records](../../batches/live-v2/), [attempts](../../batches/live-v2/attempts.jsonl) and [manifest](../../batches/live-v2/manifest.json). No model runs. Executor replay is a separate step in `tools/simulation/live.mjs`.

## Retention and losses

**Five of six visitors completed their schedules.** Opus returned 94 messages for 98 planned turns. rVSS accepted 93. The only failed read was [live-001](../../batches/live-v2/live-001.json.gz) turn 6, on the visitor's account of a prism and streetlamps. The reader reported `The circuit failed the syntax check.` after the visitor had interrupted the question about a discovery to ask a factual question. The answer never reached SOL or the VM. Question `profile.question.4.1` stayed open. Four remaining turns were never attempted.

The five completed steps in that partial conversation still have `pack.accepted=true`. The outer record has `completed=false`. The complete-session numbers below exclude all five steps, 14 calls and two observations from that prefix. The archive retains the prefix, the failed request and the original writer response. Across the prefix and complete sessions, all 65 personal replies that reached SOL have reproducible prompt hashes, polarity order, scores and filtering decisions.

| Complete record | Turns | Calls | Personal replies | Retained scores | Interruptions | Peak positions at STOP |
|---|---:|---:|---:|---:|---:|---:|
| live-002 | 16 | 49 | 12 | 7 | 4 | 909 |
| live-003 | 8 | 23 | 5 | 3 | 3 | 485 |
| live-004 | 14 | 41 | 10 | 6 | 4 | 822 |
| live-005 | 20 | 58 | 14 | 8 | 6 | 1,089 |
| live-006 | 30 | 88 | 21 | 19 | 9 | 1,504 |
| Total | 88 | 259 | 62 | 43 | 26 | 1,504 |

Thirty personal answers also included drawing instructions. The other 26 messages comprised 21 drawing interruptions and five factual questions. The VM created 35 nodes and 36 directed links and made 11 colour changes. All 26 interruptions preserved the pending question until its answer. In `live-004`, turns 8 and 9 interrupted the same question before the answer on turn 10. This accounts for 25 distinct returns. Each complete interview ended with a new open question.

After turn one came 244 of 259 calls, 327 of 347 decisions including STOP, and 40 of 43 observations. At STOP the median dynamic sequence length was 556 positions and the 95th percentile was 1,308, using nearest ranks. Of the 88 turns, 77 exceeded 256 positions, 50 exceeded 512 and 13 exceeded 1,024. None exceeded 2,048. The report includes individual positions, length buckets and counts by turn number.

## What survived filtering

**Low directions are underrepresented across the pilot.** Out of 46 requested low directions only 10 survived. Of 48 requested high directions, 33 survived. The optional low direction produced no retained score in 18 opportunities. Optional directions were explicitly conditional in the writing instructions. These figures reflect both what the writer expressed and what the reader could infer without the question.

| Requested direction | Requests | No proposal for this axis | Rejected | Retained |
|---|---:|---:|---:|---:|
| Primary low | 28 | 8 | 10 | 10 |
| Primary high | 34 | 7 | 0 | 27 |
| Optional low | 18 | 17 | 1 | 0 |
| Optional high | 14 | 8 | 0 | 6 |

SOL made 127 proposals. Of these, 73 fell outside the requested axes for that reply, 10 disagreed with the assigned direction and one lacked its cited syntax word. The remaining 43 observations included 25 with current-turn evidence and 18 inferences. The audit verified that each piece of direct evidence persisted. Of the 62 personal replies, 23 had no score, 35 had one and four had two. This gives 0.69 observations per personal reply. The 43 observations covered 29 of 54 axes. Only six axes appeared in both directions. See `profileDirections`, `missingDirections` and `noObservation` in the report for the full lists. A reply with no retained label can still contain relevant information.

## Variety and overlap

The [editorial groups](../profile-v1/situations.jsonl) for the five complete visitors comprise two household or housing situations, two employment situations and one family situation. The lost visitor was the only performing arts example. All 88 complete-session replies and their normalized patterns are distinct. None match any of the 540 visible development replies exactly or under `tools/pattern-overlap.py`. Both sides have zero messages of 12 words or fewer, so the standard short-message overlap percentage is undefined. The audit used no sealed cases.
