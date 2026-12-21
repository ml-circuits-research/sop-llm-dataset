// Offline English training pairs. Generate with node generate.mjs from any directory.
// A sampled scene and operations supply both the words and the annotations.
// No input text is parsed to infer actions. No runtime or evaluation data is read.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'

let seed = 812739
function index(length) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return Math.floor(seed * length / 4294967296)
}
const pick = list => list[index(list.length)]
const words = s => s.split(' ')
const choose = s => pick(s.split('|'))
const cap = s => s[0].toUpperCase() + s.slice(1)
const article = s => 'aeiou'.includes(s[0]) ? 'an ' + s : 'a ' + s
const quote = s => '"' + s + '"'
const display = s => index(6) ? s : quote(s)
const list = (...ns) => ns.length === 2 ? ns.join(' and ') :
  ns.slice(0,-1).join(', ') + pick([' and ', ', and ']) + ns.at(-1)
const actions = (text,...ops) => ({text,actions:ops})
function ask(phrase,...ops) {
  const options = [
    cap(phrase)+'.', cap(phrase)+'.', cap(phrase)+'.', cap(phrase)+'.', cap(phrase),
    'Please '+phrase+'.', 'Can you '+phrase+'?', 'Could you please '+phrase+'?',
    'Would you '+phrase+'?', cap(phrase)+', please.', 'I need you to '+phrase+'.',
    'Could we '+phrase+'?', 'Let’s '+phrase+'.', 'Can we '+phrase+' on the board?'
  ]
  return actions(pick(options),...ops)
}

const node = n => ['tool.draw-node',n]
const arrow = (a,b) => ['tool.draw-arrow',a,b]
const set = (n,field,value) => ['tool.draw-set',n,field,value]
const scale = (n,d) => ['tool.draw-scale',n,d]
const place = (a,side,b) => ['tool.draw-place',a,side,b]
const layout = preset => ['tool.draw-layout',preset]
const rename = (a,b) => ['tool.draw-rename',a,b]
const clear = () => ['tool.draw-clear']
const nodes = (...ns) => ns.map(node)
const chain = (...ns) => ns.slice(1).map((n,i)=>arrow(ns[i],n))
const flow = (...ns) => [...nodes(...ns),...chain(...ns)]

// Several domains supply loosely related endpoints. Invented and technical names
// supplement ordinary nouns to exercise copying across previously unseen names.
const scenes = [
  'Quarry|Crusher|Sieve|Conveyor|Hopper|Loading Bay|Weigh Scale|Stone Yard',
  'Audition|Callback|Casting|Rehearsal|Matinee|Curtain Call|Tour Bus|Cast Party',
  'Manuscripts|Indexing|Typesetting|Binding|Catalog|Mail Room|Book Fair|Order Desk',
  'Wool|Carding|Spinning|Loom|Cloth|Dye Vat|Tailor|Showroom',
  'Blueprint|Cutting|Lathe|Assembly|Polishing|Workbench|Final Fit|Showcase',
  'Campfire|Ravine|Lookout|Waterfall|Canyon|Cedar Bend|West Bluff|Lodge',
  'Sandbox|Linter|Builder|Verifier|Staging|Canary|Mirror Site|Release Notes',
  'Joystick|Input Buffer|Decoder|Simulator|Renderer|Headset|Replay|Scoreboard',
  'Surveyor|Laser|Receiver|Compass|Map Room|Border Post|Base Camp|Observer',
  'Depot|Loading Dock|Freight|Customs|Container|Railhead|Dockside|Outbound',
  'Quill|Stencil|Tracing|Inking|Eraser|Portfolio|Sketch Pad|Art Wall',
  'Scholarship|Nomination|Panel|Interviewers|Judging|Finalists|Award|Ceremony',
  'Hubcap|Chassis|Gearbox|Wheelbase|Axle|Motor|Battery|Test Track',
  'Fountain|Creek|Aqueduct|Channel|Reservoir|Farms|Drain|Estuary',
  'Flour|Dough|Filling|Crust|Oven|Cooling Rack|Packing|Pie Stand',
  'Turbine|Rotor|Generator|Relay|Inverter|Substation|Meter|House',
  'Polling|Counting|Tally|Council|Motion|Vote|Minutes|Bulletin',
  'Costume|Wig|Makeup|Backdrop|Spotlight|Microphone|Applause|Encore',
  'Orbit|Rocket|Payload|Satellite|Antenna|Telemetry|Ground Control|Dashboard',
  'Beacon|Buoy|Lighthouse|Foghorn|Marina|Lock|Slipway|Yacht Club',
  'Envelope|Mailbox|Postmark|Routing|Airmail|Carrier|Recipient|Reply',
  'Inquiry|Estimate|Contract|Deposit|Purchase|Invoice|Receipt|Accounts',
  'Balcony|Lift|Landing|Corridor|Kitchenette|Suite|Lounge|Terrace',
  'Songbook|Melody|Verse|Bridgework|Chorus|Harmony|Track|Album',
  'Stone|Bronze|Mould|Casting Pit|Glaze|Kiln Room|Exhibit|Cataloguing',
  'Laptop|Proxy|Processor|Cache|Journal|Disk Array|Replica|Recovery',
  'Orchid|Magnolia|Thistle|Dahlia|Maple|Lupine|Alder|Ash',
  'Kestrel|Jay|Wren|Robin|Rook|Swallow|Falcon|Heron',
  'Alto|Coda|Dorian|Nori|Maris|Selma|Vera|Pavel|Tariq|Yuki',
  'Calyx|Quorin|Bexa|Haldin|Juno|Vallis|Ostra|Nivara|Zepra|Orvex',
  'DNS|JSON|GPU|PDF|CSV|HTTP|API|SDK|LAN|UART|CPU|RAM',
  'A|B|C|D|E|F|G|H|J|K|M|N|P|Q|R|X|Y|Z'
].map(s=>s.split('|'))
const names = scenes.flat()
const qualifiers = 'Coastal|Central|Outer|Lower|Upper|Stone|Public|Main|Private|Regional|Old|Forward|Primary|Dry|Remote|Local|Annual|Backup|Delta|Copper|Steel|Harbor|River|Hidden|Spare|Early|Late|Rapid|Manual|Overnight|Daily|Weekly|Field|Incoming|Side|Twin'.split('|')
const nouns = 'Station|Path|Line|Outpost|Exchange|Counter|Cutoff|Ticket|Set|Office|Basin|Map|Cart|Screen|Team|Queue|Ramp|Fence|Book|Valve|Parcel|Room|Report|Card|Road|Point|Agent|Trip|Switch|Message|Call|Schedule|Survey|Draft|Consultation|Lane|Note|Test|Log|Dock|Level|Batch|Folder|Wall|Class|Signal|Board|Auditor|Bench|Cabin|Key|Stamp|Decision|Dispatch|Module|Service|Engine|Backup|Route|Edition|Hall|Bank|Program|Branch|Hatch|Docking Bay|Transfer Station|Parking Lot|Service Desk|Support Line|Power Supply|Storage Bin'.split('|')
const qualifiers2 = 'Cold Storage|Second Floor|Public Works|High Street|Iron Gate|West Hill|Dry Creek|River Bend|East End|New Town|Summer Camp|Granite Ridge|Ocean View'.split('|')
function phrase() {
  return pick(index(6) ? qualifiers : qualifiers2)+' '+pick(nouns)
}
function nameSet() {
  const domain = pick(scenes)
  const result = new Set()
  while (result.size<4) {
    const k = index(100)
    const next = k<52 ? pick(domain) : k<67 ? pick(names) : k<94 ? phrase() :
      pick(['Zone','Bay','Gate','Unit','Desk','Line','Tier','Stage','Node','Lot','Dock','Plan'])+' '+pick(['A','B','C','7','4','12','19','23'])
    if (![...result].some(s=>s.includes(next)||next.includes(s))) result.add(next)
  }
  return [...result]
}
const colours = words('black blue green red orange purple yellow white pink grey teal brown cyan magenta navy gold violet')
const shapes = words('rectangle square rounded star circle ellipse diamond triangle pentagon hexagon octagon parallelogram trapezoid chevron note document callout shield cross database cloud terminator')
const styles = words('dotted solid dashed')
const sizes = words('tiny small medium large huge')
const directions = {
  left:['left of','to the left of','just left of','on the left side of'],
  right:['right of','to the right of','just right of','on the right side of'],
  above:['above','directly above','just above','over'],
  below:['below','beneath','under','right below']
}
const presets = {
  row:['in one row','in a horizontal line','in a single row','side by side'],
  column:['in one column','in a vertical line','in a single column','one above another'],
  tree:['as a tree','in a branching tree','in a tree layout','in a hierarchy'],
  flow:['as a flowchart','in a flow layout','as a left to right flow','in a process flow'],
  grid:['in a grid','in a rectangular grid','as a grid','in rows and columns'],
  ring:['in a ring','around a circle','in a circular layout','in a loop'],
  hub:['around a central hub','as a hub and spokes','in a hub layout','as spokes around a hub']
}
const phrases = 'awaiting approval|rush|in transit|queued|completed|no|yes|rerouted|second chance|paper copy|final batch|on hold|sold out|slow route|manual check|boat only|trial run|after lunch|first pass|out of town|on foot|after hours|by hand|in progress|next week|approved|draft only|if needed|free entry|ticket required|bypass|via rail|late shift|toll road|members only|turn here|all clear|round two|all day|this way|closed today|local service|no charge|try again'.split('|')
function description(){
  const [a,b,c,d] = nameSet()
  const colour = pick(colours)
  const shape = pick(shapes)
  const hue = colour==='grey' ? pick(['grey','gray']) : colour
  const shapeWord = ({rounded:'rounded box',ellipse:choose('ellipse|oval'),circle:choose('circle|disk'),diamond:choose('diamond|rhombus')})[shape] || shape
  const direction = pick(Object.keys(directions))
  return {
    a,b,c,d, A:display(a), B:display(b), C:display(c), D:display(d),
    colour, hue, shape, shapeWord, style:pick(styles), size:pick(sizes), direction,
    relation:pick(directions[direction]), preset:pick(Object.keys(presets)), caption:pick(phrases)
  }
}

const rows = new Map()
function add(count,generate){
  const end = rows.size+count
  let attempts=0
  while(rows.size<end){
    assert(++attempts < 20*count,'Insufficient variation')
    const row=generate(description(),end-rows.size)
    if(rows.has(row.text)) assert.deepEqual(rows.get(row.text),row)
    else rows.set(row.text,row)
  }
}

// Existing endpoints are references. Creating a new workflow requires explicit
// node calls before its connections.
add(340,({a,A})=>ask(choose(`add ${A}|add a box for ${A}|draw a node called ${A}|create ${A}|put ${A} on the canvas|insert a node named ${A}|add a node for ${A}|draw ${A}|create a box labeled ${A}|add the ${A} node|put in a new box called ${A}|create a node with the name ${A}|put a box on the diagram for ${A}|give me a node called ${A}|add ${A} as a new node`),node(a)))

add(230,({a,b,c,d,A,B,C,D})=>{
  const qty = pick([2,2,3,3,4])
  const names = list(...[A,B,C,D].slice(0,qty))
  return ask(choose(`add ${names}|draw separate boxes for ${names}|put ${names} on the canvas|create nodes for ${names}|add nodes named ${names}|give ${names} a box each|make new nodes called ${names}|insert ${names} as separate nodes`),...nodes(...[a,b,c,d].slice(0,qty)))
})

add(410,({a,b,A,B})=>{
  const op = arrow(a,b)
  if(index(3))return ask(choose(`connect ${A} to ${B}|link ${A} to ${B}|draw an arrow from ${A} to ${B}|point ${A} toward ${B}|send ${A} to ${B}|draw a line from ${A} to ${B}|join ${A} to ${B}|run an arrow from ${A} into ${B}|add a link from ${A} to ${B}|give ${B} an incoming arrow from ${A}|add an arrow to ${B} from ${A}|make ${A} point to ${B}|route ${A} into ${B}`),op)
  return actions(choose(`${A} leads to ${B}.|${A} sends to ${B}.|${A} goes to ${B}.|${A} flows into ${B}.|${A} feeds ${B}.|${A} points to ${B}.|${B} receives from ${A}.|${A} passes the result to ${B}.|${A} sends its output to ${B}.|${A} should connect to ${B}.|${A} links to ${B}.|${A} sends data to ${B}.|${B} gets a link from ${A}.`),op)
})

add(320,({a,b,c,d,A,B,C,D})=>pick([
  ask(`connect ${A} to ${B} and then ${B} to ${C}`,...chain(a,b,c)),
  ask(`link ${A}, ${B} and ${C} in that order`,...chain(a,b,c)),
  ask(`join ${A} to ${B} and ${C} to ${D}`,arrow(a,b),arrow(c,d)),
  ask(`connect ${A} to both ${B} and ${C}`,arrow(a,b),arrow(a,c)),
  ask(`point both ${A} and ${B} at ${C}`,arrow(a,c),arrow(b,c)),
  ask(`connect ${A} to ${B} in both directions`,arrow(a,b),arrow(b,a)),
  ask(`link ${A} to ${B}, then to ${C} and back to ${A}`,...chain(a,b,c,a)),
  ask(`draw arrows from ${A} and ${B} into ${C}`,arrow(a,c),arrow(b,c)),
  ask(`add arrows from ${A} to ${B}, ${C} and ${D}`,arrow(a,b),arrow(a,c),arrow(a,d)),
  actions(`${A} leads to ${B}, which leads to ${C}.`,...chain(a,b,c)),
  actions(`${A} sends to ${B} and ${C}.`,arrow(a,b),arrow(a,c)),
  actions(`${A} and ${B} both feed ${C}.`,arrow(a,c),arrow(b,c)),
  actions(`${A} links to ${B}, then ${B} sends to ${C}.`,...chain(a,b,c)),
  actions(`${A} feeds ${B} and ${C}, and both feed ${D}.`,arrow(a,b),arrow(a,c),arrow(b,d),arrow(c,d))
]))

add(490,({a,b,c,A,B,C,preset},i)=>{
  const path=choose(`draw a new flow from ${A} to ${B} to ${C}|create a pipeline starting at ${A}, passing through ${B} and ending at ${C}|build a flow from ${A} through ${B} to ${C}|draw a new chain of ${A}, ${B} and ${C} in order|create a workflow with ${A} followed by ${B} and then ${C}|add ${A}, ${B} and ${C} and link them in order|make a new pipeline from ${A} via ${B} to ${C}|create three connected steps called ${A}, ${B} and ${C} in sequence`)
  switch(i%10){
    case 0: return ask(`clear the board and ${path}`,clear(),...flow(a,b,c))
    case 1: return ask(`${path} using the ${preset} layout`,...flow(a,b,c),layout(preset))
    case 2: return ask(`draw a new flow branching from ${A} to both ${B} and ${C}`,...nodes(a,b,c),arrow(a,b),arrow(a,c))
    case 3: return ask(`create a diagram where ${A} and ${B} both lead to ${C}`,...nodes(a,b,c),arrow(a,c),arrow(b,c))
    case 4: return ask(`create a cycle going from ${A} to ${B} to ${C} and back to ${A}`,...nodes(a,b,c),...chain(a,b,c,a))
    case 5: case 6: return ask(choose(`draw a new flow from ${A} to ${B}|create ${A} and ${B} and connect the first to the second|add ${A} and ${B}, then link them in that order|create a diagram where ${A} sends to ${B}|build a two step process from ${A} to ${B}`),...flow(a,b))
    default: return ask(path,...flow(a,b,c))
  }
})


// Visual edits on named objects, including named connections.
add(310,({a,b,A,B,hue,colour})=>{
  const paint = n=>set(n,'colour',colour)
  if(!index(5))return ask(choose(`make ${A} and ${B} ${hue}|color both ${A} and ${B} ${hue}|use ${hue} for ${A} and ${B}`),paint(a),paint(b))
  return ask(choose(`make ${A} ${hue}|turn ${A} ${hue}|paint ${A} ${hue}|set the color of ${A} to ${hue}|change ${A} to ${hue}|colour ${A} ${hue}|use ${hue} for ${A}|highlight ${A} in ${hue}|color the node ${A} ${hue}|make the ${A} arrow ${hue}|set ${A} to ${hue}|give ${A} a ${hue} outline`),paint(a))
})
add(290,({a,A,shape,shapeWord})=>{
  const desc = article(shapeWord)
  return ask(choose(`make ${A} ${desc}|change ${A} into ${desc}|turn ${A} into ${desc}|reshape ${A} as ${desc}|set the shape of ${A} to ${desc}|use ${desc} for ${A}|show ${A} as ${desc}|give ${A} the shape of ${desc}|switch ${A} to ${desc}|represent ${A} with ${desc}|change the ${A} node to ${desc}`),set(a,'shape',shape))
})
add(210,({a,A,shape,shapeWord,colour,hue})=>{
  const desc = article(hue+' '+shapeWord)
  const tint = set(a,'colour',colour), form = set(a,'shape',shape)
  if(index(3))return ask(choose(`make ${A} ${desc}|show ${A} as ${desc}|use ${desc} for ${A}|change ${A} into ${desc}|turn ${A} into ${desc}|give ${A} ${desc} shape`),form,tint)
  return ask(`color ${A} ${hue} and change it into ${article(shapeWord)}`,tint,form)
})
add(240,({a,A,shape,shapeWord,colour,hue},i)=>{
  const desc = article(shapeWord), form = set(a,'shape',shape), tint=set(a,'colour',colour)
  if(i%4===0)return ask(choose(`add ${article(hue+' node')} named ${A}|draw ${article(hue+' box')} for ${A}|create ${A} and color it ${hue}`),node(a),tint)
  if(i%4===1)return ask(choose(`draw ${desc} named ${A}|add ${desc} labeled ${A}|create ${desc} called ${A}|insert ${desc} with the name ${A}`),node(a),form)
  const whole=article(hue+' '+shapeWord)
  return ask(choose(`add ${whole} called ${A}|create ${whole} named ${A}|draw ${whole} labeled ${A}|put ${whole} on the canvas for ${A}|insert ${whole} with the name ${A}`),node(a),form,tint)
})
add(170,({a,A,hue,colour})=>ask(choose(`set the background of ${A} to ${hue}|give ${A} ${article(hue+' background')}|fill ${A} with ${hue}|use ${hue} as the fill for ${A}|change the background color of ${A} to ${hue}|make the inside of ${A} ${hue}|set ${A} to have ${article(hue+' fill')}`),set(a,'background',colour)))
add(130,({a,A,size})=>ask(choose(`make ${A} ${size}|set the size of ${A} to ${size}|use the ${size} size for ${A}|switch ${A} to ${size} size|resize ${A} to ${size}`),set(a,'size',size)))
add(130,({a,A,style})=>ask(choose(`make the arrow named ${A} ${style}|give ${A} a ${style} line|change the ${A} arrow to ${style}|make ${A} ${style}|set the line style of ${A} to ${style}|use a ${style} line for ${A}|make the link called ${A} ${style}`),set(a,'style',style)))
add(180,({a,A,caption})=>{
  const t=index(4)?quote(caption):caption
  return ask(choose(`label ${A} as ${t}|set the label of ${A} to ${t}|put the label ${t} on ${A}|write ${t} on the arrow named ${A}|label the link called ${A} with ${t}|change the label on ${A} to ${t}|set the text on ${A} to ${t}|label the ${A} arrow ${t}`),set(a,'label',caption))
})
add(270,({a,A},i)=>i%2?
  ask(choose(`make ${A} bigger|enlarge ${A}|make ${A} a little larger|increase the size of ${A}|scale ${A} up|grow ${A}|make the ${A} node larger|bump up the size of ${A}`),scale(a,'grow')):
  ask(choose(`make ${A} smaller|shrink ${A}|scale ${A} down|decrease the size of ${A}|reduce the size of ${A}|make the ${A} node smaller|bring the size of ${A} down a bit`),scale(a,'shrink')))

add(230,({a,b,A,B,direction,relation})=>ask(choose(`place ${A} ${relation} ${B}|position ${A} ${relation} ${B}|move ${A} ${relation} ${B}|put ${A} ${relation} ${B}|shift ${A} ${relation} ${B}|set ${A} ${relation} ${B}|move the ${A} node ${relation} ${B}`),place(a,direction,b)))
add(260,({a,b,A,B,direction,relation},i)=>{
  const move=place(a,direction,b), link=arrow(a,b), back=arrow(b,a)
  switch(i%7){
    case 0:return ask(`move ${A} ${relation} ${B} and connect ${A} to ${B}`,move,link)
    case 1:return ask(`place ${A} ${relation} ${B} and point it at ${B}`,move,link)
    case 2:return ask(`link ${B} to ${A} and move ${A} ${relation} ${B}`,back,move)
    case 3:return ask(`put ${A} ${relation} ${B} with an arrow from ${B} to ${A}`,move,back)
    case 4:return ask(`add a new node called ${A} ${relation} ${B} and link it to ${B}`,node(a),move,link)
    case 5:return ask(`draw a new box for ${A} ${relation} ${B}`,node(a),move)
    case 6:return ask(`connect ${A} to ${B} and put ${A} ${relation} ${B}`,link,move)
  }
})
add(230,({a,b,A,B})=>ask(choose(`rename ${A} to ${B}|give ${A} the new name ${B}|change the name of ${A} to ${B}|call ${A} ${B} from now on|rename the node ${A} as ${B}|use ${B} as the new name for ${A}|switch the name from ${A} to ${B}|rename ${A} as ${B}`),rename(a,b)))
add(210,({preset})=>{
  const description=pick(presets[preset])
  const op=layout(preset)
  if(!index(5))return actions(choose(`Layout ${preset}.|${cap(preset)} layout, please.|I want a ${preset} layout.`),op)
  return ask(choose(`arrange everything ${description}|lay out the diagram ${description}|put the nodes ${description}|organize the boxes ${description}|show the whole board ${description}|switch to the ${preset} layout|use a ${preset} layout|set the layout to ${preset}|arrange the nodes ${description}`),op)
})
const history = {
  clear:'clear the board|erase all the nodes and arrows|remove everything from the drawing|clear this diagram|wipe the canvas|start with an empty canvas|empty the drawing|clear everything|clear',
  undo:'undo|undo my last change|take back the last edit|reverse the last action|go back one step|undo that|undo the previous edit|undo my last move|undo the last change to the diagram',
  redo:'redo|redo the last change|put back what I just undid|redo that|restore the action I just undid|redo the previous edit|reapply the last change|redo my last move|go forward one step',
  help:'show the diagram help|help me with the drawing tools|show me what I can draw|list the drawing commands|show me the diagram controls|tell me how to use this board|open drawing help|show me how to edit the diagram|help me draw'
}
add(180,(_,i)=>{
  const tool=Object.keys(history)[i%4]
  const operation=['tool.draw-'+tool]
  if(i>176)return actions(cap(tool)+'.',operation)
  return ask(choose(history[tool]),operation)
})
add(170,({a,b,A,B,colour,hue,shape,shapeWord,direction,relation,preset},i)=>{
  const tint=set(a,'colour',colour), form=set(a,'shape',shape)
  switch(i%9){
    case 0:return ask(`make ${A} ${hue} and bigger`,tint,scale(a,'grow'))
    case 1:return ask(`shrink ${A} and turn it ${hue}`,scale(a,'shrink'),tint)
    case 2:return ask(`rename ${A} to ${B} and make it ${hue}`,rename(a,b),set(b,'colour',colour))
    case 3:return ask(`add ${article(hue+' '+shapeWord)} called ${A} ${relation} ${B} and connect it to ${B}`,node(a),form,tint,place(a,direction,b),arrow(a,b))
    case 4:return ask(`clear the diagram and create a flow from ${A} to ${B} using a ${preset} layout`,clear(),...flow(a,b),layout(preset))
    case 5:return ask(`connect ${A} to ${B} and color ${A} ${hue}`,arrow(a,b),tint)
    case 6:return ask(`create ${A} and ${B}, connect them in both directions and make ${A} ${hue}`,...nodes(a,b),arrow(a,b),arrow(b,a),tint)
    case 7:return ask(`put ${A} ${relation} ${B} and make ${A} ${article(shapeWord)}`,place(a,direction,b),form)
    case 8:return ask(`draw a flow from ${A} to ${B} and show ${A} as ${article(hue+' '+shapeWord)}`,...flow(a,b),form,tint)
  }
})


// Check the serialized action contract, including literal spans and enum values.
const literal = Symbol('verbatim argument')
const fields = {shape:shapes,colour:colours,background:colours,size:sizes,style:styles,label:literal}
const contract = {
  'tool.draw-node':[literal],
  'tool.draw-arrow':[literal,literal],
  'tool.draw-scale':[literal,['grow','shrink']],
  'tool.draw-place':[literal,Object.keys(directions),literal],
  'tool.draw-layout':[Object.keys(presets)],
  'tool.draw-rename':[literal,literal],
  'tool.draw-clear':[], 'tool.draw-undo':[], 'tool.draw-redo':[], 'tool.draw-help':[]
}
const training=[...rows.values()]
assert.equal(training.length,5000)
const tools={},lengths={},properties={}
let multiword=0
for (const {text,actions} of training) {
  assert(text.trim()===text && !text.includes('\n'))
  assert(actions.length>=1 && actions.length<=6)
  lengths[actions.length]=(lengths[actions.length]||0)+1
  const source=' '+text.split(/[\s,.?!"]+/).join(' ')+' '
  let longName=false
  for (const [tool,...args] of actions) {
    tools[tool]=(tools[tool]||0)+1
    const spec = tool==='tool.draw-set' ? [literal,Object.keys(fields),fields[args[1]]] : contract[tool]
    if(tool==='tool.draw-set')properties[args[1]]=(properties[args[1]]||0)+1
    assert.equal(args.length,spec.length)
    for(const [i,kind] of spec.entries()){
      const arg=args[i]
      if(kind===literal){
        assert(source.includes(' '+arg+' ') && text.includes(arg),text+' missing '+arg)
        if(arg.includes(' ') && !(tool==='tool.draw-set' && i===2))longName=true
      }else assert(kind.includes(arg),tool+' invalid '+arg)
    }
  }
  if(longName)multiword++
}
for(let i=training.length-1;i>0;i--){
  const j=index(i+1)
  const old=training[i]
  training[i]=training[j]
  training[j]=old
}
writeFileSync(new URL('train.jsonl',import.meta.url),training.map(row=>JSON.stringify(row)).join('\n')+'\n')
console.log(JSON.stringify({sentences:training.length,multiword,lengths,tools,properties},null,2))
