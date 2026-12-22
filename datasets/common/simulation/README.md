# Simulation

A visitor and the worlds they change form one training unit. All material here is fictional. Keep one split for a visitor, including every retry and derivative. Never use the public demo cases or the reviewer's private evaluation data as training prompts.

## Start with a trace
* [Matched inputs](batches/exchanges-v1/) records the English reply and its syntax for the five-input training experiment. Earlier batches store tool outputs and response text. Their saved history markers include profile questions but omit ordinary assistant readings.

- [A complete interview](batches/profile-v1/example.json) shows the actual question, rVSS inputs, active world, previous exchanges, calls, results and next question. The source of these 102 complete histories is the [adaptive cohort](../../profiling/interview-v6/adaptive/). Six failed histories and an earlier interrupted author attempt remain at the source. Neither the visitor's private reference nor any future response belongs in a model input.
- [A mixed replay](batches/mixed-v2/example.json) demonstrates the same wire contract across diagram edits, profile answers and a knowledge interruption. These six sketches were assembled after the interview. They are **executor checks only**, excluded from fitting. The initial [failed check](batches/mixed-v1/manifest.json) omitted the new node from the expected layout order. The second run accounts for it and retains full graph equality.
- Each batch has a manifest, gzip-compressed JSON Lines (one complete attempt per line), and an uncompressed example when available. Read the manifests for acceptance and rejection reasons. The first decisions are supervised labels, never measured model successes.

## Replay one decision

Load the initial editor and interview SOP worlds, start with the public menu constants and append the turn's visible state, input and markers in order. The marker block contains the profile state, retained exchanges, the open question reading and source references into the current reading. Add a decision position. At each step use only the prefix. The first output wire is the selected typed call. Append the emitted block and another decision position before the next selection. Recompute pointer indices if the ordering changes. The target array is a training label and must never be encoded as input. STOP commits the transaction.

The state hashes refer to the serialized editor (including undo), profile and earlier utterances. Each step stores the changes as SOP wires. Consecutive turns must have identical after and before hashes. Reconstruct full intermediate states via the real VM, including a knowledge interruption which leaves the previous question open. The last record includes the complete final world. Each turn starts from the current world, with no need to re-read a raw transcript.

## Reproduction

In wireVM-webmeet through pworker, run `node tools/simulation/record.mjs profile profile-v1 --verify` and `node tools/simulation/record.mjs mixed mixed-v2 --verify`. Both recompute every transition and compare the entire output stream and the per-visitor manifest. The profile replay uses the interview-ordering configuration from the source interview. The public editor's original policies cannot load these rows as their own calls. Use the separate joint policy checkpoint with its exact menu digest.

A visitor's intended direction is weak supervision. A missing label does not mean the axis is absent. The original SOL annotation saw only the visitor reply, so implicit answers may be missed. The training procedure always proposed closing the current question and asking the next for a completed answer. It does not establish when to change topic or postpone a question. The activity bank controls question selection. The model has to learn when to call it.
