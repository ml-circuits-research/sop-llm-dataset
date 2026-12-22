# Corrections to drawing references

Each line of `repairs.jsonl.gz` identifies a training source, its zero-based original row, an ID, the message and SOP hashes, and the original label hash. A verified row has a replacement plan, bindings, and the resulting board hash. Otherwise the line records the replay failure. The original conversation files remain unchanged. Only verified plans are eligible to replace or recover a target. Do not concatenate the ledger to the original supervision.

The manifest hashes the uncompressed lines. The [replay code](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tools/simulation/relabel57) and [training selection](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tests/lineage/simulation/trunk59) record the exact training lineage. Matching the annotated effect does not prove that a visitor intended the annotated action.
