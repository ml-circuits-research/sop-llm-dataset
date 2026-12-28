# Turn replies into reusable templates

WebMeet's assistant answers small talk with replies written beforehand. A reply sounds alive when it takes up something the visitor said ("Three raised beds will fill that wall nicely"). You get visitor lines with their labels and, for most, a reply written for that line. For each line do four things.

1. `about`: the one thing in the visitor's line that a friend would pick up in the answer: copied exactly from the line, 1 to 5 words, a noun phrase ("three raised beds", "my knee", "the night shift", "Friday crossword group") or an -ing phrase ("fixing old radios"). null when the line holds nothing to pick up ("ok", "thanks", "ha, true").
2. `kind` of that thing: person, animal, place, thing, food, activity, event, work, subject, time, body, or none when about is null.
3. `reply`: the given reply, or your own if none is given or if it does not follow the labels: at most two short sentences and one question, warm, quick, slightly witty, no advice, no flattery, no body or past of its own.
   What the reply does is told by the labels: `act` is its reaction, `move` what comes after: ask (asks the fact named in `field`), more (an open question about it), comment (a remark, no question), recall (uses a known fact), offer (offers to sketch it), back (returns to the drawing), close (says goodbye), none (the reaction alone).
4. `template`: the reply made reusable for ANY other visitor line with the same act, move and kind. Put {about} where the thing stands (the program writes "your knee" for "my knee" and keeps the visitor's articles), {name} {city} {work} {hobby} {likes} {goal} where a known fact stands. Rewrite whatever only fits this one line. The template must be true and natural for any other thing of that kind, singular or plural: test it in your head with three others. Avoid a verb that agrees with {about} ("{about} is"): use "So, {about}.", "{about}, of all things.", "What is the story with {about}?", "How did {about} come about?", "Not everyone gets to say that about {about}." and a hundred other shapes; do not copy these. When the line has no about, the template has no {about} and must fit any line with that act, tone and move. null if no good template can be made.

Vary the templates: no two in your answer begin with the same three words.

Output: one JSON object for each line, in the same order, nothing else (no tool, no file, no plan, no code):
{"id":"...","about":"..."|null,"kind":"...","reply":"...","template":"..."|null}
