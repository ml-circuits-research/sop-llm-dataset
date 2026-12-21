# Drawing commands in varied wording

We compared two training sets with all reader values available and no handwritten ranking prior.<br>
On 128 held-out dialogues the model with the original data completed 60 and the extended model completed 63.<br>
The difference is inconclusive. Keep this panel separate from training and report unintended edits.

[Review and experiment code](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/diagram_dialogue) · [Original tasks](../diagram-dialogue-v1)

## Training

Use the 4,010 valid dialogues in the previous [training partition](../diagram-dialogue-v1/training) and its [rVSS readings](../diagram-dialogue-v1/syntax). Recreate the options by running the new menu in WireVM. The extended set adds 5,730 verified dialogues.

- [User messages](client). 1,632 proposals, generated locally by Qwen4 for the simulated user. The decision column records the program's fidelity check. 1,174 retained formulations are instantiated with different values. The generator does not choose assistant actions.
- [Extra goals](extra-goals). One row per generated request. Nonempty excluded_at indicates the first blocked edit and excludes the entire dialogue. The 5,802 attempted dialogues include 4,010 rewordings and 1,792 additional cases with explicitly named endpoints and different follow-ups, including requests to leave the diagram alone.
- [Reader outputs](client-syntax). 13,880 messages. An empty field indicates that rVSS returned no valid circuit.
- [Decisions](extra-decisions). 30,349 public observations with verified options. Use only observed information as input. Winning options, goals, future messages and identifiers are never visible to the model. An accepted option can include a lucky guess.

## Evaluation only

- [Test](test) and [test readings](test-syntax) have 128 dialogues with three requests each. A row may also contain a reply for a needed clarification. A stop goal requests no edit. The source column identifies original WebMeet requests by file and one-based record index excluding the header. The context and the other requests are reconstructed. The paired cases share a family.
- [Runs](runs) and [outcomes](runs-svg) record four policies. Each choice is one decision. User text is blank for a further action on the same message. Join by policy and uid. The final status is repeated under success in the outcome file. Qwen4 selected actions independently as a reference, without scoring them.
- Each compressed CSV has a header and at most 999 records. The checksums are SHA-256 on uncompressed bytes. Turn and decision indices start at zero. Pipes separate lists. Newlines in SOP are escaped. Initial nodes are name=colour.

The last request of each web case comes from [ml-circuits-research/webmeet-dataset](https://github.com/ml-circuits-research/webmeet-dataset/tree/aa5035690bdcf85b6e7fd1122ed1bc55f5a618cb/syntax/train), copyright 2026 ml-circuits-research, under the [MIT license](../../../../LICENSE). The source supplies no tool plans.
