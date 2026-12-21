# Assistant data

[Board wording proposals](../../diagram/assistant/editor-board-proposals-v1) archives 1,776 drafts. None are eligible for training or scoring.

[Single follow-ups](../../profiling/assistant/editor-return-language-v1) add 1,332 training paraphrases after long interruptions. [Two-part requests](editor-joint-language-v1) add 680 training candidates and 216 separate development probes. They reuse existing histories. Filter by disposition before training.

[Interleaved returns](editor-interleaved-v1) provides 6,027 dialogue histories interleaved with real drawing edits. All 50,475 opportunities have ten or more prior requests and over 100 public state wires. This is a training overlay.

[AGY deciding the calls](../../misc/assistant/simulated-conversation-human-continue-2-8-v1) and [Devin deciding the calls](../../misc/assistant/simulated-conversation-human-continue-2-9-v1) are two separate 32-turn continuations of existing projects. Each begins after 11 committed turns. They are raw training sources for review. The 46 committed turns include partial answers and 18 exceed 256 positions. Do not train from all commits or treat a parent as a second supervised session. No score or test selection uses these modules.

[editor-history-steps-v1](../../profiling/assistant/editor-history-steps-v1) indexes 84,031 verified steps in replayed factual histories with a controlled 2,042-slot training comparison.
[editor-reference-inventories-v1](../../profiling/assistant/editor-reference-inventories-v1) adds checked, train-only context alternatives for 58,068 requests in reference sessions.
[editor-board-histories-v1](editor-board-histories-v1) places 5,614 existing dialogue requests after 128 connected diagrams built through the executor.


[editor-circuits-v1](editor-circuits-v1) is the baseline input to the shared editor simulator.<br>
The three policies use the same recipes and observe the current state after actual calls.<br>
[editor-capabilities-v1](editor-capabilities-v1) contains the separate pre-training candidate checks. Keep the independent evaluation modules outside the training loader.

## Simulated conversations

**Evaluation only.** The [independent transfer panel](../../misc/assistant/simulated-conversation-human-sol-new-dialogue-transfer-v1) includes 152 of 176 sessions that reached their private goals. Its [turn reviews](../../misc/assistant/simulated-reviews-v1/simulated-conversation-human-sol-new-dialogue-transfer-v1) distinguish 520 accepted targets, 122 context-only turns and one rejected example before admission checks. Four reader failures and 23 rollbacks received no verdict. Keep this panel separate from all training and checkpoint selection.

**Training only.** [Open conversations with Terra](../../misc/assistant/simulated-conversation-human-open-0-v1) used SODA openings as inspiration. The user saw the actual board and replies. The teacher chose one operation at a time. Of 448 turns, 367 committed and 81 rolled back. The source preserves all attempts. Downstream replay checks decide technical eligibility. A [second open batch](../../misc/assistant/simulated-conversation-human-open-1-v1) allows the teacher to end a request after a successful step. It contains 48 sessions with 568 requests, 479 committed and 89 rolled back. The live API policy is unchanged.

The [third open batch](../../misc/assistant/simulated-conversation-human-open-2-v1) uses a separate SODA shard for inspiration. There were 120 sessions, 1,415 requests and 1,176 committed turns. The export preserves 119 sessions with at least one committed turn, including 232 rejections and three unreadable inputs. One session with four rejected requests has no usable turn. The committed turns contain 280 sequences of operations, including 245 absent from the original training corpus. Commit counts describe execution only. Run the training replay before mixing any examples.

[Open SODA replay](../../misc/assistant/simulated-conversation-human-speaker-stream-v1) replaces the second speaker with Terra and the real editor. Twelve conversations contain 121 first-speaker requests. Of these, 118 committed, including 104 with just a catalogue reply. Two readings failed and one request rolled back. This is a training source with per-decision SOP state and source attribution. There is no session objective. Count executor validity separately from semantic quality.

[Terra conversations](../../misc/assistant/simulated-conversation-human-terra-actor-conversation-v1) and [their unfinished sessions](../../misc/assistant/simulated-conversation-human-terra-actor-conversation-unfinished-v1) cover 60 sessions with 339 requests. Replaying each partition separately retained decisions from 221/238 and 79/101 requests. The two partitions provide 637 and 218 decisions including approved request endings, before merging with other sources. The earlier [board run](../../diagram/assistant/simulated-conversation-human-terra-actor-board-v1) also contributes [nine requests in two unfinished sessions](../../diagram/assistant/simulated-conversation-human-terra-actor-board-unfinished-v1). Each partition shares its run's total cost ledger.

[Step reviews](../../misc/assistant/simulated-reviews-v1/simulated-conversation-human-terra-actor-conversation-unfinished-v1) identify the exact calls to teach. Two local errors have their initial rejection recorded in `initial-verdicts.csv.gz`. A second independent read confirmed that the later correction to a course and the recall of a contact's name do not rely on the prior mistakes. Those mistakes are replayed only as context. Neither receives any supervisory signal. Every approved decision after either mistake must be explicitly listed. This applies only to training.

[agy](../../misc/assistant/simulated-conversation-human-partner-agy-observed-opus-v1) and [Devin](../../misc/assistant/simulated-conversation-human-partner-devin-observed-opus-v1) each played the user in 20 more conversations with Opus. The [remaining agy](../../misc/assistant/simulated-conversation-human-partner-agy-observed-opus-unfinished-v1) and [remaining Devin](../../misc/assistant/simulated-conversation-human-partner-devin-observed-opus-unfinished-v1) sessions are included in these totals. Across 212 requests the executor committed 204 and rolled back eight. Reviewers accepted 193 whole programs and classified 11 as context. Eight partial programs have separately reviewed calls. Reserved concepts, including a session about a hobby, are excluded from training by the loader. These are training sources only. The actor sees its private task, the assistant sees the current request and public state.

[agy](../../misc/assistant/simulated-conversation-human-partner-agy-observed-terra-v1) and [Devin](../../misc/assistant/simulated-conversation-human-partner-devin-observed-terra-v1) each played the user in four conversations with Terra. The [unfinished agy](../../misc/assistant/simulated-conversation-human-partner-agy-observed-terra-unfinished-v1) and [unfinished Devin](../../misc/assistant/simulated-conversation-human-partner-devin-observed-terra-unfinished-v1) partitions preserve useful decisions even when the private objective was missed. Count attempts and costs only once per writer. [Turn judgements](../../misc/assistant/simulated-reviews-v1) and [cross-checks](../../misc/assistant/simulated-peer-reviews-v1) cover 40 commits out of 47 requests. Seven rolled back. The first selection supplies 32 complete requests and two additional actions from an incomplete request, totalling 109 supervised decisions. These training sources remain separate from evaluation.

[Board operations](../../diagram/assistant/simulated-conversation-human-terra-actor-board-v1) used Terra for both roles, with the private goal available only to the simulated user. Of 30 goals and 102 attempted requests, 28 sessions reached their goals. Independent [turn reviews](../../misc/assistant/simulated-reviews-v1/simulated-conversation-human-terra-actor-board-v1) and direct replay retained 91 targets, one context turn and one rollback without a target. This is training material. The acceptance rate measures dataset yield.

[Varied outcomes](../../misc/assistant/simulated-conversation-human-terra-variety-v1) used 20 private tasks and six writing styles. Terra and Sol reached 16 goals in 118 attempted requests. [Independent review](../../misc/assistant/simulated-reviews-v1/simulated-conversation-human-terra-variety-v1) assessed 88 retained turns. There were 69 complete turns, nine partial ones and ten rollbacks. These sessions were generated before the role-specific board preview and repeated refusal stop.

The [Terra and Sol replication](../../misc/assistant/simulated-conversation-human-terra-replication-v1) reached 14 of 20 objectives over 169 attempted requests. Independent [turn reviews](../../misc/assistant/simulated-reviews-v1/simulated-conversation-human-terra-replication-v1) of the 109 retained requests identified 80 complete answers, 18 context-only cases and 11 rollbacks. This edition predates the second-refusal stop and board preview. Subsequent training selection may exclude further rows. The source remains immutable.

[Terra user and Sol assistant](../../misc/assistant/simulated-conversation-human-terra-sol-v1) reached four of the same five private goals. The four verified sessions contain 29 turns, including three rollbacks, and 133 policy decisions. Generation and independent replay used [3420aa58](https://github.com/ml-circuits-research/sop-wireVM/tree/3420aa58/experiments/simulated_conversation). On 18 December 2026 the owner approved using reviewed examples for training. Raw modules stay separate. Only a derived selection with per-turn judgments and a second successful replay may supervise the small models. Private goals never enter the policy input. Keep all these sessions out of development and test.

[SimulatedConversation v1](../../misc/assistant/simulated-conversation-v1) contains two verified sessions from five attempts. Haiku played the user and Sonnet proposed one SOP wire per decision. The 17 requests include four rejected transactions. The module retains both the intermediate contexts and the final states. Keep it separate from training, development and test. Reproduction uses [the recorded WireVM revision](https://github.com/ml-circuits-research/sop-wireVM/tree/ed6dd8435eb000030a6dac422eb57b603dab5ddb/experiments/simulated_conversation).

Two [Sol](../../misc/assistant/simulated-conversation-sol-v1) and [Terra](../../misc/assistant/simulated-conversation-terra-v1) pilots used the same five hidden objectives, Haiku user and opening messages. Later turns depend on the assistant's own actions. The assistant sees only public state, the current turn and transaction feedback. Their protocol `sop-result` explains the meaning of an already delivered reply. The Sonnet pilot above used an earlier prompt. Generation used [WireVM 517c26ab](https://github.com/ml-circuits-research/sop-wireVM/tree/517c26ab/experiments/simulated_conversation) and export used [3620b435](https://github.com/ml-circuits-research/sop-wireVM/tree/3620b435/experiments/simulated_conversation).

| Assistant | Goals verified | Requests attempted | Retained session lengths | Est. USD per retained session |
|---|---:|---:|---|---:|
| Sol | 2/5 | 47 | 4 and 7 | 0.328 |
| Terra | 1/5 | 57 | 12 | 0.371 |

All three modules are unreviewed research data. They are excluded from model training and evaluation. The final goal can be correct even when individual steps fail. Do not use the entire trajectory as positive labels. The model IDs, prompt text, attempt totals, rejection reasons, state snapshots and manifest checks are described inside each module.


| Evaluation data | Use |
| --- | --- |
| [editor-adjudication-v1](editor-adjudication-v1) | Extra semantic judgements on existing development rows only. |
| [editor-confirmation-v1](editor-confirmation-v1) | Sealed sessions reserved for final confirmation. |
| [editor-owner-v1](editor-owner-v1) | Separate prospective human feedback. |

The old instructions below describe migration history only.

## Archived source modules

| Directory | Contents and role |
| --- | --- |
| [editor-board-context-v1](editor-board-context-v1) | Optional training overlay on editor-reference-v1. Vary the unrelated board in dialogue-only sessions. |
| [editor-reference-people-test-v1](../../profiling/assistant/editor-reference-people-test-v1) | Evaluation only. Tests singular “their” across 48 role terms and varying numbers of candidates. |
| [editor-reference-v1](../../profiling/assistant/editor-reference-v1) | Typed pronoun resolution, ambiguity, clarification and resuming an interrupted question. Apply to editor-state-v1. |
| [editor-state-v1](editor-state-v1) | Removes prior messages from the model input and makes pending link operations explicit. Replace the corresponding dialogue records. |
| [editor-dialogue-v1](../../profiling/assistant/editor-dialogue-v1) | Session graph, drawing, facts, questions, corrections and evidence. Includes the replacement operations for previous name requests. |
| [editor-v1](editor-v1) | Nine inherited modules, including simulation, WebMeet, SODA and CLINC. This guide documents fields and source terms. |
| [editor-v2](../../diagram/assistant/editor-v2) | Ten additional studio modules with gestures, layout, links, shapes, multi-turn memory and other edits. Use the [v2 public constants](../../diagram/assistant/editor-v2/public) across all 19 modules. |
| [editor-connection-order-v1](../../diagram/assistant/editor-connection-order-v1) | Optional replacement for the 25,831 training turns about editing an existing arrow in studio-connections. The object references belong to the new scene. |
| [editor-wording-v1](../../diagram/assistant/editor-wording-v1) | English rephrasings of existing **training** turns. Each row links to its original context. The version number here tracks the augmentation format independently. |

The [wording directory](../../diagram/assistant/editor-wording-v1) has separate indexes for semantic approvals, distinct requests ready for all three models, and diagnostic data. They overlap. Never concatenate the indexes. The main training loader uses only `index.csv.gz`.

Keep each session in turn order even when it spans files. The first scene comes from the base record. At a chosen variant number, substitute that alternative where present and keep the base text elsewhere. Replay the session using the new readings so subsequent turns see the correct history. A context turn retained unchanged does not count as a new paraphrase. To exclude a source, skip that source in both the base stream and the alternatives.

## One request in all three strategies

In `studio-sessions`, session `sessions-0`, turn `2`, the request was “Connect Start to Design.” Alternative 5 says “Give Design an incoming arrow from Start.” The first name now denotes the destination.

* **toolLLM** gets the current user text and a public view of the board and dialogue state. Previous messages remain outside the prompt.
* **wireVSS** and **toolVSS** use the syntax reading and the public state. At a decision they may use only results already observed.
* **All three** learn the same operation sequence. The object IDs come from this board. Here `obj2` is Start and `obj1` is Design. Mention order alone would reverse the arrow.

```sop
@t1 tool.draw-arrow from=$obj2 to=$obj1
```

During prediction keep reference calls, trace, expected reply, final board hashes, source IDs and reviewer decisions hidden. For evaluation use the original 12,328 development and 13,213 test turns. Measure actual tool effects. A successful replay confirms executability. It does not certify natural speech or prove that an LLM preserved every nuance.

## Verify this example using only this repository

Run from the repository root with Python 3. This checks the module and part hashes for the example, matches the source turn, prints its syntax and counts all published alternatives from the index.

```python
import csv, gzip, hashlib, io
from pathlib import Path

root = Path("dataset/assistant")

def data(path, digest=None):
    raw = gzip.decompress(path.read_bytes())
    if digest:
        assert hashlib.sha256(raw).hexdigest() == digest
    assert raw.count(b"\n") <= 1000
    return list(csv.DictReader(io.StringIO(raw.decode("utf-8"))))

def rows(folder, digest=None):
    for item in data(folder / "manifest.csv.gz", digest):
        part = data(folder / item["part"], item["sha256_uncompressed"])
        assert len(part) == int(item["records"])
        yield from part

def same(row):
    return (row["split"], row["source"], row["session"], row["turn"]) == (
        "train", "studio-sessions", "sessions-0", "2")

index = data(root / "editor-wording-v1/index.csv.gz")
print("Published alternatives", sum(int(r["rows"]) for r in index))
original = next(r for r in rows(root / "editor-v2/studio-sessions") if same(r))
variant = next(r for item in index if item["module"].endswith("/studio-sessions")
               for r in rows(Path("dataset") / item["module"], item["manifest_sha256"])
               if same(r) and r["variant"] == "5")
assert variant["calls"] == original["calls"] and variant["text"] != original["text"]
print(original["text"], variant["text"], variant["syntax"], variant["calls"], sep="\n")
```

For full replay use the [shared loader](https://github.com/ml-circuits-research/sop-wireVM/blob/main/experiments/editor/paraphrases/training.py) and matching [manifests](https://github.com/ml-circuits-research/sop-wireVM/tree/main/dataset/assistant/editor-wording-v1) in sop-wireVM. Compare the index hash with `verified.json` and the diversity measures in `diversity.json`. The audit counts both changed turns and all replayed turns with context. Quote the former for data volume. Report the number of distinct forms separately.
