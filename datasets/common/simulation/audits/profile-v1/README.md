# Audit of the first 108 profile visitors

The [training archive](../../batches/profile-v1/manifest.json) contains 102 complete interviews with five replies each. The other six visitors had an unreadable reply. Only the 102 complete histories count toward the training labels below. The archive documents **teaching calls executed by the VM**. These figures do not measure a trained policy.

[report.json](report.json) contains the counts, raw input hashes, failed visitor IDs and exact reasons. [situations.jsonl](situations.jsonl) gives one short description and group for each fictional visitor. OpenAI Codex (GPT-6, agent `/root/data`) assigned these groups individually after reading each brief. They describe the main situation in the brief, which may differ from the occupation or topics mentioned in replies. For example, a bookshop owner's dilemma about making room for homework falls under housing.

## Reproduce the count

With the two repositories side by side, run the following in `wireVM-webmeet` with Python 3.10 or later.

```sh
python3 tools/simulation/audit-profile.py --check
```

Omit `--check` to regenerate only this report. The script reads [the preassigned starts](../../../../profiling/interview-v6/briefs/starts.json), the four [adaptive writer jobs and their SOL logs](../../../../profiling/interview-v6/adaptive/), the [compressed records](../../batches/profile-v1/records.jsonl.gz) and [visible development split](../../../../profiling/interview-v6/development/). It checks visitor identity, question and answer hashes, retained calls, rejected suggestions, step positions, turn continuity and archive hashes. It uses no model, sealed examples or public benchmark cases. The offline tool in `tools/interview/check-adaptive.mjs` replays the profile annotations. The separate `tools/simulation/record.mjs` writes the VM archive.

## Attempts and exclusions

| Visitor author | Visitors | Writer requests | Replies read successfully by rVSS | Reader failures | Accepted sessions | Archived observations |
|---|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 104 | 513 | 509 | 3 | 101 | 371 |
| qwen4-35b-a3b | 4 | 14 | 11 | 3 | 1 | 2 |
| Total | 108 | 527 | 520 | 6 | 102 | 373 |

An extra attempt at `adaptive-transfer-094` ended on the second reply at the writer's token limit. The [interrupted history](../../../../profiling/interview-v6/adaptive/job-3137c0c89d2b.attempts.jsonl) remains available. Its later retry succeeded. That makes 109 attempts for 108 visitors. The 527 writer requests yielded 526 complete replies. Of these, 520 reached SOL. Ten readable replies carrying four observations were discarded with their incomplete histories. The writer jobs used different prompts, budgets and cohort sizes, so the counts cannot rank the authors. The earlier Qwen job has no separate writer stop log.

The 108 final attempts contain 3 sessions with one reply, 1 with three, 1 with four and 103 with five. One fifth reply failed the reader. The reader found no legal move on `adaptive-data-136` turn 1 and `adaptive-data-088` turn 3. Syntax checks failed on `adaptive-data-157` turn 5, `adaptive-data-116` turn 1, `adaptive-transfer-077` turn 4 and `adaptive-transfer-213` turn 1.

## Turn depth and input size

| Reply index | Tool calls | Calls plus STOP | Retained observations | Replies without a score | Positions at STOP, median / maximum |
|---|---:|---:|---:|---:|---:|
| 1 | 282 | 384 | 78 | 29 | 162 / 449 |
| 2 | 279 | 381 | 75 | 32 | 208 / 577 |
| 3 | 278 | 380 | 74 | 33 | 255 / 797 |
| 4 | 274 | 376 | 70 | 35 | 296 / 977 |
| 5 | 280 | 382 | 76 | 30 | 346 / 1120 |

Turns 2–5 account for 1,111 of 1,393 calls and 295 of 373 observations. Each reply closes a question, optionally adds scores, asks the next question and ends with one STOP decision. Position counts measure the dynamic wire sequence, including the decision position, and exclude shared public constants. At STOP, 249 replies exceeded 256 positions, four exceeded 512 and one exceeded 1,024. Medians and 95th percentiles use nearest rank.

## What survived annotation

The profile tool chose questions from a bank ordered in advance per visitor. The opening conditions covered each of the 54 dimensions in both directions. Later questions depended on the executed teaching history. The visitor author saw the situation, current intended meaning, dialogue and actual question. SOL received public definitions and only the current anonymous reply. Answers that rely on a question or previous conversation may therefore lose evidence.

Among complete sessions, SOL proposed 991 observations. The filter removed 577 without an assigned reference, 39 with conflicting direction and two without the exact source wire required for a direct statement. It kept 255 direct and 118 inferred observations. Across 510 replies, 159 had zero, 329 had one and 22 had two. That averages **0.731 observations per reply**, including 0.500 direct. All 43 replies whose author was asked to provide no fresh information fall in the zero group. Missing observations remain unknown.

The `directions` table in the report covers every dimension. Scores 1 and 2 point low, 4 and 5 point high. No neutral scores were retained. Eight poles have no examples after filtering. They are the low ends of `practical`, `systems`, `opportunity`, `care`, `optimism` and `perspective`, and the high ends of `product` and `community`.

## Variety and split

The first wave uses 108 distinct training IDs from the original schedule. The 108 development visitors were written separately by Codex agents. All 432 planned training IDs are disjoint from the development IDs. Both splits deliberately share 54 question texts. Comparisons below concern visitor replies.

All 510 training replies and all 540 development replies are distinct within their splits. No development reply matches training exactly or after applying `tools/pattern-overlap.py` to complete messages. **The standard short-message percentage is undefined** because neither split contains a reply of 12 words or fewer. The broader comparison cannot detect semantic paraphrases. The normalizer yields 509 training patterns because two different replies are each enclosed in quotation marks and reduce to the same placeholder. They are `adaptive-transfer-105` turn 3 and `adaptive-transfer-085` turn 5. The development reader failed on `dev-023` turn 3 and `dev-047` turn 1. Both texts remain in the overlap count.

| Primary situation | Visitors | Accepted | Share of all visitors |
|---|---:|---:|---:|
| Arts, performance and media | 12 | 12 | 11.1% |
| Community and shared spaces | 8 | 8 | 7.4% |
| Employment and working hours | 12 | 12 | 11.1% |
| Family, care and memories | 19 | 18 | 17.6% |
| Household and housing | 10 | 10 | 9.3% |
| Research, archives and heritage | 8 | 7 | 7.4% |
| Small business and trade | 19 | 17 | 17.6% |
| Sport, travel and recreation | 13 | 11 | 12.0% |
| Teaching and study | 7 | 7 | 6.5% |
