# Circuit training data

This directory groups versioned training batches for the three new models. It contains no batch of its own. The previous vsaLLM V6c is a frozen comparison only. Never initialize a policy from its weights or use its choices, scores or answers as labels.

| Directory | Decision to supervise |
| --- | --- |
| [vsaLLM](vsaLLM/) | Identify the request, choose a supported reply, delegate a goal, ask for information or authorize a session change. |
| [deductionVSA](deductionVSA/) | Select supported implications and their premises as information changes. |
| [proceduralVSA](proceduralVSA/) | Select learned circuits and bind their inputs to solve an explicit goal. |

## Keep the sources intact

1. Read approved upstream training files at a recorded revision and verify their hashes. Keep original episodes, licenses and rejected data at their existing locations. Use the source problem or world as the parent of every derived example.
2. Group related solutions, paraphrases, repairs and world variants before creating data for **any** model. Record the common split assignment once in the coordinated release manifest. Link every model batch to that revision. A parent cannot be training for one model and held out for another. Keep evaluation cases in nlu-demo.
3. Store each new batch under `<model>/<batch>/`. Follow the existing simulation convention with a README, manifest, row counts and file hashes. Keep accepted JSON Lines in `authored/` and rejected examples with their reasons in `rejected/`. Compress large files. Record the generator commit, input hashes, source licenses, grouping rules, verification and limitations.
4. A shared situation can yield different decisions for different models. Keep the original episode once, preserve its ID and turn, and record only the relevant decision and its evidence in each derived batch. Never copy labels or the reference program into a model's inputs. Keep rebuilt tensors, temporary indexes and model weights outside this tree.
5. Admit batches explicitly after replay and overlap checks. A folder name, a successful reference execution or the presence of a source file does not make a batch eligible for fitting.
