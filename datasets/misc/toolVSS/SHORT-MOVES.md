# Short user moves · source and attribution

The short-moves modules adapt the [Schema-Guided Dialogue dataset](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/tree/e852981ae34990f4358979625854259302feaa78) from Google Research, described by Abhinav Rastogi, Xiaoxue Zang, Srinivas Sunkara, Raghav Gupta and Pranav Khaitan in *Towards Scalable Multi-domain Conversational Agents: The Schema-Guided Dialogue Dataset*. The [original license](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/blob/e852981ae34990f4358979625854259302feaa78/LICENSE.txt) is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). These derived dataset modules are distributed under the same [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/legalcode). They carry no endorsement or warranty.

We kept user turns of at most five whitespace-separated words following a system turn, normalized whitespace, kept conversation and turn IDs and combined the annotated acts into sorted sets. The syntax table adds rVSS readings keyed by sentence. The prediction and control tables add outputs from the research models. Empty readings are retained. No system service was called. Original split membership is unchanged.

| Module | Rows | Meaning |
|---|---:|---|
| [train](short-moves-train-v1) | 58,572 | input and labels for fitting |
| [dev](short-moves-dev-v1) | 8,913 | development |
| [test](short-moves-test-v1) | 12,521 | held out |
| [syntax](short-moves-syntax-v1) | 28,645 | deduplicated reader input and circuits |
| [dev predictions](short-moves-dev-predictions-v1) | 8,913 | model outputs on development |
| [test predictions](short-moves-test-predictions-v1) | 12,521 | model outputs on test |
| [test controls](short-moves-controls-v1) | 12,521 | count and lexical controls |

Join predictions by split, dialogue and turn. The preceding system action is recorded as known state. The target belongs to the next user utterance. [Code and protocol](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e76_open_move).
