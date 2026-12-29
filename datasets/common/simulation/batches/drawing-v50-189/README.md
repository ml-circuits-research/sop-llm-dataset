# `drawing-v50-189`

Editor-executed `textVSA` training batch addressing the two largest Review #6 drawing gaps plus non-board question delegation:

1. **`authored/same-again-register.jsonl`** (`2,150` conversations; **`3,945`** executed rows in `runs/v51/d50-rows/same-again-register`):
   - `1,600` 2-turn pairs (`colour`, `background`, `shape`, `size`, and `delete`) where Turn 1 executes on the real VM (`execution(20)`, `conversationRegister: true`, `syntacticChunker: true`) and Turn 2 receives the authentic `lastEdit` register (`register.last.op` + `register.last.value` wires) and points `tool.draw-set.value` at `register.last.value` (or executes repeat-`delete` when a live node is named).
   - `550` conversational `"too"` / `"as well"` contrast turns (half with `lastEdit` set, half without, naming no board node -> `tool.dialog-reply(speech.ack)`).
2. **`authored/large-drawings-6to10.jsonl`** (`1,500` prompts; **`1,221`** executed rows in `runs/v51/d50-rows/large-drawings-6to10`):
   - Single-message 6-to-10 node + arrow drawings (`->` chains, NL pipelines, nodes-then-arrows, fan-out/fan-in hubs, cycles, DAGs, styled chains).
3. **`authored/question-delegation.jsonl`** (`800` prompts; **`798`** executed rows in `runs/v51/d50-rows/question-delegation`):
   - Non-board property, comparison, `either_or`, movement, currency, and off-schema KB questions on 2–5 node boards (`tool.dialog-reply(speech.ack)`, board & focus unchanged).

- **Generator / Encoder:** `wireVM-webmeet/tools/simulation/starts162/gen-drawing-v50.mjs` (seed `20261250`) and `encode-drawing-v50.mjs`.
- **Status:** Active training batch for `textvsa-v50`. Zero evaluation cases read or shown.
