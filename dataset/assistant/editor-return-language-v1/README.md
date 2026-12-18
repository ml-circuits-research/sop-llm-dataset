# Asking again after a drawing interruption

Training overlay on [interleaved returns](../editor-interleaved-v1). The 1,536 attempted variations refer to 1,536 prior worlds. Use only the **1,332** rows marked `candidate` in `turns.csv.gz`. These have 61–114 previous user turns, 112–177 public state wires before the current syntax and 139–213 positions for the complete example. They reuse the original intent and calls, so they add language diversity to existing situations. They are not 1,332 new independent sessions.

* Join `recipe_sha256` to the parent recipe. Rebuild the state by executing the original prefix up to the indicated turn. Compare `public_before_sha256` before reading the new request. Keep each variation on its own branch of that state.
* Input is the current rVSS `syntax` with public context. The model predicts the next wire in `calls`. Expose each step's results only after execution. Use the final response and after-state digest for verification only.
* One subscription wrote each proposed text, the other reviewed its meaning. The original and proposed questions had to retain the same verified effect and response. Of 1,536 attempts, 20 failed the peer check, 175 retained the original phrasing and nine more lacked an executable reference. These dispositions have precedence. See the individual replay status for overlaps.
* Among the eligible rows the original 354 different texts become 873 texts, or 815 after token normalization. Some changes are only punctuation. Neither model review nor replay guarantees a human would approve the wording.

`edition.json` pins parent, reader, menu, code inputs, prompts and uncompressed hashes. `packets.csv.gz` identifies each AGY or Devin job and its phase. Generation used PWorker subscriptions. Monetary cost is unknown. Reconstruction lives under [experiments/world_context](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/world_context). No test prompts or owner chats are used.
