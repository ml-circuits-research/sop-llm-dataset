# Interview training annotations and calibration

This is development work on the training corpus. No development visitors or sealed examples are used as training labels. The split is held in wireVM-webmeet/models/splits.json. The old annotations stay in their original folders.

## Direction calibration

The 54 existing public dimensions have two low and two high examples each. On each of the 216 probes the annotator sees the entire bank, its questions and one example per side. The example at the probe index is withheld for every dimension. A per-message, per-axis permutation swaps the displayed sides. The rater must choose A or B and omit unsupported dimensions. No axis ID stands for balance. The test counts a missing target, an opposite direction and duplicated targets separately. Additional observations are counted but have no gold label here. Testing on familiar examples from the same bank is a calibration exercise only.

The Qwen4-35B-A3B trial through pworker is in calibration. The SOL trial uses the same prompts and option order through pworker openai-sol, gpt-6.2-sol, with the response array inside an object. sol-calibration includes the initial probe job-9f192aa6e5fe and the remaining 215 examples in job-dcf92098b23d. Call-specific hashes check equality. The rater omitted nine expected dimensions and got 207 directions right. It produced 274 observations in all. It has no role in grading the VSS benchmark or in the browser.

Use nlu-demo/benchmarks/webmeet/scripts/axes/calibration-report.py to recount the observations. The job manifests pin the rater runners and the definition hash. The old training visitors are rerated by sol-annotations.mjs train using only the 225 answers in the original train split. Their original histories are scripted and should be distinguished from the planned adaptive conversations.

## Relabeling the training visitors

The SOL worker job-a2baa7799fd7 returned 494 proposals for 225 replies. The real offline tool replay gpu-1fc009e4fe34 retained 464 observations (232 direct and 232 inferred). The signed reference disagreed on 29, and one quoted word did not match the rVSS wire. Five replies retained no observation. The complete state and the reason for each discarded label are in verified/traces.jsonl. The observation counts in verified/report.json cover only the training visitors and only the two non-neutral directions. No balancing or thresholds were applied. The low side is absent on seven dimensions. Across the retained labels, 116 low versus 348 high is still a substantial imbalance. A matching sign is not evidence of an accurate intensity estimate or a valid psychological construct.

The costs recorded in each usage.json are the worker's own accounting for the annotation jobs. Use wireVM-webmeet/tools/interview/relabel.mjs with a fresh output checkout to reproduce the verified data.

## Negative calibration result

On the identical 216 probes Qwen4-35B-A3B (pworker job-f84c2020046f) returned an empty list 212 times. Four expected dimensions had the right sign. It emitted seven observations in total. The entire attempt, including the empty lists, is preserved. This finding applies to this particular structured prompt and interface. It is insufficient evidence for a general comparison of the providers. The two response schemas differ by the required object wrapper for the SOL endpoint. Only SOL supplied the new annotations. Previous Qwen training labels remain in the earlier version directories.
