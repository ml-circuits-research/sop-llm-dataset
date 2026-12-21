> **Legacy source format.** For current training use [editor-circuits-v1](../../../common/assistant/editor-circuits-v1).

# Dialogue state and diagram editing

Each turn includes the user text, the syntax reading, the previous state and the actual SOP calls with their results.<br>
The eight new modules add 195,067 training turns in 22,016 synthetic sessions. The combined version contains 642,908 supervised training turns.<br>
Replace the earlier name operations using [migrated](migrated), then add the dialogue modules. Leave the test sessions and diagnostic rows out of training.

[Contracts, scripts and evaluation](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/dialogue) · [Combined manifest](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/dialogue/dataset.json) · [Base and extensions](../../../common/assistant/)

## Composition

| Partition | Prior supervised requests | Added sessions | Added requests | Final requests |
| --- | ---: | ---: | ---: | ---: |
| Training | 447,841 | 22,016 | 195,067 | 642,908 |
| Development | 12,328 | 640 | 5,700 | 18,028 |
| Test | 13,213 | 1,200 | 10,609 | 23,822 |

The prior training set includes editor v1 and v2, [replacement boards](../../../diagram/assistant/editor-connection-order-v1) and [alternative wordings](../../../diagram/assistant/editor-wording-v1). An additional 40,425 context rows reconstruct the history of those alternatives and receive zero training weight. The original provenance and terms continue to apply. See [v1 sources](../../../common/assistant/editor-v1) and [v2 sources](../../../diagram/assistant/editor-v2).

The new material comes from [an English scenario generator](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/dialogue/scenarios.py). Each episode has its own initial board. A separate reference checks the facts, questions and diagram operations after execution. These synthetic exercises use recurring constructions. The additional training partition contains 77,746 distinct normalized messages. Of 6,960 distinct additional test messages, 5,372 differ from every normalized training message. Changing a name alone can make a message distinct.

| Directory | What varies |
| --- | --- |
| [talk-profile](talk-profile) | Facts about the two participants and someone connected to them |
| [talk-roles](talk-roles) | The same relation belongs to two different people |
| [talk-events](talk-events) | Time, place, companion and reason for a delay |
| [talk-revision](talk-revision) | Updates, denials and tests against previous and current values |
| [talk-questions](talk-questions) | Missing values, a question, a later answer and a second lookup |
| [talk-lookup](talk-lookup) | A name identifies a previously introduced person |
| [talk-mixed](talk-mixed) | Selection, editing, undo, redo and personal facts share one conversation |
| [talk-confusion](talk-confusion) | Shared names, ambiguous references, ownership, pronouns and unknown values |
| [migrated](migrated) | 38,405 **replacement** rows from complete earlier sessions that used the old name operations. Keep their order in the previous stream, including variants and context. |
| [public](public) | Static entities, predicates, drawing arguments and other public constants shared across modules |
| [reader-errors](reader-errors) | Three original requests missing an rVSS reading. brainVSS supplied the reading included in the main records. One request belongs to training, two to test. |
| [reader-observations](reader-observations) | Diagnostic copies of 87 turns across three texts whose argument occurred only inside a larger value. Each record retains the original split, syntax, required argument and matching slot. Never append diagnostic copies to training. |
| [support-eval](support-eval) | Separate evaluation-only readings of the [frozen role and ownership set](../../../misc/toolVSS/semantic-memory-v1). The two owners are asked about independently. Repeat after removing the relevant source. |

## Using the records

All parts are gzipped CSV with at most 999 records plus a header. For each part, check the uncompressed SHA-256 against its manifest. Preserve the order within a session across parts. The [reconstruction command](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/dialogue/rebuild.py) reads the previous verified stream, its test sessions and these modules. It checks the uncompressed byte digest before installing the local cache. This path reuses the saved readings.

* `split`, `source`, `session`, `turn` and `example` identify the record. None is a model hint.
* `text` is the request. `syntax` is its reading. `input` contains the current message and accessible literals. `state` is the state **before** the request.
* `calls` is the supervised program. During execution a call can refer to an earlier result. `trace` includes observations and host checks. It is never supplied as advance input.
* `response`, `state_sha256` and `svg_sha256` are replay checks. In a free run the model sees only its own previous outputs and the state those outputs produced.

Use the session graph to test attribution and correction. A returned city can have the right spelling while referring to the wrong person. The controls compare the source turn, subject, property, result and final answer separately from the complete scene. The dataset represents one referent per relation and one active value per property. Multiple siblings in the same role and concurrent values need richer state.
