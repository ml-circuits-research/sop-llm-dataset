# deductionVSA / relations-v1

Generated train conversations from vsallm-everyday-v2 and vsallm-structural-v4. The isolated task gets the typed premise prefix only. The entire final question, verdict and conclusion are withheld from inference. The archived connectivity tasks ask about a path, so their supervised conclusion uses reachability. Exclude negative framing claims whose old query omits polarity. Group identical premise sets together. This tests transfer across worlds, not new generators. Unasked conclusions are unlabeled. Inputs may be insufficient and are counted separately.

Astra generated this compact pilot with vsaLLM/training/build-circuit-batches.mjs. The existing source batches and their attribution remain unchanged. The manifest records source hashes, generator file hashes, exclusion counts and diversity.

The compressed file contains 2340 train-source records. 1895 have split=train. The remaining 445 have split=held and are reserved for internal diagnostics. The first 32 bits of each group digest modulo five assign bucket zero to held before procedure discovery. Never fit a policy or discover a procedure on held rows. Run node training/build-circuit-batches.mjs --verify in vsaLLM to compare all files.
