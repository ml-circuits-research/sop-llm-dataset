# interrupted39

Training-only assignments for an ablation of profile answers after a drawing request. No development prompts, evaluation decisions or new visitor text were used.

Each row in `assignments.jsonl.gz` points to two admitted records in the earlier `conversationPlans38` archives. The file keys resolve through `manifest.json`. Indices count every physical JSONL row from zero, including rejected source lines. Each reference also gives the source ID to verify.

1. Replay visitor turn 0 with the original profile question action and bank ordering.
2. Replay the donor's turn 3 to create a single node on the empty board. Keep the actual tool response in history.
3. Replay visitor turn 1 with its original question pointer, status, optional inferred score and follow-up action. Only this final turn and its STOP are supervised.

The assignment order follows the original admitted infer, neutral and refusal rows. For each of the visitor and drawing lists, sort their zero-based positions by ascending SHA-256 of the UTF-8 string `731/position/i` or `731/donor/i` with the decimal index in place of `i`. For visitor position `j`, take entry `j` from the first permutation, reduce it modulo the number of donors and use that offset into the second permutation. The calculation has no access to scores or utterance text. A donor can recur. The donor and visitor were originally different fictional people.

Use `wireVM-webmeet/tools/simulation/interrupted39/assign.py` to verify source digests, IDs and exact assignment order. The replay, training tensor checks and per-row failures are recorded separately under `wireVM-webmeet/tests/lineage/simulation/interrupted39`. The model did not select these actions. This set measures no model performance.
