# Interview training annotations and calibration

This is development work on the training corpus. No development visitors or sealed examples are used as training labels. The split is held in wireVM-webmeet/models/splits.json. The old annotations stay in their original folders.

## Direction calibration

The 54 existing public dimensions have two low and two high examples each. On each of the 216 probes the annotator sees the entire bank, its questions and one example per side. The example at the probe index is withheld for every dimension. A per-message, per-axis permutation swaps the displayed sides. The rater must choose A or B and omit unsupported dimensions. No axis ID stands for balance. The test counts a missing target, an opposite direction and duplicated targets separately. Additional observations are counted but have no gold label here. Testing on familiar examples from the same bank is a calibration exercise only.

The Qwen4-35B-A3B trial through pworker is in calibration. The SOL trial uses the same prompts and option order through pworker openai-sol, gpt-6.2-sol, with the response array inside an object. sol-calibration includes the initial probe job-9f192aa6e5fe and the remaining 215 examples in job-dcf92098b23d. Call-specific hashes check equality. The rater omitted nine expected dimensions and got 207 directions right. It produced 274 observations in all. It has no role in grading the VSS benchmark or in the browser.

Use nlu-demo/benchmarks/webmeet/scripts/axes/calibration-report.py to recount the observations. The job manifests pin the rater runners and the definition hash. The old training visitors are rerated by sol-annotations.mjs train using only the 225 answers in the original train split. Their original histories are scripted and should be distinguished from the planned adaptive conversations.
