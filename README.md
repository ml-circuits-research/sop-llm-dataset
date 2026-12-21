# WebMeet datasets, schemas and worlds

The same five modules appear under each root and in wireVM-webmeet/wireVMTools. Each source has one owner. Shared files live in common. Misc holds material whose purpose is still being explored.

| Module | Training and evaluation | Tool contracts | World data |
| --- | --- | --- | --- |
| common | [Pinned manifests and mixed histories](datasets/common) | [Core and shared state](schemas/common) | [Shared knowledge, catalog and session declarations](worlds/common) |
| diagram | [Drawing requests](datasets/diagram) | [Drawing and gesture signatures](schemas/diagram) | [Shapes, layouts, edits and SVG](worlds/diagram) |
| profiling | [Facts, people, corrections and questions](datasets/profiling) | [Memory and identity](schemas/profiling) | [Session roles and predicates](worlds/profiling) |
| knowledge | [Public questions](datasets/knowledge/assistant/editor-capabilities-v1/knowledge) | [Lookup and answer](schemas/knowledge) | [Sources and read permissions](worlds/knowledge) |
| misc | [Unclassified and experimental sources](datasets/misc) | [Optional calls](schemas/misc) | [Small talk and other experiments](worlds/misc) |

## Current inputs

[Editor circuits](datasets/common/assistant/editor-circuits-v1) is the shared index. Each source folder lives under its owning module at datasets/&lt;module&gt;/assistant/editor-circuits-v1/&lt;source&gt;. The original part hashes, global order and split assignments are unchanged. The complete historical edition has 986,081 rows and 895,889 supervised train requests before module and comparison filters. The [supplements](datasets/common/assistant/editor-capabilities-v1) cover identity, implicit references, knowledge and mixed sessions.

[Profile examples](datasets/profiling/assistant/editor-circuits-v1/talk-profile) are an initial simulated source. Their 33,024 train rows include drawing interruptions. The 828 dev and 1,518 test rows stay separate. This is a starting point for designing a support profile. No new personal data was collected. Older persona sources are archival.

The [assembly map](schemas/common/assembly.json) records how to join declarations that used to mix several modules. The training loader checks the exact original schema and menu digests in memory. The [world inventory](schemas/common/worlds/MANIFEST.tsv) maps original source names to their physical destinations. The [SQLite catalog](worlds/common/catalog) is shared, while knowledge owns the tools that query it. Do not duplicate facts in profiling.

From an adjacent wireVM-webmeet checkout run `python3 models/common/training/data.py` to validate the full stream. The active trainer uses the JavaScript executor. Old reports, proposals, owner verdicts and archived experiments are excluded unless explicitly admitted by a versioned manifest. Keep attribution and source licenses with the data.

## Historical experiments and attribution

The notes below describe earlier experiments. Paths in archived commands and compressed indexes refer to the original logical names.

## Which data should I use?

| Purpose | Where to start |
| --- | --- |
| Train or reproduce the current chat and diagram assistant | [Shared training sets and model inputs](datasets/common/assistant) |
| Understand the original tool plans, data sources and limitations | [Base records](datasets/common/assistant/editor-v1) and [studio extensions](datasets/diagram/assistant/editor-v2) |
| Compare alternative ways of asking for the same edit | [Training wordings](datasets/diagram/assistant/editor-wording-v1) and [held-out dialogue tests](datasets/diagram/toolVSS/diagram-wording-v1) |
| Investigate earlier dialogue, service and tool-selection experiments | [toolVSS](datasets/misc/toolVSS) and the experiment notes below. These include test scores and predictions. Read each split before using it. |
| Find background knowledge, jokes, SODA dialogue or source terms | [Using the data](#using-the-data) and [attribution](#attribution) |

## Earlier dialogue datasets

[Drawing commands in varied wording](datasets/diagram/toolVSS/diagram-wording-v1) · Additional client messages, verified training decisions and the held-out 128-dialogue panel.

[Drawing by dialogue](datasets/diagram/toolVSS/diagram-dialogue-v1) · Verified training paths, controlled tests and reconstructed WebMeet requests.

[New held-service dialogue evaluation](datasets/misc/toolVSS/SERVICE-DIALOGUES.md) · Four assistants, 96 paired goals, full traces and verified outcomes.

We tested recognition of short user replies with and without the preceding system move.<br>
On 12,521 SGD replies, exact user action sets rose from 10,312 to 11,846 using that record.<br>
Use the [short-turn data](datasets/misc/toolVSS/SHORT-MOVES.md) for dialogue interpretation. Keep reply quality and executed tool plans separate.

## E76 · Short user moves

[Sources, credit, changes and license](datasets/misc/toolVSS/SHORT-MOVES.md) · [Experimental protocol](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e76_open_move). All three official splits remain separate. The assistant's prior action set is an input only in the state-aware variants. The current user's annotated action set is a label.

## E72 to E75 · Evidence and scope

The support and grounding series contain controlled memory scenarios, their rVSS readings, supervision and paired executions. [E72](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e72_support) uses v2 of the fitting pairs. [E73](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e73_grounding) adds differing attributes and missing values. These examples reuse templates and are not a count of independent natural conversations.

[Role evidence in training](datasets/misc/toolVSS/door-pairs-train-v1) and [calibration](datasets/misc/toolVSS/door-pairs-calibration-v1) retain each earlier label alongside its revision. A positive pair now requires an identical role word or a shared WordNet noun sense. This changes 1,116 of 17,400 and 288 of 4,320 rows. Unsupported means the selected relation lacks evidence and does not establish that the two words are unrelated. The original evaluation inputs are unchanged.

The [E74](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e74_topics) reaction modules reference the existing SODA turns for fitting and keep the rVSS evaluation inputs and actual output separately. [E75](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e75_persona) uses SODA, [CLINC](datasets/misc/toolVSS/CLINC.md) and E73 controls. Use the earlier SODA attribution below. These are research measurements only.

## E48 · Earlier toolVSS mixture

We trained toolVSS on 14,757 rows for reasoning, dialogue, memory and catalog calls.<br>
All 10,048 new rows replayed and passed the SOP schema check. Rebuilding from committed inputs reproduced the model bytes.<br>
Use the [v2 manifest](datasets/misc/toolVSS/v2) for E48 and keep earlier mixtures fixed.

## E54 · resumed expectation experiment

All three derived modules use construction conversations 0–119 only. The [213,081 expectation rows](datasets/misc/toolVSS/expect-expectations-v1) preserve the event tier and key, relation, literal normalized tail and distinct conversation support. The space-separated source identifiers are parquet row numbers from [the original construction links](datasets/misc/toolVSS/expect-construction-v1), which supply conversation ID, speaker, original index and both syntax sides.

The separate [2,823 dialogue rows](datasets/misc/toolVSS/expect-replies-v1) count uniquely attributable reply evidence. [Source records](datasets/misc/toolVSS/expect-reply-sources-v1) join by zero-based row, followed by module, conversation ID, PersonX, prompting speaker and zero-based turn and sentence positions. These are hypotheses from SODA. See [the protocol](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e54_expect) and SODA credit and CC BY 4.0 terms below.

## Archived E69 · response family observations

[Training positions](datasets/misc/toolVSS/soda-reactions-train-v1) and [calibration positions](datasets/misc/toolVSS/soda-reactions-validation-v1) point into SODA modules 0–109 and 110–119 respectively. The opening family describes the original next turn. It is a weak label from E51. The E69 comparison was stopped. The same SODA attribution applies.

## E67 and E68 · dialogue continuations

[Follow-up evidence](datasets/misc/toolVSS/soda-continuations-v1) contains 22,315 cue and question observations at 10,723 distinct turns in 10,635 training conversations. The question is from the next SODA turn. The original speaker then continued with a declarative sentence and supplied some new lexical material in the turn. This is weak evidence. It does not establish that the question helped or that the continuation answered it.

[Predicate structures](datasets/misc/toolVSS/soda-continuation-roles-v1) adds one row per original position. Join by module, conversation ID, zero-based turn and question sentence index. Count a position once even if several features in the first table describe it. The files contain training examples from SODA modules 0–119 only. Each gzip member has at most 999 records and a header. The SODA attribution and CC BY 4.0 terms below apply. See [selection](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e67_events) and [structural constraints](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e68_roles) for the filters, limitations and results.

## E64 · event questions

[Question evidence](datasets/misc/toolVSS/soda-event-questions-v1) contains 813 observations from 813 SODA training conversations in modules 0–119. Each row names the module, conversation, zero-based user turn and question sentence in the next turn, plus the predicate, attachment, noun, article, question form and observed verb. These are candidate bindings for the existing question tool. They carry no human ratings. The [experiment](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e64_questions) failed its dialogue coverage criterion. The SODA attribution and CC BY 4.0 terms below apply.

## E62 · comment-level frequencies

[Comment counts](datasets/misc/toolVSS/comment-counts-e62-v1) cover 42,663 complete training readings from [GoEmotions, Demszky et al. (2020)](https://github.com/google-research/google-research/tree/7951440944924ac61b6e2f9a2a3c715834005c40/goemotions). Positive and negative are single polarity groups. Mixed and other comments form the third group. The first empty term holds the document totals. Each later row counts documents containing that term, once per document. Coverage includes terms with five or more occurrences and terms in the [VADER lexicon](https://github.com/cjhutto/vaderSentiment/tree/44fc044cd877310ee8278a0eadf34bcd50d41d06). Only frequencies are included. See [filtering and code](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e62_context).

## E60 · labeled requests

[CLINC150 data and attribution](datasets/misc/toolVSS/CLINC.md). Three split-specific modules contain rVSS readings and labels for choosing among eight dialogue actions and abstaining on unrelated requests.

## E56 · toolVSS speech actions

[Selection and replay](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e56_policy) use the following two additional training modules with the earlier v2 records.

* [social-e56-v1](datasets/misc/toolVSS/social-e56-v1) has 51,118 selected contexts. 40,432 come from training conversations in SODA modules 0–119. The rest come from the existing practice modules. Selection uses the speech family of an observed reply, with role, event and request constraints. 17,278 rendered responses contain a question.
* [persona-e56-v1](datasets/profiling/toolVSS/persona-e56-v1) uses 870 SODA questions with weak labels from matching a property to a declared assistant fact. The fact belongs to the application. It is not a claim originally made by a SODA speaker.

Each row records the original module, item ID and zero-based turn, the selected action, the preceding response sentence when available, the user input circuits, the executed calls, rendered output and the SHA-256 of the resulting SOP. The preceding sentence is a context feature. The chosen legal phrasing can differ from the source reply. Replaying the trace checks execution and provenance only. The SODA credits and CC BY 4.0 attribution below also apply here. Earlier manifests remain frozen.

## toolVSS E54 · SODA expectation inputs

The [experiment report](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/e54_expect/README.md) separates an event that inspired a dialogue from claims made in individual replies. These are linked source observations. The original SODA attribution and CC BY 4.0 terms below apply.

* [expect-syntax-v1](datasets/misc/toolVSS/expect-syntax-v1) stores 284,170 distinct original head and tail strings and their soplang-nlu spacy-direct en_core_web_lg circuits. Text escapes backslash, LF and CR as `\\`, `\n` and `\r`. Restore SOP wire breaks with wirevm.corpus.multiline. Integer IDs index this shared dictionary. Reading an ID does not grant permission to count test observations as training data.
* [expect-construction-v1](datasets/misc/toolVSS/expect-construction-v1) links 964,218 archived conversations in scale-soda-0000 through 0119 to the original Parquet row (zero-based), source index, speaker role for PersonX, relation and two dictionary IDs. 959,948 rows are usable.
* [expect-test-v1](datasets/misc/toolVSS/expect-test-v1) links 194,156 conversations in modules 0120 through 0144, of which 193,346 are usable. Keep these modules separate. Unaligned speaker lists leave PersonX blank and usable=0 in both partitions.

The [verification script](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/e54_expect/verify.py) checks every manifest, part digest, physical line count and reconstructed module digest. Each data file holds at most 999 rows plus a header.

## toolVSS v2

[Training and validation](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e48_reasoning)
use four training domains and a separate catalog of inputs. The learner sees the
current syntax, session state, legal calls and executed results. Family, source,
target, future calls and reference reply are supervision or audit fields.

| Module | Training rows | Origin |
|---|---:|---|
| [Reasoning](datasets/misc/toolVSS/reasoning-v1) | 2,983 | Controlled assertions, membership, joins, rule application, unknown and conflicting evidence |
| [Conversation](datasets/misc/toolVSS/followups-v1) | 7,065 | 6,170 source-grounded follow-ups, 697 social reactions, 198 controlled tone contrasts |
| [Memory](datasets/misc/dialogue-memory-e38-v2) | 3,605 | E38 without the 42 social controls |
| [Catalog](datasets/misc/dialogue-route-e41-v1) | 1,104 | Three views per training restaurant |
| [Catalog inputs](datasets/misc/toolVSS/catalog-inputs-v1) | 0 | 778 supporting rows including 368 training records, prompts and checked output circuits |

The reasoning module reuses the 1,000 paired inputs of bindings-v1. Avoid
counting those twice. The [WordNet notice](datasets/common/toolVSS/wordnet31-SOURCE.txt.gz)
and [license](datasets/common/toolVSS/wordnet31-LICENSE.gz) apply. Keep each group and
all of its variants together. The catalog inputs come from the recorded
[Schema-Guided Dialogue](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue)
fixtures described in E41. The 100 evaluation restaurants are excluded.

For follow-ups and social reactions, source is the SODA module number, item ID,
zero-based prompt position, prompt sentence count and reply sentence count,
separated by slashes. Only the final input sentence and first reply sentence are
used. Social supervision is at family level and may realize a different phrase.
The mood rows instead carry a numeric index into the controlled E48 generator.
The synthetic SODA source and attribution are below. No GoEmotions comments
are distributed here. The code repository holds the derived word counts.

The compressed parts have up to 999 single-line records plus a header. Check
the SHA-256 of each decompressed part and of each decompressed manifest.
The 778 fixture rows, 1,996 alternative history presentations, replay and
loss weighting do not add independent training rows.

## toolVSS deduction modules

[Preparation and checks](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e44_discovery)
use [Princeton WordNet 3.1](https://wordnet.princeton.edu/), Copyright 2011
by Princeton University. All rights reserved. The [notice](datasets/common/toolVSS/wordnet31-SOURCE.txt.gz)
and [license](datasets/common/toolVSS/wordnet31-LICENSE.gz) accompany these modules.

* [bindings-v1](datasets/misc/toolVSS/bindings-v1) contains 500 simulated pairs.
  Keep both rows of each group together. Each has four facts, a question,
  rVSS circuits, executed calls, a verdict, a proof fingerprint and checked
  realization. Every trace has the same call sequence. These demonstrate
  value selection under changed premises. They cannot teach when to invoke
  deduction in isolation.
* [proofs-v1](datasets/misc/toolVSS/proofs-v1) records [E46](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e46_proofs)
  reference-only calls, premise IDs, immediate WordNet edge IDs, decoded
  conclusions and their rVSS circuits. Join on (group, branch) to bindings-v1.
  Keep both branches together even across part boundaries. The same 1,000
  contexts occur once in each module. All proof traces use the same five
  operations with 12 different argument patterns. Only the input facts and
  question are available for prediction. Never expose proof annotations,
  conclusions or the original verdict as input.
* [class-evidence-v1](datasets/misc/toolVSS/class-evidence-v1) refers to 140 rows
  from the ConceptNet-derived [commons-isa-v1](datasets/knowledge/commons-isa-v1) module
  credited below. These represent 47 distinct pairs of senses. Each path
  connects WordNet noun offsets. Only the semantic relation was checked.
  No generated dialogue or gold tool sequence is implied.

## toolVSS v1

The manifest references sibling modules under `dataset/` by name and pins
the SHA-256 of each decompressed module manifest. Each module pins its CSV
parts. The [training code](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e42_toolvss)
replays the calls and checks the resulting syntax before fitting.

| Module | Training turns | Source and selection |
|---|---:|---|
| [Memory](datasets/misc/dialogue-memory-e38-v2) | 3,605 | Simulated assignments and recall. Omit 42 social controls. |
| [Conversation](datasets/misc/dialogue-options-soda-e39-v1) | 10,136 | References into existing SODA modules. Only choices among 26 certified replies. |
| [Catalog](datasets/misc/dialogue-route-e41-v1) | 1,104 | Three simulated visibility states per restaurant with recorded values. |

A row describes a single turn. The index contains no test data. The original
SODA modules and the SGD evidence below are inputs to preparation. Neither is
counted wholesale as verified examples. Reproduction needs the source corpora
and fixtures described in the linked experiments. Keep v1 fixed and publish a
new manifest when the selection changes.

## E41 · toolVSS routing

The 1,104 rows of `dialogue-route-e41-v1` are training-only decision
scenarios constructed from read-only restaurant fixtures. Keep the question
constant across the three session states. Visible field references identify
the records and their displayed attributes. The local fixture digest,
[preparation code](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e41_route)
and pinned SGD source are necessary to replay them. The 100 separate test
restaurants are excluded from the training plans. These are simulated
scenarios using recorded values. No service was contacted. The clarification
comes from the same SODA source credited below.

## E38 and E39 · Dialogue through tools

* `dialogue-memory-e38-v2` contains controlled English exercises, rVSS readings,
  calls, selected output circuits and checked decodeNL realizations. A session
  groups earlier facts and two independent question branches with the same turn
  index. Commit the note rows in order and run each question on a separate copy.
  Individual successful notes from incomplete sessions also occur. For missing
  facts, accept uncertainty only after an empty memory lookup. The preliminary
  local v1 failed that check and is excluded.
* `dialogue-options-soda-e39-v1` refers to the existing scale-soda modules by
  zero-based module, item and prompt turn. It stores calls and the reference
  and decoded reply. Reconstruct candidate order and prior syntax using
  [E39](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e39_options).
  This subset contains only exact catalog matches with one sentence on each
  side. It strongly favors a few common questions.
* Phrases in both experiments derive from [SODA](https://huggingface.co/datasets/allenai/soda)
  by Kim et al., under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  SODA is synthetic. No new language model generated the labels. Each
  manifest lists the SHA-256 of the decompressed parts. Each part has at most
  999 records plus the header.

## E37 · Source evidence for service queries

Eight `sgd-evidence-*-v1` modules contain only dialogue and turn identifiers,
service names, operations and matched field keys. All rows refer to the
[SGD training split](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/tree/e852981ae34990f4358979625854259302feaa78/train).
Turn numbers are zero-based. Follow-ups point back to the verified initial
query. The source license and attribution are in the
[original repository](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue/blob/e852981ae34990f4358979625854259302feaa78/LICENSE.txt).
The [audit](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e37_planning)
describes selection limits. These pointers carry no raw account data,
utterances or serialized service results.

## E31 · Humor and riddles

* everyday-jokes-v1 derives from the [shuttie/dadjokes training split](https://huggingface.co/datasets/shuttie/dadjokes/tree/6e7d1330cafd54d51dca0dbab2224f64a6f275b4).
  We kept question and punchline pairs, restored terminal question marks, removed repeated
  setups, normalized whitespace and added Syntax readings. The 10,903 pairs contain
  9,577 distinct response texts. [Apache 2.0](datasets/misc/everyday-jokes-v1/LICENSE).
* everyday-riddles-v1 derives from [g-ronimo/riddles_evolved](https://huggingface.co/datasets/g-ronimo/riddles_evolved/tree/bc5648714f8a891dce962eb52b6aadff2b3469ef).
  We selected the first question and response from each eligible row, normalized
  whitespace and added Syntax readings. [Apache 2.0](datasets/misc/everyday-riddles-v1/LICENSE).

The item IDs are zero-based input row indices. The manifests include file digests.
The [filtering code](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/e31_breadth/playful.py)
uses automated checks. Content can contain errors or unsuitable jokes. No human
suitability review is implied.

## E31 · Conversational practice

The [Simple Everyday Conversations training split by AIMadeSimpleResearch](https://huggingface.co/datasets/AIMadeSimpleResearch/simple-everyday-conversations/tree/7d0fc8907a2fb3031aafa4ffce2076ba104864b7)
is distributed under the [Apache 2.0 license](datasets/misc/simple-everyday-v1/LICENSE).
The simple-everyday-v1 files are derived from its training shard. We normalized
whitespace, divided messages into sentences, assigned the original zero-based
session and turn positions, and added SOP Lang Syntax readings from spacy-direct.
All 125,693 distinct input segments and reply segments passed the reader check.
The manifest includes the input shard hash. The full conversations stay intact.
The code repository derives context windows and excludes held-out evaluation prompts.
The source dataset is synthetic. Its interactions can contain mistakes.

## E31 · Distinct articles

The breadth-*-v1 modules and additive breadth-*-v2 modules contain one short
question and definition per article. Use both sets together. The 137,799 original
rows and 5,681 additional articles have disjoint Wikipedia page IDs.
The supplement covers 5,674 cases whose answer needed an expanded inventory of
literal values and seven needing a different reader. The latter include six rVSS
and one brainVSS answer. The manifest's answer_reader field identifies overrides.
The user question always uses spacy-direct.
Each item ID starts with its page ID. Every sources-NNN.csv.gz row has an article
and contributor history link, the raw shard name, a zero-based row and a half-open
character range in the original text. The two SHA-256 values cover the original
first paragraph and the normalized answer separately, both encoded in UTF-8.
The [snapshot from English Wikipedia contributors](https://huggingface.co/datasets/wikimedia/wikipedia/tree/b04c8d1ceb2f5cd4588862100d08de323dccfbaa/20231101.en)
uses shards 1 through 10. We removed parenthetical text, selected introductory
definitions, normalized spacing, and added questions, topic groupings and Syntax
readings. The adaptations are shared under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
See [E31 preparation](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e31_breadth).
The model receives no article IDs or URLs.

## E29 · Background knowledge

The 25 domains contain 298 compressed data parts. Each sources-NNN.csv.gz
lists the source of the underlying answer and the local identifier. The first
component of each item ID identifies that record. The manifests pin the digest
of the uncompressed source tables concatenated in filename order. Article titles
and broad topic groupings are approximate. These are training examples and can
include mistakes or dated information.

* facts-*-v1 contains 9,675 training articles and 1,078 separate test articles from
  [Simple English Wikipedia contributors](https://huggingface.co/datasets/wikimedia/wikipedia/tree/3e1f92c331f318af862b87e2319ed5dc26d80f5d/20231101.simple).
  A dev row asks a new question about a training article. A test row uses an article
  withheld from the added curriculum. Each training article supplies six examples.
* enwiki-*-v1 contains 15,998 additional lead sentences from the first local shard of
  [English Wikipedia contributors](https://huggingface.co/datasets/wikimedia/wikipedia/tree/main/20231101.en).
  There are three prompts per answer. Both Wikipedia sources use November 2023 snapshots.
  The source tables provide the article and contributor history links. We selected short
  definitions, removed parenthetical material, normalized spacing and added English
  questions, dialogue context and syntax annotations. The Wikipedia adaptations
  are shared under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
* commons-*-v1 contains 1,931 English assertions from
  [ConceptNet 5.7 contributors](https://conceptnet.io/), restricted to the ConceptNet 4
  English source and assertions marked [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  The source tables list assertion identifiers, dataset and license. Surface annotations
  were removed and capitalization, punctuation, prompts and syntax readings added.

Exact preparation code is in [sop-wireVM](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e29_facts).

## E27 · Conversation topics

The scene-*-v1 modules cover activities, travel, animals, belongings and events.
They contain AI-authored English training dialogues with spaCy-direct Syntax readings.
Each has single exchanges, updates and changes of topic. All rows use the training split.
The generator and pinned manifests are in [E27](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e27_topics).

## Using the data

Clone this repository next to sop-wireVM or set `SOP_LLM_DATASET` to its absolute checkout path.
The Python corpus reader checks the pinned manifest, part count and SHA-256 over the uncompressed
parts in filename order. Each `dataset/<domain>/` directory contains `part-*.csv.gz`, a copy
of the source manifest in `manifest.csv.gz` and individual SHA-256 values for the plain and
compressed bytes in `checksums.csv.gz`. Use `gzip -cd` to read any part. There are at most
1,000 physical lines per decompressed file, including the header. Dialogues can span files.

The pilot and spacy-v1 samples overlap. Use just one of them together with the scale shards.
Each row records the item ID, split, turn, role, sentence number, normalized text and SOP reading.
The scale shards begin after the first 20,000 raw dialogues. The final shard can be shorter.
Incomplete dialogues are excluded from predictor training. For the conversion and verification
workflow see [soda-export.py](https://github.com/ml-circuits-research/sop-wireVM/blob/main/spark/soda-export.py).

## Attribution

The SODA data are adapted from [SODA, Kim et al., Allen Institute for AI](https://huggingface.co/datasets/allenai/soda/tree/fdc848ab0183208ea7808206c91c724414d0a071),
distributed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
We normalized whitespace, segmented utterances, assigned speaker roles and splits, and added
SOP Lang Syntax annotations with soplang-nlu. The repository MIT license applies to project code.
The data retain their source license.

## Knowledge pilot for E23

Three independent English modules share 64 everyday subjects. All examples use
spaCy-direct SOP Lang Syntax. Only the final reply is supervised. A source id
followed by a hyphen and prompt index identifies each example. The manifest pins
the decompressed sources.csv.gz as well as the ordered parts.

* **knowledge-objects-v1** contains 128 adapted statements in 512 examples.
  Source assertions from [ConceptNet 5.7](https://conceptnet.io/) by Robyn Speer
  and contributors, including Princeton WordNet 3.1 and ConceptNet 4.
  The per-assertion URI, dataset, original relation and object, and license are in
  sources.csv.gz. We selected assertions marked [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  paraphrased them into simple sentences and added prompts and follow-up turns.
* **knowledge-wiki-v1** contains 64 adapted lead sentences in 256 examples from
  [Simple English Wikipedia contributors, November 2023](https://huggingface.co/datasets/wikimedia/wikipedia/tree/3e1f92c331f318af862b87e2319ed5dc26d80f5d/20231101.simple).
  Article and author history links appear in sources.csv.gz. We removed parenthetical
  text, shortened leads, normalized whitespace and added prompts and syntax annotations.
  This module is shared under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
* **knowledge-humor-v1** contains 16 project-written two-sentence jokes in 64
  examples. The prompts and jokes were created for this experiment with AI assistance.
  No mined joke collection is included.

The separate **knowledge-dialog-v1** extension reuses the two ConceptNet statements
for the first 32 subjects in the E23 seeded ordering. It adds 128 two-fact answers
and 256 follow-ups. The first_id and second_id columns refer to knowledge-objects-v1
source rows. The same ConceptNet attribution and CC BY 4.0 license apply.


## E24 controlled exercises

Each skills-*-v1 directory contains 640 training examples, 40 calibration examples and
80 test examples. The ten domains share the pattern catalogue in dataset/skills-v1.csv.gz.
The project generated the prompts and answer patterns with AI assistance. The held-out
formulations are intended for diagnostic comparisons. These exercises are separate
from the SODA dialogue evaluation and from its training sources.

The knowledge exercises adapt the E23 object statements, lead sentences and jokes.
The per-source credits and history links in knowledge-objects-v1/sources.csv.gz
and knowledge-wiki-v1/sources.csv.gz apply to the reused facts. The adapted knowledge
module is shared under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Editor confirmation and real verdicts

The [frozen paired confirmation set](datasets/common/assistant/editor-confirmation-v1/) and [independent Save chat verdicts](datasets/common/assistant/editor-owner-v1/) are evaluation-only. Neither belongs in the training manifests.
