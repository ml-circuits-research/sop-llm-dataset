# Stored facts and clarification

[Manifest and operation counts](manifest.json) · [Symbolic plans](plans.jsonl) · [Typed executor outcomes](proof-a.jsonl) · [Attempt selection](selection.jsonl)

Use `accepted.jsonl.gz` for training only. It contains 64 complete conversations and 328 individual supervision rows. Each row carries its earlier exchanges, SOP session state and readings for both speakers, concrete tool calls, argument pointers, successor state and committed reply. The prior messages came from the same real executor trajectory.

Keep `development.jsonl.gz` separate. All 40 turns concern the eight nested ownership conversations reserved before authorship. Whole conversations and plan families stay together. Some individual operations overlap. These cases are visible development material.

The three compressed attempts archives retain incomplete and unselected conversations. Raw author packets and outputs are stored in [round A](../backward31/subscription/factsa38), [round B](../backward31/subscription/factsb38) and [round C](../backward31/subscription/factsc38). Claude Code ran through pworker via the subscription. Each selected row passed actual SOP reading, pointer and transaction checks. There was no second language model checking semantic agreement.

No VSS prediction or fit is represented here. The detailed audit and reproduction scripts are in `wireVM-webmeet/tests/lineage/simulation/factsPlans38` and `wireVM-webmeet/tools/simulation/factsPlans38`. The registry-disabled generic reply and two set-returning queries are documented as unsupported plan endings.
