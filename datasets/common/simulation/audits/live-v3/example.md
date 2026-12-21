# A discarded interview prefix

Source [brief-005](../../batches/live-v3/brief-005.json.gz), visitor `adaptive-data-093`. Messages below quote the archive. Each block of annotations includes the actual calls and selected output wires. The visitors saw the chat, without those annotations.

**Opening question**

When you last disagreed with someone you care about, what did you want them to understand?

## Turn 1

**Visitor**

```text
Can you add two boxes: Canopy first, then Gulls?
```

**VM response**

```text
node Gulls.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Canopy
@d2 draw.view object=$obj1 revision=$d1 label="Canopy" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Canopy." object=$obj1
@t2 tool.draw-node name=$literal.Gulls
@d6 draw.view object=$obj2 revision=$d5 label="Gulls" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@d8 draw.result by=$t2 revision=$d5 status=changed text="node Gulls." object=$obj2
```

## Turn 2

**Visitor**

```text
Could you make Gulls red? They're the real nuisance.
```

**VM response**

```text
set Gulls.
```

**Recorded calls and effects**

```text
@t1 tool.draw-set target=$obj2 property=$p.colour value=$literal.red
@d2 draw.view object=$obj2 revision=$d1 label="Gulls" colour="red" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="set Gulls." object=$obj2
```

## Turn 3

**Visitor**

```text
Rename the red one Lids, actually. Last row with my dad was over selling his old dinghy. I wanted him to see I'd fix it, not just moan.
```

**VM response**

```text
rename Lids.
What’s a small thing that makes you comfortable trusting someone?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.0.0 status=$status.answered
@profile.answer.3.0 profile.answer turn=3 question=$profile.question.0.0 status=$status.answered
@t2 tool.profile-infer axis=$axis.practical score=$score.4
@profile.observation.3.1 profile.observation turn=3 axis=$axis.practical score=$score.4 basis=inferred answer=$profile.answer.3.0
@t3 tool.profile-infer axis=$axis.agency score=$score.4
@profile.observation.3.2 profile.observation turn=3 axis=$axis.agency score=$score.4 basis=inferred answer=$profile.answer.3.0
@t4 tool.draw-rename target=$obj2 name=$literal.Lids
@d2 draw.view object=$obj2 revision=$d1 label="Lids" colour="red" size="medium" fill="" shape="rounded" style="solid" x=320 y=0 width=156 height=86
@d4 draw.result by=$t4 revision=$d1 status=changed text="rename Lids." object=$obj2
@t5 tool.profile-ask action=$action.continue
@profile.question.3.3 profile.question turn=3 axis=$axis.trust prompt="What’s a small thing that makes you comfortable trusting someone?"
```

## Turn 4

**Visitor**

```text
They follow through.
```

**VM response**

```text
What’s something you see differently now than you did a few years ago?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.3.3 status=$status.answered
@profile.answer.4.0 profile.answer turn=4 question=$profile.question.3.3 status=$status.answered
@t2 tool.profile-ask action=$action.continue
@profile.question.4.1 profile.question turn=4 axis=$axis.perspective prompt="What’s something you see differently now than you did a few years ago?"
```

## Turn 5

**Visitor**

```text
Add one more box called Lane, for the queue itself.
```

**VM response**

```text
node Lane.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Lane
@d2 draw.view object=$obj3 revision=$d1 label="Lane" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=640 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Lane." object=$obj3
```

## Turn 6

**Visitor**

```text
Honestly? The harbour. A few years back I was desperate to get away from here. I had a mate in Bristol, a sofa lined up, the lot. Then the week before I was meant to go, Dad's mooring line snapped in a gale, and I spent two days with him re-splicing rope in the shed, tar all under my nails, radio on the shipping forecast. I just never rang my mate back. Now I'm the one who notices when the tide's off or the gulls are bolder than usual. Didn't plan that.
```

**VM response**

```text
When did you last get someone excited about an idea that mattered to you?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.4.1 status=$status.answered
@profile.answer.6.0 profile.answer turn=6 question=$profile.question.4.1 status=$status.answered
@t2 tool.profile-infer axis=$axis.travel score=$score.2
@profile.observation.6.1 profile.observation turn=6 axis=$axis.travel score=$score.2 basis=inferred answer=$profile.answer.6.0
@t3 tool.profile-ask action=$action.continue
@profile.question.6.2 profile.question turn=6 axis=$axis.enterprise prompt="When did you last get someone excited about an idea that mattered to you?"
```

## Turn 7

**Visitor**

```text
Can you run an arrow from Canopy over to Lane?
```

**VM response**

```text
arrow.
```

**Recorded calls and effects**

```text
@t1 tool.draw-arrow from=$obj1 to=$obj3
@d2 draw.view object=$obj4 revision=$d1 label="" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=0 y=0 width=0 height=0 from=$obj1 to=$obj3
@d4 draw.result by=$t1 revision=$d1 status=changed text="arrow." object=$obj4
```

## Turn 8

**Visitor**

```text
Stick another box on there called Tickets, leave it floating.
```

**VM response**

```text
node Tickets.
```

**Recorded calls and effects**

```text
@t1 tool.draw-node name=$literal.Tickets
@d2 draw.view object=$obj5 revision=$d1 label="Tickets" colour="grey" size="medium" fill="" shape="rounded" style="solid" x=960 y=0 width=156 height=86
@d4 draw.result by=$t1 revision=$d1 status=changed text="node Tickets." object=$obj5
```

## Turn 9

**Visitor**

```text
Hm, I'll pass on that one, if that's alright.
```

**VM response**

```text
What kind of favor do friends tend to ask you for?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.6.2 status=$status.declined
@profile.answer.9.0 profile.answer turn=9 question=$profile.question.6.2 status=$status.declined
@t2 tool.profile-ask action=$action.continue
@profile.question.9.1 profile.question turn=9 axis=$axis.helping prompt="What kind of favor do friends tend to ask you for?"
```

## Turn 10

**Visitor**

```text
Fixing their outboards.
```

**VM response**

```text
What have you organized so well that other people now rely on it?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.9.1 status=$status.answered
@profile.answer.10.0 profile.answer turn=10 question=$profile.question.9.1 status=$status.answered
@t2 tool.profile-infer axis=$axis.practical score=$score.4
@profile.observation.10.1 profile.observation turn=10 axis=$axis.practical score=$score.4 basis=inferred answer=$profile.answer.10.0
@t3 tool.profile-ask action=$action.continue
@profile.question.10.2 profile.question turn=10 axis=$axis.systems prompt="What have you organized so well that other people now rely on it?"
```

## Turn 11

**Visitor**

```text
Bin that box on the far right, it's not doing anything. Organised? The slipway tide board. I chalk the times up every morning now, and the fishermen check it before the forecast.
```

**VM response**

```text
remove.
If you had an uninterrupted afternoon to make something of your own, what would it be?
```

**Recorded calls and effects**

```text
@t1 tool.profile-close question=$profile.question.10.2 status=$status.answered
@profile.answer.11.0 profile.answer turn=11 question=$profile.question.10.2 status=$status.answered
@t2 tool.draw-remove target=$obj5
@d2 draw.result by=$t2 revision=$d1 status=changed text="remove." removed="obj5"
@t3 tool.profile-ask action=$action.continue
@profile.question.11.1 profile.question turn=11 axis=$axis.creative prompt="If you had an uninterrupted afternoon to make something of your own, what would it be?"
```

**Discarded**

The next turn failed. See the failure entry in [the report](report.json).
