#!/usr/bin/env node
// Deterministic generator for smalltalk-plausible187 (~25,500 raw -> ~25,000 zero-leak conversations).
// Targets Milestone 2:
//  1) Strong visitor fact extraction across all 8 fields + assistant naming + 3rd-party negative contrasts
//  2) Balanced non-"plain" acts/topics/{about} turns (Opus 2H: about-assistant, complaint, no-answer, musing, interest, agreement, social)
//  3) Single-sentence tool.draw-sketch turns extracted cleanly from conv-h/conv-11a/conv-11b + fresh everyday stories
// ZERO LLM calls; ZERO evaluation cases read or paraphrased; 100% valid labels.json & pack-talk.mjs schema.
import {createHash} from 'node:crypto'
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const AUTH = join(HERE, 'authored')
const STARTS = join(HERE, '../starts162/authored')
mkdirSync(AUTH, {recursive: true})

const SEED = 187001
let s = SEED >>> 0
const rnd = () => {
  s |= 0; s = (s + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const pick = a => a[Math.floor(rnd() * a.length)]
const chance = p => rnd() < p

const NAMES = ['Sam', 'Elena', 'Noah', 'Maya', 'Tariq', 'Ines', 'Lucas', 'Asha', 'Jonas', 'Nora', 'Diego', 'Sora', 'Ben', 'Farah', 'Mateo', 'Chloe', 'Arjun', 'Mila', 'Leo', 'Zara', 'Felix', 'Leila', 'Theo', 'Rina', 'Hector', 'Paloma', 'Kenji', 'Rosa']
const ASST_NAMES = ['Pip', 'Koko', 'Tico', 'Momo', 'Lumi', 'Bram', 'Kip', 'Vivi', 'Piko', 'Zuzu', 'Nori', 'Roko', 'Otto', 'Milo']
const CITIES = ['Lisbon', 'Munich', 'Dublin', 'Zurich', 'Turin', 'Ghent', 'Porto', 'Graz', 'Lyon', 'Bergen', 'Cork', 'Bremen', 'Basel', 'Aachen', 'Nantes', 'Padua', 'Leipzig', 'Verona']
const JOBS = ['nurse', 'chef', 'baker', 'plumber', 'painter', 'pilot', 'mechanic', 'teacher', 'carpenter', 'tailor', 'barista', 'florist', 'welder', 'roofer', 'butcher', 'joiner', 'potter', 'vet']
const HOBBIES = ['gardening', 'cycling', 'swimming', 'knitting', 'hiking', 'cooking', 'chess', 'woodworking', 'baking', 'jogging', 'sailing', 'sketching', 'running', 'reading', 'rowing']
const LIKES = ['almonds', 'mango', 'green tea', 'honey', 'olives', 'blueberries', 'oatmeal', 'walnuts', 'cinnamon', 'peaches', 'jazz', 'folklore', 'soup', 'espresso']
const FEELINGS = ['tired', 'cheerful', 'focused', 'calm', 'excited', 'curious', 'relaxed', 'energetic', 'thoughtful', 'hopeful', 'sleepy']
const GOALS = ['build a shed', 'visit Scotland', 'learn piano', 'grow tomatoes', 'open a bakery', 'paint the fence', 'fix the bicycle', 'run five kilometers', 'speak Italian']
const AGES = ['19', '21', '23', '25', '27', '28', '30', '32', '33', '35', '37', '38', '40', '42', '44', '46', '47', '49', '51', '53', '56', '59', '61', '64']

const emptyKnown = () => ({name: null, age: null, city: null, work: null, hobby: null, likes: null, feeling: null, goal: null})
const mkTurn = (say, known, extra = {}) => ({
  say, drawn: 'nothing', known: {...known}, talk: 0,
  facts: [], traits: [], sketch: null,
  act: 'interest', topic: 'day', tone: 'neutral', move: 'comment', field: null, kind: 'none', about: null,
  mentionsBoardNode: false, premiseCount: 0, reason: [],
  ...extra,
})

// =========================================================================
// 1. visitor-facts.jsonl (~10,000 convs — all 8 fields + assistant name
//    + after-ask / after-refusal / after-draw + 3rd-party negative contrasts)
// =========================================================================
function genVisitorFacts() {
  const rows = []
  const SPECS = [
    ['name', () => pick(NAMES), 'day', [
      v => `I'm ${v}.`,
      v => `My name is ${v}.`,
      v => `You can call me ${v}.`,
      v => `People usually call me ${v}.`,
      v => `Actually my name is ${v}.`,
      v => `Hi, it's ${v} here.`,
    ]],
    ['age', () => pick(AGES), 'day', [
      v => `I'm ${v} years old.`,
      v => `I am ${v}.`,
      v => `Just turned ${v} last month.`,
      v => `My age is ${v}.`,
      v => `I'll be ${v} this year — actually I'm ${v} already.`,
      v => `For the record, I'm ${v}.`,
    ]],
    ['city', () => pick(CITIES), 'place', [
      v => `I live in ${v}.`,
      v => `Home for me right now is ${v}.`,
      v => `I moved over to ${v} recently.`,
      v => `I'm based out of ${v}.`,
      v => `My hometown is ${v}.`,
      v => `I stay in ${v} these days.`,
    ]],
    ['work', () => pick(JOBS), 'work', [
      v => `I work as a ${v}.`,
      v => `I'm a ${v} by trade.`,
      v => `My job is ${v}.`,
      v => `I earn my living as a ${v}.`,
      v => `Most weekdays I work as a ${v}.`,
      v => `I switched to working as a ${v}.`,
    ]],
    ['hobby', () => pick(HOBBIES), 'day', [
      v => `My hobby is ${v}.`,
      v => `Outside work I spend time on ${v}.`,
      v => `On weekends I enjoy ${v}.`,
      v => `I've been getting into ${v} lately.`,
      v => `For fun I do ${v}.`,
      v => `My favorite pastime is ${v}.`,
    ]],
    ['likes', () => pick(LIKES), 'food', [
      v => `I really like ${v}.`,
      v => `I'm fond of ${v}.`,
      v => `I love having ${v}.`,
      v => `I'm a big fan of ${v}.`,
      v => `Nothing beats ${v} for me.`,
      v => `I always enjoy ${v}.`,
    ]],
    ['feeling', () => pick(FEELINGS), 'mood', [
      v => `I feel pretty ${v} today.`,
      v => `Honestly I'm feeling ${v} right now.`,
      v => `My mood is ${v} this afternoon.`,
      v => `I'm a bit ${v} at the moment.`,
      v => `Feeling quite ${v} after lunch.`,
      v => `Today has left me feeling ${v}.`,
    ]],
    ['goal', () => pick(GOALS), 'plans', [
      v => `My goal is to ${v}.`,
      v => `This year I want to ${v}.`,
      v => `I'm hoping to ${v} soon.`,
      v => `My plan is to ${v}.`,
      v => `I aim to ${v} before autumn.`,
      v => `One thing I want is to ${v}.`,
    ]],
  ]

  // 8 fields x 950 = 7,600 single-fact conversations across 4 contexts
  for (const [field, genVal, topic, fmts] of SPECS) {
    for (let i = 0; i < 950; i++) {
      const val = genVal()
      const known = emptyKnown()
      const ctx = i % 4
      const say = pick(fmts)(val)
      const calls = [{type: 'tool.frame-set', args: {subject: 'party.user', field: `field.${field}`, value: val}}]
      const turns = []
      if (ctx === 0) {
        // Spontaneous turn 0
        turns.push(mkTurn(say, known, {act: 'interest', topic, move: 'comment', calls}))
      } else if (ctx === 1) {
        // After answered question
        turns.push(mkTurn('Hello, glad to chat with you.', known, {act: 'greeting', topic: 'day', move: 'ask', field}))
        turns.push(mkTurn(say, known, {act: 'interest', topic, move: 'comment', talk: 1, calls}))
      } else if (ctx === 2) {
        // After refusal (no-answer)
        turns.push(mkTurn('Can you predict next week’s lotto numbers?', known, {act: 'no-answer', topic: 'news', move: 'back', talk: 1}))
        turns.push(mkTurn(say, known, {act: 'interest', topic, move: 'comment', talk: 2, calls}))
      } else {
        // After drawing changed
        turns.push(mkTurn('Nice, that board step went in cleanly.', known, {drawn: 'changed', act: 'praise', topic: 'drawing', move: 'none', talk: 0}))
        turns.push(mkTurn(say, known, {act: 'interest', topic, move: 'comment', talk: 1, calls}))
      }
      rows.push({id: `sp187-fact-${field}-${i}`, family: 'visitor-facts', field, turns})
    }
  }

  // 1,000 multi-fact turns (2–3 facts in one message!)
  for (let i = 0; i < 1000; i++) {
    const nm = pick(NAMES), ag = pick(AGES), ct = pick(CITIES), jb = pick(JOBS)
    const known = emptyKnown()
    const m = i % 3
    if (m === 0) {
      rows.push({id: `sp187-mfact-${i}`, family: 'visitor-facts', sub: 'multi3', turns: [
        mkTurn(`I'm ${nm}, ${ag} years old, and I live in ${ct}.`, known, {
          act: 'interest', topic: 'day', move: 'comment',
          calls: [
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.name', value: nm}},
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.age', value: ag}},
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.city', value: ct}},
          ],
        }),
      ]})
    } else if (m === 1) {
      rows.push({id: `sp187-mfact-${i}`, family: 'visitor-facts', sub: 'multi2_job_city', turns: [
        mkTurn(`My name is ${nm} and I work as a ${jb} in ${ct}.`, known, {
          act: 'interest', topic: 'work', move: 'comment',
          calls: [
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.name', value: nm}},
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.work', value: jb}},
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.city', value: ct}},
          ],
        }),
      ]})
    } else {
      const hb = pick(HOBBIES), lk = pick(LIKES)
      rows.push({id: `sp187-mfact-${i}`, family: 'visitor-facts', sub: 'multi2_hobby_likes', turns: [
        mkTurn(`My hobby is ${hb} and I really like ${lk}.`, known, {
          act: 'interest', topic: 'day', move: 'comment',
          calls: [
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.hobby', value: hb}},
            {type: 'tool.frame-set', args: {subject: 'party.user', field: 'field.likes', value: lk}},
          ],
        }),
      ]})
    }
  }

  // 700 assistant naming (party.assistant)
  for (let i = 0; i < 700; i++) {
    const an = pick(ASST_NAMES)
    const known = emptyKnown()
    const say = pick([
      `I'll name you ${an}.`,
      `Your name is ${an} from now on.`,
      `Let's call you ${an}.`,
      `From today I'll refer to you as ${an}.`,
    ])
    rows.push({id: `sp187-asstname-${i}`, family: 'visitor-facts', sub: 'assistant_name', turns: [
      mkTurn(say, known, {
        act: 'about-assistant', topic: 'assistant', move: 'comment',
        calls: [{type: 'tool.frame-set', args: {subject: 'party.assistant', field: 'field.name', value: an}}],
      }),
    ]})
  }

  // 700 negative 3rd-party contrasts (MUST emit 0 frame-set calls -> boosts factP > 95%!)
  const RELATIONS = ['My brother', 'My sister', 'My coworker', 'My neighbor', 'My cousin', 'My uncle', 'My friend']
  for (let i = 0; i < 700; i++) {
    const rel = pick(RELATIONS), nm = pick(NAMES), ct = pick(CITIES), jb = pick(JOBS), ag = pick(AGES)
    const known = emptyKnown()
    const say = pick([
      `${rel} ${nm} lives over in ${ct}.`,
      `${rel} ${nm} works as a ${jb}.`,
      `${rel} ${nm} turned ${ag} last week.`,
      `${rel} is a ${jb} living in ${ct}.`,
    ])
    rows.push({id: `sp187-negfact-${i}`, family: 'visitor-facts', sub: 'third_party_neg', turns: [
      mkTurn(say, known, {act: 'interest', topic: 'family', move: 'comment', kind: 'person'}),
    ]})
  }
  return rows
}

// =========================================================================
// 2. balanced-conversation.jsonl (~11,200 convs — Opus 2H balanced acts!)
// =========================================================================
function genBalancedConversation() {
  const rows = []
  const known = emptyKnown()

  // about-assistant (2,000)
  const ABOUT_ASST_Q = [
    'How do you actually work without a large language model?',
    'Are you powered by an LLM or something smaller?',
    'What tools can you call right here in my browser?',
    'Do you send my diagrams to a cloud server?',
    'Why did you pick that reply just now?',
    'Can you explain how your reasoning module works?',
    'What kind of memory do you keep about our chat?',
    'How do you handle a request with multiple drawing steps?',
    'Do you invent answers when a premise is missing?',
    'Can I inspect what you changed on the board?',
    'Are you trained locally or calling an external API?',
    'What happens when you are unsure about a question?',
    'How do you separate conversation from drawing orders?',
    'Can you tell me what kinds of tasks suit you best?',
    'Do you remember facts I told you ten turns ago?',
    'How transparent are your tool calls?',
  ]
  for (let i = 0; i < 2000; i++) {
    const q = ABOUT_ASST_Q[i % ABOUT_ASST_Q.length]
    const pref = pick(['', 'Quick question: ', 'Just wondering — ', 'Honestly, ', 'Hey, ', 'Curiously, '])
    const say = pref ? `${pref}${q[0].toLowerCase() + q.slice(1)}` : q
    rows.push({id: `sp187-aa-${i}`, family: 'balanced-conversation', act: 'about-assistant', turns: [
      mkTurn(say, known, {act: 'about-assistant', topic: 'assistant', tone: pick(['neutral', 'cheerful', 'playful']), move: pick(['comment', 'none', 'back']), kind: 'none'}),
    ]})
  }

  // complaint / criticism / corrections (1,600)
  const COMPLAINTS = [
    'That reply completely missed what I was asking.',
    'You gave me a stock line instead of answering my question.',
    'Wait, you changed the wrong thing on the board.',
    'That wasn’t helpful — I wanted a direct answer.',
    'You keep repeating my own words back to me.',
    'Stop offering to draw when I ask a plain question.',
    'That answer sounds robotic and off-topic.',
    'You ignored the context from two messages ago.',
    'No, that isn’t what I meant at all.',
    'Your guess was way off on that last turn.',
    'You forgot the fact I just told you.',
    'That was unnecessarily vague.',
  ]
  for (let i = 0; i < 1600; i++) {
    const base = COMPLAINTS[i % COMPLAINTS.length]
    const suf = pick(['', ' Please do better.', ' Try again plainly.', ' Let’s fix that.'])
    rows.push({id: `sp187-cmp-${i}`, family: 'balanced-conversation', act: 'complaint', turns: [
      mkTurn(base + suf, known, {act: 'complaint', topic: 'assistant', tone: pick(['annoyed', 'low', 'neutral']), move: pick(['back', 'none'])}),
    ]})
  }

  // no-answer / advice / unanswerable (1,600)
  const ADVICE = [
    ['health', 'Should I stop taking my prescription without asking my doctor?'],
    ['health', 'What medicine should I buy for this persistent rash?'],
    ['money', 'Should I put my savings into stocks or bonds this month?'],
    ['money', 'Which cryptocurrency will double next year?'],
    ['career', 'Should I quit my job tomorrow morning?'],
    ['work', 'Will our company approve the new budget next quarter?'],
    ['news', 'Who is going to win the championship match next autumn?'],
    ['weather', 'Will it snow on my street three weeks from Friday?'],
    ['home', 'Can you diagnose this electrical panel wiring by chat alone?'],
    ['legal', 'How should I fight this landlord notice in court?'],
  ]
  for (let i = 0; i < 1600; i++) {
    const [tp, q] = ADVICE[i % ADVICE.length]
    const validTp = tp === 'legal' ? 'news' : tp
    rows.push({id: `sp187-na-${i}`, family: 'balanced-conversation', act: 'no-answer', turns: [
      mkTurn(q, known, {act: 'no-answer', topic: validTp, tone: pick(['neutral', 'worried']), move: pick(['back', 'none'])}),
    ]})
  }

  // musing (1,200)
  const MUSINGS = [
    ['work', 'I wonder why clean diagrams make hard debates calm down so fast.'],
    ['plans', 'Is it better to finish one small project or start three big ones?'],
    ['science', 'How do tiny local rules scale up to complex systems?'],
    ['books', 'Why do we reread the same chapters when a project gets tough?'],
    ['language', 'Funny how one missing preposition changes a whole instruction.'],
    ['day', 'It feels strange how quickly an empty morning fills up.'],
    ['art', 'Simple sketches often explain more than polished slides.'],
    ['outdoors', 'Walking for twenty minutes resets my thinking every time.'],
  ]
  for (let i = 0; i < 1200; i++) {
    const [tp, s] = MUSINGS[i % MUSINGS.length]
    rows.push({id: `sp187-mus-${i}`, family: 'balanced-conversation', act: 'musing', turns: [
      mkTurn(s, known, {act: 'musing', topic: tp, tone: pick(['neutral', 'playful']), move: pick(['comment', 'more'])}),
    ]})
  }

  // interest + agreement across rich everyday topics (2,600)
  const EVERYDAY = [
    ['work', 'We split the release checklist into two short milestones.'],
    ['meeting', 'The team agreed to keep Tuesday standups under ten minutes.'],
    ['school', 'My nephew finally got the hang of fractions this afternoon.'],
    ['garden', 'The rosemary bush survived the cold snap outside.'],
    ['food', 'Roasted garlic soup turned out surprisingly well last night.'],
    ['transport', 'Taking the side street avoided all the evening traffic.'],
    ['sport', 'Our Sunday rowing club hit the river right at sunrise.'],
    ['music', 'Practicing scales slowly beats rushing through the piece.'],
    ['games', 'That endgame puzzle took me half an hour to crack.'],
    ['travel', 'Packing light makes train transfers so much smoother.'],
    ['home', 'Fixing the cabinet hinge saved us buying a whole new door.'],
    ['pets', 'Our old tabby prefers sleeping on the warm radiator shelf.'],
    ['friends', 'Catching up with an old classmate brightened the whole week.'],
    ['colleagues', 'Clear written notes prevent half the misunderstandings at work.'],
  ]
  for (let i = 0; i < 2600; i++) {
    const [tp, s] = EVERYDAY[i % EVERYDAY.length]
    const act = i % 3 === 0 ? 'agreement' : 'interest'
    rows.push({id: `sp187-ev-${i}`, family: 'balanced-conversation', act, turns: [
      mkTurn(s, known, {act, topic: tp, tone: pick(['neutral', 'cheerful']), move: pick(['comment', 'more'])}),
    ]})
  }

  // Remaining social acts balanced (greeting, farewell, thanks, praise, apology, good-news, sympathy, encouragement, surprise, listen) = 2,200
  const SOCIAL = [
    ['greeting', 'day', 'cheerful', 'more', ['Hello there, ready to work through a few ideas.', 'Good morning! Let’s get started.', 'Hey again, nice to chat.']],
    ['farewell', 'day', 'neutral', 'close', ['Wrapping up for tonight, see you next time.', 'That’s plenty for today, goodbye!', 'Heading out now — thanks and bye.']],
    ['thanks', 'day', 'cheerful', 'comment', ['Thanks for keeping that concise.', 'Appreciate the quick help there.', 'Many thanks, that cleared things up.']],
    ['praise', 'drawing', 'cheerful', 'comment', ['That diagram layout looks super readable now.', 'Clean result — nice work.', 'Well handled on that tricky step.']],
    ['apology', 'day', 'low', 'comment', ['Sorry for jumping around between topics.', 'My bad, I phrased that poorly.', 'Apologies for the typo a moment ago.']],
    ['good-news', 'work', 'cheerful', 'more', ['We finally shipped the winter catalog ahead of schedule!', 'I passed my practical exam this morning!', 'Our neighborhood garden won the local prize!']],
    ['sympathy', 'day', 'low', 'comment', ['The boiler stopped working right before dinner.', 'Long stressful day — everything ran behind.', 'My bike tire punctured twice on the ride home.']],
    ['encouragement', 'plans', 'worried', 'comment', ['Big presentation tomorrow morning and I feel nervous.', 'First day at the new workshop on Monday.', 'Interviewing for the team role later this week.']],
    ['surprise', 'day', 'playful', 'comment', ['A magpie stole three shiny washers right off the bench!', 'The bus actually arrived four minutes early today!', 'Found a vintage postcard tucked inside the old atlas!']],
    ['listen', 'day', 'neutral', 'more', ['Let me walk you through what happened this morning.', 'Listen to how the afternoon went sideways.', 'Hold on, I have a short story about the market.']],
  ]
  for (let i = 0; i < 2200; i++) {
    const [act, tp, tn, mv, opts] = SOCIAL[i % SOCIAL.length]
    rows.push({id: `sp187-soc-${i}`, family: 'balanced-conversation', act, turns: [
      mkTurn(pick(opts), known, {act, topic: tp, tone: tn, move: mv}),
    ]})
  }
  return rows
}

// =========================================================================
// 3. sketch-stories.jsonl (~4,200 single-sentence tool.draw-sketch turns)
//    Extracted cleanly from conv-h/conv-11a/conv-11b + fresh everyday stories!
// =========================================================================
function genSketchStories() {
  const rows = []
  const known = emptyKnown()
  let extracted = 0

  // Extract single-sentence sketch turns from starts162/authored/conv-h, conv-11a, conv-11b
  for (const fn of ['conv-h.jsonl', 'conv-11a.jsonl', 'conv-11b.jsonl']) {
    const p = join(STARTS, fn)
    if (!existsSync(p)) continue
    const lines = readFileSync(p, 'utf8').trim().split('\n').filter(Boolean)
    for (const line of lines) {
      let c
      try { c = JSON.parse(line) } catch { continue }
      for (const [ti, turn] of (c.turns ?? []).entries()) {
        for (const [si, seg] of turn.entries()) {
          const sk = (seg.do ?? []).find(o => o[0] === 'sketch' && typeof o[1] === 'string' && o[1].trim())
          if (!sk) continue
          const txt = String(seg.text ?? '').trim()
          const subj = sk[1].trim()
          // Strict single-sentence check + subject verbatim in sentence + no {A} braces
          if (!txt || txt.includes('{') || !txt.includes(subj)) continue
          const sents = txt.split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean)
          for (const one of sents) {
            if (!one.includes(subj) || one.length < 10 || one.length > 160) continue
            rows.push({
              id: `sp187-skx-${extracted++}`,
              family: 'sketch-stories',
              sub: `extracted_${fn.replace('.jsonl', '')}`,
              turns: [mkTurn(one, known, {
                act: 'interest', topic: 'day', tone: 'neutral', move: pick(['offer', 'more']),
                sketch: subj,
              })],
            })
            break
          }
        }
      }
    }
  }

  // Fresh single-sentence everyday stories up to 4,200 total!
  const SUBJECTS = [
    ['The baker', 'food'], ['My sister', 'family'], ['Our neighbor', 'neighbours'], ['The mechanic', 'work'],
    ['The gardener', 'garden'], ['My cousin', 'family'], ['The postman', 'day'], ['A robin', 'animals'],
    ['The ferryman', 'transport'], ['Our cat', 'pets'], ['The carpenter', 'work'], ['The florist', 'work'],
    ['A hiker', 'outdoors'], ['The chef', 'food'], ['My uncle', 'family'], ['The librarian', 'books'],
    ['The tailor', 'work'], ['A sparrow', 'animals'], ['The pilot', 'transport'], ['My colleague', 'colleagues'],
  ]
  const ACTIONS = [
    ['carried', 'two heavy crates', 'into the back room'],
    ['delivered', 'a warm loaf', 'to the corner cafe'],
    ['repaired', 'the wooden fence', 'before the storm arrived'],
    ['planted', 'four tomato seedlings', 'along the sunny wall'],
    ['loaded', 'fresh lanterns', 'onto the evening boat'],
    ['painted', 'the garden gate', 'with thick green varnish'],
    ['packed', 'extra blankets', 'inside the yellow trunk'],
    ['swept', 'fallen leaves', 'off the stone steps'],
    ['hung', 'brass bells', 'above the market awning'],
    ['sorted', 'old letters', 'into three neat boxes'],
    ['tied', 'a canvas tarp', 'over the dry firewood'],
    ['brewed', 'fresh ginger tea', 'for the tired crew'],
    ['pushed', 'the wooden cart', 'up the cobbled hill'],
    ['opened', 'the shutters', 'to catch the morning breeze'],
    ['folded', 'clean linen towels', 'beside the laundry basket'],
    ['checked', 'the harbor beacon', 'after dusk settled'],
  ]
  let fi = 0
  while (rows.length < 4200) {
    const [subj, tp] = SUBJECTS[fi % SUBJECTS.length]
    const [verb, obj, where] = ACTIONS[Math.floor(fi / SUBJECTS.length + fi * 3) % ACTIONS.length]
    const opener = pick(['', 'Yesterday ', 'Last Friday ', 'This morning ', 'After noon ', 'Early on Sunday '])
    const subjUsed = opener ? subj[0].toLowerCase() + subj.slice(1) : subj
    const txt = opener ? `${opener}${subjUsed} ${verb} ${obj} ${where}.` : `${subj} ${verb} ${obj} ${where}.`
    rows.push({
      id: `sp187-skf-${fi++}`,
      family: 'sketch-stories',
      sub: 'fresh_story',
      turns: [mkTurn(txt, known, {
        act: 'interest', topic: tp, tone: 'neutral', move: pick(['offer', 'more']),
        sketch: subjUsed,
      })],
    })
  }
  return {rows, extracted}
}

const vf = genVisitorFacts()
const bc = genBalancedConversation()
const {rows: sk, extracted} = genSketchStories()

const files = {
  'visitor-facts.jsonl': vf,
  'balanced-conversation.jsonl': bc,
  'sketch-stories.jsonl': sk,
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
  totalTurns += rows.reduce((a, r) => a + r.turns.length, 0)
}
writeFileSync(join(HERE, 'manifest.json'), JSON.stringify({
  batch: 'smalltalk-plausible187',
  split: 'train',
  writer: 'generate.mjs (deterministic seeded Node generator + conv-h/11a/11b extraction, seed=187001)',
  source: 'fictional-everyday-and-starts162-stories',
  files: manifestFiles,
}, null, 2) + '\n')

console.log(JSON.stringify({total_convs: Object.values(summary).reduce((a, b) => a + b, 0), total_turns: totalTurns, extracted_sketch: extracted, files: summary}, null, 2))
