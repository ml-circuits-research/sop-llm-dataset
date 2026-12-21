// Training data only. Run "node links.mjs" to regenerate links.jsonl.
// Choose a meaning first, then realize it as a single sentence. No sentence
// is parsed to recover its target, and the generator is not an inference tool.
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

let seed=639215
function random(n){
  seed^=seed<<13
  seed^=seed>>>17
  seed^=seed<<5
  return (seed>>>0)%n
}
const one=items=>items[random(items.length)]
const words=text=>text.split(' ')
function shuffle(items){
  const out=items.slice()
  for(let i=out.length-1;i>0;i--){
    const j=random(i+1),v=out[j]
    out[j]=out[i]
    out[i]=v
  }
  return out
}
function cycle(items){
  let bag=[]
  return ()=>{
    if(!bag.length)bag=shuffle(items)
    return bag.pop()
  }
}

// Related names and captions give the copied arguments a plausible context.
// Names are intentionally short enough to fit the two-word copy vocabulary.
const settings=[
  ['Furnace|Fabrication|Polisher|Sheet Mill|Work Cell|Spare Parts|Quality Lab|Assembly Hall','new batch|polished|metal|rough cut|scrap|tolerance|batch one|rework'],
  ['Lighthouse|Breakwater|Jetty|Harbour Office|Fishing Pier|Anchor Point|Marina|Landing Stage','low tide|outbound|fog|daylight|high tide|fishing boats|radio check|mooring'],
  ['Composer|Vocalist|Headphones|Control Room|Solo Track|Tape Deck|Sampler|Rhythm Track','solo|full take|verse|alternate mix|clean audio|chorus|recording|take two'],
  ['Capsule|Landing Pad|Base Module|Orbit|Telescope|Ground Crew|Launch Control|Flight Deck','signal|dock|landing|orbital data|coordinates|return flight|launch window|test signal'],
  ['Parcel Desk|Freight|Sorting Bay|Depot West|Loading Dock|Van Pool|Trailer|Receiving','outgoing|priority mail|signed|contents|next day|oversize|dispatch note|returns'],
  ['Loom|Textile Shed|Finishing|Pattern Shop|Spinning Room|Thread Store|Tailor|Cutting Room','fine wool|dyed|cotton|sleeves|mending|pattern|selvage|woven cloth'],
  ['Ravine|Granite Peak|Old Barn|Aspen Grove|Cascade|Creek Bend|Footbridge|Canyon','footpath|uphill|high water|scenic route|return hike|steep grade|summer|trail closed'],
  ['Front Desk|Key Cabinet|Guest Room|Concierge|Luggage Room|Night Clerk|Lobby Desk|Cafe Terrace','room ready|key card|wake call|luggage|late arrival|deposit|request|extension'],
  ['Studio East|Ceramic Lab|Tool Rack|Glaze Room|Clay Store|Wheel Room|Showroom|Packing Bench','fragile|glaze|bisque|glazed pieces|rush job|new pieces|slip|dry clay'],
  ['Archive Room|Reading Hall|Index Cards|Rare Books|Catalog|Binder|Storage Loft|Lending Desk','on loan|reserve|request slip|available|book list|signed copy|overdue|reference only'],
  ['Main Mast|Uplink|Signal Room|Repeater|Siren|Console|Booster|Test Rig','audio feed|standby|test tone|signal lost|burst|power|low gain|feedback'],
  ['Host|Sound Booth|Guest Mic|Track Editor|Podcast Feed|Show Notes|Sponsor|Listeners','credits|voice track|intro|edit request|rough mix|episode|comments|outro'],
  ['Scoreboard|Referee|Officials|Game Clock|Timekeeper|Coach|Home Bench|Away Bench','foul|time out|score|last minute|substitution|restart|whistle|overtime'],
  ['Clerk|Finance Team|Purchasing|Client Portal|Billing Desk|Receipts|Warehouse Office|Finance Lead','pending|paid|approval|receipt|new request|on hold|refund|copy'],
  ['Cove|Salt Marsh|Beach Hut|North Cliff|Headland|Boardwalk|Dunes|Estuary Walk','public path|accessible|bus route|detour|nesting area|rock pools|main route|sand track'],
  ['Cache|Request Queue|Job Runner|Notifier|Event Store|Report Engine|Data Hub|Reader App','new event|retry|job done|status|cache miss|success|report|error'],
  ['Choreographer|Floor Manager|Bandstand|Dancers|Light Deck|Sound Desk|Stage Left|Stage Right','music cue|curtain call|entrance|blackout|final bow|spotlight|encore|countdown'],
  ['Admissions|Tutors|Registrar|Office Hours|Classroom East|Study Group|Course Page|Student Desk','questions|enrolled|room change|feedback|attendance|class notes|sign up|schedule'],
  ['Millstream|Reservoir|Valve House|South Channel|Orchard Pond|Canal Lock|Holding Basin|Drain','overflow|open|closed|gravity|irrigation|rainfall|water level|supply'],
  ['Portraits|Photographer|Art Desk|Thumbnail|Print Shop|Publisher|Client View|Image Library','retouched|proof copy|cropped|full size|new print|contact sheet|negative|selected']
].map(([names,captions])=>({names:names.split('|'),captions:captions.split('|')}))
const context=cycle(settings)
const caps=words('none arrow open vee circle square diamond bar')
const colours=words('black blue green red orange purple yellow white pink grey teal brown cyan magenta navy gold violet')
const styles=words('solid dotted dashed')
const shapes=words('rectangle square star circle ellipse diamond triangle pentagon hexagon octagon note document shield database cloud')
const directions=['0','90','180','270','auto']
const sideNames={'0':'right','90':'bottom','180':'left','270':'top',auto:'auto'}
const compass={'0':'east','90':'south','180':'west','270':'north'}
const nouns=words('arrow line connector link edge connection')
const nextCap=cycle(caps),nextSide=cycle(directions),nextColour=cycle(colours),nextStyle=cycle(styles)
const nextLabelForm=cycle(['"','“','', '"','"',''])
const article=s=>(/^[aeiou]/i.test(s)?'an ':'a ')+s
const other=(items,value)=>one(items.filter(x=>x!==value))
const colourTerm=()=>one(['color','colour'])
const marker=cap=>({arrow:'arrowhead',open:'open arrowhead',vee:'vee',none:'plain end'})[cap]??cap
const marked=cap=>article(marker(cap))
const set=(target,field,value)=>['tool.draw-set',target,field,value]
const reverse=target=>['tool.draw-reverse',target]
const draw=(from,to)=>['tool.draw-arrow',from,to]

function situation(current){
  const {names,captions}=context()
  const [a,b,c]=shuffle(names)
  const caption=one(captions)
  const quote=nextLabelForm()
  const title=quote+caption+(quote==='“'?'”':quote)
  const noun=one(nouns)
  const ref=current?one(['this '+noun,'the '+noun,'the selected '+noun,'the current '+noun,'that '+noun]):
    'the '+noun+' from '+a+' to '+b
  const target=current?'@edge':a+'>'+b
  return {a,b,c,title,caption,ref,target,paint:(field,value)=>set(target,field,value)}
}

const rows=[],seen=new Set()
const polite=cycle(['','','','','','','','','','','Please ','Can you ','Could you ','Would you ','Now ','Then '])
function emit(text,...actions){
  let sentence,command
  for(let trial=0;trial<16;trial++){
    const prefix=polite()
    const topic=text.match(/^((?:for|on) [^,]+, )(.+)$/)
    command=topic?topic[1]+prefix.toLowerCase()+topic[2]:prefix+text
    sentence=command[0].toUpperCase()+command.slice(1)+(/you $/.test(prefix)?'?':'.')
    if(!seen.has(sentence.toLowerCase()))break
  }
  assert(!seen.has(sentence.toLowerCase()),sentence)
  seen.add(sentence.toLowerCase())
  assert(!/[\r\n.!?]/.test(command),sentence)
  assert(actions.length>0&&actions.length<=6)
  const checkName=name=>{
    assert(name.trim()===name&&name.split(' ').length<=2,name)
    assert(sentence.includes(name),sentence+' lacks '+name)
  }
  for(const [tool,target,field,value] of actions){
    if(target!=='@edge')target.split('>').forEach(checkName)
    if(tool==='tool.draw-arrow')checkName(field)
    else if(tool==='tool.draw-set'){
      if(field==='label')checkName(value)
      else assert(({colour:colours,style:styles,shape:shapes,tip:directions,tail:directions,
        routing:['auto','straight'],startcap:caps,endcap:caps})[field]?.includes(value),field+' '+value)
    }else assert.equal(tool,'tool.draw-reverse')
  }
  rows.push({text:sentence,actions})
}
// Rotate every grammatical form before reuse, independently of value order.
function family(count,forms,focus=4){
  const next=cycle(forms)
  for(let i=0;i<count;i++)next()(situation(focus&&i%focus===0),i)
}

for(const [field,position,anatomy] of [['startcap','start','tail'],['endcap','end','head']]){
  const capPicker=cycle(caps)
  const say=cycle([
    (r,c)=>'set the '+position+' marker of '+r+' to '+c,
    (r,c)=>'change the '+position+' marker on '+r+' to '+c,
    (r,c)=>'use '+marked(c)+' at the '+position+' of '+r,
    (r,c)=>'give '+r+' '+marked(c)+' at the '+position,
    (r,c)=>'put '+article(c)+' marker at the '+position+' of '+r,
    (r,c)=>'mark the '+position+' of '+r+' with '+marked(c),
    (r,c)=>'for '+r+', use '+marked(c)+' at the '+position,
    (r,c)=>'change the '+anatomy+' marker on '+r+' to '+c,
    (r,c)=>'switch the symbol at the '+position+' of '+r+' to '+marked(c),
    (r,c)=>'use '+article(c)+' marker on '+r+' at the '+position,
    (r,c)=>'make '+r+' '+position+' with '+marked(c),
    (r,c)=>'replace the marker at the '+position+' of '+r+' with '+marked(c)
  ])
  const plain=cycle([
    r=>'remove the '+position+' marker from '+r,
    r=>'leave the '+position+' of '+r+' plain',
    r=>'set the '+position+' marker of '+r+' to none',
    r=>'clear the marker at the '+position+' of '+r,
    r=>'take the '+anatomy+' marker off '+r
  ])
  for(let i=0;i<128;i++){
    const {ref,paint}=situation(i%3===0)
    const cap=capPicker()
    emit(cap==='none'?plain()(ref):say()(ref,cap),paint(field,cap))
  }
}

const double=cycle([
  r=>'make '+r+' double headed',
  r=>'make '+r+' bidirectional',
  r=>'give '+r+' arrowheads at both ends',
  r=>'make '+r+' a two-way connection',
  r=>'put arrows at both ends of '+r
])
for(let i=0;i<128;i++){
  const {ref,paint}=situation(i%4===0)
  const start=nextCap(),end=i<64?start:other(caps,start)
  let text
  if(start===end&&start==='arrow')text=double()(ref)
  else if(start===end&&start==='none')text=one(['remove both markers from ','clear both ends of ','remove the markers on '])+ref
  else if(start===end)text=one([
    'put '+marked(start)+' at both ends of '+ref,
    'mark both ends of '+ref+' with '+marked(start),
    'use the same '+start+' marker at both ends of '+ref,
    'give '+ref+' matching '+start+' markers at both ends'
  ])
  else{
    const side=(cap,where)=>cap==='none'?'no marker at the '+where:marked(cap)+' at the '+where
    text=one([
      'give '+ref+' '+side(start,'start')+' and '+side(end,'end'),
      'on '+ref+', put '+side(start,'start')+' and '+side(end,'end'),
      'set the start marker of '+ref+' to '+start+' and the end marker to '+end,
      'change the tail marker on '+ref+' to '+start+' and the head marker to '+end,
      'make '+ref+' start with '+(start==='none'?'no marker':marked(start))+' and end with '+(end==='none'?'no marker':marked(end))
    ])
  }
  emit(text,paint('startcap',start),paint('endcap',end))
}

for(const [field,port,position,verb] of [['tail','exit','start','leave'],['tip','entry','end','enter']]){
  const physical=cycle([
    (r,v)=>'set the '+port+' side of '+r+' to '+sideNames[v],
    (r,v)=>'move the '+position+' of '+r+' to the '+sideNames[v]+' side',
    (r,v)=>'make '+r+' '+verb+' on the '+sideNames[v],
    (r,v)=>'anchor the '+position+' of '+r+' on the '+sideNames[v]+' edge',
    (r,v)=>'use the '+compass[v]+' side for the '+position+' of '+r,
    (r,v)=>'shift the '+port+' point of '+r+' to the '+sideNames[v],
    (r,v)=>'set the '+position+' of '+r+' at '+v+' degrees',
    (r,v)=>'for '+r+', choose the '+sideNames[v]+' side for '+port,
    (r,v)=>'change the '+port+' side on '+r+' to '+sideNames[v],
    (r,v)=>'attach the '+position+' of '+r+' to the '+sideNames[v]+' edge'
  ])
  const automatic=cycle([
    r=>'set the '+port+' side of '+r+' to auto',
    r=>'let the '+position+' of '+r+' attach automatically',
    r=>'choose the '+port+' side of '+r+' automatically',
    r=>'remove the fixed '+port+' point on '+r,
    r=>'reset the '+position+' attachment on '+r+' to automatic'
  ])
  for(let i=0;i<88;i++){
    const {ref,paint}=situation(i%4===0)
    const value=nextSide()
    emit(value==='auto'?automatic()(ref):physical()(ref,value),paint(field,value))
  }
}
for(let i=0;i<80;i++){
  const {ref,paint,a,b}=situation(false)
  const from=String(i%4*90),to=String(Math.floor(i/4)%4*90)
  const exit=sideNames[from],entry=sideNames[to]
  emit(one([
    'route '+ref+' out of the '+exit+' and in through the '+entry,
    'make '+ref+' leave on the '+exit+' and enter on the '+entry,
    'set the exit side of '+ref+' to '+exit+' and its entry side to '+entry,
    'attach '+ref+' to the '+exit+' of '+a+' and the '+entry+' of '+b,
    'for '+ref+', use a '+exit+' exit and a '+entry+' entry',
    'make the arrow leave '+a+' on the '+exit+' and enter '+b+' on the '+entry,
    'set the start of '+ref+' at '+from+' degrees and the end at '+to+' degrees',
    'start the link on the '+exit+' side of '+a+' and finish on the '+entry+' side of '+b
  ]),paint('tail',from),paint('tip',to))
}

const routing={
  straight:[
    r=>'set the routing of '+r+' to straight',
    r=>'straighten '+r,
    r=>'use straight routing for '+r,
    r=>'run '+r+' in a straight line',
    r=>'make '+r+' straight',
    r=>'switch '+r+' to a straight path',
    r=>'give '+r+' a straight route',
    r=>'use a direct line for '+r+' without any turns'
  ],
  auto:[
    r=>'route '+r+' automatically',
    r=>'use automatic routing on '+r,
    r=>'switch '+r+' back to automatic routing',
    r=>'set the routing of '+r+' to auto',
    r=>'let the editor choose the route for '+r,
    r=>'turn on automatic routing for '+r,
    r=>'let '+r+' find its own path',
    r=>'restore the automatic path for '+r
  ]
}
for(const mode of Object.keys(routing)){
  family(64,routing[mode].map(f=>({ref,paint})=>emit(f(ref),paint('routing',mode))),3)
}
const propertyForms={
  colour:[
    (r,v)=>'paint '+r+' '+v,
    (r,v)=>'make '+r+' '+v,
    (r,v)=>'turn '+r+' '+v,
    (r,v)=>colourTerm()+' '+r+' '+v,
    (r,v)=>'set the '+colourTerm()+' of '+r+' to '+v,
    (r,v)=>'highlight '+r+' in '+v,
    (r,v)=>'change the '+colourTerm()+' on '+r+' to '+v,
    (r,v)=>'use '+v+' for '+r,
    (r,v)=>'give '+r+' '+article(v)+' stroke',
    (r,v)=>'switch '+r+' to '+v+' ink',
    (r,v)=>'repaint '+r+' in '+v
  ],
  style:[
    (r,v)=>'set the line style of '+r+' to '+v,
    (r,v)=>'make '+r+' '+v,
    (r,v)=>'give '+r+' '+article(v)+' stroke',
    (r,v)=>'change the style of '+r+' to '+v,
    (r,v)=>'use a '+v+' line for '+r,
    (r,v)=>'switch '+r+' to a '+v+' line',
    (r,v)=>'give '+r+' the '+v+' line style',
    (r,v)=>'set '+r+' to '+v,
    (r,v)=>'use '+v+' strokes on '+r,
    (r,v)=>'make the stroke on '+r+' '+v,
    (r,v)=>'for '+r+', use a '+v+' line'
  ]
}
for(const field of ['colour','style']){
  family(128,propertyForms[field].map(f=>({ref,paint})=>{
    const value=field==='style'?nextStyle():nextColour()
    emit(f(ref,value),paint(field,value))
  }),3)
}
const captions=[
  (r,t)=>'label '+r+' '+t,
  (r,t)=>'label '+r+' as '+t,
  (r,t)=>'put '+t+' on '+r,
  (r,t)=>'write '+t+' on '+r,
  (r,t)=>'change the text on '+r+' to '+t,
  (r,t)=>'give '+r+' the label '+t,
  (r,t)=>'set the label of '+r+' to '+t,
  (r,t)=>'rename '+r+' to '+t,
  (r,t)=>'mark '+r+' with the words '+t,
  (r,t)=>'add the label '+t+' to '+r,
  (r,t)=>'use '+t+' as the label for '+r,
  (r,t)=>'make '+r+' say '+t,
  (r,t)=>'replace the caption on '+r+' with '+t,
  (r,t)=>'make the text on '+r+' read '+t,
  (r,t)=>'caption '+r+' '+t,
  (r,t)=>'call '+r+' '+t,
  (r,t)=>'change what '+r+' says to '+t,
  (r,t)=>'on '+r+', write '+t
]
family(192,captions.map(f=>({ref,title,caption,paint})=>emit(f(ref,title),paint('label',caption))),3)
const flip=[
  r=>'reverse '+r,
  r=>'turn '+r+' around',
  r=>'flip the direction of '+r,
  r=>'reverse the direction of '+r,
  r=>'swap the start and end of '+r,
  r=>'flip '+r,
  r=>'point '+r+' the other way',
  r=>'make '+r+' run in the opposite direction',
  r=>'switch the source and destination of '+r,
  r=>'reverse the flow along '+r,
  r=>'swap the ends of '+r,
  r=>'make '+r+' point backwards'
]
family(128,flip.map(f=>({ref,target})=>emit(f(ref),reverse(target))),4)
const join=[
  (a,b)=>'connect '+a+' to '+b,
  (a,b)=>'link '+a+' to '+b,
  (a,b)=>'draw an arrow from '+a+' to '+b,
  (a,b)=>'add a link from '+a+' to '+b,
  (a,b)=>'send an arrow from '+a+' into '+b,
  (a,b)=>'draw a connection from '+a+' to '+b,
  (a,b)=>'make '+a+' point to '+b,
  (a,b)=>'start a new arrow at '+a+' and end it at '+b,
  (a,b)=>'connect the node '+a+' to '+b,
  (a,b)=>'add a connector going from '+a+' to '+b,
  (a,b)=>'give '+b+' an incoming arrow from '+a,
  (a,b)=>'draw an arrow to '+b+' from '+a,
  (a,b)=>'start a link at '+a+' and run it to '+b,
  (a,b)=>'put an arrow from '+a+' back to '+b,
  (a,b)=>'join '+a+' to '+b+' with an arrow',
  (a,b)=>'add an outgoing link to '+b+' from '+a
]
family(128,join.map(f=>({a,b})=>emit(f(a,b),draw(a,b))),0)

// Compounds use the newly created directed handle, never a last-object guess.
// New links already have a solid grey line, an empty start and an arrowhead.
const ink=cycle(colours.filter(v=>v!=='grey'))
const pattern=cycle(['dotted','dashed'])
const startShape=cycle(caps.filter(v=>v!=='none'))
const endShape=cycle(caps.filter(v=>v!=='arrow'&&v!=='none'))
const annotated=[
  (a,b,t)=>'connect '+a+' to '+b+' and label the arrow '+t,
  (a,b,t)=>'draw an arrow from '+a+' to '+b+' labeled '+t,
  (a,b,t)=>'add a link from '+a+' to '+b+' with the text '+t,
  (a,b,t)=>'draw a line from '+a+' to '+b+' marked '+t,
  (a,b,t)=>'link '+a+' to '+b+' and write '+t+' on it',
  (a,b,t)=>'give '+b+' an arrow from '+a+' with the label '+t,
  (a,b,t)=>'add a connector labelled '+t+' from '+a+' to '+b,
  (a,b,t)=>'make an arrow from '+a+' to '+b+' that says '+t,
  (a,b,t)=>'draw an arrow to '+b+' from '+a+' and name it '+t,
  (a,b,t)=>'join '+a+' to '+b+' with an arrow captioned '+t,
  (a,b,t)=>'add a new '+t+' link pointing from '+a+' to '+b,
  (a,b,t)=>'point an arrow from '+a+' to '+b+' and give it the label '+t
]
family(112,annotated.map(f=>({a,b,title,caption,paint})=>emit(f(a,b,title),draw(a,b),paint('label',caption))),0)
family(96,[
  ({a,b,paint})=>{
    const col=ink(),style=pattern()
    emit('add '+article(col)+' '+style+' arrow from '+a+' to '+b,draw(a,b),paint('colour',col),paint('style',style))
  },
  ({a,b,paint})=>{
    const col=ink(),style=pattern()
    emit('connect '+a+' to '+b+' with a '+style+' '+col+' line',draw(a,b),paint('style',style),paint('colour',col))
  },
  ({a,b,paint})=>{
    const col=ink()
    emit('draw '+article(col)+' arrow pointing to '+b+' from '+a,draw(a,b),paint('colour',col))
  },
  ({a,b,paint})=>{
    const style=pattern()
    emit('link '+a+' to '+b+' with a '+style+' arrow',draw(a,b),paint('style',style))
  },
  ({a,b,paint})=>{
    const end=endShape()
    emit('draw a line from '+a+' to '+b+' ending with '+marked(end),draw(a,b),paint('endcap',end))
  },
  ({a,b,paint})=>{
    const start=startShape()
    emit('add an arrow from '+a+' to '+b+' with '+marked(start)+' at the start',draw(a,b),paint('startcap',start))
  },
  ({a,b,paint})=>emit('draw a straight line from '+a+' to '+b+' with no arrowhead',draw(a,b),paint('routing','straight'),paint('endcap','none')),
  ({a,b,paint})=>emit('connect '+a+' to '+b+' with a double-headed arrow',draw(a,b),paint('startcap','arrow'))
],0)

family(96,[
  ({ref,paint})=>{
    const cap=startShape(),style=nextStyle()
    emit('put '+marked(cap)+' at the start of '+ref+' and make it '+style,paint('startcap',cap),paint('style',style))
  },
  ({ref,paint})=>{
    const cap=endShape(),col=nextColour()
    emit('paint '+ref+' '+col+' and finish it with '+marked(cap),paint('colour',col),paint('endcap',cap))
  },
  ({ref,paint})=>{
    const col=nextColour(),style=nextStyle()
    emit('change '+ref+' to a '+style+' '+col+' line',paint('style',style),paint('colour',col))
  },
  ({ref,paint})=>{
    const cap=endShape()
    emit('straighten '+ref+' and put '+marked(cap)+' at its end',paint('routing','straight'),paint('endcap',cap))
  },
  ({ref,paint})=>{
    const style=nextStyle()
    emit('give '+ref+' a '+style+' stroke and restore automatic routing',paint('style',style),paint('routing','auto'))
  },
  ({ref,paint})=>{
    const cap=startShape()
    emit('make '+ref+' leave on the left with '+marked(cap)+' at its start',paint('tail','180'),paint('startcap',cap))
  },
  ({ref,paint,target})=>{
    const col=nextColour()
    emit('change '+ref+' to '+col+' and then reverse it',paint('colour',col),reverse(target))
  },
  ({ref,paint})=>{
    const cap=endShape(),side=one(directions.slice(0,-1))
    emit('attach the end of '+ref+' on the '+sideNames[side]+' and use '+marked(cap)+' there',paint('tip',side),paint('endcap',cap))
  }
])
family(64,[
  ({ref,title,caption,paint})=>{
    const cap=startShape()
    emit('label '+ref+' '+title+' and put '+marked(cap)+' at the start',paint('label',caption),paint('startcap',cap))
  },
  ({ref,title,caption,paint})=>{
    const col=nextColour()
    emit('turn '+ref+' '+col+' and label it '+title,paint('colour',col),paint('label',caption))
  },
  ({ref,title,caption,paint})=>{
    const cap=endShape()
    emit('mark the end of '+ref+' with '+marked(cap)+' and set the label to '+title,paint('endcap',cap),paint('label',caption))
  },
  ({ref,title,caption,paint})=>{
    const style=nextStyle()
    emit('make '+ref+' '+style+' with the caption '+title,paint('style',style),paint('label',caption))
  }
])
family(80,[
  ({a,b,paint})=>{
    const col=nextColour(),style=nextStyle()
    emit('paint '+a+' '+col+' and make its arrow to '+b+' '+style,set(a,'colour',col),paint('style',style))
  },
  ({a,b,ref,paint})=>{
    const col=nextColour(),shape=one(shapes)
    emit('give '+ref+' '+article(col)+' stroke and turn '+b+' into '+article(shape),paint('colour',col),set(b,'shape',shape))
  },
  ({a,b,paint})=>{
    const col=ink(),shape=one(shapes)
    emit('turn '+b+' into '+article(col)+' '+shape+' and draw an arrow to it from '+a,set(b,'colour',col),set(b,'shape',shape),draw(a,b))
  },
  ({a,b,title,caption,paint})=>{
    const shape=one(shapes)
    emit('make '+a+' '+article(shape)+', then connect it to '+b+' and label the arrow '+title,set(a,'shape',shape),draw(a,b),paint('label',caption))
  },
  ({a,b,ref,paint})=>{
    const col=nextColour()
    emit('color the node '+b+' and '+ref+' '+col,set(b,'colour',col),paint('colour',col))
  }
],0)
family(64,[
  ({a,b,c})=>emit('draw arrows from '+a+' to '+b+' and '+c,draw(a,b),draw(a,c)),
  ({a,b,c})=>emit('link '+a+' to '+b+' and then '+b+' to '+c,draw(a,b),draw(b,c)),
  ({a,b,c})=>emit('connect both '+a+' and '+b+' to '+c,draw(a,c),draw(b,c)),
  ({a,b,c})=>emit('add one arrow from '+a+' to '+b+' and another from '+c+' to '+b,draw(a,b),draw(c,b)),
  ({a,b,c})=>emit('connect '+a+' to '+b+' and give '+b+' an outgoing link to '+c,draw(a,b),draw(b,c)),
  ({a,b,c})=>emit('split the path at '+a+' with separate arrows to '+b+' and '+c,draw(a,b),draw(a,c)),
  ({a,b,c})=>emit('run an arrow from '+a+' to '+b+' and a return arrow from '+b+' to '+a,draw(a,b),draw(b,a)),
  ({a,b,c})=>emit('start at '+a+', draw a link to '+b+' and continue with one from '+b+' to '+c,draw(a,b),draw(b,c))
],0)
family(32,[
  ({a,b,c,paint,ref})=>{
    const col=nextColour(),otherCol=other(colours,col)
    emit('make '+ref+' '+col+' and the link from '+b+' to '+c+' '+otherCol,paint('colour',col),set(b+'>'+c,'colour',otherCol))
  },
  ({a,b,c,paint})=>{
    const style=nextStyle()
    emit('use '+style+' lines for the two arrows from '+a+' to '+b+' and '+c,paint('style',style),set(a+'>'+c,'style',style))
  },
  ({a,b,c,paint})=>{
    const cap=endShape()
    emit('put '+marked(cap)+' at the end of each arrow going into '+b+' from '+a+' and '+c,paint('endcap',cap),set(c+'>'+b,'endcap',cap))
  },
  ({a,b,c,ref,target})=>emit('reverse '+ref+' and the arrow from '+a+' to '+c,reverse(target),reverse(a+'>'+c))
],0)
family(32,[
  ({a,b,paint,caption,title})=>{
    const col=ink(),style=pattern(),end=endShape()
    emit('draw a '+style+' '+col+' line from '+a+' to '+b+', label it '+title+' and finish with '+marked(end),
      draw(a,b),paint('style',style),paint('colour',col),paint('label',caption),paint('endcap',end))
  },
  ({ref,paint,caption,title})=>{
    const col=nextColour(),style=nextStyle(),cap=startShape()
    emit('give '+ref+' '+article(col)+' '+style+' stroke, '+marked(cap)+' at each end and the caption '+title,
      paint('colour',col),paint('style',style),paint('startcap',cap),paint('endcap',cap),paint('label',caption))
  },
  ({a,b,paint,caption,title})=>{
    const col=ink(),start=startShape(),end=endShape()
    emit('add a straight '+col+' link from '+a+' to '+b+' with '+marked(start)+' at the start, '+marked(end)+' at the end and the label '+title,
      draw(a,b),paint('routing','straight'),paint('colour',col),paint('startcap',start),paint('endcap',end),paint('label',caption))
  },
  ({a,b,c,caption,title,paint})=>{
    const col=ink(),style=pattern()
    emit('draw a '+style+' arrow from '+a+' to '+b+' labeled '+title+', then '+article(col)+' arrow from '+b+' to '+c,
      draw(a,b),paint('style',style),paint('label',caption),draw(b,c),set(b+'>'+c,'colour',col))
  }
],0)

assert.equal(rows.length,2048)
const ordered=shuffle(rows)
writeFileSync(new URL('./links.jsonl',import.meta.url),ordered.map(row=>JSON.stringify(row)).join('\n')+'\n')
