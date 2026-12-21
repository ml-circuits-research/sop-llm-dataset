> **Legacy source format.** For current training use [editor-circuits-v1](../../../common/assistant/editor-circuits-v1).

# English requests for the editor and conversation tools

These are alternative wordings of [editor-v2](../editor-v2) training turns, grouped by source and published in batches.<br>
All semantic approvals remain available. The default index selects distinct requests with a usable rVSS reading and a verified reference program.<br>
Use this growing collection only for training. Keep the original validation and test conversations unchanged.

[Worked example and executable check](../../../common/assistant/) · [Base module and source guide](../../../common/assistant/editor-v1) · [Coverage and variety](https://github.com/ml-circuits-research/sop-wireVM/tree/main/dataset/assistant/editor-wording-v1)

## Snapshot on 16 December 2026

We replayed 102,517 alternatives from the CSV modules, including 75,565 editor and 26,952 dialogue requests. Together they cover 11,609 of the 345,324 original turns and 11,124 of the 123,353 source wordings after masking. The 140,648 semantic approvals include repeated forms, failures and held-out overlaps. The two collections overlap. The spatial study has a separate index and terms.

| Coverage measure | Editor | Dialogue |
| --- | ---: | ---: |
| Original training turns | 292,984 | 52,340 |
| At least one distinct alternative | 8,946 | 2,663 |
| At least ten | 3,292 | 1,725 |
| At least ten after requiring a two-token difference | 2,430 | 1,359 |

The last check greedily chooses alternatives at least two token edits apart from the original and each other after masking values and trimming frequent polite padding. A good synonym can fail that check. Those examples remain available. [Per-operation coverage and method](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/paraphrases#coverage-and-source-records) report the limits of this measurement.

## Choose one index

| File | What it measures |
| --- | --- |
| [semantic-index.csv.gz](semantic-index.csv.gz) | All candidates accepted by the independent reviewer. These records are kept even if parsing or execution fails. They include the source and alternative with placeholders, one bound example, its original tools, identifiers and provenance. For text training, deduplicate first and keep only `eligibility=train`. |
| [index.csv.gz](index.csv.gz) | The shared training stream. One example per new normalized wording across the entire release. Rows with different names, values or polite padding alone collapse. Agreement on a lexical form is a proxy for variety. A one-word synonym can still matter. |
| [reader-cases-index.csv.gz](reader-cases-index.csv.gz) | A regression panel. Each case has its original request, alternative, correct calls and first reading from each of three readers. See [failure notes](https://github.com/ml-circuits-research/soplang-nlu/blob/main/known-failures.md). |
| [reader-observations-index.csv.gz](reader-observations-index.csv.gz) | Further rVSS readings, separate from the original three-reader panel. Count entries with `original_check=ok` separately from recoveries. |
| [reader-origins-index.csv.gz](reader-origins-index.csv.gz) | Join on `case_id` for the logged cause and provenance of the scene. `expansion` and `logged` have an exact original binding. `representative` reconstructs a matching training context when the earliest runs logged only a template ID. |
| [inspired-index.csv.gz](inspired-index.csv.gz) | [Spatial phrasing study](inspired/) inspired by CoDraw-iCR v2. CC BY-NC 4.0. Isolated research module, excluded from the shared training stream. |
| [expanded-index.csv.gz](expanded-index.csv.gz) | Earlier replay over many boards. Its 158,753 rows contain only 796 masked forms under the original audit. Use to study changes of object bindings, never to measure linguistic breadth. |

Indexes overlap. Use one at a time. Identifiers in a masked template only stand for words during generation. The actual training call uses typed object references. Variants in the default stream are numbered independently of the earlier expansion. Reports of success on this stream describe reference program execution, never model accuracy.

## Reader regressions

The initial [panel](reader-cases) has 411 editor cases selected for failing rVSS, including different bindings of similar commands. There are 375 distinct English messages. The 1,233 rows consist of three readings of each case. Join by `case_id`, then match the training session by source, session and turn. The identifier hashes source, session, turn, wording and reference program. A rejected circuit is stored separately from valid syntax. `diagnostic` records the validator's findings. Never use rejected syntax as a positive target.

`original_check` reports the reference execution with the original evidence available. `literal_parts_check` adds access to individual words within each quoted value and preserves the whole string. This reproduces a technical failure independently of a learned policy. Missing a label such as “Account locked” can also mean a reader split it across wires. These examples are for debugging and regression tests. Their selection makes overall reader rankings inappropriate.

## What each field means in the shared training stream

| Columns | Use |
| --- | --- |
| `split` | Always train. The original development and test partitions stay unchanged. |
| `source, session, turn` | Join to one original training turn. The index starts at zero within each session. Load its preceding state before any action. |
| `variant` | One-based alternative number within that turn. The numbers can stop at different counts for different turns. |
| `text, syntax` | New English request and its actual rVSS reading. Rebuild the turn input from this reading. |
| `calls` | Unchanged reference SOP program. This is the supervised target. |
| `writer, reviewer` | Different model providers for proposal and screening. |
| `proposal_sha256, review_sha256, position` | Hashes of the two model requests and one-based position in the cleaned proposal list for that source phrase. These refer to the local audit records. |

## Loading

Read the modules in `index.csv.gz`. Each module has a `manifest.csv.gz` with row counts and SHA-256 digests of the uncompressed parts. Every gzip file contains a CSV with one header row and at most 999 data rows. A module may be skipped to exclude a domain.

Join on `source, session, turn` against the ordered editor-v2 training stream. The `variant` number counts alternatives for this particular turn. The [loader and audit](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/paraphrases) replay a session with a selected variant, retaining original turns where an alternative is missing. This reconstructs the state and previous dialogue in the correct order. Never pass tool labels or provenance to the model as input.

## Provenance and limits

Pworker sends batches of user utterances to Qwen, Devin, Haiku or Luna. A second model screens meaning. Variable names and quantities may be substituted into one wording on many boards. The number of generated examples therefore exceeds the number of independent phrasings. The original datasets and their terms still apply.

The writer, reviewer and hashes identify local request records. The position indexes the cleaned candidates within that request and source wording. Operational records, rejected suggestions, account data and credentials stay outside this repository.

No human certified these labels. Successful execution establishes that the original program works with the new input. It cannot establish that two sentences mean exactly the same thing. In particular, social response families are weak supervision. These data provide no accuracy or fluency score for a trained model.
