# VerbNet 3.4 Source Provenance

- **Source ID**: `verbnet 3.4` (`core.source="verbnet 3.4"`)
- **Upstream repository**: University of Colorado CLEAR Lab — `https://github.com/cu-clear/verbnet`
- **Pinned commit**: `ae8e9cfdc2c0d3414b748763612f1a0a34194cc1` (`verbnet3.4/` XML directory, 329 top-level XML files; tarball `https://codeload.github.com/cu-clear/verbnet/tar.gz/ae8e9cfdc2c0d3414b748763612f1a0a34194cc1`, SHA-256 `494281d96145d350189f9fb340ae7b801347ae7aa7b354b34a38d5a0c62037aa`)
- **License**: University of Colorado VerbNet 3.0 / 3.X License (`LICENSE` in this directory, retrieved verbatim from `https://github.com/cu-clear/UVI/blob/master/uvi_web/static/resources/licence.txt`). Permissive academic/commercial license modeled directly on Princeton WordNet 3.0 ("Permission to use, copy, modify and distribute this software and database and its documentation for any purpose and without fee or royalty is hereby granted...").
- **Citations**:
  - Karin Kipper, Anna Korhonen, Neville Ryant, Martha Palmer, *A Large-scale Classification of English Verbs*, Language Resources and Evaluation Journal, 42(1), pp. 21–40, Springer Netherlands, 2008.
  - Karin Kipper Schuler, Anna Korhonen, Susan W. Brown, *VerbNet overview, extensions, mappings and apps*, Tutorial, NAACL-HLT 2009, Boulder, Colorado.
- **Deterministic builder**:
  ```bash
  python3 tools/complete-kb-wordnet-verbnet.py
  ```
  Raw upstream XML stays outside git (`/home/salboaie/work/sopworlds/external-data/verbnet-3.4/verbnet3.4`, fetched automatically if absent); only the validated `.sop` shards (`worlds/common/k.verbnet/shards/*.sop`) and compiled `worlds/common/catalog/procedures-1.sqlite.gz` shard are tracked in git.
