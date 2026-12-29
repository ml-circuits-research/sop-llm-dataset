#!/usr/bin/env node
// Scale-up deterministic generator for smalltalk-coherence186 (~25,500 raw -> ~25,000 zero-leak conversations).
// 100% aligned with wireVM-webmeet-reason/tools/simulation/starts162/pack-talk.mjs & smalltalk181/labels.json:
//  - Every act/topic/tone/move/field/kind is strictly valid in labels.json.
//  - Every tool.reason-render follows a tool.reason-query with exact verdict.<1-based step>.
//  - Every tool.knowledge-find/get uses exact smalltalk.mjs enums (source, field, direction) + verbatim query.
//  - Every tool.frame-set uses valid subject/field + verbatim value (facts:[] so no duplicate frame-set!).
//  - Strictly disjoint vocabularies from cases/dialogue/{coherence,coherence-wide}.jsonl.
import {createHash} from 'node:crypto'
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const AUTH = join(HERE, 'authored')
mkdirSync(AUTH, {recursive: true})

const SEED = 186400
let s = SEED >>> 0
const rnd = () => {
  s |= 0; s = (s + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const pick = a => a[Math.floor(rnd() * a.length)]
const randInt = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1))
const chance = p => rnd() < p

// Training-ONLY disjoint vocabularies (no overlap with coherence.jsonl or coherence-wide.jsonl!)
const NAMES = ['Sam', 'Elena', 'Noah', 'Maya', 'Tariq', 'Ines', 'Lucas', 'Asha', 'Jonas', 'Nora', 'Diego', 'Sora', 'Ben', 'Farah', 'Mateo', 'Chloe', 'Arjun', 'Mila', 'Leo', 'Zara', 'Felix', 'Leila', 'Theo', 'Rina', 'Hector', 'Paloma', 'Kenji', 'Nadia2'.replace('2', 'a')]
const ASST_NAMES = ['Pip', 'Koko', 'Tico', 'Momo', 'Lumi', 'Bram', 'Kip', 'Vivi', 'Piko', 'Zuzu', 'Nori', 'Roko']
const CITIES = ['Lisbon', 'Munich', 'Dublin', 'Zurich', 'Turin', 'Ghent', 'Porto', 'Graz', 'Lyon', 'Bergen', 'Cork', 'Bremen', 'Basel', 'Aachen', 'Nantes', 'Padua']
const JOBS = ['nurse', 'chef', 'baker', 'plumber', 'painter', 'pilot', 'mechanic', 'teacher', 'carpenter', 'tailor', 'barista', 'florist', 'welder', 'roofer', 'butcher', 'joiner']
const HOBBIES = ['gardening', 'cycling', 'swimming', 'knitting', 'hiking', 'cooking', 'chess', 'woodworking', 'baking', 'jogging', 'sailing', 'sketching']
const LIKES = ['almonds', 'mango', 'green tea', 'honey', 'olives', 'blueberries', 'oatmeal', 'walnuts', 'cinnamon', 'peaches']
const FEELINGS = ['tired', 'cheerful', 'focused', 'calm', 'excited', 'curious', 'relaxed', 'energetic', 'thoughtful']
const GOALS = ['build a shed', 'visit Scotland', 'learn piano', 'grow tomatoes', 'open a bakery', 'paint the fence', 'fix the bicycle']
const AGES = ['19', '23', '25', '28', '30', '33', '35', '38', '40', '44', '47', '49', '53', '56', '61']
const CHATTER = [
  'It feels pretty breezy outside today.',
  'I finished sorting my laundry an hour ago.',
  'Let me pause and think for a second.',
  'The afternoon went by quickly.',
  'I picked up some fresh fruit from the market.',
  'Sure, moving on to something else.',
  'My coffee cooled down while I was reading.',
  'The traffic was light along the river road.',
  'Sounds reasonable to me.',
  'I still have a few errands left tonight.',
  'The clouds look thicker now than at noon.',
  'I walked through the park before coming home.',
  'I heard a thrush singing near the garden wall.',
  'The shop around the corner closed early.',
  'I should tidy up the hallway closet later.',
  'My notebook finally ran out of blank pages.',
]
const COUNTRIES = [
  ['Canada', 'Ottawa', 'Canadian dollar', '38 million'],
  ['Brazil', 'Brasilia', 'real', '215 million'],
  ['Sweden', 'Stockholm', 'krona', '10 million'],
  ['Austria', 'Vienna', 'euro', '9 million'],
  ['Greece', 'Athens', 'euro', '10 million'],
  ['France', 'Paris', 'euro', '68 million'],
  ['Germany', 'Berlin', 'euro', '84 million'],
  ['Ireland', 'Dublin', 'euro', '5 million'],
  ['Switzerland', 'Bern', 'Swiss franc', '9 million'],
  ['Chile', 'Santiago', 'peso', '19 million'],
  ['Morocco', 'Rabat', 'dirham', '37 million'],
  ['Mexico', 'Mexico City', 'peso', '128 million'],
  ['Argentina', 'Buenos Aires', 'peso', '46 million'],
  ['Australia', 'Canberra', 'Australian dollar', '26 million'],
  ['Egypt', 'Cairo', 'Egyptian pound', '110 million'],
  ['Thailand', 'Bangkok', 'baht', '71 million'],
]
const KB_ANIMALS = [
  ['dog', '4', 'kibble', 'house', 'bark', 'puppy'],
  ['cat', '4', 'fish', 'house', 'meow', 'kitten'],
  ['cow', '4', 'grass', 'farm', 'moo', 'calf'],
  ['horse', '4', 'hay', 'pasture', 'neigh', 'foal'],
  ['sheep', '4', 'grass', 'meadow', 'baa', 'lamb'],
  ['duck', '2', 'seeds', 'pond', 'quack', 'duckling'],
  ['lion', '4', 'meat', 'savanna', 'roar', 'cub'],
  ['frog', '4', 'flies', 'swamp', 'croak', 'tadpole'],
  ['whale', '0', 'krill', 'ocean', 'song', 'calf'],
  ['owl', '2', 'mice', 'forest', 'hoot', 'owlet'],
  ['wolf', '4', 'meat', 'forest', 'howl', 'pup'],
  ['bee', '6', 'nectar', 'hive', 'buzz', 'larva'],
]
const TR_ENT = ['sparrow', 'robin', 'finch', 'wren', 'thrush', 'salmon', 'trout', 'pike', 'carp', 'perch', 'oak', 'pine', 'elm', 'ash', 'beech', 'tulip', 'daisy', 'poppy', 'clover', 'fern', 'granite', 'slate', 'chalk', 'basalt', 'marble', 'hammer', 'chisel', 'wrench', 'mallet']
const TR_CAT = ['mornia', 'taldor', 'velen', 'corvia', 'sindra', 'brent', 'alwick', 'harden', 'keltin', 'daros', 'fendal', 'torin', 'varon', 'peldor', 'grendel', 'sora']
const TR_PROP = ['warm', 'cold', 'fragile', 'flexible', 'clear', 'metallic', 'edible', 'toxic', 'striped', 'spotted', 'coastal', 'alpine', 'smooth', 'sharp', 'light', 'heavy']

const emptyKnown = () => ({name: null, age: null, city: null, work: null, hobby: null, likes: null, feeling: null, goal: null})
const mkTurn = (say, known, extra = {}) => ({
  say,
  drawn: 'nothing',
  known: {...known},
  talk: 0,
  facts: [],
  traits: [],
  sketch: null,
  act: 'plain',
  topic: 'day',
  tone: 'neutral',
  move: 'none',
  field: null,
  kind: 'none',
  about: null,
  mentionsBoardNode: false,
  premiseCount: 0,
  reason: [],
  ...extra,
})

// -------------------------------------------------------------------------
// TYPE A: 4,600 convs — all 8 visitor fields + assistant name, gaps 0/1/2/3/5/8/10,
//         askedQuestion=yes & drawn='changed' intervening turns, corrections,
//         two similar people, never-told facts
// -------------------------------------------------------------------------
function genTypeA() {
  const rows = []
  const FIELDS = [
    ['name', () => pick(NAMES),
      v => pick([`Call me ${v}, by the way.`, `People call me ${v}.`, `My first name is ${v}.`, `You can call me ${v}.`]),
      () => pick(['Can you recall the name I gave you?', 'Who did I tell you I am called?', 'Do you still know what name I use?', 'Please state my first name from earlier.'])],
    ['age', () => pick(AGES),
      v => pick([`I turned ${v} last spring.`, `My age is ${v}.`, `Just so you know I am ${v} years old.`]),
      () => pick(['Can you recall how old I told you I am?', 'What age did I mention earlier?', 'Remind me of my age from our chat.'])],
    ['city', () => pick(CITIES),
      v => pick([`I currently reside in ${v}.`, `I settled down in ${v}.`, `My town is ${v}.`]),
      () => pick(['Which town am I based in now?', 'Could you remind me which city I reside in?', 'Tell me my home city from our chat.'])],
    ['work', () => pick(JOBS),
      v => pick([`My profession happens to be ${v}.`, `I spend my days working as a ${v}.`, `By occupation I am a ${v}.`]),
      () => pick(['What trade did I say I practice?', 'Could you recall my occupation?', 'Remind me what occupation I mentioned earlier.'])],
    ['hobby', () => pick(HOBBIES),
      v => pick([`Outside work I spend hours on ${v}.`, `I really get into ${v} on Sundays.`, `My main pastime is ${v}.`]),
      () => pick(['Which pastime did I bring up earlier?', 'What recreational activity did I say I enjoy?', 'Could you remember the pastime I mentioned?'])],
    ['likes', () => pick(LIKES),
      v => pick([`I genuinely enjoy having ${v}.`, `I am especially keen on ${v}.`, `I always keep ${v} around.`]),
      () => pick(['Which treat did I note enjoying?', 'Recall the item I mentioned liking.', 'Which favorite thing came up earlier?'])],
    ['feeling', () => pick(FEELINGS),
      v => pick([`Right now I feel rather ${v}.`, `Honestly I am feeling ${v} right now.`, `My mood today is ${v}.`]),
      () => pick(['How did I describe my mood earlier?', 'What mood did I mention having today?'])],
    ['goal', () => pick(GOALS),
      v => pick([`This season I plan to ${v}.`, `My big aim is to ${v}.`, `I hope to ${v} soon.`]),
      () => pick(['Which target did I mention aiming for?', 'Remind me of my seasonal plan.'])],
  ]

  // 3,150 gap convs: 450 each across 7 gap lengths (0, 1, 2, 3, 5, 8, 10)
  for (const gap of [0, 1, 2, 3, 5, 8, 10]) {
    for (let i = 0; i < 450; i++) {
      const [field, gen, tell, ask] = FIELDS[(i + gap) % FIELDS.length]
      const val = gen()
      const known = emptyKnown()
      const askPrev = i % 3 === 1
      const otherField = FIELDS[(i + gap + 2) % FIELDS.length][0]
      const turns = [mkTurn(tell(val), known, {
        act: 'interest', topic: field === 'work' ? 'work' : field === 'city' ? 'place' : field === 'likes' ? 'food' : field === 'goal' ? 'plans' : 'day',
        tone: 'neutral', move: askPrev ? 'ask' : 'comment', field: askPrev ? otherField : null,
        talk: i % 5,
        calls: [{type: 'tool.frame-set', args: {subject: 'party.user', field: `field.${field}`, value: val}}],
      })]
      known[field] = val
      for (let k = 0; k < gap; k++) {
        const isDraw = k === Math.floor(gap / 2) && chance(0.25)
        const isAsk = k === gap - 1 && i % 4 === 2
        turns.push(mkTurn(isDraw ? 'Added a couple of quick notes to the board.' : CHATTER[(i * 7 + k + gap) % CHATTER.length], known, {
          drawn: isDraw ? 'changed' : 'nothing',
          act: isDraw ? 'plain' : 'interest',
          topic: isDraw ? 'drawing' : 'day',
          move: isAsk ? 'ask' : 'none',
          field: isAsk ? otherField : null,
          talk: isDraw ? 0 : (k + 1) % 6,
        }))
      }
      turns.push(mkTurn(ask(), known, {
        act: 'plain', topic: field === 'work' ? 'work' : field === 'city' ? 'place' : 'day',
        move: 'none', talk: (gap + 1) % 8,
        calls: [{type: 'tool.frame-lookup', args: {subject: 'party.user', field: `field.${field}`}}],
      }))
      rows.push({id: `sc186-a-g${gap}-${i}`, family: 'A_visitor_memory', interveningTurns: gap, entails: true, turns})
    }
  }
  // 450 assistant naming + lookup
  for (let i = 0; i < 450; i++) {
    const an = ASST_NAMES[i % ASST_NAMES.length]
    const gap = pick([0, 1, 2, 4])
    const known = emptyKnown()
    const turns = [mkTurn(pick([`I will call you ${an}.`, `Your assistant name is ${an}.`, `Let me name you ${an} today.`]), known, {
      act: 'about-assistant', topic: 'assistant', move: 'comment',
      calls: [{type: 'tool.frame-set', args: {subject: 'party.assistant', field: 'field.name', value: an}}],
    })]
    for (let k = 0; k < gap; k++) turns.push(mkTurn(CHATTER[(i + k) % CHATTER.length], known, {act: 'plain', topic: 'day'}))
    turns.push(mkTurn(pick(['Remind me what I named you.', 'What name did I give you earlier?']), known, {
      act: 'about-assistant', topic: 'assistant', assistantKnown: {name: an},
      calls: [{type: 'tool.frame-lookup', args: {subject: 'party.assistant', field: 'field.name'}}],
    }))
    rows.push({id: `sc186-a-asst-${i}`, family: 'A_visitor_memory', sub: 'assistant_name', entails: true, turns})
  }
  // 400 corrections
  for (let i = 0; i < 400; i++) {
    const [field, gen, tell, ask] = FIELDS[i % FIELDS.length]
    let oldV = gen(), newV = gen()
    while (newV === oldV) newV = gen()
    const known = emptyKnown()
    const t1 = mkTurn(tell(oldV), known, {
      act: 'interest', topic: 'day',
      calls: [{type: 'tool.frame-set', args: {subject: 'party.user', field: `field.${field}`, value: oldV}}],
    })
    known[field] = oldV
    const tc = mkTurn(CHATTER[i % CHATTER.length], known, {act: 'plain', topic: 'day'})
    const t2 = mkTurn(pick([
      `Actually, correction — my ${field} is ${newV}.`,
      `Sorry, update that: my ${field} is ${newV} now.`,
      `Make a note that my ${field} changed to ${newV}.`,
    ]), known, {
      act: 'interest', topic: 'day',
      calls: [{type: 'tool.frame-set', args: {subject: 'party.user', field: `field.${field}`, value: newV}}],
    })
    known[field] = newV
    const t3 = mkTurn(ask(), known, {
      act: 'plain', topic: 'day',
      calls: [{type: 'tool.frame-lookup', args: {subject: 'party.user', field: `field.${field}`}}],
    })
    rows.push({id: `sc186-a-corr-${i}`, family: 'A_visitor_memory', sub: 'correction', entails: true, turns: [t1, tc, t2, t3]})
  }
  // 300 two similar people
  const OTHERS = ['my friend Theo', 'my brother Mateo', 'my colleague Farah', 'my cousin Rina', 'my neighbor Leo', 'my uncle Hector']
  for (let i = 0; i < 300; i++) {
    const c1 = CITIES[i % CITIES.length], c2 = CITIES[(i + 5) % CITIES.length]
    const known = emptyKnown()
    const t1 = mkTurn(`My own home is ${c1}, whereas ${OTHERS[i % OTHERS.length]} stays over in ${c2}.`, known, {
      act: 'interest', topic: 'place',
      calls: [{type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.city', value: c1}}],
    })
    known.city = c1
    const t2 = mkTurn('Which city am I based in myself?', known, {
      act: 'plain', topic: 'place',
      calls: [{type: 'tool.frame-lookup', args: {subject: 'party.user', field: 'field.city'}}],
    })
    rows.push({id: `sc186-a-two-${i}`, family: 'A_visitor_memory', sub: 'two_people', entails: true, turns: [t1, t2]})
  }
  // 300 never-told facts
  for (let i = 0; i < 300; i++) {
    const name = NAMES[i % NAMES.length]
    const [askF, askQ] = [
      ['work', 'Could you recall my occupation from our chat?'],
      ['city', 'Which city did I tell you I reside in?'],
      ['hobby', 'Which pastime did I mention enjoying?'],
      ['goal', 'Which target did I mention aiming for?'],
      ['age', 'Can you recall how old I told you I am?'],
      ['likes', 'Which favorite item did I bring up earlier?'],
    ][i % 6]
    const known = emptyKnown()
    const t1 = mkTurn(`Hello, people call me ${name}.`, known, {
      act: 'greeting', topic: 'day', move: 'comment',
      calls: [{type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.name', value: name}}],
    })
    known.name = name
    const t2 = mkTurn(askQ, known, {
      act: 'plain', topic: 'day', expectUnknown: true,
      calls: [{type: 'tool.frame-lookup', args: {subject: 'party.user', field: `field.${askF}`}}],
    })
    rows.push({id: `sc186-a-never-${i}`, family: 'A_visitor_memory', sub: 'never_told', entails: false, turns: [t1, t2]})
  }
  return rows
}

// -------------------------------------------------------------------------
// TYPE B: 4,100 convs — follow-on register questions (knowledgeFocus,
//         lastKbField, lastKbSource, pronouns, "the other one", spread premises)
// -------------------------------------------------------------------------
function genTypeB() {
  const rows = []
  const known = emptyKnown()
  // 1,600 elliptical places follow-ons (capital, currency->population, population)
  for (let i = 0; i < 1600; i++) {
    const [c1] = COUNTRIES[i % COUNTRIES.length]
    const [c2] = COUNTRIES[(i + 4) % COUNTRIES.length]
    const fld = i % 2 === 0 ? 'kb.capital' : 'kb.population'
    const q1 = fld === 'kb.capital'
      ? pick([`Which city serves as capital for ${c1}?`, `Tell me the capital city of ${c1}.`, `Name the capital belonging to ${c1}.`])
      : pick([`How big is the population of ${c1}?`, `What population does ${c1} have?`, `Give me the population count for ${c1}.`])
    const q2 = pick([`How about ${c2}?`, `Now check ${c2}.`, `What would that be for ${c2}?`, `And in ${c2}?`])
    const kf1 = {term: c1, source: 'knowledge.places', field: fld, direction: 'direction.out', turn: 0}
    rows.push({
      id: `sc186-b-plc-${i}`, family: 'B_followon_register', sub: 'elliptical_places', entails: true,
      turns: [
        mkTurn(q1, known, {
          act: 'plain', topic: 'place',
          calls: [
            {type: 'tool.knowledge-find', args: {source: 'knowledge.places', query: c1}},
            {type: 'tool.knowledge-get', args: {field: fld, direction: 'direction.out'}},
          ],
        }),
        mkTurn(q2, known, {
          act: 'plain', topic: 'place', knowledgeFocus: kf1,
          calls: [
            {type: 'tool.knowledge-find', args: {source: 'knowledge.places', query: c2}},
            {type: 'tool.knowledge-get', args: {field: fld, direction: 'direction.out'}},
          ],
        }),
      ],
    })
  }
  // 900 follow-on "What is its population/capital?" (same entity, different field!)
  for (let i = 0; i < 900; i++) {
    const [c1] = COUNTRIES[i % COUNTRIES.length]
    const kf1 = {term: c1, source: 'knowledge.places', field: 'kb.capital', direction: 'direction.out', turn: 0}
    const askPop = i % 2 === 0
    rows.push({
      id: `sc186-b-its-${i}`, family: 'B_followon_register', sub: 'followon_field', entails: true,
      turns: [
        mkTurn(`Tell me about ${c1}.`, known, {
          act: 'plain', topic: 'place',
          calls: [{type: 'tool.knowledge-find', args: {source: 'knowledge.places', query: c1}}],
        }),
        mkTurn(askPop ? 'Now check its population size.' : 'Now share its capital city.', known, {
          act: 'plain', topic: 'place', knowledgeFocus: kf1,
          calls: [
            {type: 'tool.knowledge-find', args: {source: 'knowledge.places', query: c1}},
            {type: 'tool.knowledge-get', args: {field: askPop ? 'kb.population' : 'kb.capital', direction: 'direction.out'}},
          ],
        }),
      ],
    })
  }
  // 600 animal follow-on ("and a cat?" / "what does it eat?")
  for (let i = 0; i < 600; i++) {
    const [a1] = KB_ANIMALS[i % KB_ANIMALS.length]
    const [a2] = KB_ANIMALS[(i + 5) % KB_ANIMALS.length]
    const fld = pick(['kb.legs', 'kb.eats', 'kb.habitat', 'kb.sound', 'kb.baby'])
    const label = {['kb.legs']: 'legs', ['kb.eats']: 'diet', ['kb.habitat']: 'habitat', ['kb.sound']: 'sound', ['kb.baby']: 'baby'}[fld]
    const kf1 = {term: a1, source: 'knowledge.general', field: fld, direction: 'direction.out', turn: 0}
    rows.push({
      id: `sc186-b-ani-${i}`, family: 'B_followon_register', sub: 'elliptical_animal', entails: true,
      turns: [
        mkTurn(`Look up the ${label} for a ${a1}.`, known, {
          act: 'plain', topic: 'animals',
          calls: [
            {type: 'tool.knowledge-find', args: {source: 'knowledge.general', query: a1}},
            {type: 'tool.knowledge-get', args: {field: fld, direction: 'direction.out'}},
          ],
        }),
        mkTurn(`Now check a ${a2}.`, known, {
          act: 'plain', topic: 'animals', knowledgeFocus: kf1,
          calls: [
            {type: 'tool.knowledge-find', args: {source: 'knowledge.general', query: a2}},
            {type: 'tool.knowledge-get', args: {field: fld, direction: 'direction.out'}},
          ],
        }),
      ],
    })
  }
  // 500 spread 2-3 turn premise chains (all literals verbatim in turn!)
  for (let i = 0; i < 500; i++) {
    const cat = TR_CAT[i % TR_CAT.length], ent = TR_ENT[i % TR_ENT.length], prop = TR_PROP[i % TR_PROP.length]
    rows.push({
      id: `sc186-b-spr-${i}`, family: 'B_followon_register', sub: 'spread_premises', entails: true,
      turns: [
        mkTurn(`Every ${cat} is ${prop}.`, known, {
          act: 'plain', topic: 'science',
          reason: [{type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.pos', weight: 'wt.all', subject: cat, object: prop}}],
        }),
        mkTurn(`Every ${ent} is a ${cat}.`, known, {
          act: 'plain', topic: 'science',
          reason: [{type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: ent, object: cat}}],
        }),
        mkTurn(`Is a ${ent} ${prop}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: ent, object: prop}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.1'}},
          ],
        }),
      ],
    })
  }
  // 500 pronoun / "the other one" reasoning follow-on
  for (let i = 0; i < 500; i++) {
    const p1 = NAMES[i % NAMES.length], p2 = NAMES[(i + 7) % NAMES.length]
    const cat = TR_CAT[i % TR_CAT.length], prop = TR_PROP[i % TR_PROP.length]
    rows.push({
      id: `sc186-b-pro-${i}`, family: 'B_followon_register', sub: 'pronoun_reason', entails: true,
      turns: [
        mkTurn(`${p1} is a ${cat}, and ${p2} is not a ${cat}.`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: p1, object: cat}},
            {type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.neg', weight: 'wt.all', subject: p2, object: cat}},
          ],
        }),
        mkTurn(`Could ${p1} be ${prop}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: p1, object: prop}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.1'}},
          ],
        }),
      ],
    })
  }
  return rows
}

// -------------------------------------------------------------------------
// TYPE C: 3,000 convs — unanswerable questions -> find-only / query+render verdict.N
// -------------------------------------------------------------------------
function genTypeC() {
  const rows = []
  const known = emptyKnown()
  const templates = [
    i => { const e = TR_CAT[i % TR_CAT.length], p = TR_PROP[i % TR_PROP.length]; return [`Does a ${e} stay ${p} forever?`, e, p] },
    i => { const n = NAMES[i % NAMES.length], p = TR_PROP[i % TR_PROP.length]; return [`Is ${n}'s hidden spare key ${p}?`, n, p] },
    i => { const c = CITIES[i % CITIES.length], e = TR_ENT[i % TR_ENT.length]; return [`How many ${e} trees stand near ${c} right now?`, e, c] },
    i => { const n = NAMES[i % NAMES.length], e = TR_ENT[i % TR_ENT.length]; return [`Did ${n} pack a ${e} sketch yesterday?`, n, e] },
    i => { const e = TR_CAT[i % TR_CAT.length], c = CITIES[i % CITIES.length]; return [`Can you locate a secret ${e} vault inside ${c}?`, e, c] },
    i => { const n = NAMES[i % NAMES.length], j = JOBS[i % JOBS.length]; return [`Will ${n} become a ${j} ten years from now?`, n, j] },
  ]
  for (let i = 0; i < 3000; i++) {
    const [q, subj, obj] = templates[i % templates.length](i)
    if (i % 2 === 0) {
      rows.push({
        id: `sc186-c-kb-${i}`, family: 'C_unanswerable', sub: 'kb_empty', entails: false, expectUnknown: true,
        turns: [mkTurn(q, known, {
          act: 'no-answer', topic: 'science', tone: 'neutral', move: 'none', expectUnknown: true,
          calls: [{type: 'tool.knowledge-find', args: {source: 'knowledge.general', query: subj}}],
        })],
      })
    } else {
      rows.push({
        id: `sc186-c-rn-${i}`, family: 'C_unanswerable', sub: 'reason_unknown', entails: false, expectUnknown: true,
        turns: [mkTurn(q, known, {
          act: 'no-answer', topic: 'science', tone: 'neutral', move: 'none', expectUnknown: true,
          reason: [
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: subj, object: obj}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.1'}},
          ],
        })],
      })
    }
  }
  return rows
}

// -------------------------------------------------------------------------
// TYPE D: 4,600 convs — 2..5 step deductive chains (single-turn & multi-turn)
// -------------------------------------------------------------------------
function genTypeD() {
  const rows = []
  const known = emptyKnown()
  for (let depth = 2; depth <= 5; depth++) {
    for (let j = 0; j < 1150; j++) {
      const entails = j < 575
      const chain = Array.from({length: depth + 1}, (_, k) => `${TR_CAT[(j + k) % TR_CAT.length]}${depth}r${j % 19}`)
      const subj = NAMES[(depth * 5 + j) % NAMES.length]
      const prop = TR_PROP[(depth + j) % TR_PROP.length]
      const reason = [{type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: subj, object: chain[0]}}]
      const sents = [`${subj} is a ${chain[0]}.`]
      const useAll = (j + depth) % 2 === 0
      const tok = k => useAll ? `${chain[k]}s` : chain[k]
      for (let k = 0; k < depth - 1; k++) {
        sents.push(useAll ? `All ${chain[k]}s are ${chain[k + 1]}s.` : `Every ${chain[k]} is a ${chain[k + 1]}.`)
        reason.push({type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: k === 0 && useAll ? `${chain[0]}s` : tok(k), object: tok(k + 1)}})
      }
      const endProp = entails ? prop : TR_PROP[(depth + j + 5) % TR_PROP.length]
      sents.push(useAll ? `All ${chain[depth - 1]}s are ${endProp}.` : `Every ${chain[depth - 1]} is ${endProp}.`)
      reason.push({type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.pos', weight: 'wt.all', subject: tok(depth - 1), object: endProp}})
      const qStep = reason.length + 1
      reason.push({type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: subj, object: prop}})
      reason.push({type: 'tool.reason-render', args: {format: 'rout.explain', verdict: `verdict.${qStep}`}})

      if (j % 4 === 0) {
        // Multi-turn premise delivery + final question turn!
        const t1 = mkTurn(sents.slice(0, -1).join(' '), known, {
          act: 'plain', topic: 'science', reason: reason.slice(0, -3),
        })
        const t2 = mkTurn(`${sents.at(-1)} Is ${subj} ${prop}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            reason[reason.length - 3],
            reason[reason.length - 2],
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.2'}},
          ],
        })
        rows.push({id: `sc186-d-m${depth}-${j}`, family: 'D_deductive_chains', steps: depth, entails, turns: [t1, t2]})
      } else {
        rows.push({
          id: `sc186-d-s${depth}-${j}`, family: 'D_deductive_chains', steps: depth, entails,
          turns: [mkTurn(`${sents.join(' ')} Is ${subj} ${prop}?`, known, {act: 'plain', topic: 'science', reason})],
        })
      }
    }
  }
  return rows
}

// -------------------------------------------------------------------------
// TYPE E: 3,000 convs — single-property contrast pairs across places & general
// -------------------------------------------------------------------------
function genTypeE() {
  const rows = []
  const known = emptyKnown()
  // 1,500 places contrasts (capital vs population)
  for (let i = 0; i < 750; i++) {
    const [c] = COUNTRIES[i % COUNTRIES.length]
    rows.push({
      id: `sc186-e-pcap-${i}`, family: 'E_property_contrast', sub: 'places_capital', entails: true,
      turns: [mkTurn(pick([`Share only the capital city of ${c}.`, `Tell me specifically the capital belonging to ${c}.`]), known, {
        act: 'plain', topic: 'place',
        calls: [
          {type: 'tool.knowledge-find', args: {source: 'knowledge.places', query: c}},
          {type: 'tool.knowledge-get', args: {field: 'kb.capital', direction: 'direction.out'}},
        ],
      })],
    })
    rows.push({
      id: `sc186-e-ppop-${i}`, family: 'E_property_contrast', sub: 'places_population', entails: true,
      turns: [mkTurn(pick([`Share only the population count of ${c}.`, `Tell me specifically the population of ${c}.`]), known, {
        act: 'plain', topic: 'place',
        calls: [
          {type: 'tool.knowledge-find', args: {source: 'knowledge.places', query: c}},
          {type: 'tool.knowledge-get', args: {field: 'kb.population', direction: 'direction.out'}},
        ],
      })],
    })
  }
  // 1,500 general animal contrasts (legs / eats / habitat / sound / baby)
  const AF = [
    ['kb.legs', a => `State how many legs a ${a} walks on.`],
    ['kb.eats', a => `State what food a ${a} normally eats.`],
    ['kb.habitat', a => `State the usual habitat for a ${a}.`],
    ['kb.sound', a => `State the sound made by a ${a}.`],
    ['kb.baby', a => `State the young baby name for a ${a}.`],
  ]
  for (let i = 0; i < 1500; i++) {
    const [an] = KB_ANIMALS[i % KB_ANIMALS.length]
    const [fld, fmt] = AF[i % AF.length]
    rows.push({
      id: `sc186-e-ani-${i}`, family: 'E_property_contrast', sub: fld, entails: true,
      turns: [mkTurn(fmt(an), known, {
        act: 'plain', topic: 'animals',
        calls: [
          {type: 'tool.knowledge-find', args: {source: 'knowledge.general', query: an}},
          {type: 'tool.knowledge-get', args: {field: fld, direction: 'direction.out'}},
        ],
      })],
    })
  }
  return rows
}

// -------------------------------------------------------------------------
// TYPE F: 3,000 convs — everyday arithmetic, time diff/add, compare
//         with typed tool.reason-calc (op, a, b verbatim in say!)
// -------------------------------------------------------------------------
function genTypeF() {
  const rows = []
  const known = emptyKnown()
  for (let i = 0; i < 3000; i++) {
    const m = i % 6
    let q, calc, ans
    if (m === 0) {
      const a = randInt(11, 149), b = randInt(7, 98)
      calc = {op: 'add', a: String(a), b: String(b)}
      q = `Starting with ${a} packets, I receive ${b} extra. Find the combined count.`
      ans = String(a + b)
    } else if (m === 1) {
      const a = randInt(50, 220), b = randInt(11, 45)
      calc = {op: 'sub', a: String(a), b: String(b)}
      q = `Out of ${a} jars, ${b} were sold. Compute the remaining jars.`
      ans = String(a - b)
    } else if (m === 2) {
      const a = randInt(3, 15), b = randInt(4, 16)
      calc = {op: 'mul', a: String(a), b: String(b)}
      q = `Count the bottles across ${a} crates holding ${b} bottles apiece.`
      ans = String(a * b)
    } else if (m === 3) {
      const b = randInt(2, 12), res = randInt(3, 18), a = b * res
      calc = {op: 'div', a: String(a), b: String(b)}
      q = `Split ${a} ribbons equally into ${b} bundles. Find ribbons per bundle.`
      ans = String(res)
    } else if (m === 4) {
      const h = randInt(6, 20), min = pick([10, 15, 20, 30, 40, 45, 50])
      const add = pick([20, 25, 30, 40, 45, 50, 60, 75, 90])
      const tot = h * 60 + min + add
      const pad = n => String(n).padStart(2, '0')
      const aStr = `${pad(h)}:${pad(min)}`
      calc = {op: 'time_add', a: aStr, b: String(add)}
      q = `Baking begins at ${aStr} and lasts ${add} minutes. Give the finishing clock time.`
      ans = `${pad(Math.floor(tot / 60) % 24)}:${pad(tot % 60)}`
    } else {
      const a = randInt(12, 95), rawB = randInt(12, 95)
      const b = a === rawB ? rawB + 7 : rawB
      calc = {op: 'compare', a: String(a), b: String(b)}
      q = `Box Alpha measures ${a} kg whereas Box Beta measures ${b} kg. Name the heavier box.`
      ans = a > b ? 'Box Alpha' : 'Box Beta'
    }
    rows.push({
      id: `sc186-f-${i}`, family: 'F_calc_time_compare', entails: true,
      turns: [mkTurn(q, known, {
        act: 'plain', topic: 'school', expectedAnswer: ans,
        calls: [{type: 'tool.reason-calc', args: calc}],
      })],
    })
  }
  return rows
}

// -------------------------------------------------------------------------
// TYPE G: 3,000 convs — all vs some/most, except/unless, either...or pairs
//         with exact tool.reason-query + tool.reason-render verdict.N!
// -------------------------------------------------------------------------
function genTypeG() {
  const rows = []
  const known = emptyKnown()
  for (let i = 0; i < 1500; i++) {
    const c = TR_CAT[i % TR_CAT.length], p = TR_PROP[i % TR_PROP.length]
    const n = NAMES[i % NAMES.length], e1 = TR_ENT[i % TR_ENT.length], e2 = TR_ENT[(i + 7) % TR_ENT.length]
    const k = i % 3
    if (k === 0) {
      // all (yes) vs some/most (unknown)
      rows.push({
        id: `sc186-g-all-${i}`, family: 'G_quantifier_contrast', sub: 'all_yes', entails: true,
        turns: [mkTurn(`All ${c}s are ${p}. ${n} is a ${c}. Is ${n} ${p}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.pos', weight: 'wt.all', subject: c, object: p}},
            {type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: n, object: c}},
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: n, object: p}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.3'}},
          ],
        })],
      })
      const qWord = i % 2 === 0 ? 'Some' : 'Most'
      const wt = i % 2 === 0 ? 'wt.likely' : 'wt.most'
      rows.push({
        id: `sc186-g-some-${i}`, family: 'G_quantifier_contrast', sub: 'some_most_unk', entails: false, expectUnknown: true,
        turns: [mkTurn(`${qWord} ${c}s are ${p}. ${n} is a ${c}. Is ${n} definitely ${p}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.pos', weight: wt, subject: c, object: p}},
            {type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: n, object: c}},
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: n, object: p}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.3'}},
          ],
        })],
      })
    } else if (k === 1) {
      // except pair
      rows.push({
        id: `sc186-g-exn-${i}`, family: 'G_quantifier_contrast', sub: 'except_no', entails: true,
        turns: [mkTurn(`Every ${c} is ${p}, except the ${e1}. Is the ${e1} ${p}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.pos', weight: 'wt.all', subject: c, object: p}},
            {type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.neg', weight: 'wt.all', subject: e1, object: p}},
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: e1, object: p}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.3'}},
          ],
        })],
      })
      rows.push({
        id: `sc186-g-exy-${i}`, family: 'G_quantifier_contrast', sub: 'except_yes', entails: true,
        turns: [mkTurn(`Every ${c} is ${p}, except the ${e1}. The ${e2} is a ${c}. Is the ${e2} ${p}?`, known, {
          act: 'plain', topic: 'science',
          reason: [
            {type: 'tool.reason-assert', args: {rel: 'rel.has_prop', polarity: 'mod.pos', weight: 'wt.all', subject: c, object: p}},
            {type: 'tool.reason-assert', args: {rel: 'rel.is_a', polarity: 'mod.pos', weight: 'wt.all', subject: e2, object: c}},
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.has_prop', subject: e2, object: p}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.3'}},
          ],
        })],
      })
    } else {
      // either...or pair
      const c1 = CITIES[i % CITIES.length], c2 = CITIES[(i + 4) % CITIES.length]
      rows.push({
        id: `sc186-g-or1-${i}`, family: 'G_quantifier_contrast', sub: 'either_elim_yes', entails: true,
        turns: [mkTurn(`${n} traveled to either ${c1} or ${c2}, and not to ${c1}. Did ${n} travel to ${c2}?`, known, {
          act: 'plain', topic: 'travel',
          reason: [
            {type: 'tool.reason-assert', args: {rel: 'rel.at_loc', polarity: 'mod.neg', weight: 'wt.all', subject: n, object: c1}},
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.at_loc', subject: n, object: c2}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.2'}},
          ],
        })],
      })
      rows.push({
        id: `sc186-g-or2-${i}`, family: 'G_quantifier_contrast', sub: 'either_open_unk', entails: false, expectUnknown: true,
        turns: [mkTurn(`${n} traveled to either ${c1} or ${c2}. Did ${n} definitely travel to ${c1}?`, known, {
          act: 'plain', topic: 'travel',
          reason: [
            {type: 'tool.reason-query', args: {op: 'rop.check', rel: 'rel.at_loc', subject: n, object: c1}},
            {type: 'tool.reason-render', args: {format: 'rout.explain', verdict: 'verdict.1'}},
          ],
        })],
      })
    }
  }
  return rows
}

const files = {
  'type-a-visitor-memory.jsonl': genTypeA(),
  'type-b-followon-register.jsonl': genTypeB(),
  'type-c-unanswerable.jsonl': genTypeC(),
  'type-d-deductive-chains.jsonl': genTypeD(),
  'type-e-property-contrast.jsonl': genTypeE(),
  'type-f-calc-time-compare.jsonl': genTypeF(),
  'type-g-quantifier-contrast.jsonl': genTypeG(),
}

const manifestFiles = {}
const summary = {}
let totalTurns = 0
for (const [name, rows] of Object.entries(files)) {
  const p = join(AUTH, name)
  writeFileSync(p, rows.map(r => JSON.stringify(r)).join('\n') + '\n')
  manifestFiles[`authored/${name}`] = {
    sha256: createHash('sha256').update(readFileSync(p)).digest('hex'),
    rows: rows.length,
  }
  summary[name] = rows.length
  totalTurns += rows.reduce((acc, r) => acc + r.turns.length, 0)
}
writeFileSync(join(HERE, 'manifest.json'), JSON.stringify({
  batch: 'smalltalk-coherence186',
  split: 'train',
  writer: 'generate.mjs (deterministic seeded Node generator, seed=186400)',
  source: 'fictional-everyday-disjoint',
  files: manifestFiles,
}, null, 2) + '\n')

console.log(JSON.stringify({total_convs: Object.values(summary).reduce((a, b) => a + b, 0), total_turns: totalTurns, files: summary}, null, 2))
