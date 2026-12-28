# Brief: label real visitor lines for the WebMeet assistant's small talk

WebMeet is a page where a visitor draws diagrams by talking to an assistant. Between requests people chat. You get **100 real lines** that visitors wrote. Label each so that a small model can learn to choose a good reply. You do not write replies.

## Input

One JSON object per line:

```json
{"id": "r0001", "text": "Long night on the ward, bit dead on my feet.", "before": "What do you do, if you don't mind me asking?", "known": {"name": "Ana", "city": null, "work": null, "age": null, "hobby": null, "likes": null, "feeling": null, "goal": null}, "talk": 2}
```

`before` is the assistant's last reply (may be empty); `known` is what the assistant already knows about the visitor; `talk` is how many talk-only messages came since the last drawing request.

## Labels

The values are in `labels.md` (attached). Use only those values. When two seem to fit, take the one whose reaction would sound most natural to a friend.

- `segments`: the words cut where the purpose changes, `{"text": ..., "request": true|false}`; `request` is true only for words that ask for a change or a description of the drawing. Concatenated, the texts give the line exactly.
- On a talk segment, optionally:
  - `facts`: what the visitor told about **themselves**: `[{"field": "work", "value": "on the ward"}]`. Fields: name, age, city, work, hobby, likes, feeling, goal; the value is the visitor's own words, short. Not facts about other people.
  - `traits`: a trait the words really support, `[{"axis": "nature", "score": 5}]`. Axes in `axes.md` (attached); score 1 = strongly the low pole, 2 = leaning low, 4 = leaning high, 5 = strongly high. At most two, only with clear evidence; usually none.
  - `sketch`: a short noun phrase for the main idea when the line tells something that could be drawn (steps, a route, people and how they relate, a place). Never in a line that has a drawing request.
- On the line: `act` (the kind of reaction the assistant should give), `topic`, `tone` (the visitor's), `move` (what the assistant should say after its reaction), `field` (only with move `ask`), `did` (`changed` if the line has a drawing request, else `nothing`).
- `unsure`: optional, a few words when a label was a hard call.

## How to choose the move so the talk goes on

Answer first, then at most one question or an offer. **Not a question every time.**

- `more` when the line has life in it and invites a follow-up.
- `ask` for one missing fact that fits the moment. **Never a field that is in `known` or told in this line.** If `before` was already a question, prefer another move.
- `recall` when a known fact links to the line.
- `comment` after sad or private news, after an opinion, after two questions in a row.
- `offer` (to sketch it) after something drawable, best when `talk` is 3 or more.
- `back` after thanks, praise, apology, complaint or a no-answer, and when the visitor seems to want to work.
- `close` only on farewell; `none` after fillers, "listen", or a line with a drawing request.

## Output

Exactly one JSON object per input line, in the same order, nothing else:

```json
{"id": "r0001", "segments": [{"text": "Long night on the ward, ", "request": false, "facts": [{"field": "work", "value": "on the ward"}]}, {"text": "bit dead on my feet.", "request": false, "facts": [{"field": "feeling", "value": "dead on my feet"}]}], "act": "sympathy", "topic": "sleep", "tone": "low", "move": "comment", "field": null, "did": "nothing"}
```

If a line is not English or is empty, output `{"id": "...", "skip": "reason"}`.
