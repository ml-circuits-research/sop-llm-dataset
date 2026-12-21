# Mixed interviews with a character sheet

**No complete conversations survived.** [Read the longest discarded prefix](example.md) or [inspect the count tables and losses](report.json). This pilot collected **training examples**. The VM executed proposed teaching calls. No learned policy selected them. An accepted call establishes that the archived action executed. It cannot establish whether a person would agree with the resulting profile.

## What failed

Of 131 scheduled turns, 46 reached the writer and 85 were never attempted. The writer returned 46 messages. Five responses enclosed a JSON object in a Markdown code fence. The strict JSON reader rejected them before rVSS. All 41 requests reaching rVSS yielded syntax. One failed on a tool argument before the VM could execute the call. The other 40 committed steps belong to incomplete sessions. **Use none of these turns as a complete training conversation.**

| Session | Planned | Committed | Failed turn | Failure | Never attempted |
|---|---:|---:|---:|---|---:|
| brief-001 | 12 | 6 | 7 | Fenced JSON on return to question | 5 |
| brief-002 | 14 | 9 | 10 | Fenced JSON on answer and edit | 4 |
| brief-003 | 10 | 9 | 10 | Fenced JSON on correction | 0 |
| brief-004 | 19 | 0 | 1 | Fenced JSON on short answer | 18 |
| brief-005 | 24 | 11 | 12 | Missing knowledge argument | 12 |
| brief-006 | 52 | 5 | 6 | Fenced JSON on story | 46 |

On [brief-005 turn 12](../../batches/live-v3/brief-005.json.gz), the visitor asked “what do gulls actually eat”. The actual syntax supplied `literal.gulls`. The training fact asked “What does a seagull eat?” and the reference program needed `literal.seagull`. That pointer was absent. The original failed call, syntax, literal inventory and reference are archived. No word or pointer was replaced. The separate [live-v4 pilot](../../batches/live-v4/jobs.json) uses new requests with a decoder for single fenced objects. It leaves the failures here intact.

## What the discarded prefixes contain

All 46 private writer requests and the 20 SOL prompts and label sets reproduced. Of the 20 personal turns, three declined the question. One asked to change subjects. Four answers explicitly resumed the interview. The only attempted correction, in `brief-003`, was rejected with the surrounding code fence. **No retraction executed.** The remaining six planned corrections were never attempted.

The 17 actual answers included six of exactly three words and four stories of 90–96 words, counting whitespace-separated words. The other seven answers had 28–32 words. SOL proposed 29 observations and the filter rejected 11 for disagreeing with the character. Seven direct observations and 11 inferences survived. Only two of those 18 observations pointed low. They covered 15 axes, none in both directions. Four of the 17 answers received no observation. One of those four had no proposal at all. The other three lost all proposed scores. None of the three declines received a proposal.

There were 17 drawing interruptions, three knowledge interruptions and three answers that included a drawing request. The VM created 12 nodes and four arrows, changed four colours, renamed four nodes and removed one. Five edits identified the target by position or a unique colour, including the removal of the unconnected rightmost node in `brief-005`. Of the 20 interruptions, 14 were followed by an answer to the same question, two by a decline, and four remained unresolved. Consecutive interruptions can share a question.

The prefixes contain 89 calls, 77 after the opening turn. Including STOP gives 129 decisions, 112 after the opening turn. At STOP the median dynamic length was 162 positions, the 95th percentile was 370 and the maximum was 445. Eleven turns exceeded 256. The [report](report.json) separates complete records from discarded prefixes and includes per-turn lengths, interruption IDs and every failed author response or call.

The [six situations](../profile-v1/situations.jsonl) cover two household or housing projects, two employment situations, a family story and a performing arts story. The 40 committed messages were distinct and gave 39 normalized patterns. No message matched any of the 540 visible development replies exactly or through `tools/pattern-overlap.py`. The discarded messages included 25 of at most 12 words. The development split contained none, so short-message overlap has no denominator. No sealed examples entered this check.

## What was requested

The [agenda](../../authors/brief-pilot.jsonl) reuses the same six fictional training visitors and projects as the [previous pilot](../live-v2/README.md). All variants belong to the same split. It schedules 131 turns, with 61 personal responses, 12 personal responses combined with drawing changes, 52 drawing interruptions and six factual questions. The requests include 20 three-word answers, 12 longer stories, five declines, five requests for a change of subject, ten explicit returns and seven opportunities to correct an earlier impression.

Opus saw the visitor's original situation and **all 54 preferences and strengths in plain language**, the exact open question, prior committed history and the current board. The writer received no instruction to show a specific dimension. The profile tool selected the question from the visitor's prearranged bank. The schedule still controls the type of reply, some lengths and the kind of drawing edit. Opus supplied the wording, the intended edits and the conversational action as separate fields. Factual questions rephrase [existing training examples](../../authors/knowledge-pilot.jsonl).

SOL saw the real open question, the response and public definitions. The private sheet, board, preceding exchanges and writer's instructions were absent. This report concerns the collector's **provisional** labels. It makes no claim of independent agreement with a second reader or of completeness. SOL's strength survives the filter when its direction agrees with the sheet. A direct observation needs the cited word on a syntax wire in the current response. Inferred observations have no source wire. The audit accounts for every rejected proposal. A missing score may reflect missing or contradictory labels.

Declines close the question without adding personal observations. A request to switch subjects also selects `action.switch`. Explicit returns use `action.resume`. A correction asks for both an answer to the current question and a qualification of an earlier impression. Only the writer chooses which active observation to retract. If none exists the collector requests an ordinary answer and records the reason. The original evidence remains in the history. A retraction removes the observation from the active profile. The filter excludes a new score for the withdrawn dimension in the same reply.

## Reproduce the audit

From the sibling `wireVM-webmeet` checkout, with Python 3.10 or later and Node installed, run

```sh
python3 tools/simulation/audit-live-v3.py --check
```

Omit `--check` to regenerate the two derived files. The audit reads the [job metadata](../../batches/live-v3/jobs.json), [requests](../../batches/live-v3/requests.jsonl), [writer outputs](../../batches/live-v3/job-8a09d0bc903c.author.jsonl), [SOL outputs](../../batches/live-v3/job-f547bc54a3b0.jsonl), [attempts](../../batches/live-v3/attempts.jsonl), [individual records](../../batches/live-v3/), [combined archive](../../batches/live-v3/records.jsonl.gz) and [manifest](../../batches/live-v3/manifest.json). No model runs.

The deterministic planner must reproduce the six full profiles and match the earlier [five-answer records](../../../../profiling/interview-v6/adaptive/job-136da51bf6c5.sessions.jsonl) wherever they overlap. The audit reconstructs writer instructions, compares the prompt hashes and pole order, decodes SOL choices, reruns label filtering and checks the archived calls and effects. It verifies the pending question through interruptions, current-turn evidence and earlier references, state digests, the final active profile and the drawing after each change. Verifying an object by description checks uniqueness on the actual board. Language still needs review. Replaying the executor itself is a separate check in `tools/simulation/live.mjs`.
