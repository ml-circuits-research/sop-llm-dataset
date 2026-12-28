# textvsa-drawing186: Long-Tail Pure-Drawing & Contrast Training Batch

28 December 2026 (final pruned release across all 114 eval files; includes `single-msg-5to10.jsonl`, `register.lastSet` elliptical inheritance, and Review-79 negation/auto-draw/endpoint contrasts). **28,478** deterministic, oracle-verified, zero-leak training conversations (**37,286** packed rows / **`148,098`** decisions in the pre-rename pack folder).

**Generators:**
- [`generate.mjs`](generate.mjs) (`seed=186001`, `--scale 1.12`, 60 fresh everyday noun families in [`names.jsonl`](names.jsonl), zero reserved words) — 5 core files (`other-contrast`, `remark-vs-request`, `no-tool`, `rare-ops`, `indirect-ends-exceptions`).
- Deterministic Review-79 upgrade generator (`seed=186095`) + `register.lastSet` verifier — `authored/same-again.jsonl` (real `execution(20)` `register.lastSet` executor) and `authored/negation-autodraw-contrasts.jsonl` (`build.mjs` with Review-79 guards).
- Deterministic 5–10 element generator (`seed=186510`) — `authored/single-msg-5to10.jsonl` (single-message 5–10 node+arrow drawings, verified via `build.mjs`).
- **Zero** external LLM subprocesses; **zero** evaluation cases read, shown, or paraphrased.

**Leak filter:** [`leak-check.py`](leak-check.py) (checked programmatically without printing any evaluation text; explicitly skips `context/independent/`).

## Files (28,478 kept conversations, 37,286 packed rows)

| File | Category | Raw | Template Leak-Dropped | Oracle-Rejected | Filled-Say Leak-Dropped | Kept Convs | Packed Rows | Decisions |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `authored/same-again.jsonl` | (a) `register.lastSet` elliptical 2–3 turn inheritance (`tool.draw-find` + `tool.draw-set(target, prop, <cue>)`) & inline explicit pairs | 3,800 | 691 | 0 | 0 | **3,109** | **6,594** | 21,594 |
| `authored/other-contrast.jsonl` | (b) 2-turn `"the other"` / `"the other one"` / `"the others"` contrast pairs | 3,808 | 349 | 0 | 0 | **3,459** | **6,911** | 21,323 |
| `authored/remark-vs-request.jsonl` | (c) Remark-vs-Request minimal pairs (`speech.ack` vs imperatives) | 4,256 | 147 | 0 | 0 | **4,109** | **4,579** | 11,727 |
| `authored/no-tool.jsonl` | (d) Unsupported capability requests (`tool.draw-cancel`) | 3,136 | 3 | 0 | 0 | **3,133** | **3,133** | 6,266 |
| `authored/rare-ops.jsonl` | (e) Rare-ops confusion pairs (`undo`/`redo`/arrow edits/`swap`/`group`/`copy`/`size`/`place`/`auto-draw`/`clearchart`) | 4,702 | 1,110 | 2 | 2 | **3,588** | **4,639** | 15,691 |
| `authored/indirect-ends-exceptions.jsonl` | (f) Exceptions, `keep only`, `instead of`/negations, unnamed indirect arrow ends, 4–6 node chains & hubs | 3,920 | 445 | 14 | 1 | **3,460** | **3,460** | 14,476 |
| `authored/negation-autodraw-contrasts.jsonl` | (g) Review-79 tool-upgrade contrasts (fronted negation, trailing `", no."`, non-arrow `"on"`/`"for"` negation, `except`/`keep only`/`instead of`, `auto-draw off` with chart bar vs `clear-chart`, `describedArrows` endpoint disambiguation, landing nodes) | 2,500 | 241 | 179 | 0 | **2,080** | **2,430** | 6,361 |
| `authored/single-msg-5to10.jsonl` | (h) Single-message 5–10 nodes+arrows (lists, hubs, chains incl. `<-`/passive, cycles, styled compound diagrams) | 6,500 | 959 | 1 | 0 | **5,540** | **5,540** | 50,660 |
| `names.jsonl` | Fresh everyday noun families (no substring or reserved-word collisions) | — | — | — | — | **60** | — | — |
| **Total** | | **32,622** | **3,945** | **196** | **3** | **28,478** | **37,286** | **148,098** |

## Subkind Breakdown (new / updated files)

- **`same-again.jsonl` (3,109 kept after pruning; pre-prune 3,284):**
  - Pre-prune breakdown: `same_lastset_2t` 953, `same_inline` 743, `same_lastset_3t_remark` 634, `same_lastset_3t_chain` 556, `same_lastset_2t_pair` 398.
  - Executed via real `execution(20)` (`conversationRegister: true`, `chunker-i8.sc.gz`): **3,097** elliptical turns verified `tool.draw-find` + `tool.draw-set(target, p.colour|p.shape, <cue>)` with actual post-state property mutation matching Turn 1's `lastSet`; **634** intervening remark turns verified `speech.ack` + `lastSet` preserved; **3,284** explicit turns verified; **0** rejected.
- **`negation-autodraw-contrasts.jsonl` (2,080 kept of 2,259 leak-free; 179 oracle-rejected):**
  - `t95_nonarrow_neg` 345, `t95_fronted_neg` 314, `t95_autodraw_off_with_chart` 175 (`tool.draw-discussion` verified, NOT `clear-chart`), `t95_clearchart_contrast` 175, `t95_trailing_no_colour` 175, `t95_trailing_no_shape` 164, `t95_except_colour` 138, `t95_keep_only` 138, `t95_instead_delete` 137, `t95_instead_shape` 123, `t95_landing_node` 110, `t95_endpoint_disambig` 85, `t95_possessive_target` 1 (109 rejected where `syntacticChunker` split `'s`; 70 `t95_endpoint_disambig` rejected by oracle).
- **`single-msg-5to10.jsonl` (5,540 kept, 5,540 packed rows, `50,660` decisions, 0 skipped, 0 `withoutWords`, 0 `textsNotFound`):**
  - Styled compound diagrams (3/4/5 nodes + colour/shape): 1,207 (`msg510_styled_3` 325, `msg510_styled_4` 566, `msg510_styled_5` 316).
  - Hubs out/in (4/5 nodes): 1,183 (`msg510_hub_out_4` 227, `msg510_hub_out_5` 404, `msg510_hub_in_4` 176, `msg510_hub_in_5` 376).
  - Cycles (3/4/5 nodes): 1,141 (`msg510_cycle_3` 428, `msg510_cycle_4` 454, `msg510_cycle_5` 259).
  - Chains (sign, `<-`, passive, NL, 3/4/5 nodes): 1,119.
  - Multi-arrow lists (lines 434, inline 288, existing-board 168): 890.
- **Leak check (`leak-check.py`):** Originally verified `exact_hits: 0, fivegram_hits: 0` across all 114 eval files (14,436 texts) after programmatically pruning 387 collisions; `leak-check.py` now skips `context/independent/` completely (re-verified `eval_files: 100, eval_texts: 14082, exact_hits: 0, fivegram_hits: 0`).
- **`same-again` `lastSet` clearing compatibility:** Verified `0` incompatible turns (`ops_before_cue: {'set': 2463, 'remark_after_set': 634}` before pruning — zero `undo`, `redo`, or non-`set` edits before any elliptical cue).

## Verification

- **Packed slices:** 8 slices, **`37,286` rows**, **`148,098` decisions**, **`execution.txt=20`**, `shown-words.json` sha256 **`aeb20ed0221443da98c43b5b4a0cb49e69889349e348fc7785ede56ee462c1ad`**, `withoutWords: 0`, `textsNotFound: 0`, `noLiveSource: true` (`7` `other-contrast` Turn-0 rows skipped by the stricter Review-79 negation guard).
- **Structure check (`check.mjs`):** All 7 non-`lastSet` files: **`problems: 0`**. `same-again.jsonl` (`3,109` conversations): pre-`lastSet` `check.mjs` flags expected cue-inherited `colour/shape` notices (all verified via the `register.lastSet` executor).
- **Batch check (`check-batch.py` vs `cases/context/starts162`):** `0 taught word for word, 0 with a taught wording` across all 7 files (`ok`).
- **Status:** Zero-leak, packed & ready for Stage 2. Not committed.
