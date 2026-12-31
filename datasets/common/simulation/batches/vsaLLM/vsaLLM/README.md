# vsaLLM training batches

This is the conversation policy for the [three-model architecture](../). V6c remains a separate comparison.

Preserve the conversation prefix, the current reading, confirmed state and visible evidence at each choice. Label only the conversational decision, its subjects, permitted effects and any delegated goal with constraints. Include direct answers, clarifications, corrections, refusals to change state and decisions to stop. A delegated computation is distinct from authorizing a write.

An earlier solver's final answer cannot supervise how to choose a goal. Verify requested effects against the source situation and replay the actual outcomes before accepting a label.
