# Drawing a diagram over several turns

We tested toolVSS on complete diagrams, including a read of the current drawing, clarifications and corrections.<br>
It completed 96/96 controlled dialogues and 351/1,124 reconstructed dialogues ending with a WebMeet request.<br>
Keep both evaluations separate from training. Review action selection on varied phrasing before expanding the editor.

[Protocol, source and outcomes](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/diagram_dialogue) · [Model](https://github.com/ml-circuits-research/sop-wireVM/blob/main/models/toolVSS/drawing.zip)

## Training

- [training](training) includes all 4,096 generated tasks, one record per requested edit. Exclude the 86 tasks marked in the excluded column. They ask for a node by an obsolete name. The remaining 4,010 tasks admit a successful terminal replay.
- [decisions](decisions) records 25,179 public decision states from these tasks. Each contains the accepted options with at least one successful continuation under the constrained search. A lucky guess can succeed. Only the initial objects, public conversation and results of prior actions belong in the policy input. The private goal, withheld reply, task identifiers and winning options must stay outside those inputs.
- [syntax](syntax) contains rVSS circuits for both synthetic splits. Join by exact text. Never use the full text inventory as training prompts. Use training records to select training inputs.

## Evaluation only

- [test](test) has 24 goal families, two initial colour assignments and two wordings. [runs](runs) and [runs-svg](runs-svg) give all actions and terminal outcomes. The simple policy also serves as the initial state for the two fitted policies. The reference uses local Qwen4-35B-A3B. Masked, operation, binding, ask and referent are diagnostic controls.
- [webmeet](webmeet), [webmeet-syntax](webmeet-syntax), [webmeet-runs](webmeet-runs) and [webmeet-runs-svg](webmeet-runs-svg) are a supplemental test for the drawing policy. Only the last request comes from the original source. The file and one-based data record (excluding header) identify it. Context, other requests and target diagrams were reconstructed. Most commands are colour edits. Many share the same wording. The syntax reader may know the source messages.
- Each CSV has at most 999 data rows and a header. SHA-256 manifests cover uncompressed bytes. Pipes delimit lists. Initial nodes use name=colour. In SOP text, backslash followed by n represents a line break. Within each split join by uid, turn, policy and decision where applicable. Turn and decision indices start at zero.

WebMeet commands come from [ml-circuits-research/webmeet-dataset at aa503569](https://github.com/ml-circuits-research/webmeet-dataset/tree/aa5035690bdcf85b6e7fd1122ed1bc55f5a618cb/syntax/train), copyright 2026 ml-circuits-research, under the [MIT license](../../../../LICENSE). Only text was taken. The source supplies no tool plans. Qwen4 supplied some held-out wording and served as an independent assistant. No LLM supplied training examples or judged success.
