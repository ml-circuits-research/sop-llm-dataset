# A complete visitor-initiated dialogue

Source [open-story-001](../../batches/live-v5/open-story-001.json.gz), visitor `story-001`. The visitor went first. Messages and selected effect wires below come from the archive.

## Turn 1

**Visitor**

```text
So my little brother called me out last night, sort of. I rang home from the box outside the fairground after we'd struck the rig, coins going in every minute, and he told me very seriously that the postcards are arriving in the wrong order. The one from the lakeside town turned up two days after the one I sent from the next stop, so on his map I'm apparently zigzagging back and forth across the border like I've lost my mind. He's nine. He takes the string between the pins very seriously.

The thing is, I don't totally know the order either. I know it by load-ins. Which ground was mud, which tent had the pole that sang in the wind, where my partner and I nearly dropped a lamp off the side tower. Ask me what country we were in on a given Tuesday and I have to think about it.

I'd picked that last card on my afternoon off, too. Borrowed a bike from the woman who sells tickets, rode out past the station, and found a shop sign painted with a fish wearing a hat. I asked the old man in the doorway what the street used to be called, in about six words of his language and a lot of pointing, and he wrote it on the back of my hand. I copied it onto the card for my brother. It was probably the best hour of the week and it's sitting on his map in the wrong place.

Anyway, I want to make him something he can actually work from. Not me telling him where everything goes, more like enough that he can figure it out himself when the cards show up out of order. I've got a pile of cardboard and gel offcuts in my bunk that's been waiting for a real job.
```

**VM response**

```text
Which accomplishment would still matter to you if nobody knew about it?
```

**Calls and effects**

```text
@t1 tool.profile-infer axis=$axis.open score=$score.4
@profile.observation.1.0 profile.observation turn=1 axis=$axis.open score=$score.4 basis=inferred
@t2 tool.profile-infer axis=$axis.practical score=$score.4
@profile.observation.1.1 profile.observation turn=1 axis=$axis.practical score=$score.4 basis=inferred
@t3 tool.profile-infer axis=$axis.creative score=$score.4
@profile.observation.1.2 profile.observation turn=1 axis=$axis.creative score=$score.4 basis=inferred
@t4 tool.profile-infer axis=$axis.travel score=$score.4
@profile.observation.1.3 profile.observation turn=1 axis=$axis.travel score=$score.4 basis=inferred
@t5 tool.profile-infer axis=$axis.care score=$score.4
@profile.observation.1.4 profile.observation turn=1 axis=$axis.care score=$score.4 basis=inferred
@t6 tool.profile-ask action=$action.continue
@profile.question.1.5 profile.question turn=1 axis=$axis.achievement prompt="Which accomplishment would still matter to you if nobody knew about it?"
```

## Turn 2

**Visitor**

```text
Can you put down two boxes: Postcards, then Stops?
```

**VM response**

```text
node Stops.
```

**Calls and effects**

```text
@t1 tool.draw-node name=$literal.Postcards
@d2 draw.view object=$obj1 revision=$d1 label="Postcards" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Postcards." object=$obj1
@t2 tool.draw-node name=$literal.Stops
@d6 draw.view object=$obj2 revision=$d5 label="Stops" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@d8 draw.result by=$t2 revision=$d5 status=changed text="node Stops." object=$obj2
```

## Turn 3

**Visitor**

```text
Now draw an arrow from Postcards to Stops, please.
```

**VM response**

```text
arrow.
```

**Calls and effects**

```text
@t1 tool.draw-arrow from=$obj1 to=$obj2
@d2 draw.view object=$obj3 revision=$d1 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj1 to=$obj2
@d4 draw.result by=$t1 revision=$d1 status=changed text="arrow." object=$obj3
```

## Turn 4

**Visitor**

```text
Honestly? A night maybe three towns back. Rain all afternoon, and right before the clown's slow walk the generator hiccupped and my partner's lamp just died. The electrician was already calling the next cue, no time to tell anyone. So I grabbed a torn bit of biscuit box off my pile, still had the crumbs on it, and held it in front of my lamp so the clown's shadow stretched and walked across the canvas on its own. Nobody in the seats knew it was a rescue. Electrician said 'fine' afterwards and went for his tea. I've still got the cardboard.
```

**VM response**

```text
Which part of your life would you want to stay the same through a big change?
```

**Calls and effects**

```text
@t1 tool.profile-close question=$profile.question.1.5 status=$status.answered
@profile.answer.4.0 profile.answer turn=4 question=$profile.question.1.5 status=$status.answered
@t2 tool.profile-infer axis=$axis.adaptive score=$score.4
@profile.observation.4.1 profile.observation turn=4 axis=$axis.adaptive score=$score.4 basis=inferred answer=$profile.answer.4.0
@t3 tool.profile-observe axis=$axis.resource score=$score.4 source=$source.4.u0.w75
@profile.observation.4.3 profile.observation turn=4 axis=$axis.resource score=$score.4 source=$source.4.u0.w75 basis=stated answer=$profile.answer.4.0
@source.4.u0.w75 profile.live-source turn=4 wire="u0.w75" syntax=$u0.w75
@u0.w75 syntax.nominal dependent="the" head="cardboard"
@t4 tool.profile-infer axis=$axis.creative score=$score.4
@profile.observation.4.4 profile.observation turn=4 axis=$axis.creative score=$score.4 basis=inferred answer=$profile.answer.4.0
@t5 tool.profile-infer axis=$axis.achievement score=$score.4
@profile.observation.4.5 profile.observation turn=4 axis=$axis.achievement score=$score.4 basis=inferred answer=$profile.answer.4.0
@t6 tool.profile-ask action=$action.continue
@profile.question.4.6 profile.question turn=4 axis=$axis.security prompt="Which part of your life would you want to stay the same through a big change?"
```

## Turn 5

**Visitor**

```text
Actually, can you rename the leftmost box to Arrivals?
```

**VM response**

```text
rename Arrivals.
```

**Calls and effects**

```text
@t1 tool.draw-rename target=$obj1 name=$literal.Arrivals
@d2 draw.view object=$obj1 revision=$d1 label="Arrivals" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="rename Arrivals." object=$obj1
```

## Turn 6

**Visitor**

```text
The bike afternoons.
```

**VM response**

```text
What question sent you down a rabbit hole recently?
```

**Calls and effects**

```text
@t1 tool.profile-close question=$profile.question.4.6 status=$status.answered
@profile.answer.6.0 profile.answer turn=6 question=$profile.question.4.6 status=$status.answered
@t2 tool.profile-infer axis=$axis.movement score=$score.4
@profile.observation.6.1 profile.observation turn=6 axis=$axis.movement score=$score.4 basis=inferred answer=$profile.answer.6.0
@t3 tool.profile-ask action=$action.continue
@profile.question.6.2 profile.question turn=6 axis=$axis.inquiry prompt="What question sent you down a rabbit hole recently?"
```

## Turn 7

**Visitor**

```text
Before I answer that, quick one. We cross into Belgium next week, and I'll need the capital spelled right on his map. What is it, actually? I've only ever heard it shouted over a tannoy.
```

**VM response**

```text
Brussels [natural-earth 5.1.2]
```

**Calls and effects**

```text
@t1 tool.knowledge-find query=$literal.Belgium source=$knowledge.places
@t2 tool.knowledge-get batch=$batch.t1 field=$kb.capital direction=$direction.out
@answer.t2 knowledge.answer by=$t2 text="Brussels [natural-earth 5.1.2]" proof=$fact.t1.2
```

## Turn 8

**Visitor**

```text
Right, Brussels, got it. Back to your question: the old street names. One guy wrote 'Fishmarket Lane' on my hand and now I keep wondering what every street used to be.
```

**VM response**

```text
What kind of favor do friends tend to ask you for?
```

**Calls and effects**

```text
@t1 tool.profile-close question=$profile.question.6.2 status=$status.answered
@profile.answer.8.0 profile.answer turn=8 question=$profile.question.6.2 status=$status.answered
@t2 tool.profile-ask action=$action.resume
@profile.question.8.1 profile.question turn=8 axis=$axis.helping prompt="What kind of favor do friends tend to ask you for?"
```

## Turn 9

**Visitor**

```text
Can you add a box called Borders? Leave it loose for now.
```

**VM response**

```text
node Borders.
```

**Calls and effects**

```text
@t1 tool.draw-node name=$literal.Borders
@d2 draw.view object=$obj4 revision=$d1 label="Borders" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Borders." object=$obj4
```

## Turn 10

**Visitor**

```text
Eh, skip that one? Let's talk about something else.
```

**VM response**

```text
How do you decide what to believe when two people give you different accounts?
```

**Calls and effects**

```text
@t1 tool.profile-close question=$profile.question.8.1 status=$status.declined
@profile.answer.10.0 profile.answer turn=10 question=$profile.question.8.1 status=$status.declined
@t2 tool.profile-ask action=$action.switch
@profile.question.10.1 profile.question turn=10 axis=$axis.reasoning prompt="How do you decide what to believe when two people give you different accounts?"
```

## Turn 11

**Visitor**

```text
I trust whoever was up the tower with the lamp, not whoever heard about it at tea. Postmarks beat my memory, honestly. Can you make Borders blue?
```

**VM response**

```text
set Borders.
What have you organized so well that other people now rely on it?
```

**Calls and effects**

```text
@t1 tool.profile-close question=$profile.question.10.1 status=$status.answered
@profile.answer.11.0 profile.answer turn=11 question=$profile.question.10.1 status=$status.answered
@t2 tool.draw-set target=$obj4 property=$p.colour value=$literal.blue
@d2 draw.view object=$obj4 revision=$d1 label="Borders" colour="blue" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@d4 draw.result by=$t2 revision=$d1 status=changed text="set Borders." object=$obj4
@t3 tool.profile-ask action=$action.continue
@profile.question.11.1 profile.question turn=11 axis=$axis.systems prompt="What have you organized so well that other people now rely on it?"
```

## Turn 12

**Visitor**

```text
Actually, take out that loose box on the far right.
```

**VM response**

```text
remove.
```

**Calls and effects**

```text
@t1 tool.draw-remove target=$obj4
@d2 draw.result by=$t1 revision=$d1 status=changed text="remove." removed="obj4"
```

## Turn 13

**Visitor**

```text
Organized? Not much, if I'm honest. My bunk is a heap of half-cut gel and cardboard I keep promising to sort tomorrow. The closest thing is the tape marks my partner and I put on the side tower, little coloured bits for where each lamp sits, so whoever climbs first in a new town doesn't have to guess. The riggers started using them too, which I didn't expect. Oh, and about that biscuit-box night, I don't want it taken as me chasing some big hard thing. I wasn't aiming for anything. The lamp died and that cardboard was the nearest thing in reach. It was a scramble that happened to work, so I'd rather you didn't read ambition into it.
```

**VM response**

```text
What’s the smallest thing you ever built to see whether an idea was worth pursuing?
```

**Calls and effects**

```text
@t1 tool.profile-close question=$profile.question.11.1 status=$status.answered
@profile.answer.13.0 profile.answer turn=13 question=$profile.question.11.1 status=$status.answered
@t2 tool.profile-retract observation=$profile.observation.4.5
@profile.retraction.13.1 profile.retraction turn=13 observation=$profile.observation.4.5
@t3 tool.profile-observe axis=$axis.team score=$score.4 source=$source.13.u0.w24
@profile.observation.13.3 profile.observation turn=13 axis=$axis.team score=$score.4 source=$source.13.u0.w24 basis=stated answer=$profile.answer.13.0
@source.13.u0.w24 profile.live-source turn=13 wire="u0.w24" syntax=$u0.w24
@u0.w24 syntax.nominal dependent="my" head="partner"
@t4 tool.profile-infer axis=$axis.order score=$score.2
@profile.observation.13.4 profile.observation turn=13 axis=$axis.order score=$score.2 basis=inferred answer=$profile.answer.13.0
@t5 tool.profile-observe axis=$axis.resource score=$score.4 source=$source.13.u0.w13
@profile.observation.13.6 profile.observation turn=13 axis=$axis.resource score=$score.4 source=$source.13.u0.w13 basis=stated answer=$profile.answer.13.0
@source.13.u0.w13 profile.live-source turn=13 wire="u0.w13" syntax=$u0.w13
@u0.w13 syntax.nominal head="cardboard"
@t6 tool.profile-ask action=$action.continue
@profile.question.13.7 profile.question turn=13 axis=$axis.experiment prompt="What’s the smallest thing you ever built to see whether an idea was worth pursuing?"
```
