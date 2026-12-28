# smallTalk: contract of the first version (28 December 2026)

smallTalk is a second small policy with the architecture and the code of textVSA (words in, one vector for each call out) and its own weights and menu. textVSA draws; smallTalk talks. English only. It never writes free text: it chooses, and the program puts the reply together from written pieces.

When it runs: `dialog-reply` calls it once for a message, after the drawing part has ended. It sees the words of the message and these wires, never the drawing:
- which facts about the visitor are known (field and value) and which are not;
- the topic of the talk so far, the last question that the assistant asked, the last act and move of the assistant;
- whether the drawing part changed, answered or refused something for this message (`did=changed|answered|refused|nothing`);
- how many messages of talk have passed since the last drawing request.

Its menu, in this order, and it stops after `dialog-say`:
1. `tool.frame-set subject=party.user field=field.X value=$literal`: a fact that the visitor told about themselves (exists; fields name, age, city, work, hobby, likes, feeling, goal).
2. `tool.profile-infer axis=axis.X score=score.N`: a trait of the profile that the words support (exists).
3. `tool.draw-sketch subject=$literal`: draws the main idea of what was told (exists). Only where did=nothing: otherwise the program takes it out of the menu, so nothing strange is drawn beside a request.
4. `tool.dialog-say act=act.A topic=topic.T tone=tone.O move=move.M field=field.X`: chooses the reply (new). `field` only with move.ask.

As a vector: TIP ⊙ tool.dialog-say + ACT ⊙ act.sympathy + TOPIC ⊙ topic.deadline + TONE ⊙ tone.stressed + MOVE ⊙ move.offer

- act (what the assistant's reaction does, 14 to 18 values): greeting, farewell, thanks, praise, apology, complaint (the six exist), and such as good-news, sympathy, encouragement, agreement, surprise, humour, about-assistant, no-answer, plain.
- topic: 40 to 60 everyday subjects (work, deadline, family, food, weather, travel, pets, music, health, money ...) and `other`.
- tone of the visitor, 5 or 6 values.
- move (what comes after the reaction, 7 to 9 values): ask (one missing fact), more (an open question about the topic), comment (no question), recall (uses a known fact), offer (offers to draw what was told), close, none.

The program `talk` (deterministic, no word lists on the visitor's text) composes: [reaction by act and tone] + [line by topic, optional] + [move]. At most two sentences and one question; one short clause when did=changed. Conditions stand on the pieces as data, and the program checks them: a fact already known is not asked; a piece is not said twice in a conversation; a known fact is used at most once in four replies; after three replies of talk in a row a move `offer` is preferred among the pieces allowed; topics health, money, grief and harm have fixed warm lines with no advice. If the chosen piece is not allowed, the nearest allowed one is taken and the receipt says so.

Not published before the owner agrees. Its replies are judged blind against the replies of today on the same unseen messages.
