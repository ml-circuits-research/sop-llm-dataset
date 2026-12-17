# Current editor recipes

The shared editor reconstructs every session with one portable JavaScript simulator.<br>
The edition contains 986,081 rows, including reconstruction steps and examples excluded from scoring.<br>
Train only through the matching WireVM loader. Older traces and responses never enter the policy.

## Reproduction

Use adjacent checkouts of this repository, [sop-wireVM](https://github.com/ml-circuits-research/sop-wireVM) and soplang-nlu. Run in sop-wireVM with its Python environment. The optional SOP_LLM_DATASET variable selects another local checkout.

```sh
python experiments/editor/circuits/edition.py /tmp/editor.csv.gz
gzip -dc /tmp/editor.csv.gz | sha256sum
```

Compare the decompressed bytes to `stream` in [edition.json](edition.json). The loader streams directly from the modules and does not require this combined file. The [manifest](manifest.csv) records byte digests for each decompressed shard, plus the schema and menu digests in force when it was published. Each UTF-8 CSV has a header and at most 999 data lines. The global order column preserves the source sequence across modules.

## Meaning of a row

- `turn=0` starts a new episode with a complete `initial_world` in SOP Lang. The same source ID can recur with a new phrasing or a different starting drawing. Never group by ID alone.
- `text` is the current English request. `syntax` contains its reader circuits with sentence boundaries separated by ` || `. `calls` contains the SOP tool program to execute. The simulator derives literal evidence, results, render checks and subsequent states. The trainer must not expose future calls, the transcript, source or split as input.
- `example=context` restores an earlier step without supervising it. `alternative` keeps the source action but changes the phrasing. The alternate board marker applies only to training. The original and alternate drawings must not change when an episode contains only dialogue.
- Raw counts are 936,314 training, 20,670 development and 29,097 test steps. Remove 40,425 context rows from supervision and exclude 140 development and 125 test WebMeet grammar labels from scoring. The usable counts are 895,889, 20,530 and 28,972. A successful replay is evidence about a supplied program, not an independent assessment of its wording.
- See the [legacy sources](../README.md) for module provenance and licensing. The historical reference module supplied the migration order. The new publication includes all overlays and needs no private file or prior release.
