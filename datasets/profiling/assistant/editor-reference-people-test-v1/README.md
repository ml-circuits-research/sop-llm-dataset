> **Legacy source format.** For current training use [editor-circuits-v1](../../../common/assistant/editor-circuits-v1).

# People and singular “their” · evaluation only

This panel checks whether a previously discussed person survives a change of topic.<br>
The 388 sessions contain 1,352 requests. Each reference program was executed against the editor and checked against the tool schema.<br>
Keep this directory outside all training streams. The [reference edition](../editor-reference-v1/) is the training source.

The [generator](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/references/people.py) uses all 24 role names and 24 alternatives from [the earlier memory panel](../../../misc/toolVSS/semantic-memory-v1/). The questions use the English pronoun “their” with a singular reading. There are only two question forms. The nouns include familiar words. This is a check of referring to people under a change of wording and state. It cannot measure natural conversation.

* 192 sessions introduce one person, describe a book, then ask for the person's name.
* 192 introduce two people, describe a book, then ask the same question. The editor contract calls for clarification with both candidates preserved.
* Four controls omit the person entirely. Each combination of question and book owner occurs once.

The CSV columns follow the reference edition. Preserve session and turn order across files. The input for each model consists of the current request and previously committed state. The reference trace, gold state, reply and session ID are reserved for evaluation. One of the 200 distinct texts required the alternate brainVSS reading already tracked in [the reader error log](../editor-reference-v1/reader-errors/). [Reader versions, hashes and counts](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/references/people.json) identify this panel.
