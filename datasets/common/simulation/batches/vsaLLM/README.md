# vsaLLM training data

[Training diversity and structural coverage](DIVERSITY.md)

The outer `vsaLLM/` directory is the project. Each child directory is named for the model that learns from its batches. The inner `vsaLLM/` directory contains only the conversation policy's decisions. Its first batch is [dialogue-v1](vsaLLM/dialogue-v1/). The previous vsaLLM V6c is a frozen comparison only. Never initialize a policy from its weights or use its choices, scores or answers as labels.

| Directory | Decision to supervise |
| --- | --- |
| [vsaLLM](vsaLLM/) | Identify the request, choose a supported reply, delegate a goal, ask for information or authorize a session change. |
| [deductionVSA](deductionVSA/) | Select supported implications and their premises as information changes. |
| [proceduralVSA](proceduralVSA/) | Select learned circuits and bind their inputs to solve an explicit goal. |

## Keep the sources intact

1. Read approved upstream training files at a recorded revision and verify their hashes. Keep original episodes, licenses and rejected data at their existing locations. Use the source problem or world as the parent of every derived example.
2. Group related solutions, paraphrases, repairs and world variants before creating data for **any** model. Record the common split assignment once in the coordinated release manifest. Link every model batch to that revision. A parent cannot be training for one model and held out for another. Keep evaluation cases in nlu-demo.
3. Store each new batch under `<model>/<batch>/` with `README.md`, `manifest.json` and `fit/train.jsonl.gz`. Use one compact UTF-8 JSON record per line, stable order and deterministic gzip without a timestamp or local file name. Record the generator commit, input hashes, row counts, output hashes, source licenses, grouping rules, verification and limitations. Keep unique rejected examples and reasons in `rejected/` when needed.
4. A shared situation can yield different decisions for different models. Keep the original episode once, preserve its ID and turn, and record only the relevant decision and its evidence in each derived batch. Never copy labels or the reference program into a model's inputs. Keep rebuilt tensors, temporary indexes and model weights outside this tree.
5. Admit batches explicitly after replay and overlap checks. Verify the stored manifest. Resolve shared episode references before checking text overlap, including five-word matches. A manifest check alone cannot check wording missing from a compact row. A folder name, a successful reference execution or the presence of a source file does not make a batch eligible for fitting.

## Storage

Keep only canonical examples, targets, provenance and reproduction instructions in Git. Reuse source references for content already under version control. Keep separate files for new immutable batches so adding data does not rewrite earlier gzip files. Only the original text and the decisions need to survive. Rebuild expanded conversations, candidate sets, circuit indexes, intermediate traces, tensors and trial versions in the ignored `vsaLLM/runs/` directory. Never fit from a local-only target or prompt.
