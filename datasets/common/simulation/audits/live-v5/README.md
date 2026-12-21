# Visitor-initiated mixed interviews

This training pilot starts each interview with an **empty profile and no prior question**. The visitor writes first. The VM can record observations from that opening and ask the first question. An opening observation must have no answer pointer. It can still cite a word in the current reply. A later correction can retract it.

## Authorship and design

A Codex agent authored six [fictional character sheets](../../authors/characters-pilot.jsonl) for this pilot. Each identifies the earlier training visitor whose situation and project it develops. These are new variations of the same six subjects, all kept in training. The backgrounds are planning material, separate from the actual visitor messages. They assign 27–30 dimensions per person and leave the rest unspecified. The 172 assigned scores include 79 low and 93 high directions. Across all six plans, both directions of all 54 public dimensions occur. This measures the plans only.

Each of the [previous schedules](../../authors/brief-pilot.jsonl) gains one opening turn. The resulting six schedules contain 137 turns. Opus gets the fictional situation, selected preferences and project. It writes the first message without a previous assistant prompt. Later messages use the current board, actual pending question and previously committed conversation. The schedule still controls activity, some lengths and drawing requirements.

The collector sends SOL the first message without a preceding question. Later personal turns include the real open question. No private sheet goes to SOL. An assigned score is a consistency check on direction. Proposals outside the sheet remain unverified and are counted under `noReference`. Declines carry no new profile observations. A correction withdraws one prior active observation, preserves its history and prevents an immediate replacement on that dimension in the same turn. The archive contains provisional teacher labels. No policy result or independent second-reader decision can be inferred from this audit.

## Running the checks

From the sibling `wireVM-webmeet` checkout with Python 3.10 or later and Node, run the plan check separately from the archive audit.

```sh
python3 tools/simulation/audit-live-v5.py --plan
python3 tools/simulation/audit-live-v5.py
python3 tools/simulation/audit-live-v5.py --check
```

The second command needs the completed collector archive and produces `report.json` and `example.md`. The third verifies both files byte for byte. These checks run no models. The audit rebuilds the scheduled plans, writer prompts and input hashes, public rating prompts, randomized pole order and calls. It checks evidence on the opening and later replies, interruptions, claims withdrawn by the visitor, state hashes, edits and factual effects. The executor has a separate replay command in `tools/simulation/live.mjs`.

## Reading the report

The `complete` and `discardedPrefixes` sections have separate denominators. Each has an `openings` table for unsolicited messages, `statistics.personal` for replies that closed a question including declines, and `includingOpenings` for their combination. The `activeObservations` and `activeProfileDirections` totals exclude retracted items. The `activeOpeningObservations` figure counts surviving observations from the unsolicited first messages. A visitor can have multiple active observations on one dimension. See `activeAxesByVisitor` for counts of distinct dimensions. The `collection.failures` list gives the stopping point, remaining unattempted turns and any excluded prefix.

## Completed collection

Three of the six visitors finished, with 39 committed turns across the completed dialogues. The fourth and fifth omitted required output fields on the opening. The last writer request timed out on turn 39. Its 38 earlier turns are preserved separately. The writer attempted 80 of 137 planned requests. The VM committed 77, including the discarded prefix. The retained openings have 251, 310 and 343 words and nine positive-direction observations between them. Only two of the 28 retained labels over those three dialogues have the lower direction. The [audit](report.json) and [first transcript](example.md) show why this is insufficient evidence for a general cold-start policy. None of these counts measures VSS predictions.
