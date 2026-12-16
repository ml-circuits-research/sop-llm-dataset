# Clarification and read-only service actions

We scored the effects of available actions and archived the assistant's autonomous conversations.<br>
A small action scorer reduced repeated questions but frequently stopped before resolving a request.<br>
Keep the experiment separate from deployment and use the session-isolated records for audit.

[Protocol and implementation](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/verified_actions) · [Previous service pilot, source and license](SERVICE-DIALOGUES.md)

Only [choices](verified-actions-choices-v1) is for learning. It contains alternatives for each available training menu, ordered by dialogue, zero-based step and candidate index. A question seeks one field. A read has URL-encoded arguments. Positive outcomes are gain (a missing required field backed by the private simulator) or result (a compatible read). Labels use existing service annotations and execution on the local service snapshot. A positive question does not by itself establish later success. Background IDs trace to SODA openings.

Evaluation only. Keep rows for each dialogue together. Group new means outside training and development services, development means absent from training, pilot is reported separately. Novel compares the normalized opening to customer messages in training.

* [Development](verified-actions-dev-scores-v1) and [test](verified-actions-test-scores-v1) have one row per policy and dialogue, including a final verdict and the separate recorded-prefix diagnostics. Current is the earlier policy. Required requests missing mandatory fields. Effects scores each action and guarded also checks initial task membership. Contracts adds direct description matches, permuted replaces these matches with those of another contract where possible, and contracts_filtered uses both descriptions and the membership filter.
* [Development turns](verified-actions-dev-turns-v1) and [test turns](verified-actions-test-turns-v1) include the visible transcript, disclosed facts for auditing, questions, calls, arguments, selected row hash and matching records from that session. Field sets use |, assignments use URL encoding and line breaks are escaped as backslash-n. The source of the next answer is archive, short literal, unknown, or empty at termination. A score is the model output before accepting an action. A filtered stop may have zero and an unissued final question may carry a service name.
* [Development readings](verified-actions-dev-readings-v1) and [test readings](verified-actions-test-readings-v1) map SHA-256 of user input to text and rVSS circuits. [Social](verified-actions-social-v1) stores only IDs and policy actions on a held background sample.
* [Pilot](verified-actions-pilot-v1) and [transfer](verified-actions-transfer-v1) contain diagnostic local Qwen4 opinions for both orders. Old is current toolVSS. Control is full reconfirmation in the pilot and unfiltered effects in transfer. These opinions must never become action labels. The judge sees only rendered conversations.

Service records are a transformation of the [Schema-Guided Dialogue dataset](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/tree/e852981ae34990f4358979625854259302feaa78) by Abhinav Rastogi, Xiaoxue Zang, Srinivas Sunkara, Raghav Gupta and Pranav Khaitan. The [original license](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/blob/e852981ae34990f4358979625854259302feaa78/LICENSE.txt) and this adaptation use [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Services are simulations. No endorsement is implied. Separate background data from [SODA](https://huggingface.co/datasets/allenai/soda) remain subject to their source terms. No judge weights or SODA conversations included.

Each compressed CSV has a header and no more than 999 records. The manifest hashes the uncompressed bytes.
