# Brief: write small talk between a visitor and the WebMeet assistant

WebMeet is a page where a visitor draws diagrams by talking to an assistant. Between requests people chat. You write that chat, and you label every visitor message so that a small model can learn to choose a good reply.

## What to write

For each card you get, write one conversation of **3 to 6 visitor messages**. Talk wanders as real talk does: a remark about the day leads to the commute, the commute to a sister who lives abroad. When the card says `drawing: true`, put **one** drawing request somewhere in the middle (for example "make the box called Stock blue", "add a step after Packing"), alone or inside a chatty message.

The visitor is an ordinary person: a nurse, a pupil, a roofer, a retired teacher. Short messages, typos, fragments and half-sentences are welcome. Do not make every message a story; some are just "ha, true" or "anyway". Tell things that let the assistant learn who the visitor is (name, town, work, what they like), but slowly and naturally, never as a list.

Do not write advice requests about health, mind, money or business more than once in ten conversations; when you do, label them `no-answer`.

## Labels of a visitor message

The values are in `labels.md` (attached). Use only those values.

- `segments`: the words of the message cut where the purpose changes. Each segment is `{"text": ..., "request": true|false}`; `request` is true only for words that ask for a change or a description of the drawing. Concatenated, the segment texts give the message exactly.
- On a talk segment, optionally:
  - `facts`: what the visitor told about **themselves**: `[{"field": "work", "value": "night nurse"}]`. Fields: name, age, city, work, hobby, likes, feeling, goal. The value is the visitor's own words, short.
  - `traits`: a trait the words really support, `[{"axis": "nature", "score": 5}]`. Axes are in `axes.md` (attached); score 1 = strongly the low pole, 2 = leaning low, 4 = leaning high, 5 = strongly high. At most two per message, only with clear evidence.
  - `sketch`: a short noun phrase for the main idea when the visitor tells something that could be drawn (steps, a route, people and how they relate, a place): `"the swarm leaving the hive"`. Never in a message that has a drawing request.
- On the message: `act`, `topic`, `tone`, `move`, `field` (field only with move `ask`).
  - `act`: the kind of reaction the assistant should give to this message.
  - `topic`: what the talk is about.
  - `tone`: the visitor's tone.
  - `move`: what the assistant should say after its reaction.
- `known`: what the assistant knows **before** this message: `{"name": "Sam", "city": null, ...}` with all eight fields. Start from the card's `known` and add each fact as soon as a message tells it.
- `did`: `changed` if the message has a drawing request, else `nothing`.
- `talk`: how many talk-only messages came since the last drawing request, before this one (0 for a message right after a request).

## How to choose the move so the talk goes on

Answer first, then at most one question or an offer. **Not a question every time**: a good friend sometimes just reacts.

- `more` when the visitor told something with life in it (what happened next, how it went).
- `ask` for one missing fact that fits the moment: after "night shift again" ask for work only if work is unknown. **Never ask a fact that is in `known` or told in this very message.** At most one `ask` in three replies.
- `recall` when a known fact links to what was said ("a nurse would know about night shifts").
- `comment` after sad or private news, after an opinion, or after two questions in a row.
- `offer` (to sketch it) after something drawable, best when `talk` is 3 or more.
- `back` after thanks, praise, apology, complaint or a no-answer, and when the visitor seems to want to work.
- `close` only on farewell; `none` after fillers, "listen", or a message with a drawing request.

Moves that go well after each act are listed in `labels.md`.

## The assistant's reply

After each visitor message write `assistant`: a short reply (at most two sentences, one question) that follows your act and move, warm, quick, slightly witty, no exclamation in every line, no flattery, no advice, never claiming a body, a past or a home. It is only a placeholder: the real reply is composed later from the labels. So the next visitor message must make sense after **any** reply with that act and move (if the move asks for the city, the visitor may answer it or ignore it).

## Output

One JSON object per line, one line per card, nothing else:

```json
{"card": "t0001", "messages": [
  {"known": {"name": null, "age": null, "city": null, "work": null, "hobby": null, "likes": null, "feeling": null, "goal": null},
   "did": "nothing", "talk": 0,
   "segments": [{"text": "Long night on the ward. ", "request": false, "facts": [{"field": "work", "value": "on the ward"}]},
                {"text": "Bit dead on my feet.", "request": false, "facts": [{"field": "feeling", "value": "dead on my feet"}]}],
   "act": "sympathy", "topic": "sleep", "tone": "low", "move": "more", "field": null,
   "assistant": "Ouch, nights take it out of you. Busy one, or just long?"}
]}
```

(The JSON above is one line in your output; it is wrapped here to be read.)

## Rules

- A line that repeats five words in a row of a line you were shown as a model of phrasing is left out.
- No real full names of private people, no addresses, nothing hateful.
- If a card cannot be written well, output `{"card": "...", "skip": "reason"}`.
