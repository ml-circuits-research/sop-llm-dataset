# Profile 31 training visitors

The batch keeps 14 fictional voices. Seven come from Qwen and seven from Opus. Each visitor has one real profile opening per chart group. For each of the eight questions, the writer produced three mutually exclusive replies in that voice. One supports the high pole, one supports the low pole and one should disclose nothing relevant. Each visitor also has four independent first messages. **These are alternatives, never one 28-turn exchange.**

The development visitors are in `nlu-demo/benchmarks/webmeet/cases/context/profile31`. Their writer family, SOL, did not write any of these training messages. It served as the blind reader of this batch. It saw the question, one reply and the two poles per item. It saw neither the intended branch nor other replies from the same visitor in that request. A single training reader is weaker evidence than two. The development set has two readers.

| File | Contents |
| --- | --- |
| manifest.json | Visitor assignments and intended poles fixed before generation. The question came from the real tool. Its world has a recorded digest. |
| writers/ and blind/ | All pworker requests and completion logs, including malformed output and failed attempts. The JSON files give the job and full request. Each JSONL entry gives a returned completion. |
| replies.json | Messages and their source keys. The attempt ledger includes retries. Cost sums request time across simultaneous calls and counts usage reported by the upstream. |
| syntax.json | soplang-nlu rVSS readings or errors. Shape hashes hide string values but keep the SOP structure. |
| labels.json | Blind votes, intended direction and eligibility. An eligibility count precedes syntax and executor checks. |

The two authors each supplied 196 messages. SOL agreed with 206 of 224 intended directions and 84 of 112 intended absences. Two messages failed syntax, one of which was already disputed. Both policy encoders admitted 205 directions, 84 absences and 56 weak first-message labels. For social openings, a tool question is one possible target. For a named-node command, the offline target must actually create that named node. No inference code sees labels or a visitor's description.

The check below reconstructs accepted replies and votes from the pworker logs without model calls. Run it from the parent of the repositories.

```sh
node wireVM-webmeet/tools/simulation/profile31/replies.mjs train --check
node wireVM-webmeet/tools/simulation/profile31/labels.mjs train --check
```

The protocols and per-item executor records are in `wireVM-webmeet/tests/lineage/simulation/profile31`. The scripts in `wireVM-webmeet/tools/simulation/profile31` generate and pack this batch. The central split registry is `wireVM-webmeet/models/splits.json`.
