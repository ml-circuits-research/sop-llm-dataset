# A complete mixed interview

Source [brief-001](../../batches/live-v4/brief-001.json.gz), visitor `adaptive-data-005`. Messages below quote the archive. Each block of annotations includes the actual calls and selected output wires. The visitors saw the chat, without those annotations.

**Opening question**

How do you decide what to believe when two people give you different accounts?

## Turn 1

**Visitor**

```text
Can you draw two spots for me? First Lyon, then Turin.
```

**VM response**

```text
node Turin.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Lyon
@d2 draw.view object=$obj1 revision=$d1 label="Lyon" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Lyon." object=$obj1
@t2 tool.draw-node name=$literal.Turin
@d6 draw.view object=$obj2 revision=$d5 label="Turin" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@d8 draw.result by=$t2 revision=$d5 status=changed text="node Turin." object=$obj2
```

## Turn 2

**Visitor**

```text
Now an arrow from Lyon to Turin, please.
```

**VM response**

```text
arrow.
```

**Recorded calls and effects**

```text
@t1 tool.draw-arrow from=$obj1 to=$obj2
@d2 draw.view object=$obj3 revision=$d1 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj1 to=$obj2
@d4 draw.result by=$t1 revision=$d1 status=changed text="arrow." object=$obj3
```

## Turn 3

**Visitor**

```text
Honestly? I go with my gut first, then check. Last spring in Grenoble two of the riggers told me different stories about why a par can dropped during the trapeze act. Marco swore the safety cable was never clipped, Jens said it snapped. Both were shouting, both scared. I didn't pick a side out loud. After the show I climbed up with a torch and found the cable still hanging there, clip closed, frayed right at the crimp. Jens was right. I wrote it in the log anyway, with both versions, and Marco didn't talk to me for two towns.
```

**VM response**

```text
How far ahead were you looking when you made that choice?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.0.0 status=$status.answered
@profile.answer.3.0 profile.answer turn=3 question=$profile.question.0.0 status=$status.answered
@t2 tool.profile-ask action=$action.continue
@profile.question.3.1 profile.question turn=3 axis=$axis.horizon prompt="How far ahead were you looking when you made that choice?"
```

## Turn 4

**Visitor**

```text
Actually, can you rename the left spot to Home?
```

**VM response**

```text
rename Home.
```

**Recorded calls and effects**

```text
@t1 tool.draw-rename target=$obj1 name=$literal.Home
@d2 draw.view object=$obj1 revision=$d1 label="Home" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="rename Home." object=$obj1
```

## Turn 5

**Visitor**

```text
Whoever rigs next.
```

**VM response**

```text
What do you remember about the first time someone paid for something you offered?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.3.1 status=$status.answered
@profile.answer.5.0 profile.answer turn=5 question=$profile.question.3.1 status=$status.answered
@t2 tool.profile-ask action=$action.continue
@profile.question.5.1 profile.question turn=5 axis=$axis.sales prompt="What do you remember about the first time someone paid for something you offered?"
```

## Turn 6

**Visitor**

```text
Hang on, I'll come back to that one. Quick thing first: the tour swings up into Belgium later this summer. What's the capital there? My brother will want his pin in the right spot.
```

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

## Turn 7

**Visitor**

```text
Right, back to your question. First paid thing: I wired fairy lights for a neighbour's garden party, age fifteen. Twenty euros. Kept it folded in a drawer for months.
```

**VM response**

```text
How did the first people outside your circle hear about your work?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.5.1 status=$status.answered
@profile.answer.7.0 profile.answer turn=7 question=$profile.question.5.1 status=$status.answered
@t2 tool.profile-observe axis=$axis.sales score=$score.4 source=$source.7.u0.w4
@profile.observation.7.2 profile.observation turn=7 axis=$axis.sales score=$score.4 source=$source.7.u0.w4 basis=stated answer=$profile.answer.7.0
@source.7.u0.w4 profile.live-source turn=7 wire="u0.w4" syntax=$u0.w4
@u0.w4 syntax.nominal dependent="First" dependent="paid" head="thing"
@t3 tool.profile-ask action=$action.resume
@profile.question.7.3 profile.question turn=7 axis=$axis.marketing prompt="How did the first people outside your circle hear about your work?"
```

## Turn 8

**Visitor**

```text
Before I answer that, add a spot for Brussels, please.
```

**VM response**

```text
node Brussels.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Brussels
@d2 draw.view object=$obj4 revision=$d1 label="Brussels" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Brussels." object=$obj4
```

## Turn 9

**Visitor**

```text
Can we skip that one? Different topic, please.
```

**VM response**

```text
What question sent you down a rabbit hole recently?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.7.3 status=$status.declined
@profile.answer.9.0 profile.answer turn=9 question=$profile.question.7.3 status=$status.declined
@t2 tool.profile-ask action=$action.switch
@profile.question.9.1 profile.question turn=9 axis=$axis.inquiry prompt="What question sent you down a rabbit hole recently?"
```

## Turn 10

**Visitor**

```text
Make Turin green, would you? Rabbit hole lately: why our blue gels burn out faster than the reds. Two nights reading filter spec sheets in my bunk instead of sleeping.
```

**VM response**

```text
set Turin.
What did working with someone new teach you about choosing a team?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.9.1 status=$status.answered
@profile.answer.10.0 profile.answer turn=10 question=$profile.question.9.1 status=$status.answered
@t2 tool.draw-set target=$obj2 property=$p.colour value=$literal.green
@d2 draw.view object=$obj2 revision=$d1 label="Turin" colour="green" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@d4 draw.result by=$t2 revision=$d1 status=changed text="set Turin." object=$obj2
@t3 tool.profile-ask action=$action.continue
@profile.question.10.1 profile.question turn=10 axis=$axis.people prompt="What did working with someone new teach you about choosing a team?"
```

## Turn 11

**Visitor**

```text
Actually, take off that loose spot on the far right.
```

**VM response**

```text
remove.
```

**Recorded calls and effects**

```text
@t1 tool.draw-remove target=$obj4
@d2 draw.result by=$t1 revision=$d1 status=changed text="remove." removed="obj4"
```

## Turn 12

**Visitor**

```text
New person this season was Ilse, came on in Lyon to run the second follow-spot. First week she kept asking what felt like obvious questions, which cue, which gel, is that hot or dead, and I'll admit it got on my nerves. Then in Turin the board crashed mid-act and she was the only one of us who'd already written the cue numbers down on tape by her spot. She just carried on by hand. So what I took from it: I'd rather work next to someone who says 'I don't know, show me' than someone who nods along. If I ever got to pick a crew, that's what I'd watch for. Not the confident ones. Oh, and about the fairy lights thing earlier. Don't read too much into it. I didn't go out and win that job, the neighbour asked my mum and then pressed the twenty on me after. I never pitched it or named a price. It was a favour that happened to get paid, so I wouldn't count it as me finding customers.
```

**VM response**

```text
What used to work on a small scale and broke as things grew?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.10.1 status=$status.answered
@profile.answer.12.0 profile.answer turn=12 question=$profile.question.10.1 status=$status.answered
@t2 tool.profile-retract observation=$profile.observation.7.2
@profile.retraction.12.1 profile.retraction turn=12 observation=$profile.observation.7.2
@t3 tool.profile-ask action=$action.continue
@profile.question.12.2 profile.question turn=12 axis=$axis.operations prompt="What used to work on a small scale and broke as things grew?"
```
