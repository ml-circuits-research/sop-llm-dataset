# Signed profile observations · v3

[Evaluation inputs and reproduction](https://github.com/ml-circuits-research/nlu-demo/tree/main/benchmarks/webmeet/protocols/credibility) · [Training code](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/models/profiling/training)

The 2,802 distinct v2 messages are retained. Two new sources supply 3,342 additional English messages. These are fictional people and intended directions, with no clinical or psychometric validation. The message can express more than one trait or none.

| File | Purpose |
|---|---|
| [agent.jsonl](agent.jsonl) | 108 fictional speakers, seven messages each. Includes 109 controls and 109 messages with two labels. |
| [worker.jsonl](worker.jsonl) | 2,586 single-label examples after filtering and deduplication. Qwen4-35B-A3B via pworker, job-3477ec5d1d17. Rows include model, job and generation seed. |
| [cues.json](cues.json) | 2,246 hand-authored words and short phrases for the two ends of 54 dimensions. Used in the sparse lexical scorer, outside neural training. |
| [rvss](rvss) | 6,138 training records for both toolVSS and wireVSS. Six new messages had no reading. |
| [brainvss](brainvss) | 6,139 records for the same two strategies. Five new messages had no reading. |

Each training record pairs a message with its formalizer output and a map of signed axes. A positive direction favors the named pole. A negative direction favors the opposite pole. Absence of a label does not establish a negative opinion. The generator was given a pole to illustrate. A message may be ambiguous, have noisy labels, or also suggest unlabelled topics. The two readers cover slightly different messages. Both models within each reader use the identical file and order. GPU jobs gpu-073cc9938ffd and gpu-1dcba29a98e3 use seed 3487 and 26 epochs. The MiniLM route keeps its own earlier weights.

No user transcript or benchmark answer is a training input. The benchmark checks for normalized duplicate text. This cannot rule out similar wording, themes or shared biases among synthetic writers.
