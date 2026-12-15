# Dialogue trajectories and proposed operations

The [paired ledger](discourse-v1) contains one row per user turn in the official test split of Google's [Schema-Guided Dialogue dataset](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/tree/e852981ae34990f4358979625854259302feaa78) by Abhinav Rastogi, Xiaoxue Zang, Srinivas Sunkara, Raghav Gupta and Pranav Khaitan. The [dataset license](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/blob/e852981ae34990f4358979625854259302feaa78/LICENSE.txt) and this derived numeric ledger use [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). No endorsement is implied.

We kept dialogue and turn IDs, removed all utterances and values, and added indicators for two projections. The source describes simulated services. We issued no calls. The [protocol, implementation and verifier](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/discourse) document the exact comparison.

* A positive turn has a recorded call in the next machine response. A new service is absent from the training catalog. A conflict means the current message also occurs with a different target in this test split.
* Recent uses the preceding machine observation and current user message. History sees the prefix. Both use the recorded earlier trajectory.
* Possible indicates that all target roles and values are available with the declared evidence. Active means a proposal was made. Method means the right service and method were proposed. Method_possible is its intersection with possible.
* Exact means an identical full call, or no proposal on a turn without a recorded call. Latest uses the same proposed method and set of fields and picks the most recent witness per field.

Each gzip file has a header and at most 999 data rows. The manifest hashes the decompressed bytes.
