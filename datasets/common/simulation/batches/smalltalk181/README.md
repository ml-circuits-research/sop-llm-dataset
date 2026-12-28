# smalltalk181: the first data of smallTalk

28 December 2026. For smallTalk of `wireVM-webmeet` (`models/textVSA/smalltalk.mjs`), a second small policy that talks while textVSA draws. English only. It never writes free text: for each message it chooses what to keep about the visitor, which traits the words support, whether to draw the main idea, and one `tool.dialog-say` (act, topic, tone, move, field, about, kind); a program puts the reply together from written pieces (`worlds/misc/editor/talk.json`). The contract: `briefs/contract.md`. The closed lists: `labels.json`.

| File | What it is | Rows |
| --- | --- | ---: |
| `authored/lines.jsonl.gz` | Single messages, each with a made-up state (what is known, what the assistant said before) and the label of Gemini Hydrogen. `source`: `story` and `talk`, `mixed` are messages of the batch `starts162` (names filled in); `goemotions` are 2 to 32 words long comments of the training split of GoEmotions (Google, public Reddit comments with names masked), sampled by its human labels, those with rude words left out. | 11,100 |
| `authored/conversations.jsonl` | Conversations of 3 to 6 messages written from cards (who speaks, two topics, a way of speaking) by Gemini Carbon, Neon and Helium in turn, with the reply and the label of every message (`replies`, by order). 10,031 messages. | 2,216 |
| `authored/replies.jsonl.gz` | For the messages of both files that are talk: what a friend would take up (`about`, copied from the message), its kind, a reply, and the reply made reusable. Gemini Hydrogen. | 14,591 |
| `authored/pieces.jsonl.gz` | Reactions, lines and moves written for the program, before those left out by reading. Gemini Hydrogen, Carbon and Neon. | 1,828 |
| `authored/templates-3of3.jsonl.gz`, `templates-2of3.jsonl.gz` | Templates with a hole for what is taken up, put into three other real messages of the same act, move and kind and judged there by Gemini Helium: right in all three, or in two. Only those of the first file go to the program (1,507 of them, after reading). Of 5,468 made from replies 454 passed all three; of 2,895 written for the purpose, 1,079. | 1,531 and 1,447 |
| `fit/train.jsonl.gz`, `fit/holdout.jsonl.gz` | What the fit reads (`tools/talk/build-fit.py`), one in twenty kept out by the hash of the id. 19,978 and 1,084 messages. | 12,633 and 639 |

**Left out.** 34 records in which a message stands word for word in an evaluation case (97 files of `nlu-demo/benchmarks/webmeet/cases`, messages of four words or more); 41 conversations that broke the form; 1,026 facts whose value does not stand in the message (the conversation stays); facts given as known later that nobody had said (2,341).

**Status.** Training data; `fit/holdout` is kept out of the fit and used to choose, so it is not an independent test. The labels were read by hand in samples only (about 400 lines and 580 conversations). No advice on health, money or feelings; the topics where a line must not be drawn are `sensitive` in `labels.json`.
