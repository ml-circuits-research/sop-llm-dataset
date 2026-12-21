> **Legacy source format.** For current training use [editor-circuits-v1](../../../common/assistant/editor-circuits-v1).

# Conversation and editor calls for toolVSS, wireVSS and toolLLM

We replayed all 370,865 turns and checked the circuits against the SOP schemas.<br>
The training partition contains 345,324 requests, including 88,956 with several calls.<br>
Use the original [editor-v1](../../../common/assistant/editor-v1) request modules together with the ten studio modules here and the **v2** public catalog.

[Generator and verification](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor) · [Split counts and hashes](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/revision/dataset.json) · [Contracts](https://github.com/ml-circuits-research/sop-wireVM/blob/main/schemas/tools/gestures.sop)

[How to add alternative training requests](../editor-wording-v1) · [One example across all three models](../../../common/assistant/)

## Loading the common set

Read the nine v1 request directories listed in the linked manifest under `base.domains`. Use only [public](public) from this directory for constants. The parent dataset at commit `f6a3168a8411a9848c586544add64898fca03922` stays in place to avoid duplicating the records. Use each module's manifest in file order. Every gzip member contains a UTF-8 CSV with a header and at most 999 records. Hashes refer to uncompressed bytes.

The columns follow [the original format](../../../common/assistant/editor-v1/README.md). The first board and preceding session are public. Give text and public context to toolLLM. Give the syntax wires, public context and the results of already executed calls to the wire policies. The target is `calls`. The execution record, expected response, action labels, source names and final hashes are for supervision or verification only.

| Partition | Sessions | Turns |
|---|---:|---:|
| Training | 269,970 | 345,324 |
| Development | 11,538 | 12,328 |
| Test | 12,047 | 13,213 |

## New records

The 107,810 additional turns come from generated scenarios. An English request is read with rVSS. Tool calls must execute against the actual scene, and the resulting state must agree with the scenario. The generator discards whole episodes on missing evidence, invalid geometry or conflicts between splits. Splits share no normalized request. They can share grammatical constructions, names, objects and numerical values. Treat performance here as evidence about executing commands in these task families. Assess unfamiliar user language separately.

| Module | Scope |
|---|---|
| studio-layouts | Subsets, permutations on the same board, all nodes and seven layouts |
| studio-connections | Choosing among several outgoing arrows, labels, styles, direction, attachment and a single bend |
| studio-movement, studio-coordinates | Relative distances on either axis and signed coordinates |
| studio-resizing, studio-typography | Relative sizes with a fixed edge or corner, explicit dimensions and font size |
| studio-shapes | Adding named shapes or changing the shape of an existing node |
| studio-history, studio-publication | Undo and redo, chart values, clearing the chart and SVG export |
| studio-sessions | Name assignments, several edits, choosing a connection and recalling a name |

A complete editor or an open-domain chat model would need additional data. In particular, these modules do not test arbitrary multi-bend paths or long natural conversations. The parent data retain their original sources and terms.
