# Reasoning World (`tool.reason-*`)

SOP vocabulary, closed catalogs, 3-tier grounding hierarchy, and grounded source licenses for the WebMeet Neuro-Symbolic Reasoning Engine (`wireVMTools/misc/reasoning/`, `models/textVSA/smalltalk.mjs`, batch `reasoning185` + `smalltalk-coherence186`, benchmarks `nlu-demo/benchmarks/webmeet/cases/{reasoning,dialogue}/`).

## 3-Tier Grounding Hierarchy

1. **Tier 3 — Session & Visitor Journal (`session`):** Explicit turn premises (`tool.reason-assert`, `Suppose ...`) and active positive `world.journal` visitor/assistant facts.
2. **Tier 2 — Verified VM Knowledge (`knowledge`):** Read-only structured facts from `wireVMTools/knowledge/` (`places`, `general`, `basics` — `capital`, `country`, `population`, `legs`, `habitat`, `eats`, `sound`, `baby`).
3. **Tier 1 — Commonsense Graph (`commonsense`, `42,540` triples):** Sourced offline triples (`commonsense-core`, `pubchem-elements`, `wordnet-3.1`, `conceptnet-5.7`, `sop-commons`) bundled as `models/textVSA/weights/commonsense.json.gz`.

When an entity or claim is ungrounded across all three tiers, the solver returns `unknown` (`"I don’t know."`); when `tool.knowledge-find` returns `total=0`, the host replies `"I don’t know — I have nothing on record about “{term}”."`.

## Operations (`smalltalk-v7-calc`, `limit=12`)

1. **`tool.reason-assert`** — `['rel', 'polarity', 'weight', 'subject', 'object']`
   - `rel`: `rel.*` (20 values), `polarity`: `mod.*` (9 values), `weight`: `wt.*` (7 values)
2. **`tool.reason-scope`** — `['mode', 'agent', 'anchor']` (`optional: ['agent', 'anchor']`)
   - `mode`: `scope.*` (6 values)
3. **`tool.reason-kb`** — `['domain', 'subject', 'rel']`
   - `domain`: `kbdom.*` (5 values), `rel`: `rel.*`
4. **`tool.reason-query`** — `['op', 'rel', 'subject', 'object']` (`optional: ['object']`)
   - `op`: `rop.*` (7 values), `rel`: `rel.*`
5. **`tool.reason-render`** — `['format', 'verdict', 'focus']` (`optional: ['focus']`)
   - `format`: `rout.*` (4 values), `verdict`: `reason.verdict` reference (`verdict.k`)
6. **`tool.reason-calc`** — `['op', 'a', 'b']`
   - `op`: `calcop.*` (`add`, `sub`, `mul`, `div`, `compare`, `time_diff`), `a`/`b`: `vm.value` numeric or clock-time/duration operands selected by the model
7. **`tool.knowledge-find`** — `['query', 'source']` (11 `knowledge.*` sources)
8. **`tool.knowledge-get`** — `['batch', 'field', 'direction']` (9 `kb.*` fields, 3 `direction.*` directions)

## State Context & Callable Register Wires

- `talk.context`: `did`, `sinceDraw`, `askedQuestion`, `mentionsBoardNode`, `premiseCount`, `hasKnowledgeFocus`, `assistantNamed`, `topic`, `lastAct`, `lastMove`, `askedField`, `lastKbField`, `lastKbSource`.
- Callable `vm.value` register wires (`source = talk.context`, `register = talk.register`): `register.kf.term`, `register.reason.subject`.

## Neural-Symbolic Separation

The 4 MB VSA policy selects tools, closed-catalog arguments, operand pointers, order, and stop; `solver.mjs`, `calc.mjs`, and `explain.mjs` execute deterministically on those typed arguments with zero raw-text routing and strict `proof_graph` board protection (`mentionsBoardNode === 'no' && sceneEmpty === true`).
