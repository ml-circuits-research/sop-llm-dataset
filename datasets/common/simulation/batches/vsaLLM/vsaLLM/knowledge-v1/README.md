# vsaLLM / knowledge-v1

Astra projected 1052 train and 585 diagnostic lookup decisions from 2321 candidate turns. See manifest.json for coverage and exclusions. These are authored task annotations from the train splits of vsallm-core-v1, vsallm-everyday-v2, vsallm-compositional-v3, vsallm-capabilities-v5, vsallm-generic-v6. Original wording, provenance and license notes remain with those batches and the sourced SOP records. No legacy prediction, reply or v7 example supplies a target.

Each decision sees only the visitor prefix through its current turn. The action, lookup, evidenceId, answer, group, split and source IDs are external supervision. A null answer requires an explicit find-only annotation and a verified miss. No negative fact follows. A positive requires a bound query, a single cited value and direct support in a named record's exact field. The two v6 language generators ask for WordNet opposites under the old generic field. Verify the opposite slot explicitly. Unsupported multi-request turns and indirect values without a direct record are omitted.

The browser catalog under nlu-demo/docs/vsaLLM/assets supplies the verified knowledgeBase. All consumed compressed domains and buckets are checked against knowledge/index.json. Exclude whole source conversations on overlap. Keep together connected conversations sharing the same SOP evidence ID or missing term. Follow existing parent splits where applicable. Otherwise hold bucket zero of the first 32 digest bits of the sorted parent group modulo five. Related wording and templates can still cross this split. These counts do not measure independent performance.

Verify from vsaLLM with node training/build-circuit-knowledge.mjs --verify.
