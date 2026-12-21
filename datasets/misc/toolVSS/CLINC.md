# CLINC150 · toolVSS E60

Source [Stefan Larson et al., An Evaluation Dataset for Intent Classification and Out-of-Scope Prediction (2019)](https://github.com/clinc/oos-eval/tree/828f8093932c8fe6ca7936c3d2e52903b1c523de) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [original license](https://github.com/clinc/oos-eval/blob/828f8093932c8fe6ca7936c3d2e52903b1c523de/LICENSE)

We transformed data/data_full.json with rVSS, retaining source split, row number (starting at zero in that split), intent label and SOP Lang syntax circuits. The original in-scope group precedes the associated out-of-scope group in each module. A double vertical bar between spaces separates sentences. The status column identifies exclusions, reader failures and usable examples. Normalized script prompts and normalized matches in earlier splits are excluded. Reader failures stay in the evaluation denominators. The eight action mappings and original file checksums are in [the experiment](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/e60_intents). No reference answer strings are stored. The dataset authors have no role in the choice of responses.

| Module | All | Usable | Reader failure | Script | Earlier split |
|---|---:|---:|---:|---:|---:|
| [Training](clinc-e60-train-v1) | 15,100 | 15,067 | 13 | 20 | 0 |
| [Validation](clinc-e60-val-v1) | 3,100 | 3,078 | 5 | 4 | 13 |
| [Test](clinc-e60-test-v1) | 5,500 | 5,468 | 8 | 7 | 17 |
