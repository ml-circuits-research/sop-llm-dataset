# `vsallm-public-train-v7`: Verbatim Public-`train` Multi-Turn Training Batch

31 December 2026. Built deterministically by `training/extract-public-train-v7.py` + `training/build-vsallm-public-train-v7.mjs` (`seed = 20261231`) on `Stage 2E-3` + `Track 4` (180,118-record YAGO 4.6 + PubChem `knowledgeBase`).

## Summary & Provenance Guarantees

- **Zero LLM-invented wording:** Every conversation uses verbatim human utterances from permissive open-license public `train` splits cached locally on disk (with closed-class 2nd->1st person deictic pronoun shift only where human crowdworkers in `PersonaChat` / `MultiWOZ` / `SGD` asked personal/slot questions in 2nd person).
- **Strict permissive licenses & `train`-only splits:** `0` `CLUTRR`, `0` `Multi-Session Chat` (`CC-BY-NC` excluded), `0` `dev`/`val`/`validation`/`test` splits, and `0` banned sets (`BATS`, `Google analogy`, `SAT analogies`, `BIG-bench`).
- **Exhaustive Zero-Leak Filtering:** Pre-indexed `105` evaluation files (`11149` IDs, `16993` normalized turns, `132398` consecutive 5-word spans) across `nlu-demo/benchmarks/webmeet/cases/**` and `eval/independent-everyday-val.jsonl`. Zero 5-word overlaps with any evaluation set and `0` 5-word overlaps between `train` and `val`.
- **Dual Execution & Upstream Gold Verification:** Every admitted conversation passed BOTH live `runCognitiveTurn` scored with `score-vsallm-dev.mjs` (`scoreSingleCase === 'right'` against exact upstream gold & rival answers) AND `replayConversation` (`verifyReplayedTurnOutcome`, `0` rejections, `0` contradictions, `0` Turn-0 collisions).
- **Status:** In no fit yet (staged for `runs/pack-r5`).

## Row Counts

- **`authored/train.jsonl.gz`:** **3774** conversations (**13898** turns)
- **`authored/val.jsonl.gz`:** **257** disjoint conversations
- **`train` vs `val` 5-word overlaps:** **0**

## Per-Source Diagnostic Yield & Rejection Breakdown

| Upstream Dataset | Split | License | Raw Scanned | Dropped (Eval 5-gram/ID Leak) | Leak-Free Candidates | Admitted `train` | Admitted `val` | Top Verification Rejections |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `AlekseyKorshuk/persona-chat` | `train` | CC-BY-4.0 | 17878 | 0 | 6000 | **1255** | **104** | insufficient_self_persona_facts: 1764; insufficient_persona_facts: 1138; no_matching_untold_persona_question: 36 |
| `MultiWOZ_2.2` | `train` | MIT | 3072 | 845 | 955 | **174** | **5** | gold_scorer_no_answer: 358; setup_call_rejected:interrogative-clause-cannot-be-stored: 231; gold_scorer_wrong: 164 |
| `dstc8-schema-guided-dialogue` | `train` | CC-BY-SA-4.0 | 16142 | 464 | 1936 | **242** | **16** | gold_scorer_no_answer: 1118; gold_scorer_wrong: 399; setup_call_rejected:interrogative-clause-cannot-be-stored: 121 |
| `openai/gsm8k` | `train` | MIT | 7473 | 372 | 6807 | **72** | **8** | gold_scorer_no_answer: 4449; gold_scorer_wrong: 2023; query_call_rejected:interrogative-clause-cannot-be-stored: 241 |
| `MU-NLPC/Calc-mawps` | `train` | MIT | 3636 | 63 | 2417 | **544** | **56** | gold_scorer_wrong: 942; gold_scorer_no_answer: 857; query_call_rejected:interrogative-clause-cannot-be-stored: 2 |
| `stanfordnlp/web_questions` | `train` | CC-BY-4.0 | 3778 | 77 | 3701 | **490** | **56** | kb_gold_not_found: 3032; setup_call_rejected:invalid-age-value: 2 |
| `google-research-datasets/nq_open` | `train` | CC-BY-SA-3.0 | 400 | 35 | 365 | **2** | **0** | kb_gold_not_found: 363 |
| `tasksource/proofwriter` | `train` | CC-BY-4.0 | 1600 | 1579 | 21 | **1** | **0** | gold_scorer_wrong: 8; gold_scorer_no_answer: 7; replay_rejected:outcome-mismatch:reason-render-miss: 5 |
| `asaparov/prontoqa` | `train` | Apache-2.0 | 1200 | 1023 | 177 | **0** | **0** | gold_scorer_wrong: 84; gold_scorer_no_answer: 55; replay_rejected:outcome-mismatch:reason-render-miss: 38 |
| `Arthur-Heng/NLGraph` | `train` | MIT | 2177 | 670 | 0 | **0** | **0** | — |
| `baharef/GraphQA` | `train` | CC-BY-4.0 | 300 | 133 | 0 | **0** | **0** | — |
| `tasksource/stepgame` | `train` | MIT | 500 | 500 | 0 | **0** | **0** | — |
| `tasksource/SpaRTUN` | `train` | MIT | 400 | 277 | 3 | **0** | **0** | gold_scorer_no_answer: 3 |
| `tasksource/tracie` | `train` | Apache-2.0 | 1174 | 136 | 1038 | **72** | **8** | gold_scorer_no_answer: 548; gold_scorer_wrong: 239; replay_rejected:outcome-mismatch:reason-render-miss: 10 |
| `Muennighoff/babi` | `train` | BSD-3-Clause | 5409 | 5407 | 2 | **1** | **0** | — |
| `facebookresearch/ToMi` | `train` | MIT | 5994 | 2870 | 3124 | **921** | **4** | gold_scorer_wrong: 514 |

## `train` Tool Operation Distribution

| Tool Operation | Count |
| --- | ---: |
| `tool.session-remember` | 11752 |
| `tool.reason-assert` | 7893 |
| `tool.session-recall` | 1671 |
| `tool.reason-render` | 1611 |
| `tool.dialog-say` | 882 |
| `tool.knowledge-find` | 492 |
| `tool.knowledge-get` | 408 |
