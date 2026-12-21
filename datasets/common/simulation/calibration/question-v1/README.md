# Does the real preceding question help the training annotator?

These are 510 fictional profile-v1 training replies, including 43 deliberately uninformative ones. The first condition reuses the archived [SOL ratings](../../../../profiling/interview-v6/adaptive/). The second condition adds the exact tool question as the preceding assistant turn. The public definitions, sign order, model, example index and reply bytes are fixed for each pair. The second job, job-e129904318ff, ran through pworker gpu-e2dc6e879b93. All replies have paired records. See [counts](comparison.json) and [new raw ratings](job-e129904318ff.jsonl). Run the paired-rater script in wireVM-webmeet with arguments `question-v1 verify` to reproduce the comparison offline.

| Reference | Condition | Correct direction | Opposite | Omitted |
|---|---|---:|---:|---:|
| 467 explicitly targeted questions | Reply only | 338 | 36 | 93 |
| Same | Question and reply | 386 | 43 | 38 |
| All 803 assigned directions | Reply only | 375 | 39 | 389 |
| Same | Question and reply | 424 | 47 | 332 |

The comparison uses the directions assigned to the writer, which the resulting replies may not express. The 43 replies intended to provide no evidence drew 20 proposals without the question and 16 with it. These observations measure training annotation, not VSS inference. The conditions were run at different times and each text was rated once per condition. Gains in recall do not guarantee gains in the trained policy.
