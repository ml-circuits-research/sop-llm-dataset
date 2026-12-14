# sop-llm-dataset

We compressed the SODA syntax annotations and compared each decompressed CSV with the original bytes.<br>
The initial 10,198 data parts shrank from 4,059,877,536 bytes to 561,437,658 bytes with identical content.<br>
Keep the compressed parts here and pin each domain with its manifest in [sop-wireVM](https://github.com/ml-circuits-research/sop-wireVM).

## Using the data

Clone this repository next to sop-wireVM or set `SOP_LLM_DATASET` to its absolute checkout path.
The Python corpus reader checks the pinned manifest, part count and SHA-256 over the uncompressed
parts in filename order. Each `dataset/<domain>/` directory contains `part-*.csv.gz`, a copy
of the source manifest in `manifest.csv.gz` and individual SHA-256 values for the plain and
compressed bytes in `checksums.csv.gz`. Use `gzip -cd` to read any part. There are at most
1,000 physical lines per decompressed file, including the header. Dialogues can span files.

The pilot and spacy-v1 samples overlap. Use just one of them together with the scale shards.
Each row records the item ID, split, turn, role, sentence number, normalized text and SOP reading.
The scale shards begin after the first 20,000 raw dialogues. The final shard can be shorter.
Incomplete dialogues are excluded from predictor training. For the conversion and verification
workflow see [soda-export.py](https://github.com/ml-circuits-research/sop-wireVM/blob/main/spark/soda-export.py).

## Attribution

The SODA data are adapted from [SODA, Kim et al., Allen Institute for AI](https://huggingface.co/datasets/allenai/soda/tree/fdc848ab0183208ea7808206c91c724414d0a071),
distributed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
We normalized whitespace, segmented utterances, assigned speaker roles and splits, and added
SOP Lang Syntax annotations with soplang-nlu. The repository MIT license applies to project code.
The data retain their source license.
