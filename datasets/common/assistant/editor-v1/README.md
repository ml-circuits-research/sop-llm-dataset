> **Legacy source format.** For current training use [editor-circuits-v1](../editor-circuits-v1).

# Common input and executed tool calls

One row represents one user turn on a simulated board. Every retained turn replayed under the SOP contracts.<br>
The split contains 247,087 training turns, 7,831 development turns and 8,137 test turns. 61,847 turns across all partitions have multiple requested calls.<br>
Use these same rows for toolVSS, wireVSS and toolLLM. Keep source, expected calls and future effects out of model inputs.

[Generator, limits and counts](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor) · [Manifest copies](https://github.com/ml-circuits-research/sop-wireVM/tree/main/dataset/assistant/editor-v1) · [Tool contracts](https://github.com/ml-circuits-research/sop-wireVM/tree/main/schemas/tools)

## Format

Files are UTF-8 CSV in reproducible gzip members with one header and up to 999 records per file. Each module manifest gives row counts and SHA-256 of the uncompressed bytes. A session can span files. Read in manifest order.

| Column | Meaning |
| --- | --- |
| split, source, session, turn | Fixed partition, source module, session within source, zero-based user turn |
| text | Client request |
| syntax | Original SOP Lang readings, with separate sentences optionally separated by a double vertical bar |
| state | Pre-turn public context including object handles, state of the diagram, outstanding question and history information |
| input | Current dialog.turn, reader circuit with local IDs, proposed literals and their sources. Load this with state and the shared [public constants](public) |
| calls | Ordered SOP tool calls. Each argument refers to a public wire or an earlier result |
| trace | Chronological sequence of those calls, their generated observations and the runtime checks through halt |
| response | Actual tool response. Only earlier turns may supply history |
| state_sha256, svg_sha256 | Replay checks for the next public context and any SVG rendered on this turn |

No word offsets are action arguments. For training one decision at a time, expose only the prefix of the trace before that decision. For the language model, use raw text and the public context rendered as text. Keep the same desired calls. Never expose the current reply or state after execution.

## Provenance

- [Original tasks](../../../diagram/toolVSS/diagram-dialogue-v1) and [varied requests](../../../diagram/toolVSS/diagram-wording-v1) are simulated multi-turn edits. The latter reuse reviewed variations of client wording. The earlier evaluation panels are withheld.
- Generated cases use client templates, names, typos and known scene effects. Interruptions insert a CLINC training message into a simulated editing session. Neither is a count of real user interactions.
- WebMeet text and SOP readings come from [WebMeet training files](https://github.com/ml-circuits-research/webmeet-dataset/tree/aa5035690bdcf85b6e7fd1122ed1bc55f5a618cb/syntax/train), copyright 2026 ml-circuits-research, [MIT](../../../../LICENSE). Scenes are reconstructed, labels inferred by anchored matching, and actions tested by execution. The dataset supplies no original tool calls.
- SODA, practice and persona turns reuse the speech families described in the [dataset overview](../../../../README.md). See the SODA attribution and CC BY 4.0 terms there. [CLINC150 attribution and CC BY 3.0](../../../misc/toolVSS/CLINC.md). We added simulated board contexts, executable calls and resulting circuits. Speech labels can be ambiguous. Execution does not establish that a reply is natural.

Splits group normalized identical messages, full sessions, corresponding task variants and source conversations. The largest connected groups, including the interruption sessions, are training-only. Use the separate held-out long-dialogue tests for continuity. All partitions include template-based turns. The split measures generalization to held-out messages, not to wholly new task grammars.
