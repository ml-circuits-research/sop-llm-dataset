# Turn reviews for training

These judgments apply to the immutable SimulatedConversation editions named by the subdirectories.
Each verdict covers one committed request and records the reviewer and reasoning.
Use the [WireVM selection and replay procedure](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/simulated_conversation/training.md) before training.

These are offline agent reviews, never owner ratings. A session that reaches its goal can still have poor actions or replies. For the matched Terra / Sol pilot, review found 23 complete turns and three incomplete answers that can only supply context. Three rollbacks receive no vote. Independent replay retained 23 targets with 66 decisions including STOP. Five of those targets had a rejected attempt before execution and succeeded again without that feedback. Keep this entire module out of evaluation.

An optional step_reviews.csv selects useful actions inside an otherwise incomplete turn.
It references the exact program and source manifest. The STOP column separately
authorizes ending this request. See the [format and replay instructions](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/simulated_conversation/training.md#supervision-inside-a-request).
