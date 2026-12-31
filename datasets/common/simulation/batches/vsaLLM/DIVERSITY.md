# Training diversity and structural coverage

31 December 2026. Rebuild in the [vsaLLM repository](https://github.com/ml-circuits-research/vsaLLM) with `node training/inspect-circuit-diversity.mjs` and `node training/inspect-graph-diversity.mjs`. Both tools read supervised source files and verify their hashes. The first summarizes all batches in this folder. The second audits historical graph sources before admission. Neither runs a model.

## Training coverage

A row is a conversation or source problem. The wording columns count the **last visitor turn**. Comparing whole dialogues alone can conceal a repeated question behind many different stories. Counts describe the committed partitions before any fit-specific subsampling. A demonstration or benchmark score cannot be inferred from them.

| Training batch | Rows | Distinct final turns | Masked forms | Largest masked form, rows | Task structures | Structures with just one masked wording | Held rows with unseen structure |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Relations](deductionVSA/relations-v1/) | 1,895 | 1,751 | 28 | 472 | 33 | 6 | 0 / 445 |
| [Initial calculations](proceduralVSA/arithmetic-v1/) | 1,058 | 1,057 | 1,054 | 2 | 21 | 10 | 2 / 272 |
| [Multistep calculations](proceduralVSA/compositions-v1/) | 1,829 | 1,829 | 1,828 | 2 | 643 | 450 | 110 / 459 |
| [Recall](vsaLLM/dialogue-v1/) | 1,456 | 916 | 276 | 388 | 119 | 51 | 8 / 383 |
| [Knowledge](vsaLLM/knowledge-v1/) | 1,052 | 641 | 85 | 64 | 10 | 2 | 0 / 585 |
| [Updates](vsaLLM/updates-v1/) | 7,089 | 6,989 | 6,073 | 132 | 4,523 | 3,737 | 931 / 1,735 |
| [Graph questions](proceduralVSA/graphs-v1/) | 1,026 | 813 | 149 | 180 | 87 | 1 | 15 / 213 |
| [Controlled graph contrasts](proceduralVSA/graph-contrasts-v1/) | 3,264 | 1,408 | 823 | 522 | 786 | 0 | 720 / 720 |

## How much of the variation is in the question?

Run `node training/inspect-circuit-phrasing.mjs --syntax` through pworker. The last segment of a message is a closer proxy for the question when the setup and question share a turn. The coarse form preserves function words and positions of quantities or annotated entities and collapses consecutive content words. The syntax signature keeps chunk roles, negation, links and changes of request from the original utterance, with no content strings. These are different projections. Either can merge unrelated meanings or separate equivalent ones. The chunker SHA-256 was `cd2d8b473b8488cc2bf675a1673be5f37fc82f92ca3d7edfc22f5471896ff2cf`.

| Training sample | Observations | Coarse forms | Syntax signatures | Most common syntax, rows |
|---|---:|---:|---:|---:|
| Relation setup segments | 4,470 | 35 | 116 | 1,013 |
| Relation final segments | 1,895 | 28 | 74 | 321 |
| MAWPS whole messages | 1,058 | 181 | 286 | 147 |
| MAWPS final segments | 1,058 | 164 | 214 | 193 |
| GSM8K whole messages | 1,829 | 1,826 | 1,822 | 3 |
| GSM8K final segments | 1,829 | 1,555 | 1,139 | 89 |
| Graph setup segments | 3,155 | 14 | 31 | 1,590 |
| Graph final segments | 1,026 | 11 | 20 | 384 |
| Contrast setup segments | 27,744 | 2 | 10 | 16,224 |
| Contrast final segments | 3,264 | 5 | 5 | 1,088 |
| Recall final segments | 1,456 | 165 | 104 | 388 |
| Knowledge final segments | 1,052 | 75 | 77 | 86 |
| Turns with any annotated update | 19,769 | 13,182 | 10,354 | 359 |
| Turns with an annotated replacement | 1,874 | 1,726 | 1,547 | 18 |

MAWPS contains 903 training messages sharing a coarse whole-message form with another parent. **No coarse whole-message form occurs with two calculation trees.** Only two messages have a full syntax signature that occurs with more than one tree. This permits a shortcut. It does not establish whether a fitted policy uses it. Examine matched examples in both directions, preserving the operation while varying phrasing and preserving the construction while changing the required operation. GSM8K has the opposite problem. Most whole-message forms are unique and 450 trees have only a single source problem.

The graph split holds out 161 named graphs. Only five graph and ordered question shapes are new, in 15 layouts. Always report the number of distinct worlds beside the number of messages. A constant positive answer on reachability alone would match 38 of the 39 held reachability worlds.

The contrast split contains 816 training problems on 136 graph topologies and 180 diagnostic problems on 30 new topologies. Each problem has four layouts. A combined message contains the setup, so four layouts can make a single question look varied. In this batch there are just five coarse forms of the final segment. Measure structural transfer and changes in the selected inputs with this material. Its wording cannot establish independent language transfer. The R32 model used only graphs-v1 for the collection fit.

The 19,769 labeled update turns have 605 distinct combinations of dataset, field and replacement status, with 300 such combinations among replacement turns. Of the 26,983 labeled changes, 35 have boundaries that cannot be represented as complete reader tokens. These counts use the annotated occurrence in its own turn.

## Historical selection bias

`node training/inspect-circuit-diversity.mjs --historical-mawps` joins the 544 MAWPS rows of the historical v7 training file to the pinned raw source by ID. Of the 543 exactly verifiable calculations, 524 end in subtraction, including 523 single subtractions. The other roots are 17 additions and two divisions. One row has no exactly verified expression. This describes the old selected subset only. The original file is unchanged.

## What the measurements mean

The mask replaces quantities and annotated names, values or lookup terms with local references in order of appearance. Repeated mentions share a reference. For recall, shared tokens from earlier turns approximate references. That can hide grammar words too. The reader can also treat a written article as an amount. These are estimates of surface variation. They do not establish equivalent meaning. The mask uses labels offline and is never an input feature.

A structure has a different meaning in each task. Avoid adding counts across rows.

- Relations preserve typed predicates, argument order and variable sharing through the premises and conclusion. All 445 held rows reuse training structures. A perfect internal score can therefore coexist with poor transfer.
- Calculations use ordered expression trees. The initial training partition has 404 final divisions, 312 subtractions, 215 additions and 127 multiplications. Only 75 of those rows have more than one operation. The extension has 335, 580, 569 and 345 respectively, with 1,824 nested rows. A single wording for 450 of 643 structures leaves little evidence for paraphrase transfer.
- Recall uses the turn distances, token offsets and widths of every matching earlier answer span. This measures where evidence occurs. Matching words alone do not establish support.
- Knowledge uses catalog source, field and direction. The held set has 334 capital questions, with no habitat or sound questions. Report fields separately.
- Updates preserve service, slot, turn and predecessor references. There are 26,983 training updates on 106 service/slot pairs, including 2,142 explicit replacements. Labels are partial. Omitted system turns can hide the intended meaning.

## The answer distribution also matters

In the historical v8 graph source all 282 numeric questions have the answer 2. A constant answer for each task matches all 77 complete held parents after exclusions, even without a graph. In v9, 486 rows encode 162 named graphs but only 21 observed topologies. All topologies occur in training. Of 26 held graphs, only seven have a new combination of graph structure and ordered question endpoints. A different surface form gives little assurance of structural transfer.

## Before expanding a batch

Report training parents, surface and masked forms, structural concentration, the number of structures with only one wording, answer frequencies and held novelty by task. Where labels exist, compare with the training mode per task to reveal answer shortcuts. For a new partition, group by source world before rewriting, then reserve entire structures to measure transfer. Keep existing splits and their results intact. Document new shape definitions before comparing them. Do not reduce these independent measures to a combined score.
