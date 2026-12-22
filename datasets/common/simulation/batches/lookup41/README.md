# Typed lookup training plans

Each row specifies a board, the description assigned to each existing object, and a typed program. There are no visitor utterances or model decisions in these files. A plan can fail. Keep its ID, family and failure in the ledger and use only separately admitted training records.

| Archive | Parent plans | Boards | Purpose |
|---|---:|---:|---|
| [plans.jsonl.gz](plans.jsonl.gz) | 1,276 | 5,104 | Single edits, source and destination lookups, ambiguity and missing references |
| [compound.jsonl.gz](compound.jsonl.gz) | 1,100 | 2,400 | Four boards for every ordered pair of ten actions and two boards for each ordered triple |
| [initial/plans.jsonl.gz](initial/plans.jsonl.gz) | 1,276 | 5,104 | Earlier allocation retained for provenance, excluded from the active streams |

The two active archives above use 7,504 distinct scenes. Labels include invented words, codes, internal capitals, ordinary names of people and places, and one-word and two-word labels with close alternatives. A requested label length restricts its number of words. The category of an edit supplies no label prefix. Board IDs and coordinate order are sampled separately. The active JSON uses neither the optional vocabulary extension nor any development board.

## Reading a plan

- Keep all variants with the same parent together in training. A row has one intent or a sequence of independent intents. The top-level calls are in execution order. Each hint specifies its intended slot, assigned reference features, expected status, object IDs and a phrase for a future author to express.
- Descriptions span names, colours, sizes, shapes, explicit node kind, sides, ordinals, rank, size extremes and combinations. Compound rows use disjoint targets. Arrows search first for their source and then their destination.
- Ambiguity or absence retains the requested action in the intent. The assigned program ends with a question. A label that is also a colour can be ambiguous even if there is only one distinct matching object.
- [coverage.json](coverage.json) lists every signature of the product38 inventory, including zero counts, and the actual consecutive signature pairs. It reports generated plans before execution. Edge and group editing, other modules and unrelated drawing commands remain outside these node-reference matrices.

## Reproduction and limits

In wireVM-webmeet, run `node tools/simulation/lookup41/plans.mjs` through pworker. Jobs `gpu-fa00adada14c` and `gpu-a63b759a02b0` generated and reproduced the active main data and added the compound allocation. The original allocation came from `gpu-65c1696ab8fe` and is reproducible with the historical generator in `bd6e175`. Keep it separate.

The independent typed replay in `tools/simulation/lookup41/check-plans.mjs` ran under `gpu-4ba028d89b4b`. The full rejection list is in `tests/lineage/simulation/lookup41/typed.json` in wireVM-webmeet.

| Archive | Matching lookups | Whole programs matching and committed | Rejections |
|---|---:|---:|---|
| Main | 5,588/5,588 | 5,041/5,104 | 63 overlaps |
| Compound | 7,476/7,480 | 2,336/2,400 | 60 overlaps and four ambiguous grey references after drawing a grey arrow |

This replay provides typed values directly to the editor. It does not measure whether an author expresses the plan unambiguously, whether the SOP reader exposes the right phrase, or whether a policy predicts the calls. Those checks belong to subsequent admission and evaluation. Relative and near-name experiments use separate archives and reports.

## Close labels on matched boards

[neighbours.jsonl.gz](neighbours.jsonl.gz) keeps the parent of each qualifying training row. Each of the 1,429 original boards with a successful typed program and an explicit target name contributes two new boards. Of those pairs, 1,184 have multiple intents and 512 include an arrow. These groups overlap.

Both boards in a pair request the same new name. The second board exchanges the name and a very similar name between the target and an unrelated node. The correct physical location and object ID both change. Of the pairs, 696 also reshuffle object storage. Other instructions retain their original referents. The labels differ by one character in 286 pairs, share a five-character prefix in 286, share a five-character suffix in 286, or share the first or last word in 286 and 285 pairs respectively. The generator excludes words already in node labels or rename values in the active single, compound and relative allocations. These are training variants and the names appear in both siblings.

The `neighbour` field links to the original row and identifies the pair arm, design, affected intent and hint indices, and the distractor ID. Keep the pair and source in training together. Both arms still require independent execution during admission, as moving a label between nodes can change layout constraints or affect later searches.

Run `node tools/simulation/lookup41/neighbours.mjs` in wireVM-webmeet via pworker to reproduce the allocation. Job `gpu-305b79e1d038` wrote 2,858 rows with uncompressed SHA-256 `43ff5660d577c02ee577e225ce2794357bea5944cfc21764530397bd8ff3f57a`. The related `labels.mjs --neighbours` audit reports how many paired origins retain both arms after admission.

[Opus writing, retained synthetic data and failed attempts](writing45.md)
