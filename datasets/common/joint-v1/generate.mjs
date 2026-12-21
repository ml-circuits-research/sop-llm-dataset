// Run with Node to regenerate the two independent training sets in this directory.
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'

let seed = 314159265
function shuffle(items) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; --i) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const j = Math.floor((seed / 4294967296) * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function cycle(items) {
  let pending = []
  return () => {
    if (!pending.length) pending = shuffle(items)
    return pending.pop()
  }
}

function entries(block) {
  return block.trim().split(/\s*\n\s*|\s*\|\s*/u)
}

const countries = entries(`
Albania | Algeria | Angola | Argentina | Armenia | Australia | Austria | Azerbaijan
Bangladesh | Belgium | Belize | Benin | Bhutan | Bolivia | Botswana | Brazil | Bulgaria
Cambodia | Cameroon | Canada | Chile | China | Colombia | Costa Rica | Croatia | Cuba | Cyprus
Denmark | the Dominican Republic | Ecuador | Egypt | El Salvador | Estonia | Ethiopia
Fiji | Finland | France | Georgia | Germany | Ghana | Greece | Guatemala | Guinea | Guyana
Haiti | Honduras | Hungary | Iceland | India | Indonesia | Iran | Iraq | Ireland | Israel | Italy
Jamaica | Japan | Jordan | Kazakhstan | Kenya | Kuwait | Laos | Latvia | Lebanon | Liberia
Lithuania | Luxembourg | Madagascar | Malaysia | Mali | Malta | Mexico | Moldova | Mongolia
Montenegro | Morocco | Mozambique | Namibia | Nepal | the Netherlands | New Zealand
Nicaragua | Niger | Nigeria | North Macedonia | Norway | Oman | Pakistan | Panama
Paraguay | Peru | the Philippines | Poland | Portugal | Qatar | Romania | Rwanda
Saudi Arabia | Senegal | Serbia | Singapore | Slovakia | Slovenia | Somalia | South Africa
South Korea | Spain | Sri Lanka | Sudan | Sweden | Switzerland | Tanzania | Thailand
Tunisia | Turkey | Uganda | Ukraine | the United Arab Emirates | the United Kingdom
the United States | Uruguay | Uzbekistan | Venezuela | Vietnam | Zambia | Zimbabwe
`).map(noun => ({ noun, name: noun.replace(/^the /, '') }))

// Keep the exact inflection used in a question for the corresponding lookup.
const animals = entries(`
ant | alligator | alpaca | bat | bear | beaver | bee | beetle | bison/bison | buffalo/buffalo
butterfly/butterflies | camel | cat | cheetah | chicken | chimpanzee | cow | crab | crocodile
crow | deer/deer | dog | dolphin | donkey | duck | eagle | elephant | falcon | flamingo | fox/foxes
frog | giraffe | goat | goose/geese | gorilla | grasshopper | hamster | hawk | hedgehog | hippo
horse | hyena | jaguar | kangaroo | koala | leopard | lion | lizard | llama | lobster | monkey
moose/moose | mouse/mice | octopus/octopuses | ostrich/ostriches | otter | owl | panda | parrot
peacock | penguin | pig | pigeon | polar bear | rabbit | raccoon | rat | raven | rhinoceros/rhinoceroses
robin | seal | shark | sheep/sheep | snake | sparrow | spider | squirrel | swan | tiger | tortoise
turkey | turtle | whale | wolf/wolves | zebra
`).map(item => {
  const [name, plural = name + 's'] = item.split('/')
  const article = /^[aeiou]/.test(name) ? 'an' : 'a'
  return { name, noun: article + ' ' + name, plural }
})

const vocal = animals.filter(a => `bat bear bee cat chicken chimpanzee cow crow dog dolphin donkey duck
eagle elephant fox frog goat goose gorilla hawk horse hyena lion monkey mouse owl parrot peacock penguin
pig pigeon raven robin seal sheep snake sparrow tiger turkey whale wolf zebra`.split(/\s+/).includes(a.name))
const collective = animals.filter(a => `ant bat bee bison buffalo cat chicken cow crow deer dog dolphin duck
elephant flamingo frog giraffe goat goose gorilla horse lion monkey owl penguin pig pigeon rabbit
raven seal shark sheep sparrow swan whale wolf zebra`.split(/\s+/).includes(a.name))

const knowledge = []
const memory = []
const seen = new Set()
function add(dataset, text, actions) {
  assert(!/[{}\r\n]/.test(text), text)
  assert(!seen.has(text), text)
  seen.add(text)
  let cursor = 0
  for (const [tool, value] of actions) {
    if (tool === 'tool.knowledge-find' || tool === 'tool.frame-name') {
      const offset = text.indexOf(value, cursor)
      assert(offset >= 0, text)
      cursor = offset + value.length
    }
  }
  dataset.push({ text, actions })
}

// The first and second subjects use a and b. A suffix p selects a plural,
// and s selects a bare singular for compounds such as "baby fox".
function questions(field, pool, count, patterns) {
  const subject = cycle(pool)
  const template = cycle(entries(patterns))
  for (let n = 0; n < count;) {
    const pattern = template()
    const pair = pattern.includes('{b')
    const a = subject()
    let b = pair ? subject() : null
    while (a === b) b = subject()
    const actions = []
    const text = pattern.replace(/\{([ab])([ps]?)\}/g, (_, key, form) => {
      const item = key === 'a' ? a : b
      const target = form === 'p' ? item.plural : item.name
      actions.push(['tool.knowledge-find', target], ['tool.knowledge-get', field])
      return form ? target : item.noun
    })
    if (seen.has(text)) continue
    assert.equal(actions.length, pair ? 4 : 2)
    assert(/^[A-Z][^.!?]+\?$/.test(text), text)
    add(knowledge, text, actions)
    ++n
  }
}

questions('general', countries, 70, `
What can you tell me about {a}?
Could you give me a short overview of {a}?
What should I know about {a}?
Can you introduce me to {a} in a few words?
What are some interesting facts about {a}?
How would you describe {a}?
Could I get a quick summary of {a}?
What is {a} like?
Can you share a few facts about {a} for my project?
What do you know about {a}?
What's {a} best known for?
Could you help me learn a little about {a}?
`)
questions('general', animals, 70, `
What is {a}?
What can you tell me about {ap}?
How would you describe {a} to a child?
Could you share a few facts about {ap}?
What do you know about {ap}?
What are {ap} like?
Can you give me a short description of {a}?
What's interesting about {ap}?
What should I know about {ap}?
Can you help me learn about {ap}?
How would you explain what {a} is?
What makes {ap} special?
`)

questions('capital', countries, 210, `
What is the capital of {a}?
What's the capital city of {a}?
Which city is the capital of {a}?
Can you name the capital of {a}?
Which city serves as the capital of {a}?
Do you know the capital of {a}?
What city is the capital of {a}?
Could you remind me what the capital of {a} is?
What's the name of the capital of {a}?
What city should I mark as the capital of {a} on my map?
For {a}, which city is the capital?
What is the capital city I should learn for {a}?
Can you tell me which city is the capital of {a}?
What is the national capital of {a}?
Which city would I label as the capital of {a}?
What's the capital of {a} called?
Can you help me remember the capital of {a}?
Could you tell me the name of the capital city of {a}?
Which city in {a} is its capital?
What's the capital of {a} again?
`)
questions('continent', countries, 210, `
Which continent is {a} in?
What continent is {a} on?
On which continent would I find {a}?
Can you tell me what continent {a} is in?
What continent does {a} belong to?
Which continent is home to {a}?
If I look for {a} on a map, which continent should I check?
What continent is {a} part of?
Which continent includes {a}?
Could you name the continent where {a} is located?
Which continent should I put {a} under?
In which continent is {a} located?
Where is {a} in terms of continents?
For {a}, what should I write under continent?
Which continent do I look on to find {a}?
Do you remember which continent {a} is on?
What continent would I travel to if I visited {a}?
Can you remind me which continent {a} belongs to?
Which continent is {a} a part of?
What continent would I find {a} on?
`)
questions('population', countries, 210, `
How many people live in {a}?
What's the population of {a}?
About how many people call {a} home?
How many inhabitants does {a} have?
Roughly how many people are there in {a}?
Could you tell me the population of {a}?
How large is the population of {a}?
Do you know how many people live in {a}?
How many residents are there in {a}?
What's the total population of {a}?
Can you give me a population estimate for {a}?
How big is {a} in terms of population?
How many people does {a} have?
What is the approximate population of {a}?
Is there a figure for the number of people living in {a}?
What population figure should I use for {a}?
How many people reside in {a}?
If you count everyone living in {a}, how many people is that?
Could you look up how many inhabitants {a} has?
What is the population size of {a}?
`)

questions('baby', animals, 115, `
What do you call a baby {as}?
What is a young {as} called?
Is there a special name for a baby {as}?
What do we call the young of {a}?
What is the word for a newborn {as}?
What's a baby {as} called?
Do you know the name for a young {as}?
What do people call baby {ap}?
Could you tell me what a baby {as} is called?
What name do we give to the offspring of {a}?
What's the proper term for a young {as}?
How do you refer to a newborn {as}?
What are young {ap} called?
If {a} has a baby, what do you call it?
`)
questions('legs', animals, 115, `
How many legs does {a} have?
How many legs do {ap} have?
What's the number of legs on {a}?
How many legs should I draw on {a}?
Can you tell me how many legs {a} has?
How many legs would you count on {a}?
What is the usual leg count for {a}?
How many legs does {a} normally have?
Do you know how many legs {ap} have?
If I draw {a}, how many legs should I give it?
How many legs are there on {a}?
Could you tell me the number of legs {a} has?
When you count the legs of {a}, what number do you get?
How many legs does {a} have in all?
`)
questions('eats', animals, 115, `
What does {a} eat?
What do {ap} usually eat?
What's a typical meal for {a}?
What do {ap} feed on?
What foods make up the diet of {a}?
What kind of food does {a} like?
What is the main food of {a}?
What would {a} eat for dinner?
How would you describe the diet of {a}?
What sorts of things do {ap} eat?
What does {a} normally feed on?
What might I see {a} eating?
Can you tell me what {ap} eat?
What's in the diet of {a}?
What is the usual diet of {a}?
Which foods do {ap} eat most often?
`)
questions('habitat', animals, 115, `
Where does {a} live?
What is the natural habitat of {a}?
Where do {ap} usually live?
What kind of habitat do {ap} prefer?
What sort of place does {a} live in?
Where would I find {a} in the wild?
What kind of environment do {ap} live in?
Where do {ap} make their homes?
Can you describe the habitat of {a}?
Where are {ap} normally found?
What surroundings are typical for {a}?
What habitat would I expect to find {a} in?
Where might I see {a} in nature?
In what kind of place do {ap} live?
Where in the wild do {ap} make their homes?
`)
questions('sound', vocal, 115, `
What sound does {a} make?
What noise do {ap} make?
What does {a} sound like?
How does {a} sound?
What do {ap} say?
What's the sound of {a} called?
What noise would I hear from {a}?
Can you tell me what sound {ap} make?
What do you call the noise {a} makes?
What's the usual sound made by {a}?
How would you describe the call of {a}?
What sound should I make if I'm pretending to be {a}?
What would I hear if I listened to {a}?
What noise is {a} known for?
What does {a} say?
`)
questions('group', collective, 115, `
What do you call a group of {ap}?
What's the collective noun for {ap}?
What is a group of {ap} called?
Is there a special word for a group of {ap}?
What name do we give a group of {ap}?
What do you call several {ap} together?
Do you know the group name for {ap}?
How do you refer to a group of {ap}?
Can you tell me the collective name for {ap}?
What's the word for a bunch of {ap}?
If I see a group of {ap}, what should I call it?
What is the correct term for a group of {ap}?
Which collective noun goes with {ap}?
What do people call a gathering of {ap}?
`)

questions('population', countries, 90, `
Which has more people, {a} or {b}?
How does the population of {a} compare with that of {b}?
Do more people live in {a} than in {b}?
Which country has the smaller population, {a} or {b}?
Is {a} more populous than {b}?
Can you compare the populations of {a} and {b}?
How many people live in {a} and how many live in {b}?
Where do more people live, in {a} or in {b}?
Does {a} have fewer residents than {b}?
What are the population figures for {a} and {b}?
Which of the two has a larger population, {a} or {b}?
What's the difference in population between {a} and {b}?
How many inhabitants do {a} and {b} each have?
If you compare {a} with {b}, which has more residents?
Are the populations of {a} and {b} about the same?
`)
questions('continent', countries, 24, `
Are {a} and {b} on the same continent?
On which continents are {a} and {b} located?
Do {a} and {b} belong to different continents?
Is {a} on the same continent as {b}?
Can you name the continents where I'd find {a} and {b}?
Which continent is {a} in and which one is {b} in?
`)
questions('capital', countries, 20, `
What are the capitals of {a} and {b}?
Can you name the capital cities of {a} and {b}?
What is the capital of {a} and what is the capital of {b}?
Which cities should I mark as the capitals of {a} and {b}?
For {a} and {b}, could you give me their capitals in order?
`)
questions('legs', animals, 35, `
Which has more legs, {a} or {b}?
Do {ap} have as many legs as {bp}?
How many legs does {a} have compared with {b}?
Does {a} have fewer legs than {b}?
Which has the smaller number of legs, {a} or {b}?
How many legs do {a} and {b} each have?
Do {a} and {b} have the same number of legs?
Does {a} have more legs than {b}?
`)
questions('baby', animals, 14, `
What do you call a baby {as} and a baby {bs}?
Are the young of {a} and {b} called the same thing?
What are the names for young {ap} and young {bp}?
Could you name the offspring of {a} and of {b}?
What is a young {as} called and what about a young {bs}?
`)
questions('eats', animals, 14, `
How does the diet of {a} compare with that of {b}?
Do {ap} and {bp} eat the same things?
What does {a} eat and what does {b} eat?
Can you compare what {ap} and {bp} feed on?
What foods do {ap} eat compared with {bp}?
`)
questions('sound', vocal, 14, `
Do {ap} and {bp} make the same sound?
What sound does {a} make and what about {b}?
How does the call of {a} differ from that of {b}?
What noises do {ap} and {bp} make?
How would you describe the sounds of {a} and {b}?
`)
questions('habitat', animals, 15, `
Do {ap} and {bp} live in similar places?
How do the habitats of {ap} and {bp} compare?
Where does {a} live and where does {b} live?
Can you describe the natural homes of {ap} and {bp}?
Do {a} and {b} share the same habitat?
`)
questions('group', collective, 14, `
What are the collective nouns for {ap} and {bp}?
What do you call a group of {ap} and a group of {bp}?
Do groups of {ap} and groups of {bp} have the same name?
Could you give me the group names for {ap} and {bp}?
What's the word for a group of {ap} and how about a group of {bp}?
`)

const firstNames = entries(`
Aaron | Ada | Adam | Aditya | Aisha | Alejandra | Alex | Ali | Alice | Amara | Amelia | Ana
Andre | Anna | Antonio | Aria | Arjun | Arthur | Ash | Austin | Aya | Ben | Bianca | Blair
Caleb | Camila | Carlo | Carmen | Casey | Charlie | Chloe | Chris | Clara | Cole | Daisy
Daniel | David | Deepa | Devin | Diego | Dylan | Elena | Eli | Elisa | Ella | Emily | Emma
Eric | Eva | Evelyn | Ezra | Fatima | Felix | Fiona | Gabriel | George | Grace | Hana
Hannah | Harper | Hugo | Ibrahim | Idris | Igor | Iris | Isaac | Isabel | Ivan | Jack | Jade
James | Jamie | Jane | Jasmine | Jay | Jean | Jesse | Jin | Jo | John | Jordan | Joseph | Julia
Kai | Kate | Kayla | Ken | Khalid | Kim | Kira | Laura | Leo | Liam | Lily | Lina | Logan
Louise | Luca | Luis | Luna | Mai | Malik | Marco | Maria | Mateo | Maya | Mei | Mia | Mila
Min | Mira | Mohamed | Morgan | Nadia | Naomi | Nathan | Nia | Nico | Nina | Noah | Nora
Oliver | Olivia | Omar | Pablo | Pat | Paul | Peter | Priya | Quinn | Rafael | Ravi | Ray
Riley | Robin | Rose | Ryan | Sam | Sara | Sasha | Sean | Sofia | Stella | Tariq | Taylor
Theo | Thomas | Tom | Vera | Victor | Wei | Will | Yara | Yasmin | Zoe | Zuri
`)
const surnames = cycle(entries(`
Silva | Rossi | Chen | Lee | Morgan | Rao | Torres | Kim | Ali | Smith | Davis | Green
Khan | Ortiz | Brooks | Patel | Dubois | Diaz | Lewis | Nguyen | Lin | Ahmed | Brown | Shah
`))
const names = [...firstNames]
for (const name of shuffle(firstNames).slice(0, 180 - names.length)) {
  names.push(name + ' ' + surnames())
}
assert.equal(new Set(names).size, 180)
const introduction = cycle(entries(`
My name is #.
I'm #.
Call me #.
Please call me #.
You can call me #.
Hi, I'm #.
Hello, my name is #.
It's # here.
I go by #.
Everyone calls me #.
My friends call me #.
I'd like you to call me #.
Remember my name is #.
Could you remember that my name is #?
Can you call me #?
Just call me #.
Please remember me as #.
From now on, call me #.
I am #.
You can just call me #.
Hey there, I'm #.
I prefer to go by #.
When we chat, call me #.
I'd like to introduce myself as #.
I'm called #.
The name I use is #.
My name's #.
Will you remember that my name is #?
I'd like you to know my name is #.
You can refer to me as #.
Hi there, you can call me #.
Could you use the name # for me?
I want you to remember that I'm #.
Nice to meet you, my name is #.
Please use # when you talk to me.
`))
for (const name of shuffle(names)) {
  add(memory, introduction().replace('#', name), [['tool.frame-name', name]])
}

const directRecall = entries(`
What's my name?
What is my name?
Who am I?
Do you know my name?
Do you remember my name?
Can you recall my name?
What did I tell you my name was?
What name did I give you?
What do you call me?
How should you address me?
What name do I go by?
Can you tell me my name?
Could you remind me of my name?
Did you catch my name?
Have you remembered my name?
Do you still know who I am?
What did I say my name was?
Do you remember what I'm called?
What did I ask you to call me?
What name do you remember me by?
Have I told you my name?
What's the name I gave you earlier?
What name did I introduce myself with?
Can you say my name?
Do you know what I'm called?
What is the name you have for me?
Can you repeat my name?
Do you recall who I am?
What am I called?
Can you remember what I told you to call me?
What's my name again?
What name are you using for me?
Did you remember what to call me?
Who did I say I was?
Do you remember the name I use?
What name do you know me by?
Could you tell me what my name is?
Did you get my name?
Do you know what to call me?
What name should you use for me?
`)
const requests = entries(`
Tell me my name.
Say my name.
Remind me what my name is.
Repeat the name I gave you.
Tell me what I asked you to call me.
Remind me who I am.
Tell me what you call me.
Say the name I told you earlier.
Tell me what name I go by.
Repeat my name back to me.
`)
const openings = cycle(entries(`
Hi | Hey | Hello | Just checking | Before we start | By the way | One more thing
Before we continue | By any chance | Out of curiosity | So | Just to check
Now | Quick question | While we're chatting | Let's see | One last thing | Tell me
`))
const lowercaseFirst = text => text[0].toLowerCase() + text.slice(1)
const recall = [
  ...directRecall,
  ...requests,
  ...requests.map(text => 'Please ' + lowercaseFirst(text)),
]
const nextQuestion = cycle(directRecall)
while (recall.length < 120) {
  const text = openings() + ', ' + lowercaseFirst(nextQuestion())
  if (!recall.includes(text)) recall.push(text)
}
for (const text of recall) add(memory, text, [['tool.frame-recall']])

assert.equal(knowledge.length, 1700)
assert.equal(knowledge.filter(row => row.actions.length === 4).length, 240)
assert.equal(memory.length, 300)
for (const [file, rows] of [['../../knowledge/joint-v1/train.jsonl', knowledge], ['../../profiling/joint-v1/memory.jsonl', memory]]) {
  const jsonl = shuffle(rows).map(row => JSON.stringify(row)).join('\n') + '\n'
  writeFileSync(new URL(file, import.meta.url), jsonl)
  console.log(file, rows.length)
}
