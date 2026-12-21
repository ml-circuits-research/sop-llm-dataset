# A complete mixed interview

Source [live-002](../../batches/live-v2/live-002.json.gz), visitor `adaptive-data-014`. The dialogue below quotes the archived messages, including the short VM acknowledgments. The call and effect lines quote the archive. The visitor and assistant did not see these annotations as chat messages.

**Opening question**

Who tends to come to mind when you have a big choice to make?

## Turn 1

**Visitor**

Honestly? My aunt. She once rowed back across the bay in the rain because I'd left my sneakers on the dock. Wrapped them in her own sweater on the way home. So yeah, I'm asking myself what she'd do with this roll.

**VM response**

```text
What’s a decision about a product or service you’d make differently now?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.0.0 status=$status.answered
@profile.answer.1.0 profile.answer turn=1 question=$profile.question.0.0 status=$status.answered
@t2 tool.profile-ask action=$action.continue
```

## Turn 2

**Visitor**

I tossed the old screw-top waterproof canister Aunt Ruth kept with that camera. Thought it was junk, kept the flimsy plastic one instead. Now it's cracked and I've got otters riding on it. Could you add a node called Canister to the sketch?

**VM response**

```text
node Canister.
What can you express in one language that you find hard to say in another?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.1.1 status=$status.answered
@profile.answer.2.0 profile.answer turn=2 question=$profile.question.1.1 status=$status.answered
@t2 tool.draw-node name=$literal.Canister
@d2 draw.view object=$obj1 revision=$d1 label="Canister" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@t3 tool.profile-ask action=$action.continue
```

## Turn 3

**Visitor**

English is all I've got, honestly, and it's always been enough. Ruth's notebook from that summer just says "otters, low tide, don't wake them." I can't picture that sounding right any other way. Can you add a node called Ferry and connect Canister to Ferry?

**VM response**

```text
arrow.
What have you taught yourself lately that nobody required you to learn?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.2.1 status=$status.answered
@profile.answer.3.0 profile.answer turn=3 question=$profile.question.2.1 status=$status.answered
@t2 tool.profile-observe axis=$axis.languages score=$score.2 source=$source.3.u0.w8
@profile.observation.3.2 profile.observation turn=3 axis=$axis.languages score=$score.2 source=$source.3.u0.w8 basis=stated answer=$profile.answer.3.0
@source.3.u0.w8 profile.live-source turn=3 wire="u0.w8" syntax=$u0.w8
@u0.w8 syntax.clause form=declarative auxiliary="'s" modifier="always" verb="been" modifier="enough" subject=$u0.w7
@t3 tool.draw-node name=$literal.Ferry
@d2 draw.view object=$obj2 revision=$d1 label="Ferry" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@t4 tool.draw-arrow from=$obj1 to=$obj2
@d6 draw.view object=$obj3 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj1 to=$obj2
@t5 tool.profile-ask action=$action.continue
```

## Turn 4

**Visitor**

Hang on, I'll get to that one. First, can you add a node called Lab and connect Ferry to Lab? Two ferries, then the lab. I keep picturing the drop-off counter.

**VM response**

```text
arrow.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Lab
@d2 draw.view object=$obj4 revision=$d1 label="Lab" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@t2 tool.draw-arrow from=$obj2 to=$obj4
@d6 draw.view object=$obj5 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj2 to=$obj4
```

## Turn 5

**Visitor**

Okay, that one. Handling film blind. I wasted a dud roll practising inside a zipped jacket, arms up the sleeves, eyes shut, until I could rewind and re-can it by feel. Sixth try worked. If the cracked canister gives out mid-crossing, I'm not losing the otters.

**VM response**

```text
Which song, film or painting has become tied to a memory for you?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.3.3 status=$status.answered
@profile.answer.5.0 profile.answer turn=5 question=$profile.question.3.3 status=$status.answered
@t2 tool.profile-observe axis=$axis.learning score=$score.4 source=$source.5.u0.w8
@profile.observation.5.2 profile.observation turn=5 axis=$axis.learning score=$score.4 source=$source.5.u0.w8 basis=stated answer=$profile.answer.5.0
@source.5.u0.w8 profile.live-source turn=5 wire="u0.w8" syntax=$u0.w8
@u0.w8 syntax.clause form=nonfinite verb="practising"
@t3 tool.profile-ask action=$action.continue
```

## Turn 6

**Visitor**

Before I answer that, random thing. Ruth's notebook mentions 'two little ones' in the otter family, and I realised I don't even know the proper word. What's a baby otter actually called? I'd like to write it on the envelope for the lab.

**VM response**

```text
pup [hand-core 1]
```

**Recorded calls and effects**

```text
@t1 tool.knowledge-find query=$literal.otter source=$knowledge.general
@t2 tool.knowledge-get batch=$batch.t1 field=$kb.baby direction=$direction.value
@answer.t2 knowledge.answer by=$t2 text="pup [hand-core 1]" proof=$fact.t1.4
```

## Turn 7

**Visitor**

Debussy's La Mer. Ruth played that scratchy record every evening at the cottage, and one night lifted the needle mid-swell so we could hear the otters chirping under the dock. Now I can't hear it without going quiet. Can you add a node called Jacket and connect Jacket to Ferry?

**VM response**

```text
arrow.
What idea from another time or place still feels relevant to you?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.5.3 status=$status.answered
@profile.answer.7.0 profile.answer turn=7 question=$profile.question.5.3 status=$status.answered
@t2 tool.profile-infer axis=$axis.arts score=$score.4
@profile.observation.7.1 profile.observation turn=7 axis=$axis.arts score=$score.4 basis=inferred answer=$profile.answer.7.0
@t3 tool.draw-node name=$literal.Jacket
@d2 draw.view object=$obj6 revision=$d1 label="Jacket" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=960 y=0 width=156 height=86
@t4 tool.draw-arrow from=$obj6 to=$obj2
@d6 draw.view object=$obj7 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj6 to=$obj2
@t5 tool.profile-ask action=$action.continue
```

## Turn 8

**Visitor**

Oilskin. I read that island mail used to cross in oiled-cloth pouches, carried close so it'd survive a soaking. Two hundred years later, same problem: precious thing, open water. Ruth's old oilskin hat is still on the hook by her door. I think it's coming with me.

**VM response**

```text
What discovery made you want to understand how something works?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.7.2 status=$status.answered
@profile.answer.8.0 profile.answer turn=8 question=$profile.question.7.2 status=$status.answered
@t2 tool.profile-infer axis=$axis.humanities score=$score.4
@profile.observation.8.1 profile.observation turn=8 axis=$axis.humanities score=$score.4 basis=inferred answer=$profile.answer.8.0
@t3 tool.profile-ask action=$action.continue
```

## Turn 9

**Visitor**

I'll come back to that one. First, can you add a node called Oilskin and connect Oilskin to Ferry? Ruth's hat goes over the canister for both crossings.

**VM response**

```text
arrow.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Oilskin
@d2 draw.view object=$obj8 revision=$d1 label="Oilskin" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=1280 y=0 width=156 height=86
@t2 tool.draw-arrow from=$obj8 to=$obj2
@d6 draw.view object=$obj9 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj8 to=$obj2
```

## Turn 10

**Visitor**

Ruth's one-handed tide clock. I thought it was broken until I noticed she tapped it every morning before deciding whether to row. Started tapping it too. That's how I learned the tide slips about fifty minutes later each day.

**VM response**

```text
How do you decide what to believe when two people give you different accounts?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.8.2 status=$status.answered
@profile.answer.10.0 profile.answer turn=10 question=$profile.question.8.2 status=$status.answered
@t2 tool.profile-ask action=$action.continue
```

## Turn 11

**Visitor**

Mostly gut. The ferry office says Thursday's crossing is calm; Ruth's tide clock says I'd hit the ebb against the wind. I'm trusting the clock. Can you add a node called Tide and connect Tide to Ferry?

**VM response**

```text
arrow.
What’s something you read that stayed with you long after you put it down?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.10.1 status=$status.answered
@profile.answer.11.0 profile.answer turn=11 question=$profile.question.10.1 status=$status.answered
@t2 tool.profile-observe axis=$axis.reasoning score=$score.2 source=$source.11.u0.w2
@profile.observation.11.2 profile.observation turn=11 axis=$axis.reasoning score=$score.2 source=$source.11.u0.w2 basis=stated answer=$profile.answer.11.0
@source.11.u0.w2 profile.live-source turn=11 wire="u0.w2" syntax=$u0.w2
@u0.w2 syntax.nominal head="gut"
@t3 tool.draw-node name=$literal.Tide
@d2 draw.view object=$obj10 revision=$d1 label="Tide" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=1600 y=0 width=156 height=86
@t4 tool.draw-arrow from=$obj10 to=$obj2
@d6 draw.view object=$obj11 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj10 to=$obj2
@t5 tool.profile-ask action=$action.continue
```

## Turn 12

**Visitor**

Not a book, honestly. Books slide off me. It was a hand-painted board nailed to the old ferry ramp: 'Mind the swell, it remembers.' I read it every crossing as a kid, paint peeling a little more each summer. I'll be looking for it Thursday.

**VM response**

```text
Was there a documentary or interview you kept thinking about afterwards?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.11.3 status=$status.answered
@profile.answer.12.0 profile.answer turn=12 question=$profile.question.11.3 status=$status.answered
@t2 tool.profile-infer axis=$axis.reading score=$score.2
@profile.observation.12.1 profile.observation turn=12 axis=$axis.reading score=$score.2 basis=inferred answer=$profile.answer.12.0
@t3 tool.profile-ask action=$action.continue
```

## Turn 13

**Visitor**

An old wildlife documentary: a cameraman lying in Shetland kelp for nine days waiting on otters, keeping his film rolls in a thermos against salt and cold. Ruth's dented thermos is in the cottage cupboard. Can you add a node called Thermos and connect Thermos to Ferry?

**VM response**

```text
arrow.
What do you remember about a time you enjoyed pushing yourself physically?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.12.2 status=$status.answered
@profile.answer.13.0 profile.answer turn=13 question=$profile.question.12.2 status=$status.answered
@t2 tool.draw-node name=$literal.Thermos
@d2 draw.view object=$obj12 revision=$d1 label="Thermos" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=1920 y=0 width=156 height=86
@t3 tool.draw-arrow from=$obj12 to=$obj2
@d6 draw.view object=$obj13 revision=$d5 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj12 to=$obj2
@t4 tool.profile-ask action=$action.continue
```

## Turn 14

**Visitor**

Hold that thought, I'll get to it. The cracked canister's going inside Ruth's thermos, so can you connect Canister to Thermos? And make Canister red, since it's the weak link.

**VM response**

```text
set Canister.
```

**Recorded calls and effects**

```text
@t1 tool.draw-arrow from=$obj1 to=$obj12
@d2 draw.view object=$obj14 revision=$d1 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj1 to=$obj12
@t2 tool.draw-set target=$obj1 property=$p.colour value=$literal.red
@d6 draw.view object=$obj1 revision=$d5 label="Canister" colour="red" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
```

## Turn 15

**Visitor**

Rowing Ruth's dinghy out to the point against the ebb, every morning that last summer. Arms shaking by the rocks. But honestly the part I loved was after: oars shipped, lying flat on the warm boards, drifting home while she poured tea from that same dented thermos.

**VM response**

```text
What told you to keep going, or to let go, the last time something got hard?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.13.1 status=$status.answered
@profile.answer.15.0 profile.answer turn=15 question=$profile.question.13.1 status=$status.answered
@t2 tool.profile-ask action=$action.continue
```

## Turn 16

**Visitor**

Last week the rewind crank jammed halfway. I nearly gave up and left it for the lab, then pictured Ruth rowing back through rain for my sneakers. So I sat in the dark closet clicking it a notch at a time for an hour until it went slack. Can you connect Jacket to Canister?

**VM response**

```text
arrow.
When did you last have to choose between a safe option and an exciting one?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.15.1 status=$status.answered
@profile.answer.16.0 profile.answer turn=16 question=$profile.question.15.1 status=$status.answered
@t2 tool.profile-observe axis=$axis.persist score=$score.4 source=$source.16.u0.w29
@profile.observation.16.2 profile.observation turn=16 axis=$axis.persist score=$score.4 source=$source.16.u0.w29 basis=stated answer=$profile.answer.16.0
@source.16.u0.w29 profile.live-source turn=16 wire="u0.w29" syntax=$u0.w29
@u0.w29 syntax.nominal dependent="an" head="hour"
@t3 tool.draw-arrow from=$obj6 to=$obj1
@d2 draw.view object=$obj15 revision=$d1 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj6 to=$obj1
@t4 tool.profile-ask action=$action.continue
```
