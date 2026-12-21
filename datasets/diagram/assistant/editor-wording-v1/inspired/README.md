# Spatial phrasing inspired by human instructions

We tested whether new descriptions of spatial edits could retain the original editor actions.<br>
A second model approved 2,486 alternative instructions for 210 training turns. The original programs executed as expected on all 2,486.<br>
This is a separate noncommercial research collection. Keep it outside the default training index and public demo.

## Source and changes

[Brielen Madureira and David Schlangen, CoDraw-iCR v2](https://osf.io/gcjhz/) supply the human clarification exchanges. Their annotations build on [CoDraw by Kim et al.](https://aclanthology.org/P19-1651/). See [the annotation project](https://github.com/briemadu/icr-actions) and [the source table](https://osf.io/download/7dpzs/). We retain the [attribution and noncommercial terms](LICENSE.txt) of the data source under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The original editor sources also retain their terms.

Each writing batch saw four short human exchanges from the training split. The model was asked to use the phrasing as inspiration while preserving the meaning of six existing editor tasks. The records here are generated diagram instructions. No original CoDraw images, transcripts or human judgements of our commands are included. The row numbers in `inspiration_rows` refer to the first column of the cited TSV, SHA-256 `2ef3981fa67cb8a16e9ba3165053046a38fbc29ed71aadd5a9d5c1033ea009bf`.

## Interpretation

* We supplied 160 source exchanges across 40 batches to Haiku. After checking placeholders, duplicate forms and overlap of five consecutive normalized words with each batch's human text, there were 3,476 proposed variants. Luna returned complete verdicts and passed the control pair in 35 batches involving 140 human exchanges. We kept 2,486 of those 3,068 proposals. Failed controls remain outside this release.
* Read [the index](../inspired-index.csv.gz) and follow the same original turn keys and manifests as in the [main guide](../). `eligibility` records the split check. `execution` records the result of running the original tools on the original scene with the new sentence interpreted by rVSS. The label belongs to the diagram task.
* [Rechecking the release](https://github.com/ml-circuits-research/sop-wireVM/blob/main/dataset/assistant/editor-wording-v1/inspired-audit.json) found 2,486 different masked forms and 1,972 syntax patterns within this collection. Forms can overlap the main collection. Do not add these figures to the main diversity totals. Syntax errors can increase the pattern count.
* The screen can miss awkward language or changed meaning. For example, a request to draw a rounded shape can become “something rounded” and lose precision. This study does not measure the effect of including human exchanges in the prompt or the performance of a trained model.

[Code and replay guide](https://github.com/ml-circuits-research/sop-wireVM/tree/main/experiments/editor/paraphrases#spatial-language-study)
