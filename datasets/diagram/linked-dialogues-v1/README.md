# Linked drawing conversations

Two Codex agents each wrote 30 fictional three-turn conversations for training only. Each turn has a free English request and its author's separate structured goal. No messages from this set are demo examples, development data or sealed material. No generated evaluation was used to edit these messages.

The verified directory records pworker gpu-2a57ee96f6d7. The published rVSS reader read the requests. The offline verifier translated the author's explicit fields into typed arguments, ran them on the real board, checked the resulting names, endpoints, specified colours, handle availability and STOP position and carried the resulting state into the next turn. The policy was not evaluated. A successful replay checks executability and the structured goal. It cannot prove that the goal captures every nuance of the English request. The histories use successful annotated actions, not predictions recovering from a mistake.

- report.json includes reader and source hashes and the operation counts.
- traces.jsonl preserves each attempted conversation including every rejection. Ten attempts set an existing colour and one failed syntax validation.
- verified.jsonl contains 49 complete accepted histories and 147 targets. Each line is one conversation.
- overlap.json checks all 147 sentence patterns against the original editor development partition. No matches were found. This does not test semantic similarity or the sealed set.

The split is in wireVM-webmeet/models/splits.json. Reproduce with wireVM-webmeet/tools/linked-dialogues/verify.mjs and a fresh output directory in a pworker job. The overlap audit in the same directory uses the published fingerprints in nlu-demo. This is a separate supplement. It is absent from the original editor fits.
