# knowledge163: questions of fact

Training only. Questions that the knowledge tool answers, for the wireVSS policy. Made on 26 December 2026 after the owner asked the page "What do you know about Rome?" and was told "Hmm, okay.": of the 844,934 rows of the model on the page, 6,604 call the knowledge tool, all in a set of earlier days, and none of the 645,694 written since.

| File | What it holds | Rows |
| --- | --- | ---: |
| `authored/sonnet.jsonl` | Written by Claude Sonnet 5.6 in six calls on 26 December: open questions about a country, a city or an animal, where a city is, single facts, and questions about things that are not on record. `{X}` and `{XS}` stand for the thing. | 576 |
| `authored/joint.jsonl` | Questions of `datasets/knowledge/joint-v1` that ask one thing about one subject. Left out: `continent` and `group`, which the tool has no field for, and questions about two subjects. | 1,007 |
| `authored/sources.jsonl` | Questions of `conversationPlans38/knowledge` that ask for a field of the tool. | 86 |
| `terms.json` | The countries, cities, capitals and animals that take the place of `{X}`, read from the records of the tool. Rome and Paris are kept out. | |

`kind` is the field that is asked for, `about` for a thing in general, `unknown` for a thing without a record. For `about` the taught calls read up to three fields that the lookup returned. For `unknown` the lookup is the only call, and the tool says that it has nothing on record.

Rows are made with `tools/simulation/starts162/facts.mjs` of wireVM-webmeet: ten copies of a question with `{X}`, two of a question that names the thing, two of three on a board with other nodes. 7,018 rows on 26 December.

One question in ten was kept apart by a hash of its text and is in `nlu-demo/benchmarks/webmeet/cases/context/knowledge163/heldout.jsonl`. It comes from the same writers, so it shows whether the kinds were learned, not how strangers ask.
