# Dialogue trajectories and proposed operations

The [paired ledger](discourse-v1) contains one row per user turn in the official test split of Google's [Schema-Guided Dialogue dataset](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/tree/e852981ae34990f4358979625854259302feaa78) by Abhinav Rastogi, Xiaoxue Zang, Srinivas Sunkara, Raghav Gupta and Pranav Khaitan. The [dataset license](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/blob/e852981ae34990f4358979625854259302feaa78/LICENSE.txt) and this derived numeric ledger use [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). No endorsement is implied.

We kept dialogue and turn IDs, removed all utterances and values, and added indicators for two projections. The source describes simulated services. We issued no calls. The [protocol, implementation and verifier](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/discourse) document the exact comparison.

* A positive turn has a recorded call in the next machine response. A new service is absent from the training catalog. A conflict means the current message also occurs with a different target in this test split.
* Recent uses the preceding machine observation and current user message. History sees the prefix. Both use the recorded earlier trajectory.
* Possible indicates that all target roles and values are available with the declared evidence. Active means a proposal was made. Method means the right service and method were proposed. Method_possible is its intersection with possible.
* Exact means an identical full call, or no proposal on a turn without a recorded call. Latest uses the same proposed method and set of fields and picks the most recent witness per field.

Each gzip file has a header and at most 999 data rows. The manifest hashes the decompressed bytes.

## Changes of coordinates

The [development ledger](transport-dev-v1) and [test ledger](transport-test-v1) add results from the [transfer comparison](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/transport). They use the same source and CC BY-SA 4.0 terms as the original ledger. Each row is a decision after a recorded prefix. No text, values or calls are included.

Original uses the full history. Context can propose additional role bindings from older or current evidence. Relation also uses similarities of public role names, descriptions and enumerations. Transported indicates a proposal using at least one such link. Transferable identifies calls blocked solely by role if the checker can freely reassign the observed values. In_frame indicates that the preceding machine step exposed the recorded service. Unseen indicates a recorded call to a service absent from the training catalog. These latter three columns are evaluation diagnostics only.

## toolVSS and the destination of a question

The [development](effects-dev-auto-v1) and [test](effects-test-auto-v1) ledgers cover user turns following a single result-bearing frame. The source, attribution and CC BY-SA 4.0 terms above apply to these numeric derivatives. All three ledgers in this section omit the utterances, values and field names. See the [protocol, execution path and verifier](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/effects). Each file contains a header and at most 999 decisions. Hashes cover decompressed bytes.

Only dialogues whose ID has odd SHA-256 are scored. The even half supplies local profiles from paired questions, logged results and words in the reply. The two automatic selectors learn on the official training partition from observable disclosures. Description has public schema information. Combined also uses local profiles. Supplied gives the evaluator the recorded target axes to isolate losses in source resolution and rendering. Neither selector can see the latter information.

Count is the number of requested fields in the active schema. New marks a schema absent from training. Missing marks a reference with at least one unresolved canonical value. Within each method, selected records a nonempty projection. Axes scores the full set, including empty sets. Values requires all and only the requested field/value pairs on a nonempty request. Spoken means the full proposal passed execution and rendering. Correct and wrong partition spoken using the values criterion. Unavailable and uncertified indicate a stopped read or a failed rendering check. An abstention on an unreadable question can precede both checks.

The [earlier comparison](effects-v1) used the same test dialogue split but trained against supplied field labels and used annotated visible facts. Named used public descriptions, effect relied on local profiles with names hidden, and displaced moved each profile to the adjacent field. It has no missing column. The earlier comparison is historical and separate from automatic training.

The paired [development width comparison](effects-dev-capacity-auto-v1) and [test width comparison](effects-test-capacity-auto-v1) repeat the combined and supplied columns above and add the wider automatic projection under large. The [width protocol](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/effects/capacity.md) holds the data and optimizer schedule fixed. Both ledgers are numeric derivatives from the same source with the same CC BY-SA 4.0 attribution and terms.

The [development echo comparison](effects-dev-echo-auto-v1) and [test echo comparison](effects-test-echo-auto-v1) pair the same combined and supplied outcomes with a model trained on augmented field sets. [Echo](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/effects/echo.md) looks for evidence about a field in the question and its reply during training. It adds no information to inference. These numeric derivatives retain the source attribution and CC BY-SA 4.0 terms above.

The [development](choices-dev-v1) and [test](choices-test-v1) ledgers record [conditional choices](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/effects/clarification.md). These numeric derivatives retain the same source attribution and CC BY-SA 4.0 terms. No additional user response was recorded. The chooser is simulated. Direct, wrong and unsolicited are the original outcomes. Depth is the worst-case number of menus offered, zero if none. Rejected marks a path blocked during text checks on a branch. Leaves counts possible verified outcomes. Witness counts compatible records supporting the reference on a newly prompted request. Recovered, extra_wrong, unknown and extra_unsolicited partition prompts. All_choices requires field/value agreement for every possible selection against its own record.
