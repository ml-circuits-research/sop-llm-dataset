# proceduralVSA / graphs-v1

Astra projected 1026 train and 213 internal diagnostic conversations from project-authored synthetic train batches. Keep the attribution and terms of each source. No external text or v7 answers were added. The manifest pins the generator and source bytes. Rebuild with node training/build-circuit-graphs.mjs --verify in vsaLLM.

Only turns are language inputs. Typed edges, goals, answers, spans and mention bindings are offline supervision. A typed solver diagnostic may receive edges and goal explicitly. Report it separately from language understanding. These labels do not specify a solution method. All links are undirected. Keep the ordered subject and object of each source assertion and question. Two directions of mention are not two edges.

## Evidence

- v9 supplies three message layouts for the same statements, edges and ordered goal. Its task annotation distinguishes path existence, shortest hop count and neighbor count. Unproved reachability is unknown. The source's separate layout establishes exact clause boundaries for its siblings.
- v8 records a verdict only for reachability. Query arity distinguishes the two numeric tasks. The declaration alone does not enumerate the isolated node in its typed arguments. Omit incomplete negatives and keep declaration text as context only.
- v5 supplies unambiguous unary degree queries. Skip binary queries because their stored type conflates weighted cost, hop count, adjacency and reachability.
- v6 supplies explicit graph subtypes. Keep degree questions about edge endpoints and supported reachability. Exclude undeclared isolated targets, unrelated tasks and the generator's closed-world negatives. Its disconnected result would contradict v9 without an explicit closure policy.
- v2 and v4 already support relations-v1. Exclude their named graph parents here. v3 lacks a stored reachability versus distance distinction. Raw public GraphQA and NLGraph lack annotated endpoint pairs. No text pattern resolves these omissions.

The source verdict supervises v8/v9 reachability. Other results follow from the typed graph and source task. An independent all-pairs check validates every stored answer. Indices are zero-based UTF-16 offsets with exclusive end. Null edge spans denote multiple assertions without known sentence boundaries. Bindings then retain all exact name occurrences in the turn. They do not resolve ambiguous occurrences.

## Separation and limits

Remove whole named graphs on any shared exclusion hit. Group by the sorted undirected named edges independent of order, wording, query, source and message layout. Digest bucket zero modulo five is held. Matching normalized prompts must agree on their graph, goal and result. Only distinct message layouts survive. The 161 held graph-question pairs include 5 unseen ordered question structures. Repeated structures and shared generator wording can inflate results. The diagnostics cannot establish performance on free conversation, directed graphs, weighted paths or unobserved isolated nodes.
