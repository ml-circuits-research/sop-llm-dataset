# proceduralVSA / arithmetic-v1

MAWPS original-splits train (MIT). Exact rational replay against the annotated result precedes filtering. The question is the only language input. Expression and result are supervision only. Group by number-masked question before partitioning. Different phrasings of the same problem can still cross this diagnostic split. No claim of independent evaluation.

Astra generated this compact pilot with vsaLLM/training/build-circuit-batches.mjs. The existing source batches and their attribution remain unchanged. The manifest records source hashes, generator file hashes, exclusion counts and diversity.

The compressed file contains 1330 train-source records. 1058 have split=train. The remaining 272 have split=held and are reserved for internal diagnostics. The first 32 bits of each group digest modulo five assign bucket zero to held before procedure discovery. Never fit a policy or discover a procedure on held rows. Run node training/build-circuit-batches.mjs --verify in vsaLLM to compare all files.
