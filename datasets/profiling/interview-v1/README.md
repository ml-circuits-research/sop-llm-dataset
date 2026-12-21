# Interview v1

This is synthetic, visible material for development. No real visitors or sealed examples are included. The canonical split by whole visitor is in `wireVM-webmeet/models/splits.json`. The two agent files contain 22 training visitors and 7 development visitors. Each has a fictional 54-dimensional reference profile and five free replies to prompts from `worlds/profiling/discovery/axes.json`. Two Codex agents wrote the English stories. These numbers express fictional preferences. They are not validated psychological measurements.

- `syntax` records the original rVSS output (pworker gpu-ad2f9a912169 and gpu-4a9b0910e6d8). Each SHA-256 identifies one reply.
- `ratings` preserves an excluded numeric pilot. Its directions were ambiguous.
- `anchors` contains independent Qwen4-35B-A3B ratings through pworker, including failed calls and retries. The rater saw the reply and the named poles only. Its instructions and response schema are beside each log.
- `verified` contains the controls, labels, exclusions and the typed transactions through the real executor. The training replay restricts each question to the bank entry for which the visitor wrote that reply. The browser uses the full bank. No reference profile is available to the policy. A signed agreement is required for a label, with a matching syntax wire for direct observations. Meanings of numeric labels in the array are zero-based axis index, score minus one, zero for stated or one for inferred, then the wire index or minus one for an inference.

For reproduction see `wireVM-webmeet/models/profiling/interview/`. Evaluation uses the ordinary browser session in `nlu-demo/benchmarks/webmeet/scripts/axes/browser-interview.mjs`. The replay does not measure whether an unscripted visitor would answer the model's follow-up question.
