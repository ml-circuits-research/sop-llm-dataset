# Replaying compound requests in different worlds

Training only. This is a matched reweighting experiment on 436 targets from editor-multipart-v1 (337 distinct texts). No new dialogue labels. Every original training session is presented 11 or 12 times, including once with the unchanged short prefix. Slots 0 through 4553 replace the previous open-conversation supplement. Slots 4554 through 4989 retain the identical original multipart inputs.

The gzip CSV gives the target session, history ID in editor-context-v1, and committed turns and public world wires immediately before the request. Positions include the current inputs and program. A history of -1 replays the original. Among the 4,554 additional presentations, 4,501 use distinct session and history pairs with more than 100 prior wires. For 53 we retained the original after up to eight rejected pairings. Rejection includes any different answer, modified earlier claim or identity collision. Retain both source modules unchanged.

Use sop-wireVM experiments/world_context/requests.py, compound.mjs and compound.py. All decisions are rematerialized from the executor. Check edition.json against the two parent manifests and the SHA-256 of the uncompressed bindings. Never count presentations as independent conversations or use these assignments for evaluation.
