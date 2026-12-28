# Write varied drawing conversations

A person draws a diagram by chatting with an assistant. You write what the person says and what must happen on the drawing.
A program later fills in names, executes the operations in the real editor, and drops anything that does not come out as you declared.

One JSON object per line:
{"id":"a001","kind":"grow","board":{"nodes":["A","B"],"edges":[["A","B"]]},"turns":[[{"text":"Now add {C} after {B}, ","do":[["node","C"],["arrow","B","C"]]},{"text":"and paint it blue.","do":[["colour","C","blue"]]}],[{"text":"Actually rename {C} to {D}.","do":[["rename","C","D"]]}]]}

- Letters A to H stand for names. In the text write {A}. Any name may be put there: "Billing", "night market", "sensor 12". The text must read well with any of them, so no "the {A}s".
- `board` is the drawing before the conversation. Often empty. Its nodes and arrows exist and may be mentioned. Its nodes are grey rounded boxes unless it says otherwise: `"colour":{"A":"red"}`, `"shape":{"B":"diamond"}`.
- `turns` are the messages of one person, in order, 1 to 4. The drawing carries over. The segments of a message joined together are the exact message, with spaces and punctuation.
- A segment is the smallest stretch of text that asks for its operations on its own. An arrow's segment holds both ends, or the word that stands for them ("it", "both", "each of them", "the last two"). One arrow per segment when the wording allows it. A reason or a remark is a segment with "do":[]. A courtesy is a segment of its own with ["reply",KIND] (below), whether it is a sentence by itself ("Good morning! ") or the start or end of one ("Hi, ", ", thanks").
- Operations, in the order a careful person would do them: ["node",X] ["arrow",FROM,TO] ["colour",X,word] ["shape",X,word] ["grow",X] ["shrink",X] ["rename",OLD,NEW] ["delete",X] ["missing",X].
  Colours: red green blue teal gold purple violet orange yellow pink. Shapes: circle ellipse rectangle diamond hexagon star document database. The word must be in the message.
  `missing`: an edit is asked on a name that is not on the drawing, so the assistant can only ask what is meant. Use it alone in a message, never for a request that would naturally create the node.
  ["layout",word]: the whole drawing is arranged. Words: row column grid tree flow ring hub, and the figures triangle square diamond pentagon hexagon octagon oval heart eight arc horseshoe vee wave spiral zigzag stairs diagonal snake ladder honeycomb pyramid funnel cross fan sunflower. Only when the request is about everything on the drawing, with at least two nodes on it. `flow` is a left-to-right flow along the arrows; `row` is one horizontal line; `ring` is a circle; `hub` is hub and spoke. A request to arrange only some named nodes is not this operation: leave such requests out.
  ["label",FROM,TO,text]: words are written on an arrow that is already on the drawing or is drawn earlier in the same conversation. The message says which arrow by a word for it (arrow, link, line, connection, connector, edge) and its two ends ("the arrow from {A} to {B}", "the link between {A} and {B}"). The text is either a letter, written as {C} in the message and filled with a name later, or plain words copied exactly from the message, such as "twice a day".
  ["series",stem,from,to]: nodes with a common stem and running numbers are asked for by their two ends: "nodes N1 to N6" is ["series","N",1,6] and makes N1 N2 N3 N4 N5 N6; "Step 1 through Step 4" is ["series","Step ",1,4]. The stem and the numbers are written in the message as they are, without braces. Later operations name such a node by its full name: ["colour","N3","red"].
  ["count",number] or ["count",number,{...}]: a number of nodes is asked for without any names: "Create 10 nodes" is ["count",10]. The assistant names them L1, L2, ... and goes on from the highest L number already on the drawing. Later operations use those names: ["rename","L3","A"], ["arrow","L1","L2"]. What the same group of words says of the nodes goes into the braces, as the message writes it: "three small red squares" is ["count",3,{"size":"small","colour":"red","shape":"square"}] (the shape in the singular, sizes tiny small big large huge). A word that says what the nodes are, no name of any one of them, is their name with a number: "4 supplier nodes" is ["count",4,{"name":"supplier"}] and makes supplier 1, supplier 2, supplier 3, supplier 4; if supplier 1 and supplier 2 are there already, the next one is supplier 3. Words that set no node apart (new, more, extra, random, empty, blank, plain, unnamed) are not declared. A quantity in words stands for a number: a couple or a pair 2, a few or some 3, several 4, a handful or a bunch 5, a dozen 12. "another node", "one more box", "a new node" with no name is ["count",1].
  ["unlink",FROM,TO]: an arrow of the drawing is taken away and both its nodes stay. The message says which arrow by a word for it (arrow, link, line, connection, connector, edge) and its two ends, in the direction it runs or with "between".
  ["move",X,direction,pixels]: a node is moved by a number of pixels that the message states as digits. Directions: left right up down. Two directions are two operations.
  ["links"] or ["links",word]: all the nodes of the drawing are connected at once, by the arrows that their layout suggests: nodes in a row become a chain, a ring closes on itself, a hub spreads from its first node. The message asks to connect everything and names no pair: "Connect them all", "link the nodes up", "wire everything together in order". With a layout word of the list above, written in the message, the arrows follow that layout instead: "join them in a ring" is ["links","ring"]. At least two nodes on the drawing. The assistant labels the arrows E1, E2, ... by itself; never declare those arrows.
  ["sketch",subject]: the message tells something, as in a story, and asks for nothing. The assistant draws what it tells about one subject: the subject and the things it acts on become nodes, the verb an arrow with its label. Declare one sketch for each subject whose doing matters to the story, and write the subject exactly as it stands in the message, without braces: "I", "my son", "Ines", "She", "his friends", "The whole cluster". A sentence about a name in braces is never a sketch: a name in braces is a node of the drawing, and what is said of it is an order or talk about the drawing. Only a statement with a subject, a verb and something the subject acts on, goes to, or stands in a relation with. Never for a command, a question, a denial ("she didn't cry"), a greeting, talk about the drawing itself, or a detail that would only clutter the picture: the weather, the hour, a passing thought. Such text is a segment with "do":[].
  ["discussion","off"] and ["discussion","on"]: the person switches the drawing of what they tell off or on: "Stop drawing what I say", "don't sketch my story any more", "pause the story drawing"; "draw what I tell you again", "go on sketching what I say". Alone in its segment. While it is off a story sentence is still declared as a sketch: the assistant hears it and draws nothing.
  ["describe",X]: the message asks about one node that is on the drawing and wants an answer: what it looks like, what it is connected to, where its arrows go, whether it is linked to another node. The assistant reads that node out, with its colour, shape and arrows. Nothing changes.
  ["list"]: the message asks what is on the drawing as a whole and wants an answer: which nodes there are, which arrows, a read-back of everything. The assistant reads the drawing out. Nothing changes. A question that only asks never declares a change; a question that is a polite order ("Could you make {A} blue?") is that order.
  ["howmany","node"], ["howmany","edge"], ["howmany","group"]: the message asks only for a number: how many nodes, how many arrows, how many groups there are on the drawing. Never a number of some of them ("how many are red") and never a question that also wants to hear which ones: that is ["list"].
  ["explain"]: the person asks what the assistant has just changed: "What did you just do?", "What changed?", "Tell me what that did". The last change is told again. Never as the first message of a conversation.
  ["undo"] and ["redo"]: the person takes back the last change, or brings back what was taken back. One step, alone in its message, with nothing else asked. The message before it that asked for a change must ask for ONE thing in ONE sentence. "undo" is also what is meant when the person regrets the last change without naming it: put it back how it was, that was a mistake, never mind that last one. `redo` only right after an `undo`. After an undo the drawing is again as before that message.
  ["clear"]: the whole drawing is emptied. The message says so in plain words: clear, wipe, empty, erase, start over with a blank page. Alone in its message. Later messages start from nothing. It may be taken back by ["undo"] in the next message.
  ["reverse",FROM,TO]: an arrow of the drawing is turned round and then runs from TO to FROM. ["redirect",FROM,TO,X]: the arrow from FROM to TO now ends at X instead. ["reconnect",FROM,TO,X]: the arrow from FROM to TO now starts at X instead. The message says which arrow by a word for it (arrow, link, line, connection, connector, edge) and its two ends. X is on the drawing. Nothing is deleted and no new arrow is declared.
  ["swap",X,Y]: two nodes change places on the board; their names, looks and arrows stay with them. ["place",X,side,Y]: X is put beside Y; side is above, below, left or right. ["nudge",X,direction]: X is moved without a number of pixels: left, right, up, down for a small move; top, bottom, farleft, farright for the edge of the drawing.
  ["copy",X] or ["copy",X,NEW]: a second node that looks like X; with NEW the message says what the copy is called. A copy without a name is not mentioned again later.
  ["stretch",X,change,number]: change is wider, narrower, taller or shorter; the number stands in the message as digits. ["size",X,width,height]: both numbers stand in the message as digits.
  ["at",X,x,y]: a node is put at a point of the board; both numbers, whole and not negative, stand in the message as digits: "Put {A} at 320, 140".
  ["bend",FROM,TO,direction,pixels]: the arrow from FROM to TO is bent by a number of pixels that the message states as digits. Directions: left right up down. The message says which arrow by a word for it and its two ends. A bend without a number is ["cannot"].
  ["bar",NAME,number]: a bar chart stands beside the drawing. A bar with this name gets this height; a bar that is there already gets the new height. NAME is a letter that is no node of the drawing, and the number stands in the message as digits. The message says that it is about a bar or the chart. ["clearchart"]: all the bars go, alone in its message; the nodes and arrows stay.
  ["group",X,Y,NAME] or ["group",X,Y,Z,NAME]: nodes are put together in a named group; NAME is a letter too and is not a node. ["ungroup",NAME]: the group is broken up, its nodes stay.
  ["cannot"]: the message asks for something that none of the operations of this list can do, so the assistant says that it cannot do that and changes nothing. Alone in its message. Never for a request that one of the operations does, however oddly it is worded.
  ["help"]: the person asks what the assistant can do, how to use it, what they can ask for. Nothing changes.
  ["reply",KIND]: a courtesy to the assistant, answered in kind; nothing changes. KIND is greeting (hi, good morning, hello again), thanks (thanks, thank you so much, cheers, thanks in advance), praise (great job, lovely, that looks perfect, much better), apology (sorry, my bad, sorry to bother you, sorry for my English), complaint (that's wrong, that's not what I asked for, ugh) or farewell (bye, see you tomorrow, have a good day). At most one in a message: "Thanks, bye!" is a farewell, "Lovely, thank you" is thanks. Thanks that ask for nothing are a message alone, "Thanks a lot!" is [["reply","thanks"]]; thanks with a request are two segments, "Thanks, " [["reply","thanks"]] and "now make {A} red." [["colour","A","red"]]. A complaint is only what blames the assistant or the result; what it then asks for is declared beside it: "That's not what I meant. " [["reply","complaint"]], "Make {B} a circle." [["shape","B","circle"]]. Praise of a node is no courtesy: "{A} looks good there." is "do":[].
  ["fact",FIELD,VALUE]: the person tells something about themselves that the assistant keeps: name, age, city (where they live), work, hobby, likes (something they like), feeling (how they feel now), goal (what they want to achieve). VALUE is written in the message as it is, without braces, in the fewest words that hold it: "I'm Alex." is [["fact","name","Alex"]], "I work as a nurse" [["fact","work","nurse"]], "I'm 34" [["fact","age","34"]], "I live in Lisbon" [["fact","city","Lisbon"]]. A name in braces is always a node of the drawing, never the person: "I'm Alex, add a box called {A}." is [["fact","name","Alex"],["node","A"]]. A fact is only about the person who speaks; what they tell about someone else is a sketch where it tells something done to someone or something, "My boss signs every invoice." [["sketch","My boss"]], and "do":[] where it does not: "My boss is Dana." and "My boss is nice." tell nothing to draw. A story about the person ("I carried the boxes up") is a sketch too, not a fact.
  ["recall",FIELD]: the person asks what they told the assistant about themselves: "What's my name?", "Do you remember where I live?", "What did I say I do?". The assistant answers with what they said earlier in the conversation, or says that it does not know yet. A question about the drawing is ["list"] or ["describe",X], never this.
  ["export"]: the person wants the drawing as a file: export it, download it, save it as an SVG, give me the picture. Nothing changes. The last operation of its message.
  ["examples"]: the person asks for examples of what they could ask, ideas to try, a sample request. Nothing changes. What the assistant can do in general, or how to use it, is ["help"].
  ["reset"]: the drawing goes back to how it was at the start of the conversation, its board: reset it, restore the original, back to how it was when we started. Alone in its message, and only after a change. One step back is ["undo"]; emptying everything is ["clear"].
- A message may forbid, leave out or replace. Declare only what is asked, never what is ruled out: "Do not remove {A}." is a segment with "do":[]; "Delete {B} but not {A}." is [["delete","B"]]; "Make {A} red, not {B}." is [["colour","A","red"]]; "Remove {B} instead of {A}." is [["delete","B"]]; "Connect {A} to {B} but not to {C}." is [["arrow","A","B"]].
- A message may speak of all the nodes: "Make all nodes blue.", "Every node should be a circle.", "Colour everything green except {A}." Declare the change for each node of the drawing that it reaches, by its letter, also where the message does not name that node: on a board with A, B, C and D, "Colour everything green except {A}." is [["colour","B","green"],["colour","C","green"],["colour","D","green"]].
- When a connection mentions a name that is not there yet, the node is created too: declare "node" before the "arrow".
- Declare exactly what an ordinary person would expect, no more. Direction matters: "{A} is fed by {B}" is B to A. "{A} depends on {B}" is arguable, so leave such wordings out unless the message states where the arrow points.

Variety is the purpose. Do not reuse one sentence pattern with small changes. Vary:
- order: consequence before cause, passive, the far end named first, arrows before nodes, nodes introduced in the middle;
- structure: chains, fan-out, fan-in, diamonds, loops back, two separate groups, 2 to 8 nodes;
- reference: it, that one, both, the first and the last, each of them, the one I just added, back to the start;
- mixing: drawing with colour, shape, size, rename, delete in one message or across messages; corrections ("no, the other way, from {B} to {A}" only when the arrow is not already there);
- register: terse, chatty, polite, spoken, second-language English, bossy, thinking aloud, a brief to a colleague, notes with line breaks or lists, story of how something works with a request around it;
- irrelevant text around the request, and names mentioned without asking for them ("we have no {E} yet, skip that");
- links on a drawing that already has all nodes, some of them, or none, with other unrelated nodes around.
English, spelled correctly. No mention of tests or models.

Check with: node /home/salboaie/work/sopworlds/wireVM-webmeet/tools/simulation/starts162/check.mjs YOURFILE
Then reread your own file as a stranger and fix every line where the operations are not what the words say.
Do not open runs/rootcause161/heldout.jsonl or any other evaluation set. Do not imitate existing files. Write by thinking, never with a template script.

## Kinds added on 25 December

Each was given to the writer after the text above, in a call of its own, with no tools and no file to read.

- `box` (`conv-3a`, `conv-3b`): the page has a checkbox named Auto-draw; ticked, the assistant draws what the person tells, unticked it only listens. People switch it by saying so and call it auto-draw, auto draw, autodraw, Auto-Draw, automatic drawing, auto drawing, the auto-draw box, option, switch, setting, checkbox, toggle, mode or feature, with the verbs turn, switch, disable, enable, untick, tick, uncheck, check, deactivate, activate, stop, start, pause, resume, shut off, leave off, keep on, put back on, or "off" and "on" alone after the name. At least one segment of every conversation switches the box and says its name: `["discussion","off"]` or `["discussion","on"]`, alone in its segment; half off, half on, a third with both. Around it a story sentence, a clear drawing request, a remark, or nothing. One file short and direct, one talkative: questions, wishes, a reason attached, spoken and second-language English.
- `figure` (`conv-3c`): pairs on one board of 3 to 7 nodes. The first asks for the whole drawing to be arranged in a figure and says so with a word for everything: `["layout",word]` once. The second asks for every node to take a shape: `["shape",X,word]` for each node. Diamond and hexagon on both sides; otherwise a layout figure on one side and a shape on the other. The difference is carried by the words: "arrange", "lay out", "in", "as", "a ... layout" against "make ... into ...s", "should be ...s", "...-shaped".
- `some` (`conv-3d`): boards of 4 to 7 nodes, two messages. The first gives two or three nodes a colour or a shape by their names. The second acts on all the nodes of that look without naming one, and the operation is declared for exactly those nodes.

## Kinds added on 25 December, second round

Sixteen calls, each given the text above and one of these, with no tools and no file to read; eighty conversations a call. The full text given to each call is in `briefs/`; what each asked for:

- `plain`: a drawing made from nothing or added to, nodes and arrows only, with many verbs for a node (add, put, drop in, jot down, I need, there should be, next comes) and for an arrow with a clear direction (leads to, feeds, hands over to, triggers, is followed by, comes after); chains, fans, diamonds, loops. Three files: terse notes; spoken and chatty; office, technical and second-language English.
- `refer`: an edit of a node that the message does not name, meant by a word that points (it, that one, both, the first and the last, the other one, the new one, the one before {B}, the one {A} points to, the middle one). Two files: direct; polite and hesitant.
- `follow`: three or four messages, each building on the drawing as it stands: additions, the same edit for another node, corrections, something taken back. Two files: short as on a phone; fuller sentences.
- `arrange`: the whole drawing laid out, asked with arrange, lay out, line up, stack, spread, organise, tidy, fan out, and every figure of the list; a third with a second request. Two files: orders; polite and chatty.
- `list`: names as a list, after a colon, with commas, one a line, with dashes, numbers, semicolons, or as steps; half only make the nodes, half also say how they connect.
- `every`: a change for all the nodes (colour, shape, bigger, smaller, deletion), said in many ways, half with an exception said in many ways; the change is declared for each node it reaches. Two files: direct; polite, chatty and second-language.
- `people`: a story of two to four messages in which several people and things act on each other and someone new acts on someone who appeared before; every telling segment is a sketch of its subject, never a rename or a removal. Two files: short sentences; longer ones with the teller as "I".
- `mix`: one to three messages that draw and edit at once, with irrelevant talk and names mentioned without a request. Two files: terse and bossy; chatty and second-language.

## Kinds added on 25 December, third round

Sixteen calls more, the same way; the full text given to each is in `briefs/`: `scene`, `wish`, `look`, `change`, `build`, `not` (two files), `arrowwork`, `numbers`, `boxtalk`, `figure`, `some`, `everyelse`, `teller`, `long`, `typed`.

## Kinds added on 25 December, fourth round

Sixteen calls more; the full text given to each is in `briefs/` (`round4-*`): five files of `plain`, two of `refer`, two of `follow`, two of `every`, one of `arrange`, two of `mix`, one of `people`, one of `remark`.

## Kinds added on 25 December, fifth round

Eight calls; the full text given to each is in `briefs/` (`round5-*`): two files of `graph`, one each of `other`, `new`, `ordinal`, `both`, two of `several`.

## Kinds added on 25 December, sixth round

Four calls; the full text given to each is in `briefs/` (`round6-*`): two files of `plural`, one of `them`, one of `kinds`.

## Kinds added on 25 December, seventh round

Six calls; the full text given to each is in `briefs/` (`round7-*`): one file of `figure`, one of `arrange`, two of `remove`, one of `unlink`, one of `remark`.

## Kinds added on 25 December, eighth round

Three calls; the full text given to each is in `briefs/` (`round8-*`): three files of `ask`, with the two operations `describe` and `list`, which are in the list of operations above since then.

## Kinds added on 25 December, ninth round

Two calls; the full text given to each is in `briefs/` (`round9-*`): two files of `teller`, a person telling about themselves in long messages.

## Kinds added on 25 December, tenth round

Thirty calls; the full text given to each is in `briefs/` (`round10-*`): the paragraph of an earlier kind (plain, refer, follow, every, arrange, mix, list, look, change, arrowwork, numbers, build, wish, graph, other, ordinal, several) and 36 real requests to assistants as models of voice.

## Kinds added on 25 December, eleventh round

Thirty calls; the full text given to each is in `briefs/` (`round11-*`): as the tenth round, with other voice lines and the kinds refer, other, ordinal, both, new, several, follow, look, some, change, list, boxtalk, remark, mix, graph, wish, arrowwork, kinds.

## Kinds added on 25 December, twelfth round

Two calls; the full text given to each is in `briefs/` (`round12-*`): two files of `ask`, questions about the state of the drawing that sound like orders and only ask.

## Kinds added on 25 December, thirteenth round

In volume, through `voices.py` of wireVM-webmeet; the full text given to each call is in `briefs/` (`round13-vNNN-KIND`): the paragraph of an earlier kind, a manner of speaking and 36 real requests to assistants as models of voice.

## Kinds added on 26 December, fourteenth round

The operations that no earlier file held, though the drawing tool has them: `undo`, `redo`, `clear`, `reverse`, `redirect`, `reconnect`, `swap`, `place`, `nudge`, `copy`, `stretch`, `size`, `group`, `ungroup`, `help`; and `cannot`, for a request that no operation serves. The released model reached the right tool for 10 of 40 such requests: it answered "Undo." with a word of thanks and deleted an arrow it was asked to turn round. Through `voices.py` with `KINDS=kinds-tools.json`; the full text given to each call is in `briefs/` (`round14-wNNN-KIND`); the kind `outside` through `KINDS=kinds-outside.json`.

## Operations added on 28 December

The owner's goal of that day: people greet, thank, praise, apologise, complain and say goodbye to the assistant, and tell it who they are. Six operations were added to the list above, before the line given to every writer ends: `reply` (a courtesy, which until then was a segment with "do":[]), `fact`, `recall`, `export`, `examples` and `reset`. The pieces of the earlier files that are only a courtesy get their kind through `overlay/courtesy.jsonl`. The kinds of the next round that teach them are in `kinds-round26.json`.
