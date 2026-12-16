# English requests for the editor and conversation tools

These are alternative wordings of [editor-v2](../editor-v2) training turns, grouped by source and published in batches.<br>
Each row has an rVSS reading and the original SOP calls. Those calls ran successfully on the original state and reproduced the reference effects.<br>
Use this growing collection only for training. Keep the original validation and test conversations unchanged.

## Loading

Read the modules in `index.csv.gz`. Each module has a `manifest.csv.gz` with row counts and SHA-256 digests of the uncompressed parts. Every gzip file contains a CSV with one header row and at most 999 data rows. A module may be skipped to exclude a domain.

Join on `source, session, turn` against the ordered editor-v2 training stream. The `variant` number counts alternatives for this particular turn. The [loader and audit](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/paraphrases) replay a session with a selected variant, retaining original turns where an alternative is missing. This reconstructs the state and previous dialogue in the correct order. Never pass tool labels or provenance to the model as input.

## Provenance and limits

Pworker sends batches of user utterances to Qwen, Devin, Haiku or Luna. A second model screens meaning. Variable names and quantities may be substituted into one wording on many boards. The number of generated examples therefore exceeds the number of independent phrasings. The original datasets and their terms still apply.

The writer, reviewer and hashes identify local request records. The position indexes the cleaned candidates within that request and source wording. Operational records, rejected suggestions, account data and credentials stay outside this repository.

No human certified these labels. Successful execution establishes that the original program works with the new input. It cannot establish that two sentences mean exactly the same thing. In particular, social response families are weak supervision. These data provide no accuracy or fluency score for a trained model.
