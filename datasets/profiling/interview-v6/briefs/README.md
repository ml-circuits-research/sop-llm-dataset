# Fictional training backgrounds

Two Codex agents (GPT-6) wrote 216 original situations each. They were given no development or sealed texts. The situations do not contain prescribed replies. Private visitor IDs are prefixed with adaptive- in the rollout, keeping the original cohorts separate. Starts are shuffled deterministically by visitor ID and are independent of the story text.

The starts.json audit comes from wireVM-webmeet/tools/interview/check-starts.mjs. It calls the actual interview tool for every planned visitor, checking that the first question agrees with the visitor plan, and records hashes rather than answers. Each group of 108 has both directions of every axis as an intended starting condition. This is a design for training. Only signed, verified observations in complete sessions can be used for fitting. It does not show that a model predicted any direction or that a visitor actually expressed the intended preference.
