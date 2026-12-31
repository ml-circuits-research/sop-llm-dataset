# vsaLLM / updates-v1

Astra projected 7089 train and 1735 diagnostic conversations from the original MultiWOZ 2.2 (MIT) and DSTC8 Schema-Guided Dialogue (CC-BY-SA-4.0) train files pinned in vsallm-public-train-v7/sources.json. Keep each row's source license and attribution. Use the original upstream annotations, without the v7 replay filter, rewritten questions or policy predictions.

Each row is one user-only conversation prefix through its last labeled update. Preserve the original utterances. At each decision show only the user turns available so far. The updates array is supervision only. Each service and slot belongs to its source dataset. Offsets are zero-based UTF-16 code units in the projected user turn, with an exclusive end. A previous span links a replacement to the latest continuously supported value for that slot. Unlinked reappearances exclude the whole conversation.

Only single-valued states with explicit user spans are supervised. SGD also requires a matching INFORM annotation. Conversations need at least two updates. Omitting system prompts can make a value ambiguous. Missing labels supply no negative examples. These are task constraints, without evidence of persistent profile traits, a recall request or authorization to reply. No answer is supplied. Dialogue diversity counts user wording and coverage reports spans, slots and replacements separately.

Parent identity is SHA-256 of JSON.stringify([sourceDataset, sourceItemId]) using the v7 prefix. Exclude both train and held parents already present in dialogue-v1 and any conversation flagged by the shared exclusion check. Bucket zero of the first 32 digest bits modulo five is held for internal diagnostics only. Verify with node training/build-circuit-updates.mjs --verify in vsaLLM.
