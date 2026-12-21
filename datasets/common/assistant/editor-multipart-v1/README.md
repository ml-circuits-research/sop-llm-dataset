# Compound requests v1

[Generator and checks](https://github.com/ml-circuits-research/sop-wireVM/tree/f4f0983d/experiments/multipart) for both the 66- and 95-operation editors. The catalogue of [archived shards](manifest.csv) names the split and hashes the uncompressed CSV. Check [edition metadata](edition.json) before replay.

Train on the 436 target rows in train. Earlier context rows reconstruct the world without loss. Development has 53 targets and test has 54. Keep the separate diagnostic fixture outside all three splits. Stored answers and expected effects are checks after execution. Compare the complete delivered reply, not just the final call.
