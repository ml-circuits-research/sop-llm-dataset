# Write varied drawing conversations

A person draws a diagram by chatting with an assistant. You write what the person says and what must happen on the drawing.
A program later fills in names, executes the operations in the real editor, and drops anything that does not come out as you declared.

One JSON object per line:
{"id":"a001","kind":"grow","board":{"nodes":["A","B"],"edges":[["A","B"]]},"turns":[[{"text":"Now add {C} after {B}, ","do":[["node","C"],["arrow","B","C"]]},{"text":"and paint it blue.","do":[["colour","C","blue"]]}],[{"text":"Actually rename {C} to {D}.","do":[["rename","C","D"]]}]]}

- Letters A to H stand for names. In the text write {A}. Any name may be put there: "Billing", "night market", "sensor 12". The text must read well with any of them, so no "the {A}s".
- `board` is the drawing before the conversation. Often empty. Its nodes and arrows exist and may be mentioned.
- `turns` are the messages of one person, in order, 1 to 4. The drawing carries over. The segments of a message joined together are the exact message, with spaces and punctuation.
- A segment is the smallest stretch of text that asks for its operations on its own. An arrow's segment holds both ends, or the word that stands for them ("it", "both", "each of them", "the last two"). One arrow per segment when the wording allows it. A greeting, a reason or a remark is a segment with "do":[].
- Operations, in the order a careful person would do them: ["node",X] ["arrow",FROM,TO] ["colour",X,word] ["shape",X,word] ["grow",X] ["shrink",X] ["rename",OLD,NEW] ["delete",X] ["missing",X].
  Colours: red green blue teal gold purple violet orange yellow pink. Shapes: circle ellipse rectangle diamond hexagon star document database. The word must be in the message.
  `missing`: an edit is asked on a name that is not on the drawing, so the assistant can only ask what is meant. Use it alone in a message, never for a request that would naturally create the node.
  ["layout",word]: the whole drawing is arranged. Words: row column grid tree flow ring hub, and the figures triangle square diamond pentagon hexagon octagon oval heart eight arc horseshoe vee wave spiral zigzag stairs diagonal snake ladder honeycomb pyramid funnel cross fan sunflower. Only when the request is about everything on the drawing, with at least two nodes on it. `flow` is a left-to-right flow along the arrows; `row` is one horizontal line; `ring` is a circle; `hub` is hub and spoke. A request to arrange only some named nodes is not this operation: leave such requests out.
  ["label",FROM,TO,text]: words are written on an arrow that is already on the drawing or is drawn earlier in the same conversation. The message says which arrow by a word for it (arrow, link, line, connection, connector, edge) and its two ends ("the arrow from {A} to {B}", "the link between {A} and {B}"). The text is either a letter, written as {C} in the message and filled with a name later, or plain words copied exactly from the message, such as "twice a day".
  ["series",stem,from,to]: nodes with a common stem and running numbers are asked for by their two ends: "nodes N1 to N6" is ["series","N",1,6] and makes N1 N2 N3 N4 N5 N6; "Step 1 through Step 4" is ["series","Step ",1,4]. The stem and the numbers are written in the message as they are, without braces. Later operations name such a node by its full name: ["colour","N3","red"].
  ["count",number]: a number of nodes is asked for without any names: "Create 10 nodes" is ["count",10]. The assistant names them L1, L2, ... and goes on from the highest L number already on the drawing. Later operations use those names: ["rename","L3","A"], ["arrow","L1","L2"].
  ["unlink",FROM,TO]: an arrow of the drawing is taken away and both its nodes stay. The message says which arrow by a word for it (arrow, link, line, connection, connector, edge) and its two ends, in the direction it runs or with "between".
  ["move",X,direction,pixels]: a node is moved by a number of pixels that the message states as digits. Directions: left right up down. Two directions are two operations.
  ["links"] or ["links",word]: all the nodes of the drawing are connected at once, by the arrows that their layout suggests: nodes in a row become a chain, a ring closes on itself, a hub spreads from its first node. The message asks to connect everything and names no pair: "Connect them all", "link the nodes up", "wire everything together in order". With a layout word of the list above, written in the message, the arrows follow that layout instead: "join them in a ring" is ["links","ring"]. At least two nodes on the drawing. The assistant labels the arrows E1, E2, ... by itself; never declare those arrows.
  ["sketch",subject]: the message tells something, as in a story, and asks for nothing. The assistant draws what it tells about one subject: the subject and the things it acts on become nodes, the verb an arrow with its label. Declare one sketch for each subject whose doing matters to the story, and write the subject exactly as it stands in the message, without braces: "I", "my son", "Ines", "She", "his friends", "The whole cluster". A sentence about a name in braces is never a sketch: a name in braces is a node of the drawing, and what is said of it is an order or talk about the drawing. Only a statement with a subject, a verb and something the subject acts on, goes to, or stands in a relation with. Never for a command, a question, a denial ("she didn't cry"), a greeting, talk about the drawing itself, or a detail that would only clutter the picture: the weather, the hour, a passing thought. Such text is a segment with "do":[].
  ["discussion","off"] and ["discussion","on"]: the person switches the drawing of what they tell off or on: "Stop drawing what I say", "don't sketch my story any more", "pause the story drawing"; "draw what I tell you again", "go on sketching what I say". Alone in its segment. While it is off a story sentence is still declared as a sketch: the assistant hears it and draws nothing.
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
