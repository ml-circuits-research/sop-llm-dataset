# proceduralVSA / graph-contrasts-v1

Astra built 816 train and 180 diagnostic graph questions, each in four message layouts (3264 and 720 conversations). Use this batch alone for the contrast experiment. Every donor comes from the train partition of graphs-v1 and retains its attribution. Prior use of that batch means these are seen language forms. No original held case supplies a graph or wording.

## Controlled changes

Keep only the original v9 single-statement layout as a donor because all clauses are separately bounded and share open-world graph semantics. Every fifth donor parent in digest order within each task supplies diagnostic wording only. Remove names shared across pools. Replace unique annotated name spans in the original clauses. All other characters are verbatim. Only the separating space and message boundaries change. Donors record source row IDs, with zero-based edge indices for statements.

Enumerate connected undirected components of two through five vertices (at most 1,024 subsets per component size). Pair two components within the largest training vertex count. Move one edge endpoint to join them without losing any vertex. Keep one representative per topology and reject all original shapes, including every shape present in the original held partition according to the pinned manifest. The family digest fixes the split before rendering. One bucket in five is diagnostic. Reject the entire family on a hygiene failure.

For each task compare a fixed question before and after the edge change. Also compare two questions differing in a single endpoint on one fixed graph. Keep only different outcomes. Each problem occurs in combined, split, separate and reverse-edge-order split form. Count each sourceItemId once for semantic coverage. The contrast ID identifies two problems. A group is one inseparable topology pair. graphGroup identifies the named graph.

## Label limits

Only turns are language inputs. A declared typed diagnostic receives edges and goal. All links are undirected and unweighted. Each vertex occurs on a link. No observed route means unknown. Distances are labeled only for connected endpoints. Two offline checks verify outcomes on numeric and rendered graphs. No program, inference path, goal selection rule or hidden answer belongs in model input.

Report recovery of the general procedure separately from learned selection, argument binding and end-to-end execution. Report both-correct contrast pairs, stability under order and layout, and performance per task. New graph topology alone cannot establish transfer to natural language or a new task family. Verify with node training/build-graph-contrasts.mjs --verify from vsaLLM.
