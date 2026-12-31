# proceduralVSA / compositions-v1

Astra extracted 1829 training and 459 diagnostic word problems from the original GSM8K main train split (MIT, attributed in vsallm-public-train-v7/sources.json). Only the question is input. Each annotated calculator step and the final result replay exactly as rationals. Inputs must appear as quantities. Where the same value occurs more than once, all occurrences remain binding candidates.

A step can refer to a unique preceding result that does not also appear as an input. This is inferred supervision, not a supplied dependency graph. Equal numbers can still have different meanings. Every step must contribute to the final result. Reusing an intermediate duplicates its subtree. Reject inconsistent, ambiguous and disconnected chains. Rebuild diagnostics with node training/build-circuit-compositions.mjs --verify from vsaLLM.

Group by the same literal-number-masked question digest used by arithmetic-v1. Exclude overlapping groups, including prior arithmetic parents. Digest bucket zero modulo five is held before procedure discovery. Paraphrases or numbers in words may still cross groups. Availability counts held expressions whose exact operation tree occurs in the training library, independently of whether any model chooses or binds them correctly.
