# vsaLLM / dialogue-v1

Astra projected 1456 training and 383 diagnostic conversations. The decision is to identify the span that answers the last question using earlier visitor turns. The earlier statements are history, not assertions authorized by this annotation. Keep all matching spans as alternatives. A text match alone does not prove semantic support.

ToMi fb_all_train (MIT) supplies stories and labels. Each numbered statement is a turn. Replace the dataset's underscore separators with spaces, including in answers. The other source is the correction subset of vsallm-public-train-v7 (SGD and MultiWOZ, attribution and licensing in that batch). Only original user turns, the previously prepared question and upstream annotated final slot value enter this projection. That source was filtered for successful legacy replay, a selection bias. Never import its actions, inferred answers or scores.

Exclude the entire story or source dialogue on any checked overlap. Exclude labels without a matching earlier word span. Bucket zero of the first 32 digest bits modulo five is held. Different stories with similar wording can cross the split. Shared-word masking also hides repeated function words. It does not identify all names.

The related entries reference existing supervised calculation and relation data without copying it. Their exact parent splits remain in force for the dialogue policy. No diagnostic or demo row enters a fit. Verify from vsaLLM with node training/build-circuit-dialogue.mjs --verify.
