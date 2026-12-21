# Adaptive training interviews

The real profile tool chose each next question from its own state, with a deterministic initial bank permutation. The visitor received only their fictional situation, current intended meaning, previous simulated dialogue and actual prompt. SOL received only the current anonymous answer and the public definitions. These histories use accepted teaching labels. They do not test whether VSS recovers from a wrong choice.

| Visitor job | Independent labeler | Outcome |
|---|---|---|
| Qwen job-85111f74fbfa | SOL job-ad23ac3abff8 | One complete interview. Three excluded after rVSS could not read a turn. |
| Opus job-3137c0c89d2b | SOL job-25490d524477 | One complete interview. An interrupted attempt reached the 320-token output limit and is preserved. |
| Opus job-c26e88e55545 | SOL job-b43a1f45ff7c | The remaining three visitors used a 1024-token generation budget and a pole illustration. Two completed, one reader failure. |

Replay jobs gpu-ea787931db84, gpu-997c2a67d712 and gpu-9c7f85b1e00f. Each complete interview has five replies. A completed interview can include replies without a supported score. Incomplete histories never provide training examples. The cohorts and prompt variants differ. This pilot cannot rank the quality of the authors.
