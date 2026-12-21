# Interview v4 training supplement

Two Codex agents wrote 24 fictional training visitors and five answers per visitor to questions from the existing bank. No development cases were added. Each author concentrated on directions poorly represented in the original training observations. The rVSS circuit check failed for one answer from nuance-002. The original visitor and error are preserved here, but the entire visitor is excluded from training.

The resulting training set has 45 complete visitors, 225 replies and the 1,536 controls from [v2](../interview-v2/). The same 7 original development visitors are retained. The only split file is wireVM-webmeet/models/splits.json.

- Reader job gpu-06a615b1f0e6 produced the saved syntax.
- Qwen4-35B-A3B jobs job-5a1cf74291e5 and job-cb58c0e14f37 rated anonymous replies through pworker. job-9156988cfa8e retried two truncated answers with a longer token budget. The rater saw neither the profile nor the question. The long response and every rejected proposal remain available in the raw logs.
- gpu-34088df17885 recorded the failed preparation. gpu-9c9166a4e80b prepared the complete conversations. Run the same verified labeling process as for v1 with the additional cohort enabled.
- The verified folder includes all 52 surviving training and development sessions together with final states and the labels for both candidate fits. A label means only directional agreement between the fictional reference and the rater. Intensity and source remain estimates.
