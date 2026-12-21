# A complete mixed interview

Source [live-001](../../batches/live-v1/live-001.json.gz), visitor `adaptive-data-005`. The dialogue below quotes the archived messages, including the short VM acknowledgments. The call and effect lines quote the archive. The visitor and assistant did not see these annotations as chat messages.

**Opening question**

How do you decide what to believe when two people give you different accounts?

## Turn 1

**Visitor**

Honestly? I go with my gut, then check. Last week the ringmaster swore we'd play Lyon next, but the rigger said Grenoble. Something felt off about Lyon, so I asked the truck driver which diesel stops he'd planned. Grenoble. Can you add a Grenoble node? Tomas's next postcard is coming from there.

**VM response**

```text
node Grenoble.
How far ahead were you looking when you made that choice?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.0.0 status=$status.answered
@profile.answer.1.0 profile.answer turn=1 question=$profile.question.0.0 status=$status.answered
@t2 tool.draw-node name=$literal.Grenoble
@d2 draw.view object=$obj1 revision=$d1 label="Grenoble" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@t3 tool.profile-ask action=$action.continue
```

## Turn 2

**Visitor**

Further than Grenoble, honestly. If it's Grenoble, the route probably bends over the Alps toward Turin after, not up the Rhône. I wanted Tomas's map right for the whole season. He pushes those pins in hard, and the holes don't come out.

**VM response**

```text
What do you remember about the first time someone paid for something you offered?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.1.1 status=$status.answered
@profile.answer.2.0 profile.answer turn=2 question=$profile.question.1.1 status=$status.answered
@t2 tool.profile-ask action=$action.continue
```

## Turn 3

**Visitor**

Hang on, let me finish the map before I think about that one. Add a Turin node and connect Grenoble to Turin? Tomas should see the line crossing the Alps before the postcard even arrives.

**VM response**

```text
arrow.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Turin
@d2 draw.view object=$obj2 revision=$d1 label="Turin" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@t2 tool.draw-arrow from=$obj1 to=$obj2
@d6 draw.view object=$obj3 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj1 to=$obj2
```

## Turn 4

**Visitor**

Avignon, my second week. Leftover glow sticks from the finale, and I walked the queue selling them at two euros. A girl's dad bought six. I sold out before the doors opened and kept wishing I'd brought more. Add an Avignon node and connect Avignon to Grenoble? That's where the line really starts.

**VM response**

```text
arrow.
What question sent you down a rabbit hole recently?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.2.1 status=$status.answered
@profile.answer.4.0 profile.answer turn=4 question=$profile.question.2.1 status=$status.answered
@t2 tool.draw-node name=$literal.Avignon
@d2 draw.view object=$obj4 revision=$d1 label="Avignon" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@t3 tool.draw-arrow from=$obj4 to=$obj1
@d6 draw.view object=$obj5 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj4 to=$obj1
@t4 tool.profile-ask action=$action.continue
```

## Turn 5

**Visitor**

Funny you ask. Tomas texted me last night asking which city in Belgium is the capital, because he wants a big pin ready in case we tour there. I realised I wasn't sure. What's the capital of Belgium?

**VM response**

```text
Brussels [natural-earth 5.1.2]
```

**Recorded calls and effects**

```text
@t1 tool.knowledge-find query=$literal.Belgium source=$knowledge.places
@t2 tool.knowledge-get batch=$batch.t1 field=$kb.capital direction=$direction.out
@answer.t2 knowledge.answer by=$t2 text="Brussels [natural-earth 5.1.2]" proof=$fact.t1.2
```

## Turn 6

**Visitor**

Brussels, thanks. Tomas's text was just the start, though. I wanted to know if any circus actually winters in Belgium, and ended up reading old route sheets in the canteen until 2 a.m. Turns out Bouglione used to set up near the Brussels canal. Missed my lamp check by ten minutes.

**VM response**

```text
When you last disagreed with someone you care about, what did you want them to understand?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.4.1 status=$status.answered
@profile.answer.6.0 profile.answer turn=6 question=$profile.question.4.1 status=$status.answered
@t2 tool.profile-ask action=$action.continue
```

## Turn 7

**Visitor**

Marta, the rigger, wanted every Turin cue in English. I wanted us both learning the local crew's Italian words, 'su', 'giù', 'ferma', because they know that venue's grid better than we do. They're not in our way. Can you colour Turin green? Tomas should know that's a team stop.

**VM response**

```text
set Turin.
What have you taught yourself lately that nobody required you to learn?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.6.1 status=$status.answered
@profile.answer.7.0 profile.answer turn=7 question=$profile.question.6.1 status=$status.answered
@t2 tool.profile-observe axis=$axis.languages score=$score.4 source=$source.7.u0.w15
@profile.observation.7.2 profile.observation turn=7 axis=$axis.languages score=$score.4 source=$source.7.u0.w15 basis=stated answer=$profile.answer.7.0
@source.7.u0.w15 profile.live-source turn=7 wire="u0.w15" syntax=$u0.w15
@u0.w15 syntax.nominal dependent="Italian" head="words"
@t3 tool.draw-set target=$obj2 property=$p.colour value=$literal.green
@d2 draw.view object=$obj2 revision=$d1 label="Turin" colour="green" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@t4 tool.profile-ask action=$action.continue
```

## Turn 8

**Visitor**

Give me a sec on that one, I'm thinking. First, can you colour Grenoble blue? That's where Tomas's next postcard comes from, so he'll know which pin to grab when it lands.

**VM response**

```text
set Grenoble.
```

**Recorded calls and effects**

```text
@t1 tool.draw-set target=$obj1 property=$p.colour value=$literal.blue
@d2 draw.view object=$obj1 revision=$d1 label="Grenoble" colour="blue" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
```

## Turn 9

**Visitor**

Soldering DMX connectors. Nobody asked; the crew chief just bins broken cables. But I'd fixed Tomas's old radio years ago, so I borrowed an iron in Avignon and rewired three. Two worked first go. The third flickers green, so I'm redoing it in Grenoble.

**VM response**

```text
What discovery made you want to understand how something works?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.7.3 status=$status.answered
@profile.answer.9.0 profile.answer turn=9 question=$profile.question.7.3 status=$status.answered
@t2 tool.profile-ask action=$action.continue
```

## Turn 10

**Visitor**

Avignon again, actually. During a focus call, a red and a green beam overlapped on the floor and made yellow. Paint never does that. I spent the night reading about cone cells and additive mixing. Can you colour Avignon red? Tomas can know that's where the light thing started.

**VM response**

```text
set Avignon.
Was there a documentary or interview you kept thinking about afterwards?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.9.1 status=$status.answered
@profile.answer.10.0 profile.answer turn=10 question=$profile.question.9.1 status=$status.answered
@t2 tool.profile-observe axis=$axis.science score=$score.4 source=$source.10.u0.w19
@profile.observation.10.2 profile.observation turn=10 axis=$axis.science score=$score.4 source=$source.10.u0.w19 basis=stated answer=$profile.answer.10.0
@source.10.u0.w19 profile.live-source turn=10 wire="u0.w19" syntax=$u0.w19
@u0.w19 syntax.nominal dependent="cone" head="cells"
@t3 tool.draw-set target=$obj4 property=$p.colour value=$literal.red
@d2 draw.view object=$obj4 revision=$d1 label="Avignon" colour="red" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@t4 tool.profile-ask action=$action.continue
```
