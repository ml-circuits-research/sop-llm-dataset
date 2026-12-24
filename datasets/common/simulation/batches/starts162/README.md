# starts162: drawing from nothing, and telling new names from existing ones

Training only. Fictional requests written by Claude Opus agents for the wireVSS drawing policy. The earlier schedule opens with a lookup in 160,040 of 233,128 rows and with a new node in 9,133. This batch adds the missing side.

| File | What it holds | Rows |
| --- | --- | ---: |
| `authored/requests.jsonl` | Single requests. Letters stand for names, `nodes` and `edges` state the drawing. | 649 |
| `authored/conv-a.jsonl`, `conv-b`, `conv-c` | Conversations of 1 to 4 messages, drawing mixed with editing | 1,560 |
| `authored/conv-d.jsonl` | Arrows typed on a keyboard, `->` `-->` `=>` `<-` and others | 350 |
| `authored/conv-e.jsonl` | The same edit with existing, partly existing and new names. Complete lists. | 350 |
| `authored/conv-g.jsonl` | A node referred to without its name: it, both, the first and the last, the other one, the new one, a node described through an arrow, there. Written by an Opus agent on 23 December. In the fits of 24 December. | 300 |
| `authored/conv-k.jsonl` | Six kinds of request the fits of 24 December failed on, 60 each: talk about a node that asks for nothing (`remark`); arrows typed with signs that point left (`leftarrow`); names listed one on a line (`lines`); several arrows said with one phrase such as "an arrow to each" or "fed by" (`each`); ordinary nouns that are no elements next to the names (`ordinary`); two names joined by a word of place or path (`beside`). Written by Claude Opus 5.5 on 24 December from a description of each kind, without sight of any evaluation case. In a fit of version 7 on 24 December, read by kind in status.md of wireVM-webmeet. | 360 |
| `authored/conv-m.jsonl` | Four kinds, 60 each, for what the first fit with `conv-k` showed: names said in an order, with arrows only where the words ask for them (`inorder`); a second message that means nodes of the first without their names, "the other one", "the second of those" (`second`); short typed notes with signs and "it" (`signit`); deletions of exactly the nodes sent away, the ones that are only named or said to stay left alone (`exactly`). Written by Claude Opus 5.5 on 24 December from a description of each kind, without sight of any evaluation case. In the fit with rows of every kind of 24 December. | 240 |
| `authored/conv-n.jsonl` | Ways of sending a node away, 60 lines each of two kinds: one node goes, said with colloquial verbs, passives, no verb of removal, questions (`goes`); a deletion together with another change, a new node or a second deletion (`goesand`). For the hidden requests about deletion of the review of 24 December, 11:06, where the model did 33 of 58 asked deletions. Written by Claude Opus 5.5 from a description of each kind, without sight of any evaluation case. Not yet in a fit. | 120 |
| `authored/conv-o.jsonl` | Six kinds for what the owner found on the page of 24 December, where no layout request and no drag worked: a layout of the whole drawing as the only request (`arrange`, 60); a new drawing with its layout in the same message (`sketch`, 57); a story in the first person with a block of drawing lines, where the story sentences ask for nothing (`story`, 60); a layout together with ordinary edits (`tidy`, 60); words written on an arrow that is named by its two ends (`label`, 60); a node moved by a stated number of pixels (`nudge`, 60). Written by Claude Opus 5.5 on 24 December from a description of each kind. Three operations are new in `BRIEF.md`: `layout`, `label`, `move`. The layout is taught as the word of the message, which the layout tool looks up in its book. Not in a fit yet. | 357 |
| `authored/gestures.jsonl` | The sentences that the page itself writes for a gesture on the drawing and sends through the policy: a layout button, a drag, a tap, a new node, a connection, a shape, a colour, a name, a deletion, a label on an arrow. Not written by a person or a language model: made by `tools/simulation/starts162/gestures.mjs` of wireVM-webmeet with the page's own function, with letters in place of the names; the rows carry writer `page`. Not in a fit yet. | 648 |
| `names.jsonl` | The names put in place of the letters | 230 families |
| `episodes/round3-*.jsonl.gz` | The rows of round three: reading, board, calls, result. Files d and e came later and are not in it. | 28,415 |
| `BRIEF.md` | What the writers were told, and the meaning of each operation | |

`manifest.json` holds the hash and row count of every file.

A program in wireVM-webmeet fills in the names, executes each request in the real editor and drops and counts any row whose drawing differs from the declared one: [`tools/simulation/starts162`](https://github.com/ml-circuits-research/wireVM-webmeet/tree/main/tools/simulation/starts162), `data.sh`. The packed tensors are rebuilt from here and are not stored in git.

The matching evaluation cases are in [nlu-demo](https://github.com/ml-circuits-research/nlu-demo/tree/main/benchmarks/webmeet/cases/context/starts162). Never copy them here.

Known gaps: no request moves or reverses an existing arrow; no resize, bend or undo among the gestures; a layout around a named centre is not declared.
