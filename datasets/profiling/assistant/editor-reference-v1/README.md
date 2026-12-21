> **Legacy source format.** For current training use [editor-circuits-v1](../../../common/assistant/editor-circuits-v1).

# References and clarification

These examples test whether an assistant can resolve pronouns from committed data alone.<br>
The [verification run](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/references/verification.json) recovered the original stream byte for byte and validated the schema for 98,482 changed or added turns.<br>
Use the [state edition](../../../common/assistant/editor-state-v1) first, then apply the replacement calls and add the ten new modules.

| Partition | Base requests | Added sessions | Added requests | Supervised total |
|---|---:|---:|---:|---:|
| Train | 642,908 | 20,000 | 87,583 | 730,491 |
| Development | 18,028 | 600 | 2,642 | 20,670 |
| Test | 23,822 | 1,200 | 5,275 | 29,097 |

These are generated English situations. The simulator specifies the intended person, event, group or object before rendering a request. The tools run with real syntax and must return the expected fact, source or request for clarification. The ten modules cover people, objects, groups, missing evidence, ambiguity, refocusing by name, updates, possession, speaker perspective and corrections. Some steps select a drawing node.

* Replace the 2,982 prior rows calling `tool.dialog-resume` in stream order with [migrated](migrated). The new calls use the current pronoun. Every other field apart from the calls and execution trace stays identical.
* Append the ten `talk-reference-*` modules in split order, numeric session suffix and numeric turn order. Individual rows include text, reader syntax, public state, tool calls, tool effects, responses and hashes. The 40,425 inherited context-only turns have no training loss.
* [reader-errors](reader-errors) is diagnostic. One of 13,169 distinct inputs needed a brainVSS reading after rVSS returned no usable circuit.
* Only the current request and committed public state enter a policy. Keep the response, execution trace, source module, session ID and expected program out of model inputs.

The 1,320 new test turns that call the resolver have 197 distinct normalized utterances. Of these, 181 occur in training, often with other referents or values. The split tests changes of state and combinations. It cannot establish broad coverage of unfamiliar phrasing.

[Code, manifests, measurements and reproduction](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/references)
