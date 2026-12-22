# Drawing lookup vocabulary

[lookup.json](lookup.json) adds English aliases for a description that the policy has already passed to `draw-find`. The policy chooses the lookup, its typed argument, any subsequent edit and when to stop. This file contains no commands. Entries are lowercase for case-insensitive comparison. Spaces and hyphens belong to the listed form.

The editor inherits [shape aliases and size names](catalog.sop) and the [palette](palette.csv), including grey and gray. The lookup data adds forms such as disc, trapezium, centre, center, leftmost and far left. For a lookup, node denotes the object kind. Box retains the catalogue shape rounded. An object label can coincide with an appearance word. Keep all matching objects and report ambiguity.

## Optional extension

[lookup-extension.json](lookup-extension.json) is a separate post-training experiment. Keep it out of the default book and training examples. The new aliases have no duplicate keys in the default book.

| Field | New mappings |
|---|---|
| Colour | vermilion → red, cerulean → blue, chestnut → brown |
| Shape | lozenge → diamond, trigon → triangle, octangle → octagon |
| Ordinal | first-place → 1, second-place → 2, third-place → 3 |
| Rank | foremost → first, rearmost → last |

A case-insensitive literal search found none of these eleven complete forms in the available training sources for `mass38-names-731`. The check covered the listed packs, their decoded archives and the exchange input sources. It does not establish absence from earlier pretraining or absence of the individual parts of hyphenated words. Recheck before fitting on new sources.

For a comparison, keep the policy weights and requests fixed. Apply the optional entries only to the second book. Record whether the policy supplied the term, what the lookup returned, and the final board. An alias alone cannot make the policy select the right argument.

## Position descriptions

Block, tile, card and step can denote a node. An explicitly named box retains its catalogue shape. Expressions such as “the very first block”, “the third tile in from the right” and “the card all the way to the left” still require a rank, side or other matching property. Position is evaluated on the current board after filtering. The lookup receives only the selected value. Unrecognized qualifiers cannot silently disappear. Labels that overlap kind names and inconsistent constraints need separate ambiguity checks.

## When an exact lookup has no matches

The live tool preserves any exact result, including a tie. On a miss it can retry with the known attributes, keeping the first conflicting value. If that fails, it compares distinct words in the supplied argument with each node label. A positive maximum returns all tied nodes. A side shared by all nodes on a flat axis can also be narrowed by positive label evidence. Zero shared words never pick a node.

The optional `draw.outcome.guessed` field records `attributes` or `overlap`. Repeated `skipped` values record discarded words. The `basis` values describe the matches. A lookup itself makes no edit. The selected policy must choose the next action.
