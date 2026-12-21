# Mixed interviews with complete character sheets and a JSON transport check

[Read the first complete dialogue](example.md) or [inspect the counts, failures and evidence](report.json). These are supervised training records. The VM executed the proposed actions. No learned policy chose them.

## What survived

**Four of six sessions completed.** All 131 scheduled turns were attempted. One writer response stopped at its 1,024-token limit on `brief-003` turn 10, during an attempted correction. The interruption happened before decoding. Of the 130 delivered responses, 112 were bare JSON objects and 18 were complete fenced objects. The decoder accepted all 130. On `brief-004` turn 19, also a correction, rVSS rejected the syntax. The 9 and 18 earlier steps in those two sessions remain archived as discarded prefixes. All 131 writer requests and 71 SOL decisions reproduced. The [report](report.json) lists both losses, their raw inputs and their preceding state.

| Complete record | Turns | Calls | Answers excluding declines | Scores emitted | Retracted | Active observations | Distinct active axes | Peak positions at STOP |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| brief-001 | 12 | 23 | 5 | 1 | 1 | 0 | 0 | 761 |
| brief-002 | 14 | 35 | 7 | 9 | 1 | 8 | 7 | 668 |
| brief-005 | 24 | 56 | 11 | 12 | 1 | 11 | 8 | 827 |
| brief-006 | 52 | 119 | 26 | 29 | 2 | 27 | 20 | 1,681 |

The four complete histories contain 102 messages and 233 tool calls. Of these calls, 223 came after the first message. Of 335 decisions including STOP, 321 came after that first message. The median dynamic length at STOP was 424 positions, the 95th percentile was 1,394 and the maximum was 1,681. Of 102 turns, 81 exceeded 256 positions, 47 exceeded 512, and 19 exceeded 1,024. None exceeded 2,048.

All 16 requested three-word answers had exactly three words. Five of the nine planned long stories had 70–100 words. Across the 49 actual answers, 14 contained at least 70 words. The longest contained 177. Counts use whitespace boundaries. Seven additional turns declined a personal question, including three explicit requests to switch subjects. The VM asked to continue on 45 turns, resume on eight and switch subjects on three.

The 42 drawing interruptions and four factual interruptions all preserved the same open question until it was answered or declined. Some interruptions were consecutive. The 34 distinct returns ended in 29 answers and five declines. Nine personal turns also included drawing changes. In total the VM created 22 nodes and 12 arrows, made eight colour changes, renamed eight nodes, removed six and enlarged one. Thirteen edits identified their object by a unique colour or its position.

## Coverage after filtering

SOL proposed 80 observations across 56 personal turns. The filter rejected 28 for disagreement with the private plan and one on the dimension being withdrawn. Of the 49 substantive answers, 17 received no observation. Eight of these had no proposal. The remaining nine lost every proposal. The seven declines also received no proposals. The 51 retained scores give 1.04 observations per substantive answer, or 0.91 per turn including declines.

The VM emitted 29 direct observations and 22 inferences, spread over 30 axes. **Only five pointed low.** All five withdrawals removed high observations. The final active totals were 27 direct observations and 19 inferences across 27 axes. No axis appeared in both directions. The last session alone supplied 27 of the 46 active observations.

A correction can improve the conversation yet leave an incomplete record. In `brief-002` turn 14, the visitor explained that they had managed suppliers for years. SOL proposed a stronger score of 5 for operations. The transaction withdrew the earlier 4 but suppressed the new 5 under `withdrawnImpression`. That stronger experience is missing from the resulting profile. The original and corrected messages for each withdrawal appear together in the report.

The four complete visitors came from four [situation groups](../profile-v1/situations.jsonl), one each in arts, family, work and housing. The 102 recorded messages have 102 distinct texts and 100 normalized patterns. Neither exact nor normalized matching against the 540 visible development replies found any overlap. Of these training messages 65 had at most 12 words. Development had none this short, so the short-message overlap rate is undefined. No sealed cases were read.

## A profile can end up empty even when the conversation works

In [brief-001](../../batches/live-v4/brief-001.json.gz), the visitor described an accident investigation in 100 words and later described spending two nights reading technical specifications. SOL proposed scores for comparing evidence, research and learning. All three directions conflicted with the private plan. The visitor also gave a three-word answer that received no proposal.

Turn 7 produced the only retained score in this dialogue. The visitor described being paid twenty euros to wire fairy lights. On turn 12 they explained that a neighbour had arranged it through their mother and offered money for a favour. They had neither sought the work nor named a price. The recorded correction withdrew the earlier sales observation while answering the current question about choosing a colleague. SOL's proposal on reconsidering one's views conflicted with the assigned direction as well. **The last turn left no active observations.** This example shows why an unlabelled answer cannot be treated as an instruction to score nothing.

## What changed

The [previous pilot](../live-v3/README.md) lost five conversations because the writer enclosed one object in a Markdown JSON code block. This batch made new requests. `tools/simulation/writer-json.mjs` accepts a single object as bare JSON or inside one complete lowercase JSON fence. It rejects surrounding prose, invalid JSON and multiple objects. The audit reruns that decoder on every raw writer response and checks its code hash. The original logs remain unchanged.

Both pilots use the [same agenda](../../authors/brief-pilot.jsonl), six returning fictional training visitors, private profiles, question banks and instructions. Each writer request contains a situation, all 54 assigned preferences and strengths in plain language, the exact open question, the current board and the committed exchanges. It prescribes no specific dimension to express. The schedule specifies the activity, certain lengths and the type of drawing edit. Opus supplies the wording, structured edits, conversational action and any chosen retraction. A [preselected training example](../../authors/knowledge-pilot.jsonl) supplies each factual query and expected effect. Different replies make this a new collection with shared visitors. It is unsuitable as independent validation.

SOL receives the real open question, current response and public definitions. The private sheet and prior history never enter that request. The collector checks proposal directions against the character sheet and keeps SOL's strength. An observation marked as direct needs a cited word in the current syntax. An inference needs no source pointer. The filter also excludes observations on a declined answer and a new score for a dimension being withdrawn on the same turn. This report covers the original provisional labels. No second reader is implied.

A turn can defer the open question while working on the board or looking up a fact. When the visitor returns, the original question must still be open. A decline closes it with `status.declined`. Switching subject also uses `action.switch`. Explicitly returning after a detour uses `action.resume`. A correction must refer to a previously active observation while answering the current question. The VM preserves earlier evidence and removes that observation from the active profile. The report separates emitted observations from those still active at the end.

## Reproduce the audit

From the sibling `wireVM-webmeet` checkout, with Python 3.10 or later and Node installed, run

```sh
python3 tools/simulation/audit-live-v4.py --check
```

Omit `--check` to regenerate the report and example. The script shares the live-v3 checks and reads the [job metadata](../../batches/live-v4/jobs.json), [requests](../../batches/live-v4/requests.jsonl), [writer outputs](../../batches/live-v4/job-2e5c04b14676.author.jsonl), [SOL outputs](../../batches/live-v4/job-60041f54de71.jsonl), [attempts](../../batches/live-v4/attempts.jsonl), [individual records](../../batches/live-v4/), [combined archive](../../batches/live-v4/records.jsonl.gz) and [manifest](../../batches/live-v4/manifest.json). No model runs.

The deterministic planner must reproduce each full profile and its earlier [partial scores](../../../../profiling/interview-v6/adaptive/job-136da51bf6c5.sessions.jsonl). The audit rebuilds writer prompts, checks SOL's prompt hashes, polarity order, choices and strengths, and recomputes proposal filtering. It checks question continuity, syntax, evidence references, board edits, final active scores and state hashes against the actual archive. The unique-target checks use the board as it existed just before each edit. Technical consistency does not establish that every interpretation was right. Executor replay is a separate check in `tools/simulation/live.mjs`.
