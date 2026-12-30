# k.verbnet

English verb classes and verb-class memberships imported from University of Colorado VerbNet 3.4: 609 hierarchical classes and subclasses and 6,738 verb-class memberships covering 4,580 distinct English verb lemmas, with inherited thematic roles, explicit syntactic preposition markers, event-semantic predicates, and derived effect tags.

Complements `k.actions` (application acts and 192 everyday hand-core actions in `procedures-0.sqlite.gz`) and `w.reader.en.frames` without modifying or duplicating them; registered in `worlds/common/catalog/catalog.json` under `domains.procedures` as additive shard `procedures-1.sqlite.gz`.

## What it knows

- `k.verbnet.class` (shared, closed, schema `schemas/common/worlds/k.verbnet/schema.sop`), identity `id`:
  - `id`: the VerbNet 3.4 class or subclass identifier (`give-13.1`, `give-13.1-1`, `get-13.5.1`, `admire-31.2`, ...).
  - `parent`: the immediate parent class identifier for a `<VNSUBCLASS>`, omitted on top-level `<VNCLASS>` roots.
  - `roles` (many): inherited and own thematic roles declared in `<THEMROLES>` (`Agent`, `Theme`, `Patient`, `Recipient`, `Source`, `Destination`, `Location`, `Asset`, `Beneficiary`, `Extent`, `Duration`, `Experiencer`, `Stimulus`, `Topic`, `Product`, `Material`, `Result`, ...).
  - `preps` (many): explicit syntactic preposition markers extracted from `<FRAMES><FRAME><SYNTAX><PREP value="..."/>` (`from`, `to`, `for`, `at`, `on`, `in`, `with`, `into`, `out_of`, `about`, `as`, `by`, ...).
  - `predicates` (many): raw VerbNet event-semantic predicate names from `<SEMANTICS><PRED value="..."/>` (`has_possession`, `transfer`, `cause`, `cost`, `spend`, `earn`, `motion`, `has_location`, `reside`, `body_process`, `contain`, `be`, `made_of`, `cooked`, `has_value`, `duration`, `spend_time`, `has_emotional_state`, `desire`, `think`, `believe`, `understand`, ...).
  - `effect` (many): schema effect tags (`transfer_in`, `transfer_out`, `possession_stock`, `consumption`, `creation`, `cost_asset`, `measure_extent`, `motion_schedule`, `preference_emotion`, `epistemic_belief`) derived purely algebraically from VerbNet `<SEMANTICS>` predicate polarity sequences and post-verbal `<SYNTAX>` argument structure (zero hand-written verb lists).
- `k.verbnet.member` (shared, closed), identity `word` + `class`:
  - `word`: English verb lemma (`buy`, `donate`, `"spring up"`, ...).
  - `class`: VerbNet 3.4 class ID (`get-13.5.1`, `contribute-13.2-1-1`, ...).
  - `wn` (many): WordNet sense keys provided by VerbNet (`"lend%2:40:00"`, ...).
  - `roles`, `preps`, `predicates`, `effect`: resolved from the member's class so a single `procedures` lookup by verb lemma returns the full frame signature.

## Shards and Catalog

- Text SOPLang shards: `worlds/common/k.verbnet/shards/` (27 shards: `classes.sop` with 609 wires, and `members-a.sop` .. `members-z.sop` with 6,738 wires; 7,347 wires total, each shard `<= 2,000` wires and `<= 280 kB`).
- Compiled SQLite shard: `worlds/common/catalog/procedures-1.sqlite.gz` (7,347 `fact` rows, 9,340 `term` rows, 3,215,360 bytes unpacked, 601,235 bytes gzipped; unpacked SHA-256 `c07283d7db2f44e5433df0d008be998331f79a7d9e066c866cbaeeba78527f5a`).
- `term` priority ordering: member lemmas that also exist in `procedures-0.sqlite.gz` (`k.actions.action`, priority `0`) are indexed at `priority=1` so `k.actions.action` ranks first and `k.verbnet.member` follows immediately; member lemmas absent from `procedures-0.sqlite.gz` (`donate`, `borrow`, `lend`, `earn`, `paddle`, `arrive`, `stay`, `last`, `like`, `love`, `prefer`, `enjoy`, `believe`, ...) are indexed at `priority=0`; class IDs are indexed at `priority=2`.

## Sources and License

- Upstream: University of Colorado VerbNet 3.4 (`https://github.com/cu-clear/verbnet`, directory `verbnet3.4/`, commit `ae8e9cfdc2c0d3414b748763612f1a0a34194cc1`), `core.source="verbnet 3.4"`.
- License: University of Colorado VerbNet 3.0 / 3.X License (`LICENSE` and `SOURCE.md` in this folder; permissive academic and commercial redistribution with copyright notice and disclaimer preserved).
- Deterministic builder and validator:
  ```bash
  python3 tools/complete-kb-wordnet-verbnet.py
  python3 tools/complete-kb-wordnet-verbnet.py --verify-only
  ```
