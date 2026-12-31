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
