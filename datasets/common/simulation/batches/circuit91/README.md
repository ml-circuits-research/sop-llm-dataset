# Verified single-goal exchanges

This training batch is a second view of the original order74 drawing messages. It contains no additional writer requests. The original message stays in the record. All pieces of one conversation belong to the same family. The family index covers 8,278 families including rejected and intact cases. The 34,651 verified splits come from 3,404 families.

## Reading one record

Each line of `episodes/*.jsonl.gz` is a JSON object. The first hexadecimal digit of SHA-256 of the parent ID selects the shard. The original ordered SOP input and calls are in `original`. The result of replaying each candidate with the real tools is in `replay`. For instance, this command reads the first record of one shard.

```sh
gzip -cd episodes/0.jsonl.gz | head -1 | python3 -m json.tool
```

Each split has ordered units. Every unit holds its projected SOP reading, the indices and typed calls from the original program, the starting and final board digests, focus, output wires, the actual reply and the SOP reading of that reply. The next unit sees the committed state and the preceding exchanges. No target, event, originating call index or future reply is part of the current input. The encoder verifies the full supervised trace including stop.

## Coverage and limits

| Decision | Original messages | Use |
| --- | ---: | --- |
| Split | 34,651 | 100,624 derived inputs, including 65,973 with earlier exchanges |
| Keep together | 5,935 | Boundary supervision only. The original message already exists. |
| Rejected | 1,952 | Preserved with the reason in `rejected.jsonl.gz` |

The original contrast attempts are in `superseded.jsonl.gz`. The corrected run compares against the stored digest when the source provides a digest instead of an inline scene. The manifest records both runs and the original archive hashes. These are teacher executions of known plans. They measure equivalence of the derived teaching examples. They say nothing about how often a trained policy can infer those plans.

Rebuild with `tools/simulation/circuit91/episodes.py` in wireVM-webmeet. The separate screening and packing procedure uses `tools/simulation/circuit91/pack.py`. It checks the original data allocations and the public test messages including the individual diagnostic pieces. Hidden evaluation messages live with the reviewer.
