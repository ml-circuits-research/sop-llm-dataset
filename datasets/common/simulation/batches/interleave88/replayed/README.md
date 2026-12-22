# Mixed requests, author and executor receipts

The 60 packets assign 6,000 pre-executed situations to three subscription writers. The plan, assignment and original response are immutable. Each packet contains 100 distinct plan IDs.

The first pass is under `unparsed/`. Sonnet packet 11, at position 34 in `order.jsonl`, was invalid JSON. Both delimiters around one quoted value were escaped outside the value. The complete replay removes just those two backslashes at offsets 5278 and 5626, counted in UTF-16 code units, and requires all 100 indexed strings to parse. The raw receipt and the content between the delimiters are unchanged. No text was requested twice.

`contrast.json` describes the complete pass. Use only this pass when building training assignments. The earlier 5,611 verified records are a subset of its 5,707 verified records. Keep the remaining 293 unsuccessful attempts with their reasons. These are teacher-supplied programs evaluated through the executor and the real reader. The checks do not measure a model's predictions or guarantee that a writer expressed every intention accurately. The blend schedule additionally checks whole-message overlap and reserves entire families for development.
