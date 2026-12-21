# Conversation navigation measurements

Each part is a compressed CSV with a header and at most 999 records. Verify the decompressed bytes against the local manifest. These files only contain scores and indices. Do not treat branches and interventions on one dialogue as independent training examples.

* [E80](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e80_context_graph) uses the pinned Stanford CoQA validation split. `evidence-order-v1` compares the same question with three prefixes. The document and turn numbers are zero-based. Keep the original sources under their respective terms. No passages, answers or learned weights are included here.
* [E83](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e83_composition) uses E38 memory scenarios. `composed-turns-v1` pairs the same scenario with a whole-turn and transactional interpretation. Orders 0, 1 and 2 denote original, questions reversed and independent writes swapped. The four splits are controlled tests. Each test case contributes multiple rows.
* [E82](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e82_destinations) pairs four methods on official Schema-Guided Dialogue test turns. `destinations-v1` contains scores and numeric counts only. Labels are sets of requested fields. No transcript, returned value or service text is included.
