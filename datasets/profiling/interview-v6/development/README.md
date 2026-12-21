# Independent development interviews

The split fixed in wireVM-webmeet fb32db7 assigns dev-001 through dev-108 to development only. The 432 training visitor IDs and all sealed interviews are disjoint. These 108 are visible development cases. No model should train on them.

balanced.jsonl is the active schedule. It uses separate permutations at each turn, asks each of the 54 dimensions in both directions at each turn, and never repeats a dimension within a visitor. All questions come from the real profile tool with the indicated bank entry available. The schedule is fixed, so it can evaluate interpretation under a supplied question, not an unscripted conversation. The initial design questions.jsonl used a predictable alternating pattern. It was set aside before writing replies or running models. It remains available for the audit.

Independent Codex authors receive just their assigned question schedules, not VSS predictions. Labels express an author's intended direction on one dimension per reply. Other dimensions are unlabelled. They cannot be treated as confirmed or as errors. The independent reviewer retains the separate sealed evaluation.

The rVSS circuits in readings/rvss.jsonl are indexed by visitor, turn and SHA-256 of the exact answer. pworker gpu-b8e0611b2e5d produced 538 readings out of 540. The two failures remain in the file. The corresponding questions are in balanced.jsonl and the public question readings in worlds/profiling/editor/interview/questions-rvss.json. No training on these visitors.
