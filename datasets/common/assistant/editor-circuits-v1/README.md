# Current editor recipes

The shared editor reconstructs every session with one portable JavaScript simulator.<br>
The edition contains 986,081 rows, including reconstruction steps and examples excluded from scoring.<br>
Train only through the matching WireVM loader. Older traces and responses never enter the policy.

## Reproduction

From an adjacent wireVM-webmeet checkout run the following verification. SOP_LLM_DATASET can point to a different copy of this repository.

```sh
python3 models/training/data.py
```

The loader finds each source under its owning module, merges rows by global order and compares the complete decompressed stream with [edition.json](edition.json). The [manifest](manifest.csv) pins each shard, schema and menu digest. Each UTF-8 CSV has one header and at most 999 data lines.

## Meaning of a row

- `turn=0` starts a new episode with a complete `initial_world` in SOP Lang. The same source ID can recur with a new phrasing or a different starting drawing. Never group by ID alone.
- `text` is the current English request. `syntax` contains its reader circuits with sentence boundaries separated by ` || `. `calls` contains the SOP tool program to execute. The simulator derives literal evidence, results, render checks and subsequent states. The trainer must not expose future calls, the transcript, source or split as input.
- `example=context` restores an earlier step without supervising it. `alternative` keeps the source action but changes the phrasing. The alternate board marker applies only to training. The original and alternate drawings must not change when an episode contains only dialogue.
- Raw counts are 936,314 training, 20,670 development and 29,097 test steps. Remove 40,425 context rows from supervision and exclude 140 development and 125 test WebMeet grammar labels from scoring. The usable counts are 895,889, 20,530 and 28,972. A successful replay is evidence about a supplied program, not an independent assessment of its wording.
- See the [legacy sources](../README.md) for module provenance and licensing. The historical reference module supplied the migration order. The new publication includes all overlays and needs no private file or prior release.
