# Drawing references and the effect of a prior search

Use [the assignment](split.json) for all splits. **Never train on the 25 development families.** They hold 200 colour requests, including the six that did not yield a reachable lookup. Their IDs were reserved before the author packets arrived. The earlier proposal inventory marks every world as a candidate for training. The final assignment here takes priority. Do not train on the unfiltered [author records](../findauthor39), on [the joint replay log](replay.jsonl.gz) or on the development files.

The 300 plans cover five board sizes, five editing tasks, four rank bands and three reference instructions. Each has eight independently drawn boards. Author sessions through the Claude Code Opus subscription received the visible state and goal without tool calls. We varied node storage independently of placement. Colours distinguish nodes on these boards. The people writing requests can still choose different language than the brief suggests. No second reader assessed their meaning.

## Training

The [single-edit control](accepted.jsonl) is the only complete training stream stored here. Of 2,200 requests, 2,195 had executable edits and complete SOP readings including the response. Five positional attempts failed at the SOP reader. All 275 [training families](groups.jsonl) have at least seven admissions, and 270 have eight. Of these families, 195 have eight distinct syntax shapes and one has only four. Fingerprints preserve wire types, ordered fields, atom values and local reference indices, and omit lexical string values.

The [prefix ledger](prefixes.jsonl) holds 587 verified lookups of 600 by colour and 800 of 800 by name. Thirteen current readings lacked an exact colour pointer. The [failure ledger](failed.jsonl) includes those missing lookups and the five failed readings. A lookup must return the single trained referent. The next call still points to the original node. Both forms committed the same visible state, answered identically and had the same final response reading. The current tool cannot search by position.

For the paired colour treatment, replace only the fields `calls` and `targets` on rows with matching prefix IDs and `how` equal to `property`. For the additional name treatment make this replacement for every matching prefix ID. The three variants have identical message order and membership. **Use one variant per fit.** The [report](report.json) records checksums and coverage for each route. The compressed replay checksum refers to the uncompressed bytes.

## Development

The [194 eligible cases](development.jsonl) contain a verified search followed by an edit. The [six omitted cases](development-failed.jsonl) had no exact pointer for the assigned query. These are visible diagnostic examples. Use them to check the second model decision after an externally supplied unique lookup, with an independent autonomous comparison. Their shared generator and use for diagnostics prevent claims of sealed performance.
