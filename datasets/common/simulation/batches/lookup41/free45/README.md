# Free wording for 112 training boards

A Codex agent wrote one English message per existing training board, reading the intended operations, reference phrases and values. For remarks the agent used the named node and its appearance from the matching inspection board. The writing includes everyday asides, questions, multiple changes, quoted names and occasional typing mistakes. No sentence templates, external models or evaluation boards were used to write these messages.

In [training.jsonl](training.jsonl), `source` names the archive below and `origin` is the exact `id` in that archive. Read the original scene, focus, history, intended calls and lookup statuses there. Every row retains its training parent.

| Source | Messages | One goal | Two goals | Three goals |
|---|---:|---:|---:|---:|
| [Controls](../controls.jsonl.gz) | 20 | 20 | 0 | 0 |
| [Plans](../plans.jsonl.gz) | 20 | 20 | 0 | 0 |
| [Compound](../compound.jsonl.gz) | 24 | 0 | 5 | 19 |
| [Relative](../relative.jsonl.gz) | 24 | 11 | 7 | 6 |
| [Neighbours](../neighbours.jsonl.gz) | 24 | 5 | 3 | 16 |
| **Total** | **112** | **56** | **15** | **41** |

For a reproducible random sample, consider only rows with split `train` in table order, with ten remarks followed by ten inspections for controls. Within each stratum sort by ascending SHA-256 of the UTF-8 string `free45/` followed by the original ID. Skip parents already selected in any stratum and stop at the listed quota. The resulting 112 parents, origin IDs and messages are distinct.

All assigned phrases and literal values occur verbatim in their message. The 35 arrow intents include both endpoints. The source programs anticipate 223 unique matches, six missing references and five ambiguous references. The ten remarks request no edit. These are intended outcomes only. Visible phrases may still be inaccessible as SOP arguments, some edits may fail or have no visible effect, and human wording can leave the intended order unclear. The records await SOP reading, executor replay and admission. No model predictions were measured.

## Executor replay on 22 December

[Receipts for every attempt](receipts.jsonl.gz) supersede the pending status above. The corrected portable rVSS reader (module ddde3b428b09) supplied the SOP values. The real executor reached the assigned result for 90 of 112 messages. Twenty had an unavailable description, one operation would overlap two objects, and one rename value could not be selected. These remain training candidates. None of these 112 messages entered the earlier lookup or authored fits. No policy was scored here.
