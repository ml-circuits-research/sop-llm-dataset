# Whiteboard conversations from scratch

[Initial 1,161 admitted turns](accepted.jsonl) · [Expanded 2,488 training examples](expanded.jsonl.gz) · [Acceptance by conversation](prefixes.jsonl) · [Every new alternative](admission.jsonl.gz) · [Model and receipt hashes](bundle.json)

A row is a possible next message in a conversation. Read the chronological `history` first. Each exchange keeps the board, selection, user message and reading, typed program, resulting board and actual reply with its own reading. In the current exchange the program and outcome are training labels. Future exchanges never enter its input. A sibling ends a shared prefix in a different way. Do not concatenate siblings into one transcript.

## Construction

1. Opus proposed 192 workflows in [24 areas](../concepts/inputs.jsonl) through the installed Claude Code command in pworker. We constructed a sequence of diagrams and ran every step. [14 rejected](plan.json) and [178 planned conversations](boards.jsonl) with 1,347 intended turns.
2. A separate author saw the successive drawings and the situation. Each conversation starts with three to five named stages and directed links. It continues with a detour, highlights, scale changes and revised labels. Several stages can change in one message. The basic scenarios have 6–9 turns. The actual executor and rVSS reader reached 1,161 turns, including 147 complete conversations and 14 additional usable beginnings. A failure stops that prefix. The [blind reader](verification.jsonl) confirmed all 1,161 visible effects. In 1,103 the internal scene was identical too. Internal IDs and independent edge order need not agree.
3. Replaying every prefix exposed missing uses of an earlier object. [Substitute one argument](../gaps/counts.json) or [change linked arguments](../linked/alternatives.jsonl) in an offline typed program and execute it. A fresh author receives only the earlier conversation and two pictures. A separate session sees the past, initial state and current wording. Of 1,412 new endings, 11 lacked a matching interpretation, 74 failed during reading or execution and 1,327 passed all checks.
4. Of the final 2,488 examples on 161 parents, 771 start on an empty board. 2,486 final texts are distinct. The median length is 38 whitespace-delimited words, the 90th percentile is 120 and the maximum is 170. The expanded set includes 1,012 two-call labels, 536 three-call labels and 771 labels with five through nine calls. A separate STOP follows each program.

## Limitations and reproduction

The writer and blind reader are separate sessions of the same Opus family. Their mistakes can agree. A local Qwen pilot and interrupted attempt are retained under pilot and qwen for audit only. Neither contributed an accepted label. No public visits or private conversations were collected. Most workflows still have a common structure. Long user messages alone do not establish generalization.

[Scripts](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tools/simulation/stories35) · [Coverage before and after](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tests/lineage/simulation/coverage). The raw invocation records, interpreter inputs and replay receipts are stored losslessly in each folder's receipts.jsonl.gz. Each record has a relative path, a digest and its original UTF-8 body. From the workspace root use the commands below. Restoration refuses to overwrite conflicting files and calls no model.

```sh
python3 -B wireVM-webmeet/tools/simulation/stories35/bundle.py --restore
python3 -B wireVM-webmeet/tools/simulation/stories35/merge.py
python3 -B wireVM-webmeet/tools/simulation/stories35/bundle.py --check
```
