#!/usr/bin/env node
// Deterministic generator for textvsa-drawing186: fresh everyday vocabulary, 6 pure-drawing categories.
// ZERO evaluation cases read, copied, or paraphrased. Pure seeded JS.
import {mkdirSync, writeFileSync} from 'node:fs'
import {join, dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const getArg = (flag, fallback) => {
  const i = args.indexOf(flag)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const SEED = Number(getArg('--seed', '186001'))
const SCALE = Number(getArg('--scale', '1'))
const OUT_DIR = getArg('--out', HERE)

// Deterministic mulberry32 PRNG
function makeRng(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = makeRng(SEED)
const pick = arr => arr[Math.floor(rnd() * arr.length)]
const randInt = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1))
const chance = p => rnd() < p
function shuffle(arr) {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
function cap(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : s
}
function lcFirst(s) {
  return !s || s.startsWith('{') ? s : s[0].toLowerCase() + s.slice(1)
}

// Fresh everyday vocabulary families (no overlap with reserved layout/colour/shape/size/direction/kind words).
const RESERVED = new Set(
  (
    'red green blue teal gold purple violet orange yellow pink grey gray black white brown ' +
    'circle ellipse rectangle diamond hexagon star document database cloud triangle square rounded ' +
    'row column grid tree flow ring hub pentagon octagon oval heart eight arc horseshoe vee wave ' +
    'spiral zigzag stairs diagonal snake ladder honeycomb pyramid funnel cross fan sunflower ' +
    'tiny small medium big large larger huge little ' +
    'left right up down top bottom farleft farright above below ' +
    'node nodes box boxes block blocks card cards tile tiles step steps shape shapes ' +
    'edge edges link links line lines connection connections connector connectors ' +
    'group groups cluster clusters item items object objects element elements ' +
    'first second third fourth fifth last final other others rest remaining new latest ' +
    'all every both either each none any some several few couple pair dozen'
  ).split(' ')
)

const RAW_FAMILIES = {
  kitchen: ['Kettle', 'Whisk', 'Colander', 'Teapot', 'Skillet', 'Ladle', 'Spatula', 'Grater', 'Sieve', 'Tongs', 'Pitcher', 'Carafe', 'Saucer', 'Coaster', 'Trivet', 'Apron'],
  bakery: ['Bagel', 'Brioche', 'Muffin', 'Scone', 'Croissant', 'Pretzel', 'Biscuit', 'Waffle', 'Crumpet', 'Focaccia', 'Ciabatta', 'Tartlet', 'Strudel', 'Eclair', 'Cannoli', 'Babka'],
  orchard: ['Apricot', 'Plum', 'Quince', 'Pear', 'Nectarine', 'Fig', 'Loquat', 'Persimmon', 'Mulberry', 'Cherry', 'Damson', 'Greengage', 'Medlar', 'Guava', 'Papaya', 'Mango'],
  garden: ['Trowel', 'Planter', 'Trellis', 'Mulch', 'Compost', 'Seedling', 'Pergola', 'Arbor', 'Sprinkler', 'Wheelbarrow', 'Shears', 'Spade', 'Hose', 'Barrow', 'Rake', 'Dibber'],
  camping: ['Tent', 'Lantern', 'Canteen', 'Thermos', 'Tarp', 'Hammock', 'Stove', 'Compass', 'Backpack', 'Bedroll', 'Firepit', 'Hatchet', 'Pouch', 'Whistle', 'Matches', 'Rucksack'],
  sewing: ['Thimble', 'Bobbin', 'Spool', 'Needle', 'Zipper', 'Ribbon', 'Seam', 'Gusset', 'Placket', 'Hemline', 'Pattern', 'Buckle', 'Fastener', 'Snap', 'Tassel', 'Piping'],
  sailing: ['Rudder', 'Cleat', 'Halyard', 'Mast', 'Boom', 'Anchor', 'Buoy', 'Winch', 'Fender', 'Bowsprit', 'Tiller', 'Keel', 'Jib', 'Cockpit', 'Compass', 'Shackle'],
  pottery: ['Kiln', 'Glaze', 'Pitcher', 'Goblet', 'Bowl', 'Vessel', 'Jug', 'Chalice', 'Platter', 'Crock', 'Urn', 'Vase', 'Turntable', 'Sponge', 'Rib', 'Slip'],
  music: ['Cello', 'Oboe', 'Bassoon', 'Harpsichord', 'Mandolin', 'Banjo', 'Ukulele', 'Tambourine', 'Marimba', 'Metronome', 'Viola', 'Flute', 'Clarinet', 'Harp', 'Lute', 'Fiddle'],
  carpentry: ['Chisel', 'Mallet', 'Gouge', 'Clamp', 'Vise', 'Level', 'Plane', 'Auger', 'Bevel', 'Dowel', 'Mortise', 'Tenon', 'Joist', 'Plinth', 'Molding', 'Bracket'],
  stationery: ['Binder', 'Folder', 'Ledger', 'Notebook', 'Blotter', 'Stapler', 'Envelope', 'Marker', 'Fountain', 'Sharpener', 'Ruler', 'Divider', 'Clipboard', 'Tag', 'Label', 'Bookmark'],
  pantry: ['Cinnamon', 'Nutmeg', 'Cardamom', 'Fennel', 'Clove', 'Saffron', 'Paprika', 'Turmeric', 'Ginger', 'Coriander', 'Cumin', 'Thyme', 'Sage', 'Oregano', 'Basil', 'Tarragon'],
  cycling: ['Pedal', 'Saddle', 'Spoke', 'Derailleur', 'Sprocket', 'Fender', 'Pannier', 'Handlebar', 'Crank', 'Chainring', 'Brake', 'Hubcap', 'Axle', 'Valve', 'Rim', 'Cleat'],
  laundry: ['Basket', 'Clothespin', 'Iron', 'Hanger', 'Hamper', 'Steamer', 'Washboard', 'Drying rack', 'Detergent', 'Softener', 'Bin', 'Clip', 'Fold', 'Press', 'Pressing cloth', 'Lint brush'],
  harbor: ['Pier', 'Dock', 'Wharf', 'Breakwater', 'Beacon', 'Bollard', 'Gangway', 'Pontoon', 'Jetty', 'Slipway', 'Lighthouse', 'Tugboat', 'Barge', 'Dory', 'Shed', 'Crane'],
  market: ['Awning', 'Crate', 'Scale', 'Chalkboard', 'Basket', 'Barrel', 'Banner', 'Canopy', 'Till', 'Counter', 'Shelf', 'Trolley', 'Cart', 'Stall', 'Bin', 'Display'],
  trail: ['Cairn', 'Overlook', 'Meadow', 'Switchback', 'Ridge', 'Gorge', 'Stream', 'Clearing', 'Hollow', 'Footbridge', 'Signpost', 'Lookout', 'Shelter', 'Creek', 'Bluff', 'Pass'],
  studio: ['Easel', 'Palette', 'Canvas', 'Charcoal', 'Pastel', 'Sketchbook', 'Portfolio', 'Stool', 'Varnish', 'Primer', 'Frame', 'Matte', 'Roller', 'Brushes', 'Smock', 'Tray'],
  cheese: ['Cheddar', 'Gouda', 'Brie', 'Feta', 'Ricotta', 'Gruyere', 'Camembert', 'Havarti', 'Provolone', 'Manchego', 'Pecorino', 'Fontina', 'Edam', 'Emmental', 'Stilton', 'Roquefort'],
  farm: ['Barn', 'Silo', 'Pasture', 'Paddock', 'Coop', 'Trough', 'Fence', 'Gate', 'Hayloft', 'Windmill', 'Cistern', 'Stable', 'Orchard', 'Granary', 'Cart', 'Well'],
  cabin: ['Hearth', 'Mantel', 'Rafter', 'Porch', 'Shutter', 'Larder', 'Cellar', 'Pantry', 'Balustrade', 'Stairwell', 'Chimney', 'Eave', 'Threshold', 'Sill', 'Bunk', 'Chest'],
  astronomy: ['Telescope', 'Eyepiece', 'Tripod', 'Nebula', 'Comet', 'Pulsar', 'Quasar', 'Zenith', 'Eclipse', 'Equinox', 'Solstice', 'Asteroid', 'Meteor', 'Horizon', 'Prism', 'Lens'],
  beekeeping: ['Hive', 'Super', 'Smoker', 'Veil', 'Extractor', 'Comb', 'Brood', 'Nectar', 'Pollen', 'Beeswax', 'Propolis', 'Nuc', 'Frame', 'Swarm', 'Landing', 'Feeder'],
  brewing: ['Mash', 'Wort', 'Hops', 'Malt', 'Yeast', 'Fermenter', 'Carboy', 'Airlock', 'Siphon', 'Hydrometer', 'Keg', 'Tap', 'Cask', 'Bottle', 'Capper', 'Chiller'],
  weaving: ['Loom', 'Shuttle', 'Warp', 'Weft', 'Heddle', 'Reed', 'Treadle', 'Skein', 'Spindle', 'Distaff', 'Fleece', 'Roving', 'Yarn', 'Batten', 'Tassel', 'Selvedge'],
  birding: ['Sparrow', 'Wren', 'Finch', 'Robin', 'Swallow', 'Heron', 'Osprey', 'Kestrel', 'Magpie', 'Thrush', 'Warbler', 'Plover', 'Curlew', 'Avocet', 'Sandpiper', 'Kingfisher'],
  aquarium: ['Filter', 'Heater', 'Aerator', 'Gravel', 'Driftwood', 'Bubbler', 'Canopy', 'Thermometer', 'Net', 'Siphon', 'Sump', 'Pump', 'Skimmer', 'Moss', 'Reef', 'Grotto'],
  greenhouse: ['Bench', 'Vent', 'Louver', 'Mister', 'Propagator', 'Cloche', 'Seedtray', 'Potting', 'Shadecloth', 'Trellis', 'Cistern', 'Heater', 'Frame', 'Pane', 'Latch', 'Shelf'],
  bookbinding: ['Awl', 'Bonefolder', 'Press', 'Cradle', 'Signature', 'Endpaper', 'Flyleaf', 'Headband', 'Spine', 'Cover', 'Board', 'Thread', 'Linen', 'Glue', 'Gutter', 'Bookmark'],
  cafe: ['Espresso', 'Carafe', 'Tamper', 'Portafilter', 'Steamer', 'Frother', 'Grinder', 'Caramel', 'Syrup', 'Napkin', 'Tray', 'Demitasse', 'Tumbler', 'Coaster', 'Counter', 'Chalkboard'],
  picnic: ['Blanket', 'Cooler', 'Thermos', 'Flask', 'Basket', 'Napkin', 'Utensil', 'Platter', 'Tumbler', 'Cushion', 'Umbrella', 'Lantern', 'Jug', 'Cloth', 'Tray', 'Crate'],
  garage: ['Wrench', 'Socket', 'Ratchet', 'Pliers', 'Calipers', 'Funnel cap', 'Jack', 'Ramp', 'Dolly', 'Compressor', 'Creepers', 'Pegboard', 'Cabinet', 'Bench', 'Oiler', 'Gauge'],
  winter: ['Mitten', 'Scarf', 'Beanie', 'Parka', 'Boot', 'Sled', 'Toboggan', 'Snowshoe', 'Shovel', 'Kettle', 'Blanket', 'Thermos', 'Gaiter', 'Goggles', 'Fleece', 'Cuff'],
  patio: ['Lounger', 'Bench', 'Lantern', 'Planter', 'Brazier', 'Umbrella', 'Cushion', 'Railing', 'Decking', 'Awning', 'Treillage', 'Fountain', 'Pebble', 'Paver', 'Urn', 'Screen'],
  library: ['Stacks', 'Carrel', 'Folio', 'Atlas', 'Almanac', 'Gazetteer', 'Glossary', 'Lexicon', 'Manual', 'Pamphlet', 'Scroll', 'Cabinet', 'Drawer', 'Index', 'Ledger', 'Desk'],
  plumbing: ['Elbow', 'Flange', 'Gasket', 'Manifold', 'Nozzle', 'Pipe', 'Spigot', 'Siphon', 'Valve', 'Washer', 'Coupling', 'Reducer', 'Union', 'Ferrule', 'Trap', 'Drain'],
  masonry: ['Brick', 'Mortar', 'Trowel', 'Plumb', 'Lintel', 'Arch', 'Keystone', 'Grout', 'Quoin', 'Coping', 'Pilaster', 'Buttress', 'Corbel', 'Capstone', 'Stucco', 'Flagstone'],
  theater: ['Curtain', 'Footlight', 'Backdrop', 'Pulley', 'Catwalk', 'Balcony', 'Podium', 'Lectern', 'Prompter', 'Marquee', 'Wing', 'Trapdoor', 'Spotlight', 'Costume', 'Script', 'Ticket'],
  pharmacy: ['Mortar', 'Pestle', 'Vial', 'Dropper', 'Flask', 'Beaker', 'Spatula', 'Capsule', 'Salve', 'Tincture', 'Ointment', 'Tonic', 'Bandage', 'Gauze', 'Pipette', 'Cabinet'],
  orchard2: ['Basket', 'Ladder', 'Shears', 'Press', 'Vat', 'Crate', 'Barrel', 'Cask', 'Pail', 'Bucket', 'Cart', 'Tray', 'Tarp', 'Gate', 'Shed', 'Well'],
  weather: ['Breeze', 'Squall', 'Gale', 'Drizzle', 'Frost', 'Sleet', 'Hail', 'Mist', 'Fog', 'Dew', 'Gust', 'Front', 'Trough', 'Cloudbank', 'Overcast', 'Sunlight'],
  desk: ['Blotter', 'Inkwell', 'Penholder', 'Paperweight', 'Scissors', 'Caddy', 'Tray', 'Lamp', 'Globe', 'Calendar', 'Clock', 'Radio', 'Pad', 'Folder', 'Envelope', 'Tray'],
  rail: ['Signal', 'Depot', 'Platform', 'Switch', 'Trestle', 'Viaduct', 'Tunnel', 'Siding', 'Turntable', 'Caboose', 'Freight', 'Coupler', 'Lantern', 'Whistle', 'Crossing', 'Bumper'],
  postal: ['Parcel', 'Stamp', 'Postcard', 'Satchel', 'Pouch', 'Mailbox', 'Sorter', 'Scale', 'Chute', 'Ledger', 'Receipt', 'Label', 'Crate', 'Twine', 'Wax', 'Seal'],
  seashore: ['Shell', 'Pebble', 'Kelp', 'Barnacle', 'Anemone', 'Driftwood', 'Tidepool', 'Dune', 'Cove', 'Headland', 'Lagoon', 'Reef', 'Shoal', 'Sandbar', 'Grotto', 'Boardwalk'],
  meadow: ['Clover', 'Daisy', 'Buttercup', 'Thistle', 'Yarrow', 'Lupine', 'Poppy', 'Iris', 'Fern', 'Bramble', 'Hedge', 'Brook', 'Style', 'Gate', 'Path', 'Stump'],
  woodland: ['Acorn', 'Pinecone', 'Lichen', 'Moss', 'Bark', 'Hollow', 'Bough', 'Sapling', 'Twig', 'Bramble', 'Thicket', 'Glade', 'Clearing', 'Burrow', 'Canopy', 'Root'],
  bakery2: ['Rolling pin', 'Pastry bag', 'Bench scraper', 'Cooling rack', 'Proofing box', 'Bread knife', 'Cake stand', 'Pie tin', 'Muffin pan', 'Springform', 'Loaf pan', 'Whisk bowl', 'Flour tin', 'Sugar jar', 'Butter dish', 'Timer'],
  sports: ['Racket', 'Puck', 'Helmet', 'Whistle', 'Jersey', 'Hurdle', 'Baton', 'Javelin', 'Bleacher', 'Scoreboard', 'Dugout', 'Podium', 'Pennant', 'Trophy', 'Stopwatch', 'Clipboard'],
  river: ['Rapids', 'Eddy', 'Bank', 'Bluff', 'Weir', 'Lock', 'Sluice', 'Millrace', 'Ferry', 'Ford', 'Sandbar', 'Delta', 'Estuary', 'Basin', 'Channel', 'Meander'],
  crafts: ['Bead', 'Button', 'Sequins', 'Gluegun', 'Cutter', 'Ruler', 'Pin cushion', 'Felt', 'Cork', 'Foil', 'Twine', 'Braid', 'Patch', 'Eyelet', 'Rivet', 'Stencil'],
  dairy: ['Churn', 'Creamery', 'Skimmer', 'Bucket', 'Strainer', 'Separator', 'Vat', 'Mold', 'Press', 'Shelf', 'Cellar', 'Pail', 'Ladle', 'Cloth', 'Crate', 'Bottle'],
  spice: ['Anise', 'Allspice', 'Caraway', 'Chervil', 'Chives', 'Dill', 'Fenugreek', 'Mace', 'Marjoram', 'Mustard', 'Peppercorn', 'Rosemary', 'Savory', 'Sumac', 'Vanilla', 'Zaatar'],
  tools2: ['Hacksaw', 'Handsaw', 'Gimlet', 'Punch', 'Rasp', 'Scraper', 'Snips', 'Spanner', 'Square rule', 'Trowel', 'Wedge', 'Anvil', 'Bellows', 'Forge', 'Tongs', 'Swage'],
  cabin2: ['Firewood', 'Kindling', 'Bellows', 'Poker', 'Andiron', 'Screen', 'Hearthrug', 'Lantern', 'Candle', 'Candlestick', 'Wick', 'Matchbox', 'Lamp', 'Chimney', 'Damper', 'Flue'],
  tea: ['Infuser', 'Strainer', 'Caddy', 'Kettle', 'Teacup', 'Teapot', 'Saucer', 'Matcha', 'Whisk', 'Scoop', 'Tray', 'Towel', 'Timer', 'Pitcher', 'Cupboard', 'Jar'],
  paint: ['Easel', 'Apron', 'Dropcloth', 'Tray', 'Roller', 'Brush', 'Scraper', 'Putty', 'Primer', 'Lacquer', 'Enamel', 'Stain', 'Shellac', 'Thinner', 'Bucket', 'Ladder'],
  arch: ['Balustrade', 'Columnar', 'Cornice', 'Cupola', 'Dormer', 'Frieze', 'Gable', 'Louver', 'Parapet', 'Pediment', 'Portico', 'Rotunda', 'Skylight', 'Spire', 'Turret', 'Veranda'],
  office2: ['Tray', 'Caddy', 'Inbox', 'Outbox', 'Docket', 'Ledger', 'Memo', 'Notice', 'Agenda', 'Minute', 'Brief', 'Dossier', 'Archive', 'Folder', 'Binder', 'Cabinet'],
  orchard3: ['Almond', 'Walnut', 'Chestnut', 'Hazelnut', 'Pecan', 'Pistachio', 'Cashew', 'Macadamia', 'Filbert', 'Acorn', 'Beech', 'Hickory', 'Olive', 'Date', 'Carob', 'Tamarind'],
}

// Sanitize families: remove reserved tokens, ensure no substring collisions inside any family.
function buildFamilies() {
  const out = []
  for (const [domain, words] of Object.entries(RAW_FAMILIES)) {
    const clean = []
    for (const w of words) {
      const toks = w.toLowerCase().split(/\s+/)
      if (toks.some(t => RESERVED.has(t))) continue
      const low = w.toLowerCase()
      if (clean.some(x => x.toLowerCase().includes(low) || low.includes(x.toLowerCase()))) continue
      clean.push(w)
    }
    if (clean.length >= 10) {
      out.push({family: `precision186-${domain}`, labels: clean})
    }
  }
  return out
}

const COLOURS = ['red', 'green', 'blue', 'teal', 'gold', 'purple', 'violet', 'orange', 'yellow', 'pink']
const SHAPES = ['circle', 'ellipse', 'rectangle', 'diamond', 'hexagon', 'star', 'document', 'database']
const SIZES_PAIR = [
  ['big', 'grow'], ['bigger', 'grow'], ['larger', 'grow'], ['enlarge', 'grow'],
  ['small', 'shrink'], ['smaller', 'shrink'], ['tiny', 'shrink'], ['compact', 'shrink'],
]
const DIRS = ['left', 'right', 'up', 'down']
const SIDES = ['above', 'below', 'left', 'right']
const DISTS = [20, 30, 40, 50, 60, 75, 80, 100, 120, 150]
const DIMS = [[140, 70], [160, 80], [180, 90], [200, 100], [220, 110], [240, 120], [150, 60], [190, 95], [120, 80], [210, 75]]
const ARROW_WORDS = ['arrow', 'link', 'connection', 'edge', 'line', 'connector']
const POLITE_PRE = ['', '', '', 'Please ', 'Could you ', 'Can you ', 'Go ahead and ', 'Okay, ', 'Alright, ', 'Hey, ', 'Actually, ', 'Now ', 'Wait — ']
const POLITE_SUF = ['.', '.', '.', ', please.', ' please.', '.', '!', ', thanks.', ' right now.']
const LETTER_POOL = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

function mkBoard(n, edges = [], extra = {}) {
  const nodes = LETTER_POOL.slice(0, n)
  return {nodes, edges, ...extra}
}
function chainEdges(nodes) {
  const e = []
  for (let i = 0; i < nodes.length - 1; i++) e.push([nodes[i], nodes[i + 1]])
  return e
}
function hasEdge(edges, a, b) {
  return edges.some(([x, y]) => x === a && y === b)
}
function randomEdges(nodes, count) {
  const out = []
  const tries = count * 10
  for (let t = 0; t < tries && out.length < count; t++) {
    const a = pick(nodes), b = pick(nodes)
    if (a !== b && !hasEdge(out, a, b)) out.push([a, b])
  }
  return out
}
function wrapReq(core) {
  const pre = pick(POLITE_PRE)
  const suf = pick(POLITE_SUF)
  let s = core.trim()
  if (pre.endsWith('? ')) return pre + s + '?'
  if (pre === 'Could you ' || pre === 'Can you ') {
    return `${pre}${lcFirst(s)}?`
  }
  if (pre) s = lcFirst(s)
  return cap(pre + s + suf)
}
function makeSeg(text, ops = []) {
  return [{text, do: ops}]
}

// Helper: pick an explicit simple edit on node X (optionally using board context)
function simpleEdit(node, opts = {}) {
  const kind = pick(opts.kinds ?? ['colour', 'shape', 'grow', 'shrink', 'rename', 'move', 'delete'])
  if (kind === 'colour') {
    const c = pick(COLOURS)
    const phr = pick([
      `Make {${node}} ${c}`,
      `Paint {${node}} ${c}`,
      `Colour {${node}} ${c}`,
      `Color {${node}} ${c}`,
      `Turn {${node}} ${c}`,
      `Set {${node}} to ${c}`,
      `Change {${node}}'s color to ${c}`,
      `Give {${node}} a ${c} fill`,
    ])
    return {kind: 'colour', value: c, text: wrapReq(phr), ops: [['colour', node, c]], clarify: t => pick([
      `I meant, make {${t}} ${c} too.`,
      `Sorry, turn {${t}} ${c} as well.`,
      `Specifically, paint {${t}} ${c}.`,
      `Color {${t}} ${c}, please.`,
    ])}
  }
  if (kind === 'shape') {
    const sh = pick(SHAPES)
    const art = /^[aeiou]/.test(sh) ? 'an' : 'a'
    const phr = pick([
      `Make {${node}} ${art} ${sh}`,
      `Turn {${node}} into ${art} ${sh}`,
      `Change {${node}} to ${art} ${sh}`,
      `Set {${node}}'s shape to ${sh}`,
      `Give {${node}} ${art} ${sh} shape`,
      `Switch {${node}} to ${art} ${sh}`,
    ])
    return {kind: 'shape', value: sh, text: wrapReq(phr), ops: [['shape', node, sh]], clarify: t => pick([
      `I meant turn {${t}} into ${art} ${sh} too.`,
      `Make {${t}} ${art} ${sh} as well.`,
      `To be clear, set {${t}} to ${art} ${sh}.`,
      `Change {${t}}'s shape to ${sh}, please.`,
    ])}
  }
  if (kind === 'grow') {
    const phr = pick([
      `Make {${node}} bigger`,
      `Grow {${node}}`,
      `Enlarge {${node}}`,
      `Scale up {${node}}`,
      `Make {${node}} larger`,
    ])
    return {kind: 'grow', value: 'grow', text: wrapReq(phr), ops: [['grow', node]], clarify: t => pick([
      `I meant make {${t}} bigger too.`,
      `Grow {${t}} as well, please.`,
      `Enlarge {${t}} too.`,
    ])}
  }
  if (kind === 'shrink') {
    const phr = pick([
      `Make {${node}} smaller`,
      `Shrink {${node}}`,
      `Scale down {${node}}`,
      `Reduce the size of {${node}}`,
    ])
    return {kind: 'shrink', value: 'shrink', text: wrapReq(phr), ops: [['shrink', node]], clarify: t => pick([
      `I meant shrink {${t}} too.`,
      `Make {${t}} smaller as well.`,
      `Scale down {${t}} too, please.`,
    ])}
  }
  if (kind === 'rename' && opts.newName) {
    const nn = opts.newName
    const phr = pick([
      `Rename {${node}} to {${nn}}`,
      `Call {${node}} {${nn}}`,
      `Change the name of {${node}} to {${nn}}`,
      `Relabel {${node}} as {${nn}}`,
    ])
    const nn2 = opts.newName2 ?? nn
    return {kind: 'rename', value: nn, text: wrapReq(phr), ops: [['rename', node, nn]], clarify: t => pick([
      `I meant rename {${t}} to {${nn2}}.`,
      `Change {${t}}'s label to {${nn2}}, please.`,
      `Call {${t}} {${nn2}}.`,
    ])}
  }
  if (kind === 'move') {
    const d = pick(DIRS), px = pick(DISTS)
    const phr = pick([
      `Move {${node}} ${px} pixels ${d}`,
      `Shift {${node}} ${d} by ${px} pixels`,
      `Slide {${node}} ${px} px to the ${d}`,
    ])
    return {kind: 'move', value: `${d}:${px}`, text: wrapReq(phr), ops: [['move', node, d, px]], clarify: t => pick([
      `I meant move {${t}} ${px} pixels ${d} too.`,
      `Shift {${t}} ${d} by ${px} pixels as well.`,
    ])}
  }
  if (kind === 'delete') {
    const phr = pick([
      `Delete {${node}}`,
      `Remove {${node}}`,
      `Drop {${node}}`,
      `Get rid of {${node}}`,
      `Erase {${node}}`,
    ])
    return {kind: 'delete', value: 'delete', text: wrapReq(phr), ops: [['delete', node]], clarify: t => pick([
      `I meant delete {${t}} too.`,
      `Remove {${t}} as well, please.`,
      `Drop {${t}} from the board.`,
    ])}
  }
  // fallback colour
  const c = pick(COLOURS)
  return {kind: 'colour', value: c, text: wrapReq(`Make {${node}} ${c}`), ops: [['colour', node, c]], clarify: t => `Make {${t}} ${c} too.`}
}

// =========================================================================
// (a) same-again: 2–3 turn elliptical inheritance + inline explicit pairs
// =========================================================================
function genSameAgain(id, n) {
  const rows = []
  const singleEllip = [
    t => `{${t}} too.`,
    t => `{${t}} as well.`,
    t => `Same for {${t}}.`,
    t => `Same thing for {${t}}.`,
    t => `Do the same to {${t}}.`,
    t => `Do the same for {${t}}.`,
    t => `Repeat that on {${t}}.`,
    t => `Repeat that for {${t}}.`,
    t => `Likewise for {${t}}.`,
    t => `{${t}} likewise, please.`,
    t => `Ditto {${t}}.`,
    t => `Ditto for {${t}}.`,
    t => `Apply that to {${t}} too.`,
    t => `Apply the same thing to {${t}}.`,
    t => `Match {${t}} to it.`,
    t => `Match {${t}} to that.`,
    t => `Carry that over to {${t}}.`,
    t => `Mirror that on {${t}}.`,
    t => `Same deal for {${t}}.`,
    t => `And {${t}} too.`,
    t => `Also {${t}}.`,
    t => `Give {${t}} the same treatment.`,
    t => `Put that same change on {${t}}.`,
    t => `Do {${t}} the same way.`,
    t => `Same change on {${t}}, please.`,
    t => `Now do that to {${t}}.`,
    t => `Follow suit on {${t}}.`,
    t => `One more: {${t}}.`,
    t => `That goes for {${t}} too.`,
    t => `Try that exact tweak on {${t}}.`,
    t => `Use the prior update on {${t}} too.`,
    t => `Go ahead and repeat on {${t}}.`,
    t => `Run that exact step for {${t}}.`,
    t => `Please handle {${t}} identically.`,
    t => `Give {${t}} that matching adjustment.`,
    t => `Extend that update over to {${t}}.`,
    t => `Do the identical thing with {${t}}.`,
    t => `Treat {${t}} the very same way.`,
    t => `Same maneuver for {${t}}, thanks.`,
    t => `Bring {${t}} in line with that.`,
  ]
  const colorOnlyEllip = [
    t => `Copy that color over to {${t}}.`,
    t => `Match {${t}}'s color to it.`,
    t => `Give {${t}} the same color.`,
    t => `Use that shade on {${t}} too.`,
    t => `Same color for {${t}}, please.`,
  ]
  const shapeOnlyEllip = [
    t => `Give {${t}} that same shape.`,
    t => `Match {${t}}'s shape to it.`,
    t => `Same shape on {${t}}.`,
  ]
  const pairEllip = (t1, t2) => pick([
    `Likewise for {${t1}} and {${t2}}.`,
    `Same for {${t1}} and {${t2}}.`,
    `Do the same to {${t1}} and {${t2}}.`,
    `{${t1}} and {${t2}} too.`,
    `Repeat that on {${t1}} and {${t2}}.`,
    `Apply that to {${t1}} and {${t2}} as well.`,
    `Match {${t1}} and {${t2}} to it.`,
    `Copy that color over to {${t1}} and {${t2}}.`,
    `Ditto {${t1}} and {${t2}}.`,
    `{${t1}} and {${t2}} as well, please.`,
  ])

  for (let i = 0; i < n; i++) {
    const mode = i % 10
    const rid = `p186s${String(id + i).padStart(5, '0')}`
    const nNodes = randInt(3, 6)
    const nodes = LETTER_POOL.slice(0, nNodes)
    const edges = chance(0.75) ? (chance(0.5) ? chainEdges(nodes) : randomEdges(nodes, randInt(1, nNodes))) : []
    const board = mkBoard(nNodes, edges)

    if (mode <= 1) {
      // Inline same-turn explicit inheritance (executes BOTH ops cleanly in wireVM-webmeet!)
      const a = nodes[0], b = nodes[1], c = nodes[2]
      const editType = pick(['colour', 'colour', 'shape', 'shape', 'grow', 'shrink', 'delete'])
      if (editType === 'colour') {
        const col = pick(COLOURS)
        if (chance(0.35) && nNodes >= 3) {
          const phr = pick([
            `Make {${a}} ${col}, and likewise for {${b}} and {${c}}.`,
            `Paint {${a}} ${col}; same for {${b}} and {${c}}.`,
            `Color {${a}} ${col}, and do the same to {${b}} and {${c}}.`,
          ])
          rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['colour', a, col], ['colour', b, col], ['colour', c, col]])]})
        } else {
          const phr = pick([
            `Make {${a}} ${col}, and do the same for {${b}}.`,
            `Paint {${a}} ${col} and copy that color over to {${b}}.`,
            `Colour {${a}} ${col}; {${b}} too.`,
            `Turn {${a}} ${col}, and match {${b}} to it.`,
            `Set {${a}} to ${col}, and repeat that on {${b}}.`,
            `Color {${a}} ${col}, likewise for {${b}}.`,
            `Give {${a}} a ${col} fill, same for {${b}}.`,
            `Make {${a}} ${col}, and {${b}} as well.`,
          ])
          rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['colour', a, col], ['colour', b, col]])]})
        }
      } else if (editType === 'shape') {
        const sh = pick(SHAPES), art = /^[aeiou]/.test(sh) ? 'an' : 'a'
        if (chance(0.35) && nNodes >= 3) {
          const phr = pick([
            `Turn {${a}} into ${art} ${sh}; likewise for {${b}} and {${c}}.`,
            `Make {${a}} ${art} ${sh}, and do the same to {${b}} and {${c}}.`,
            `Change {${a}} to ${art} ${sh}; same for {${b}} and {${c}}.`,
          ])
          rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['shape', a, sh], ['shape', b, sh], ['shape', c, sh]])]})
        } else {
          const phr = pick([
            `Turn {${a}} into ${art} ${sh}, and do the same to {${b}}.`,
            `Make {${a}} ${art} ${sh}; same for {${b}}.`,
            `Change {${a}} to ${art} ${sh}, and repeat that on {${b}}.`,
            `Set {${a}} to ${art} ${sh}, {${b}} too.`,
            `Make {${a}} ${art} ${sh} and match {${b}} to it.`,
          ])
          rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['shape', a, sh], ['shape', b, sh]])]})
        }
      } else if (editType === 'grow') {
        const phr = pick([
          `Enlarge {${a}}, and do the same to {${b}}.`,
          `Grow {${a}}; same for {${b}}.`,
          `Make {${a}} bigger, {${b}} too.`,
          `Scale up {${a}}, and repeat that on {${b}}.`,
        ])
        rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['grow', a], ['grow', b]])]})
      } else if (editType === 'shrink') {
        const phr = pick([
          `Shrink {${a}}, and do the same for {${b}}.`,
          `Make {${a}} smaller; same for {${b}}.`,
          `Scale down {${a}}, {${b}} too.`,
          `Shrink {${a}}, likewise for {${b}}.`,
        ])
        rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['shrink', a], ['shrink', b]])]})
      } else {
        const phr = pick([
          `Delete {${a}}, and delete {${b}} too.`,
          `Remove {${a}}, and remove {${b}} as well.`,
          `Drop {${a}}, and drop {${b}} too.`,
        ])
        rows.push({id: rid, kind: 'same_inline', board, turns: [makeSeg(phr, [['delete', a], ['delete', b]])]})
      }
      continue
    }

    // Multi-turn elliptical (under execution 20 inputView hides prior requests -> do: [] -> speech.ack, 0 mutations!)
    const usePair = nNodes >= 4 && chance(0.35)
    const [a, b, c] = shuffle(nodes)
    const extraRename = LETTER_POOL[nNodes]
    const extraRename2 = nNodes + 1 < LETTER_POOL.length ? LETTER_POOL[nNodes + 1] : undefined
    const isArrow = chance(0.14) && nNodes >= 4
    let edit
    if (isArrow) {
      const d = nodes.find(x => x !== a && x !== b && x !== c) ?? nodes[0]
      if (!hasEdge(edges, a, b) && !hasEdge(edges, c, d)) {
        edit = {
          kind: 'arrow',
          text: wrapReq(pick([`Connect {${a}} to {${b}}`, `Draw an arrow from {${a}} to {${b}}`, `Link {${a}} to {${b}}`])),
          ops: [['arrow', a, b]],
          clarify: () => pick([`I meant connect {${c}} to {${d}} too.`, `Draw an arrow from {${c}} to {${d}} as well.`]),
        }
      }
    }
    if (!edit) {
      edit = simpleEdit(a, {
        kinds: ['colour', 'colour', 'shape', 'shape', 'grow', 'shrink', 'move', 'delete', ...(extraRename && !usePair ? ['rename'] : [])],
        newName: extraRename,
        newName2: extraRename2,
      })
    }
    let t2
    if (usePair && edit.kind !== 'arrow') {
      t2 = pairEllip(b, c)
    } else if (edit.kind === 'colour' && chance(0.35)) {
      t2 = pick(colorOnlyEllip)(b)
    } else if (edit.kind === 'shape' && chance(0.35)) {
      t2 = pick(shapeOnlyEllip)(b)
    } else {
      t2 = pick(singleEllip)(b)
    }
    // Trim colour-only wording when edit is not colour
    if (t2.includes('color') && edit.kind !== 'colour') t2 = `Same for {${b}}.`
    if (mode >= 6) {
      // 3-turn: elliptical -> clarification executes cleanly
      const t3 = edit.clarify(b)
      const t3Ops = edit.kind === 'arrow' ? (() => {
        const d = nodes.find(x => x !== a && x !== b && x !== c) ?? nodes[0]
        return [['arrow', c, d]]
      })() : edit.ops.map(op => {
        if (op[0] === 'colour') return ['colour', b, op[2]]
        if (op[0] === 'shape') return ['shape', b, op[2]]
        if (op[0] === 'grow' || op[0] === 'shrink' || op[0] === 'delete') return [op[0], b]
        if (op[0] === 'move') return ['move', b, op[2], op[3]]
        if (op[0] === 'rename') return ['rename', b, extraRename2 ?? extraRename]
        return op
      })
      if (usePair && edit.kind !== 'arrow') {
        const t3Pair = edit.kind === 'colour'
          ? `I meant make {${b}} and {${c}} ${edit.value} too.`
          : edit.kind === 'shape'
            ? `I meant turn {${b}} and {${c}} into ${/^[aeiou]/.test(edit.value) ? 'an' : 'a'} ${edit.value} too.`
            : edit.kind === 'grow'
              ? `I meant make {${b}} and {${c}} bigger too.`
              : edit.kind === 'shrink'
                ? `I meant shrink {${b}} and {${c}} too.`
                : edit.kind === 'delete'
                  ? `I meant delete {${b}} and {${c}} too.`
                  : `I meant move {${b}} and {${c}} ${edit.ops[0][3]} pixels ${edit.ops[0][2]} too.`
        const pairOps = [edit.ops[0], edit.ops[0]].map((op, idx) => {
          const tgt = idx === 0 ? b : c
          if (op[0] === 'colour' || op[0] === 'shape') return [op[0], tgt, op[2]]
          if (op[0] === 'move') return ['move', tgt, op[2], op[3]]
          return [op[0], tgt]
        })
        rows.push({
          id: rid, kind: 'same_elliptical_3t', board,
          turns: [makeSeg(edit.text, edit.ops), makeSeg(t2, []), makeSeg(t3Pair, pairOps)],
        })
      } else if (edit.kind === 'rename' && !extraRename2) {
        rows.push({id: rid, kind: 'same_elliptical_2t', board, turns: [makeSeg(edit.text, edit.ops), makeSeg(t2, [])]})
      } else if (edit.kind === 'rename') {
        // After A renamed to extraRename, turn 3 renames B to extraRename2
        rows.push({id: rid, kind: 'same_elliptical_3t', board, turns: [makeSeg(edit.text, edit.ops), makeSeg(t2, []), makeSeg(t3, t3Ops)]})
      } else {
        rows.push({id: rid, kind: 'same_elliptical_3t', board, turns: [makeSeg(edit.text, edit.ops), makeSeg(t2, []), makeSeg(t3, t3Ops)]})
      }
    } else {
      rows.push({id: rid, kind: 'same_elliptical_2t', board, turns: [makeSeg(edit.text, edit.ops), makeSeg(t2, [])]})
    }
  }
  return rows
}

// =========================================================================
// (b) the other / the other one: 2-turn contrast-pair operations
// =========================================================================
function genOtherContrast(id, n) {
  const rows = []
  const OTHER_REF = ['the other one', 'the other', 'the remaining one', 'the other node', 'the other box']
  const OTHERS_REF = ['the others', 'the rest', 'the remaining ones', 'the rest of them']
  const pairIntro = (a, b, opText) => pick([
    `${opText} Leave {${b}} alone for now.`,
    `${opText} Keep {${b}} as it is.`,
    `Looking at {${a}} and {${b}}: ${lcFirst(opText)}`,
    `Between {${a}} and {${b}}, ${lcFirst(opText)}`,
    `First for {${a}} and {${b}}: ${lcFirst(opText)}`,
    `${opText} (Not {${b}}.)`,
    `Just on {${a}}, not {${b}} — ${lcFirst(opText)}`,
    `We have {${a}} and {${b}}. ${opText}`,
  ])
  for (let i = 0; i < n; i++) {
    const rid = `p186o${String(id + i).padStart(5, '0')}`
    const isPlural = i % 7 === 0
    if (isPlural) {
      // 3-4 nodes: turn 1 names all nodes on the board (so register holds all of them) and edits {A}; turn 2 acts on the others / the rest
      const nNodes = randInt(3, 4)
      const nodes = LETTER_POOL.slice(0, nNodes)
      const edges = chance(0.5) ? chainEdges(nodes) : []
      const board = mkBoard(nNodes, edges)
      const [a, ...rest] = nodes
      const allList = nodes.slice(0, -1).map(x => `{${x}}`).join(', ') + `, and {${nodes.at(-1)}}`
      const col1 = pick(COLOURS), col2 = pick(COLOURS.filter(x => x !== col1))
      const ref = pick(OTHERS_REF)
      const t1 = pick([
        `Between ${allList}, make {${a}} ${col1}.`,
        `We have ${allList}. Paint {${a}} ${col1}.`,
        `Looking at ${allList}: turn {${a}} ${col1}.`,
      ])
      const opKind = pick(['colour', 'shape', 'delete', 'grow', 'shrink'])
      let t2, ops2
      if (opKind === 'colour') {
        t2 = wrapReq(pick([`Paint ${ref} ${col2}`, `Make ${ref} ${col2}`, `Color ${ref} ${col2}`, `Turn ${ref} ${col2}`]))
        ops2 = rest.map(x => ['colour', x, col2])
      } else if (opKind === 'shape') {
        const sh = pick(SHAPES)
        t2 = wrapReq(pick([`Turn ${ref} into ${sh}s`, `Make ${ref} ${sh}s`, `Change ${ref} to ${sh}s`]))
        ops2 = rest.map(x => ['shape', x, sh])
      } else if (opKind === 'delete') {
        t2 = wrapReq(pick([`Delete ${ref}`, `Remove ${ref}`, `Drop ${ref}`, `Get rid of ${ref}`]))
        ops2 = rest.map(x => ['delete', x])
      } else if (opKind === 'grow') {
        t2 = wrapReq(pick([`Make ${ref} bigger`, `Grow ${ref}`, `Enlarge ${ref}`]))
        ops2 = rest.map(x => ['grow', x])
      } else {
        t2 = wrapReq(pick([`Shrink ${ref}`, `Make ${ref} smaller`, `Scale down ${ref}`]))
        ops2 = rest.map(x => ['shrink', x])
      }
      rows.push({id: rid, kind: 'other_plural', board, turns: [makeSeg(t1, [['colour', a, col1]]), makeSeg(t2, ops2)]})
      continue
    }

    // Contrast pair: 2 nodes (or 3–4 nodes where turn 1 names both {A} and {B}!)
    const nNodes = chance(0.55) ? 2 : randInt(3, 4)
    const nodes = LETTER_POOL.slice(0, nNodes)
    const [a, b] = nNodes === 2 ? [nodes[0], nodes[1]] : shuffle(nodes).slice(0, 2)
    const edges = []
    if (nNodes >= 3 && chance(0.5)) {
      const other = nodes.find(x => x !== a && x !== b)
      if (other) edges.push([a, other])
    }
    const board = mkBoard(nNodes, edges)
    const freshName = LETTER_POOL[nNodes]
    const ref = pick(OTHER_REF)

    // Turn 1: act on A (always mention B in pairIntro when nNodes > 2 so register unambiguously holds [A, B])
    const t1Col = pick(COLOURS)
    const t1Shape = pick(SHAPES)
    const t1Mode = i % 4
    let t1Core, t1Ops
    if (t1Mode === 0) {
      t1Core = `Make {${a}} ${t1Col}.`
      t1Ops = [['colour', a, t1Col]]
    } else if (t1Mode === 1) {
      const art = /^[aeiou]/.test(t1Shape) ? 'an' : 'a'
      t1Core = `Turn {${a}} into ${art} ${t1Shape}.`
      t1Ops = [['shape', a, t1Shape]]
    } else if (t1Mode === 2) {
      t1Core = `Enlarge {${a}}.`
      t1Ops = [['grow', a]]
    } else {
      t1Core = `Shrink {${a}}.`
      t1Ops = [['shrink', a]]
    }
    const t1 = pairIntro(a, b, t1Core)

    // Turn 2: target "the other one" with colour / shape / arrow / delete / rename / move / place
    const op2 = pick(['colour', 'colour', 'shape', 'shape', 'arrow', 'arrow', 'delete', 'delete', 'rename', 'move', 'place', 'grow', 'shrink'])
    let t2, t2Ops
    if (op2 === 'colour') {
      const c2 = pick(COLOURS.filter(x => x !== t1Col))
      t2 = wrapReq(pick([
        `Make ${ref} ${c2}`,
        `Paint ${ref} ${c2}`,
        `Color ${ref} ${c2}`,
        `Colour ${ref} ${c2}`,
        `Turn ${ref} ${c2}`,
        `Set ${ref} to ${c2}`,
      ]))
      t2Ops = [['colour', b, c2]]
    } else if (op2 === 'shape') {
      const s2 = pick(SHAPES.filter(x => x !== t1Shape)), art = /^[aeiou]/.test(s2) ? 'an' : 'a'
      t2 = wrapReq(pick([
        `Turn ${ref} into ${art} ${s2}`,
        `Make ${ref} ${art} ${s2}`,
        `Change ${ref} to ${art} ${s2}`,
        `Set ${ref}'s shape to ${s2}`,
      ]))
      t2Ops = [['shape', b, s2]]
    } else if (op2 === 'arrow') {
      if (chance(0.5)) {
        t2 = wrapReq(pick([
          `Connect {${a}} to ${ref}`,
          `Draw an arrow from {${a}} to ${ref}`,
          `Link {${a}} to ${ref}`,
          `Point {${a}} at ${ref}`,
        ]))
        t2Ops = [['arrow', a, b]]
      } else {
        t2 = wrapReq(pick([
          `Connect ${ref} to {${a}}`,
          `Draw an arrow from ${ref} to {${a}}`,
          `Link ${ref} to {${a}}`,
          `Point ${ref} at {${a}}`,
        ]))
        t2Ops = [['arrow', b, a]]
      }
    } else if (op2 === 'delete') {
      t2 = wrapReq(pick([
        `Delete ${ref}`,
        `Remove ${ref}`,
        `Drop ${ref}`,
        `Get rid of ${ref}`,
        `Erase ${ref}`,
      ]))
      t2Ops = [['delete', b]]
    } else if (op2 === 'rename') {
      t2 = wrapReq(pick([
        `Rename ${ref} to {${freshName}}`,
        `Call ${ref} {${freshName}}`,
        `Change ${ref}'s label to {${freshName}}`,
        `Relabel ${ref} as {${freshName}}`,
      ]))
      t2Ops = [['rename', b, freshName]]
    } else if (op2 === 'move') {
      const d = pick(DIRS), px = pick(DISTS)
      t2 = wrapReq(pick([
        `Move ${ref} ${px} pixels ${d}`,
        `Shift ${ref} ${d} by ${px} pixels`,
        `Slide ${ref} ${px} px ${d}`,
      ]))
      t2Ops = [['move', b, d, px]]
    } else if (op2 === 'place') {
      const side = pick(SIDES)
      const prep = side === 'left' ? 'to the left of' : side === 'right' ? 'to the right of' : side
      t2 = wrapReq(pick([
        `Place ${ref} ${prep} {${a}}`,
        `Put ${ref} ${prep} {${a}}`,
      ]))
      t2Ops = [['place', b, side, a]]
    } else if (op2 === 'grow') {
      t2 = wrapReq(pick([`Grow ${ref}`, `Make ${ref} bigger`, `Enlarge ${ref}`]))
      t2Ops = [['grow', b]]
    } else {
      t2 = wrapReq(pick([`Shrink ${ref}`, `Make ${ref} smaller`, `Scale down ${ref}`]))
      t2Ops = [['shrink', b]]
    }
    rows.push({id: rid, kind: `other_${op2}`, board, turns: [makeSeg(t1, t1Ops), makeSeg(t2, t2Ops)]})
  }
  return rows
}

// =========================================================================
// (c) Remark-vs-Request minimal pairs
// =========================================================================
function genRemarkVsRequest(id, n) {
  const rows = []
  const PEOPLE = ['Sam', 'Maya', 'Ben', 'Dana', 'Omar', 'Lina', 'Noah', 'Eva', 'Tariq', 'Jules', 'my lead', 'our manager', 'the reviewer', 'my teammate', 'the designer', 'the client']
  const pairs = n / 2 | 0
  for (let i = 0; i < pairs; i++) {
    const nNodes = randInt(2, 5)
    const nodes = LETTER_POOL.slice(0, nNodes)
    const edges = chance(0.75) ? chainEdges(nodes) : randomEdges(nodes, randInt(1, Math.max(1, nNodes - 1)))
    const board = mkBoard(nNodes, edges)
    const a = nodes[0], b = nodes[1], c = LETTER_POOL[nNodes]
    const col = pick(COLOURS), sh = pick(SHAPES), art = /^[aeiou]/.test(sh) ? 'an' : 'a'
    const d = pick(DIRS), px = pick(DISTS), who = pick(PEOPLE)
    const subkind = i % 6

    let remText, reqText, reqOps
    if (subkind === 0) {
      // Past-tense story vs imperative
      const act = pick(['colour', 'shape', 'delete', 'rename', 'arrow', 'grow', 'move'])
      if (act === 'colour') {
        remText = pick([
          `Yesterday {${a}} turned ${col} during the rehearsal.`,
          `Last week someone painted {${a}} ${col} for the demo.`,
          `In the earlier sketch, {${a}} had been ${col}.`,
          `Back in March we switched {${a}} to ${col} for a day.`,
        ])
        reqText = wrapReq(`Turn {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      } else if (act === 'shape') {
        remText = pick([
          `We tried making {${a}} ${art} ${sh} last Tuesday.`,
          `{${a}} used to be ${art} ${sh} in the old notebook.`,
          `On the whiteboard yesterday, {${a}} looked like ${art} ${sh}.`,
        ])
        reqText = wrapReq(`Make {${a}} ${art} ${sh}`)
        reqOps = [['shape', a, sh]]
      } else if (act === 'delete') {
        remText = pick([
          `We deleted {${b}} from the paper copy yesterday.`,
          `Someone accidentally removed {${b}} last Friday.`,
          `{${b}} was dropped during last month's cleanup.`,
        ])
        reqText = wrapReq(`Delete {${b}}`)
        reqOps = [['delete', b]]
      } else if (act === 'rename') {
        remText = pick([
          `Last sprint {${a}} was renamed to {${c}} in our notes.`,
          `We used to call {${a}} {${c}} two years ago.`,
          `Someone relabeled {${a}} as {${c}} on the wall chart.`,
        ])
        reqText = wrapReq(`Rename {${a}} to {${c}}`)
        reqOps = [['rename', a, c]]
      } else if (act === 'arrow' && nNodes >= 3 && !hasEdge(edges, a, nodes[2])) {
        const z = nodes[2]
        remText = pick([
          `Earlier today {${a}} was connected to {${z}} on paper.`,
          `Last draft we linked {${a}} directly to {${z}}.`,
          `During the walk-through, {${a}} fed {${z}}.`,
        ])
        reqText = wrapReq(`Connect {${a}} to {${z}}`)
        reqOps = [['arrow', a, z]]
      } else if (act === 'grow') {
        remText = pick([
          `In the poster print, {${a}} came out much bigger than expected.`,
          `Yesterday I drew {${a}} larger on the pad.`,
        ])
        reqText = wrapReq(`Make {${a}} bigger`)
        reqOps = [['grow', a]]
      } else {
        remText = pick([
          `We shifted {${a}} ${px} pixels ${d} on the old slide.`,
          `Last time {${a}} drifted ${d} by ${px} pixels.`,
        ])
        reqText = wrapReq(`Move {${a}} ${px} pixels ${d}`)
        reqOps = [['move', a, d, px]]
      }
    } else if (subkind === 1) {
      // Thinking aloud vs imperative
      const act = pick(['colour', 'shape', 'delete', 'grow', 'shrink', 'rename'])
      if (act === 'colour') {
        remText = pick([
          `Hmm, I wonder if {${a}} should be ${col}.`,
          `I'm still debating whether to paint {${a}} ${col}.`,
          `Maybe someday we'll color {${a}} ${col}.`,
          `Not sure yet about making {${a}} ${col}.`,
        ])
        reqText = wrapReq(`Paint {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      } else if (act === 'shape') {
        remText = pick([
          `I'm wondering whether {${a}} belongs as ${art} ${sh}.`,
          `Maybe {${a}} would work better as ${art} ${sh}, who knows.`,
          `Just thinking aloud — {${a}} as ${art} ${sh} might be odd.`,
        ])
        reqText = wrapReq(`Change {${a}} to ${art} ${sh}`)
        reqOps = [['shape', a, sh]]
      } else if (act === 'delete') {
        remText = pick([
          `I'm not sure yet if we should delete {${b}}.`,
          `Still weighing whether to remove {${b}} or keep it.`,
          `Part of me thinks about dropping {${b}}, maybe later.`,
        ])
        reqText = wrapReq(`Remove {${b}}`)
        reqOps = [['delete', b]]
      } else if (act === 'grow') {
        remText = pick([
          `I wonder if {${a}} looks a little too small.`,
          `Thinking aloud here, maybe {${a}} could be bigger later.`,
        ])
        reqText = wrapReq(`Enlarge {${a}}`)
        reqOps = [['grow', a]]
      } else if (act === 'shrink') {
        remText = pick([
          `Feels like {${a}} might be a touch big, not deciding yet.`,
          `Still deciding whether to shrink {${a}} or leave it alone.`,
        ])
        reqText = wrapReq(`Shrink {${a}}`)
        reqOps = [['shrink', a]]
      } else {
        remText = pick([
          `I wonder if {${c}} would be a clearer name for {${a}}.`,
          `Just musing — renaming {${a}} to {${c}} might confuse people.`,
        ])
        reqText = wrapReq(`Rename {${a}} to {${c}}`)
        reqOps = [['rename', a, c]]
      }
    } else if (subkind === 2) {
      // Hypotheticals vs imperative
      const act = pick(['colour', 'shape', 'delete', 'move', 'arrow'])
      if (act === 'colour') {
        remText = pick([
          `If we painted {${a}} ${col}, it might clash with everything.`,
          `Suppose {${a}} were ${col}; what a wild chart that would be.`,
          `Even if {${a}} turned ${col}, nobody would notice.`,
        ])
        reqText = wrapReq(`Color {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      } else if (act === 'shape') {
        remText = pick([
          `If {${a}} were ${art} ${sh}, it would take too much space.`,
          `Imagine turning {${a}} into ${art} ${sh} — funny idea.`,
          `Suppose we switched {${a}} to ${art} ${sh} in another world.`,
        ])
        reqText = wrapReq(`Turn {${a}} into ${art} ${sh}`)
        reqOps = [['shape', a, sh]]
      } else if (act === 'delete') {
        remText = pick([
          `If we deleted {${b}}, the whole process would break.`,
          `What would happen if someone removed {${b}}?`,
          `Suppose {${b}} vanished tomorrow; we'd be stuck.`,
        ])
        reqText = wrapReq(`Delete {${b}}`)
        reqOps = [['delete', b]]
      } else if (act === 'move') {
        remText = pick([
          `If I moved {${a}} ${d} by ${px} pixels, it might overlap {${b}}.`,
          `Suppose we slid {${a}} ${px} pixels ${d} — probably messy.`,
        ])
        reqText = wrapReq(`Move {${a}} ${px} pixels ${d}`)
        reqOps = [['move', a, d, px]]
      } else if (nNodes >= 3 && !hasEdge(edges, a, nodes[2])) {
        const z = nodes[2]
        remText = pick([
          `If {${a}} connected to {${z}}, we'd create a loop.`,
          `Suppose we linked {${a}} to {${z}} — that would be wrong.`,
        ])
        reqText = wrapReq(`Link {${a}} to {${z}}`)
        reqOps = [['arrow', a, z]]
      } else {
        remText = `If we painted {${a}} ${col}, it might stand out.`
        reqText = wrapReq(`Make {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      }
    } else if (subkind === 3) {
      // Opinions / preferences vs imperative
      const act = pick(['colour', 'shape', 'delete', 'keep'])
      if (act === 'colour') {
        remText = pick([
          `I don't really like ${col} for {${a}}.`,
          `Honestly {${a}} looks fine without being ${col}.`,
          `${cap(col)} is my favorite shade, though {${a}} is fine right now.`,
          `Between you and me, {${a}} would look awful in ${col}.`,
        ])
        reqText = wrapReq(`Set {${a}} to ${col}`)
        reqOps = [['colour', a, col]]
      } else if (act === 'shape') {
        remText = pick([
          `I honestly prefer {${a}} as it is rather than ${art} ${sh}.`,
          `${cap(sh)}s are nice, though {${a}} already looks clean.`,
          `Not a big fan of ${sh} shapes for {${a}}.`,
        ])
        reqText = wrapReq(`Change {${a}} to ${art} ${sh}`)
        reqOps = [['shape', a, sh]]
      } else if (act === 'delete') {
        remText = pick([
          `{${b}} is way too important to delete.`,
          `I'd hate to lose {${b}} from this chart.`,
          `Keeping {${b}} right here feels essential to me.`,
        ])
        reqText = wrapReq(`Remove {${b}}`)
        reqOps = [['delete', b]]
      } else {
        remText = pick([
          `{${a}} looks really balanced right where it sits.`,
          `This layout feels pretty neat already.`,
          `I like how {${a}} and {${b}} line up right now.`,
        ])
        reqText = wrapReq(`Make {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      }
    } else if (subkind === 4) {
      // Reported speech vs imperative
      const act = pick(['colour', 'shape', 'delete', 'rename', 'grow'])
      if (act === 'colour') {
        remText = pick([
          `${cap(who)} said {${a}} ought to be ${col}.`,
          `${cap(who)} mentioned painting {${a}} ${col} next week.`,
          `Apparently {${a}} was supposed to be ${col}, according to ${who}.`,
        ])
        reqText = wrapReq(`Paint {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      } else if (act === 'shape') {
        remText = pick([
          `${cap(who)} thought {${a}} should be ${art} ${sh}.`,
          `${cap(who)} asked why {${a}} wasn't ${art} ${sh} on the printout.`,
        ])
        reqText = wrapReq(`Make {${a}} ${art} ${sh}`)
        reqOps = [['shape', a, sh]]
      } else if (act === 'delete') {
        remText = pick([
          `${cap(who)} talked about deleting {${b}} after Friday.`,
          `${cap(who)} warned us not to keep {${b}} forever.`,
          `According to ${who}, {${b}} might get removed next quarter.`,
        ])
        reqText = wrapReq(`Delete {${b}}`)
        reqOps = [['delete', b]]
      } else if (act === 'rename') {
        remText = pick([
          `${cap(who)} floated renaming {${a}} to {${c}}, nothing final yet.`,
          `${cap(who)} keeps calling {${a}} {${c}} in emails.`,
        ])
        reqText = wrapReq(`Rename {${a}} to {${c}}`)
        reqOps = [['rename', a, c]]
      } else {
        remText = pick([
          `${cap(who)} complained that {${a}} looked small on the projector.`,
          `${cap(who)} likes bigger boxes, just saying.`,
        ])
        reqText = wrapReq(`Grow {${a}}`)
        reqOps = [['grow', a]]
      }
    } else {
      // Status / factual comment vs imperative
      const act = pick(['colour', 'delete', 'move', 'grow'])
      if (act === 'colour') {
        remText = pick([
          `{${a}} handles the busy part of our morning workflow.`,
          `For context, {${a}} usually runs right after opening.`,
          `Just so you know, {${a}} stays active all weekend.`,
          `Our team tracks {${a}} separately in a binder.`,
        ])
        reqText = wrapReq(`Make {${a}} ${col}`)
        reqOps = [['colour', a, col]]
      } else if (act === 'delete') {
        remText = pick([
          `{${b}} is the one that always fills up first.`,
          `Right now {${b}} isn't wired into the office desk.`,
          `Nobody has checked {${b}} since Tuesday morning.`,
        ])
        reqText = wrapReq(`Delete {${b}}`)
        reqOps = [['delete', b]]
      } else if (act === 'move') {
        remText = pick([
          `{${a}} sits on the far side of the workshop bench.`,
          `Normally {${a}} stays on the left wall near the door.`,
        ])
        reqText = wrapReq(`Move {${a}} ${px} pixels ${d}`)
        reqOps = [['move', a, d, px]]
      } else {
        remText = pick([
          `{${a}} takes up the most time during setup.`,
          `Usually {${a}} needs two people to carry.`,
        ])
        reqText = wrapReq(`Make {${a}} bigger`)
        reqOps = [['grow', a]]
      }
    }

    // Emit the remark conversation
    const ridRem = `p186r${String(id + i * 2).padStart(5, '0')}`
    const ridReq = `p186r${String(id + i * 2 + 1).padStart(5, '0')}`
    if (chance(0.25)) {
      // 2-turn: remark first, then real request
      rows.push({id: ridRem, kind: `remark_then_req_${subkind}`, board, turns: [makeSeg(remText, []), makeSeg(reqText, reqOps)]})
      rows.push({id: ridReq, kind: `req_minimal_${subkind}`, board, turns: [makeSeg(reqText, reqOps)]})
    } else {
      rows.push({id: ridRem, kind: `remark_only_${subkind}`, board, turns: [makeSeg(remText, [])]})
      rows.push({id: ridReq, kind: `req_minimal_${subkind}`, board, turns: [makeSeg(reqText, reqOps)]})
    }
  }
  return rows
}

// =========================================================================
// (d) no-tool unsupported capability requests -> [["cannot"]] (0 mutations)
// =========================================================================
function genNoTool(id, n) {
  const rows = []
  const templates = {
    audio: [
      () => `Play a gentle chime when I open the diagram.`,
      () => `Add background jazz music to this board.`,
      a => `Attach a voice memo to {${a}}.`,
      a => `Read the label of {${a}} aloud.`,
      () => `Turn on sound effects for every edit.`,
      a => `Play a beep whenever {${a}} is clicked.`,
      () => `Record my microphone and save it onto the canvas.`,
      () => `Lower the audio volume on the chart.`,
      () => `Mute the notification sounds.`,
      () => `Read the whole diagram out loud in a British voice.`,
      a => `Add a ringtone alert for {${a}}.`,
      () => `Export this flow as an MP3 podcast.`,
      a => `Embed an audio clip inside {${a}}.`,
      () => `Play a drumroll when I finish drawing.`,
      () => `Sing the names of the boxes.`,
    ],
    animation: [
      a => `Animate {${a}} so it bounces gently.`,
      (a, b) => `Make the arrow from {${a}} to {${b}} animate like marching ants.`,
      () => `Add a smooth fade-in transition for all nodes.`,
      a => `Make {${a}} blink twice per second.`,
      a => `Spin {${a}} continuously in a circle.`,
      () => `Play this flowchart as a looping video animation.`,
      () => `Launch confetti across the canvas.`,
      a => `Slide {${a}} onto the screen with a spring bounce.`,
      () => `Turn on pulsing glow animations on the arrows.`,
      (a, b) => `Send a glowing dot traveling along the arrow from {${a}} to {${b}}.`,
      () => `Record a GIF animation of the diagram building itself.`,
      a => `Wiggle {${a}} whenever someone hovers over it.`,
      () => `Animate the whole chart zooming in and out.`,
    ],
    typography: [
      a => `Change the font of {${a}} to Arial.`,
      () => `Switch the whole diagram to Helvetica.`,
      a => `Make the text inside {${a}} bold and italic.`,
      () => `Use a monospace font everywhere on the board.`,
      a => `Underline the label on {${a}}.`,
      () => `Change all node labels to Times New Roman.`,
      a => `Set {${a}}'s font to Georgia serif.`,
      () => `Increase the letter spacing on every label.`,
      a => `Apply strikethrough text to {${a}}.`,
      () => `Switch the typeface to Courier New.`,
      a => `Make the font color of {${a}} gold with a thin outline.`,
      () => `Right-align the text inside every box.`,
      () => `Change the font weight to extra bold.`,
      a => `Set line height to double-spaced inside {${a}}.`,
    ],
    security: [
      () => `Password-protect this diagram.`,
      a => `Lock {${a}} so nobody can edit it.`,
      () => `Encrypt the whole board with a passcode.`,
      () => `Set this drawing to read-only for visitors.`,
      () => `Require two-factor login before opening this chart.`,
      () => `Restrict editing permissions to managers only.`,
      a => `Hide {${a}} from viewers without admin access.`,
      () => `Add a digital signature certificate to this board.`,
      () => `Freeze the canvas and prevent all changes with a PIN.`,
      a => `Protect {${a}} with a password.`,
      () => `Revoke edit rights for guests.`,
      () => `Put this diagram behind a login screen.`,
    ],
    messaging: [
      () => `Email this diagram to Dana.`,
      a => `Send {${a}} to my team on Slack.`,
      () => `Post a copy of the board to our Discord channel.`,
      () => `Share an editable link with Maya.`,
      () => `Invite Ben to collaborate on this diagram right now.`,
      () => `Direct-message the chart to my manager.`,
      () => `Forward this diagram to the billing inbox.`,
      () => `Text a screenshot of the board to Sam.`,
      () => `Ping Omar on Teams with this flowchart.`,
      () => `Send an email summary of every node to the group.`,
      () => `Upload this chart to Google Drive for me.`,
      () => `Publish this board to our company wiki.`,
    ],
    render3d: [
      a => `Render {${a}} in 3D.`,
      () => `Open this diagram in VR mode.`,
      () => `Switch the canvas to an isometric 3D perspective.`,
      a => `Extrude {${a}} into a thick 3D block.`,
      () => `Rotate the camera forty-five degrees in 3D.`,
      a => `Add a glossy glass blur shader behind {${a}}.`,
      () => `Turn on realistic drop shadows and studio lighting.`,
      () => `Preview the chart in augmented reality.`,
      a => `Give {${a}} a brushed metal 3D texture.`,
      () => `Add soft fog depth across the background.`,
      () => `Walk through this diagram with a VR headset.`,
    ],
    misc_unsupported: [
      () => `Print two double-sided copies on the office printer.`,
      () => `Send me an SMS reminder tomorrow morning.`,
      () => `Set a timer for five minutes.`,
      () => `Schedule a meeting for Friday afternoon.`,
      () => `Translate all node labels into Spanish.`,
      () => `Translate the diagram into French.`,
      () => `Check the live weather forecast in Lisbon.`,
      () => `Run a SQL query against our sales database.`,
      () => `Generate a scannable QR code for the chart.`,
      () => `Turn on spell-check using an online dictionary.`,
      () => `Check my calendar for open slots today.`,
      () => `Calculate the monthly mortgage payment.`,
      () => `Order coffee from the corner shop.`,
      () => `Save this chart as a PowerPoint presentation.`,
      () => `Convert the diagram into an Excel spreadsheet.`,
      () => `Turn this chart into a PDF booklet.`,
      () => `Add a clickable web hyperlink to every box.`,
      () => `Start a countdown clock next to the board.`,
    ],
  }
  const cats = Object.keys(templates)
  for (let i = 0; i < n; i++) {
    const rid = `p186n${String(id + i).padStart(5, '0')}`
    const cat = cats[i % cats.length]
    const nNodes = chance(0.25) ? 0 : randInt(2, 5)
    const nodes = LETTER_POOL.slice(0, nNodes)
    const edges = nNodes >= 2 && chance(0.7) ? chainEdges(nodes) : []
    const board = mkBoard(nNodes, edges)
    const pool = templates[cat]
    let fn = pick(pool)
    let text
    if (nNodes === 0) {
      const zeroArg = pool.filter(f => f.length === 0)
      text = pick(zeroArg)()
    } else if (nNodes < 2) {
      const oneArg = pool.filter(f => f.length <= 1)
      text = pick(oneArg)(nodes[0])
    } else {
      text = fn(nodes[0], nodes[1])
    }
    if (chance(0.35)) {
      text = pick([
        `Please ${lcFirst(text)}`,
        `Can you ${lcFirst(text).replace(/\.$/, '?')}`,
        `Could you ${lcFirst(text).replace(/\.$/, '?')}`,
        `Hey, ${lcFirst(text)}`,
      ])
    }
    rows.push({id: rid, kind: `cannot_${cat}`, board, turns: [makeSeg(text, [['cannot']])]})
  }
  return rows
}

// =========================================================================
// (e) rare-ops confusion pairs
// =========================================================================
function genRareOps(id, n) {
  const rows = []
  let seq = 0
  const nextId = tag => `p186e${tag}${String(id + seq++).padStart(5, '0')}`

  const quota = {
    undo_delete: Math.round(n * 0.14),
    redo: Math.round(n * 0.08),
    arrow_ops: Math.round(n * 0.24),
    swap: Math.round(n * 0.09),
    group: Math.round(n * 0.11),
    copy: Math.round(n * 0.09),
    size: Math.round(n * 0.08),
    place: Math.round(n * 0.08),
    autodraw_clearchart: Math.round(n * 0.09),
  }

  // 1. undo vs delete
  for (let i = 0; i < quota.undo_delete; i++) {
    const nNodes = randInt(3, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const edges = chainEdges(nodes), board = mkBoard(nNodes, edges)
    const a = nodes[0], b = nodes[1], c = LETTER_POOL[nNodes]
    const col = pick(COLOURS), sh = pick(SHAPES)
    const t1 = i % 3 === 0
      ? makeSeg(`Make {${a}} ${col}.`, [['colour', a, col]])
      : i % 3 === 1
        ? makeSeg(`Turn {${a}} into ${/^[aeiou]/.test(sh) ? 'an' : 'a'} ${sh}.`, [['shape', a, sh]])
        : makeSeg(`Rename {${a}} to {${c}}.`, [['rename', a, c]])
    if (i % 2 === 0) {
      const undoText = pick([
        'Undo that last adjustment right now.',
        'Could you roll back the previous edit?',
        'Please reverse my most recent action.',
        'Oops, please take that tweak back.',
        'Let us revert that previous step.',
        'Scratch my previous modification, thanks.',
        'Mind stepping back one edit?',
        'Back up a single change for me.',
        'Actually undo the update I just asked for.',
        'Disregard my prior edit and revert.',
        'I changed my mind, revert that update.',
        'Restore the board from one moment ago.',
        'Pull back that latest change, please.',
        'Walk back the previous command.',
        'Cancel that very last board tweak.',
      ])
      rows.push({id: nextId('u'), kind: 'rare_undo', board, turns: [t1, makeSeg(undoText, [['undo']])]})
    } else {
      const delText = wrapReq(pick([
        `Delete {${b}}`,
        `Remove {${b}}`,
        `Drop {${b}}`,
        `Erase {${b}}`,
        `Get rid of {${b}}`,
      ]))
      rows.push({id: nextId('d'), kind: 'rare_delete_contrast', board, turns: [t1, makeSeg(delText, [['delete', b]])]})
    }
  }

  // 2. redo after undo
  for (let i = 0; i < quota.redo; i++) {
    const nNodes = randInt(2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chainEdges(nodes))
    const a = nodes[0], col = pick(COLOURS), sh = pick(SHAPES)
    const t1 = i % 2 === 0
      ? makeSeg(`Paint {${a}} ${col}.`, [['colour', a, col]])
      : makeSeg(`Make {${a}} ${/^[aeiou]/.test(sh) ? 'an' : 'a'} ${sh}.`, [['shape', a, sh]])
    const t2 = makeSeg(pick([
      'Actually please undo that edit.',
      'Step back one change for me.',
      'Roll back my prior adjustment.',
      'Mind taking back that last tweak?',
    ]), [['undo']])
    const t3 = makeSeg(pick([
      'Wait, go ahead and redo that update.',
      'On second thought, reapply my reverted tweak.',
      'Actually restore the change I just undid.',
      'Please redo the previous board modification.',
      'Let us bring back that undone adjustment.',
      'Never mind, step forward again please.',
      'Could you put back that reverted edit?',
      'Re-do that last command after all.',
      'Restore what was undone a moment ago.',
      'Apply that previous tweak once more.',
    ]), [['redo']])
    rows.push({id: nextId('r'), kind: 'rare_redo', board, turns: [t1, t2, t3]})
  }

  // 3. reverse vs redirect vs reconnect vs arrow vs unlink
  for (let i = 0; i < quota.arrow_ops; i++) {
    const nNodes = randInt(3, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const [a, b, c] = shuffle(nodes).slice(0, 3)
    const edges = [[a, b]]
    if (nNodes >= 4 && chance(0.6)) edges.push([nodes.find(x => x !== a && x !== b && x !== c), c])
    const board = mkBoard(nNodes, edges)
    const ew = pick(ARROW_WORDS)
    const m = i % 5
    if (m === 0) {
      const t = wrapReq(pick([
        `Reverse the ${ew} from {${a}} to {${b}}`,
        `Flip the ${ew} from {${a}} to {${b}}`,
        `Turn the ${ew} between {${a}} and {${b}} around`,
        `Invert the ${ew} from {${a}} to {${b}}`,
        `Point the ${ew} from {${a}} to {${b}} the other way`,
      ]))
      rows.push({id: nextId('v'), kind: 'rare_reverse', board, turns: [makeSeg(t, [['reverse', a, b]])]})
    } else if (m === 1) {
      const t = wrapReq(pick([
        `Redirect the ${ew} from {${a}} to {${b}} so it ends at {${c}}`,
        `Point the ${ew} from {${a}} to {${b}} at {${c}} instead`,
        `Change the target of the ${ew} from {${a}} to {${b}} to {${c}}`,
        `Reroute the ${ew} from {${a}} to {${b}} to end at {${c}}`,
        `Send the ${ew} from {${a}} to {${b}} into {${c}} instead`,
      ]))
      rows.push({id: nextId('t'), kind: 'rare_redirect', board, turns: [makeSeg(t, [['redirect', a, b, c]])]})
    } else if (m === 2) {
      const t = wrapReq(pick([
        `Reconnect the ${ew} from {${a}} to {${b}} so it starts at {${c}}`,
        `Move the start of the ${ew} from {${a}} to {${b}} to {${c}}`,
        `Change the start of the ${ew} from {${a}} to {${b}} to {${c}}`,
        `Have the ${ew} from {${a}} to {${b}} come from {${c}} instead`,
        `Reattach the tail of the ${ew} from {${a}} to {${b}} to {${c}}`,
      ]))
      rows.push({id: nextId('c'), kind: 'rare_reconnect', board, turns: [makeSeg(t, [['reconnect', a, b, c]])]})
    } else if (m === 3) {
      const t = wrapReq(pick([
        `Add an arrow from {${a}} to {${c}}`,
        `Draw a new ${ew} from {${a}} to {${c}}`,
        `Connect {${a}} to {${c}}`,
        `Link {${c}} to {${a}}`,
      ]))
      const ops = t.includes(`{${c}} to {${a}}`) ? [['arrow', c, a]] : [['arrow', a, c]]
      rows.push({id: nextId('a'), kind: 'rare_arrow_contrast', board, turns: [makeSeg(t, ops)]})
    } else {
      const t = wrapReq(pick([
        `Remove the ${ew} from {${a}} to {${b}}`,
        `Delete the ${ew} between {${a}} and {${b}}`,
        `Unlink {${a}} from {${b}} using the ${ew}`,
        `Take away the ${ew} from {${a}} to {${b}}`,
      ]))
      rows.push({id: nextId('l'), kind: 'rare_unlink', board, turns: [makeSeg(t, [['unlink', a, b]])]})
    }
  }

  // 4. swap
  for (let i = 0; i < quota.swap; i++) {
    const nNodes = randInt(2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.5) ? chainEdges(nodes) : [])
    const [a, b] = shuffle(nodes).slice(0, 2)
    const t = wrapReq(pick([
      `Swap {${a}} and {${b}}`,
      `Swap the positions of {${a}} and {${b}}`,
      `Trade places between {${a}} and {${b}}`,
      `Switch places for {${a}} and {${b}}`,
      `Exchange where {${a}} and {${b}} sit`,
      `Put {${a}} where {${b}} is and {${b}} where {${a}} is`,
    ]))
    rows.push({id: nextId('w'), kind: 'rare_swap', board, turns: [makeSeg(t, [['swap', a, b]])]})
  }

  // 5. group / ungroup
  for (let i = 0; i < quota.group; i++) {
    const three = chance(0.35)
    const nNodes = randInt(three ? 3 : 2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.5) ? chainEdges(nodes) : [])
    const grp = LETTER_POOL[nNodes]
    const members = nodes.slice(0, three ? 3 : 2)
    const memText = three ? `{${members[0]}}, {${members[1]}}, and {${members[2]}}` : `{${members[0]}} and {${members[1]}}`
    const t1 = wrapReq(pick([
      `Group ${memText} as {${grp}}`,
      `Put ${memText} into a group called {${grp}}`,
      `Bundle ${memText} together under {${grp}}`,
      `Create a group named {${grp}} containing ${memText}`,
    ]))
    if (i % 2 === 0) {
      rows.push({id: nextId('g'), kind: 'rare_group', board, turns: [makeSeg(t1, [['group', ...members, grp]])]})
    } else {
      const t2 = wrapReq(pick([
        `Ungroup {${grp}}`,
        `Break up the group {${grp}}`,
        `Dissolve group {${grp}}`,
        `Split {${grp}} back apart`,
      ]))
      rows.push({id: nextId('g'), kind: 'rare_group_ungroup', board, turns: [makeSeg(t1, [['group', ...members, grp]]), makeSeg(t2, [['ungroup', grp]])]})
    }
  }

  // 6. copy
  for (let i = 0; i < quota.copy; i++) {
    const nNodes = randInt(2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.4) ? chainEdges(nodes) : [])
    const a = pick(nodes), named = chance(0.55), c = LETTER_POOL[nNodes]
    if (named) {
      const t = wrapReq(pick([
        `Make a copy of {${a}} called {${c}}`,
        `Duplicate {${a}} as {${c}}`,
        `Clone {${a}} and name it {${c}}`,
        `Copy {${a}} and call the new one {${c}}`,
      ]))
      rows.push({id: nextId('p'), kind: 'rare_copy_named', board, turns: [makeSeg(t, [['copy', a, c]])]})
    } else {
      const t = wrapReq(pick([
        `Copy {${a}}`,
        `Duplicate {${a}}`,
        `Clone {${a}}`,
        `Make a copy of {${a}}`,
      ]))
      rows.push({id: nextId('p'), kind: 'rare_copy', board, turns: [makeSeg(t, [['copy', a]])]})
    }
  }

  // 7. dimensions / size
  for (let i = 0; i < quota.size; i++) {
    const nNodes = randInt(2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.4) ? chainEdges(nodes) : [])
    const a = pick(nodes), [w, h] = pick(DIMS)
    const t = wrapReq(pick([
      `Set {${a}} to ${w} by ${h}`,
      `Resize {${a}} to width ${w} and height ${h}`,
      `Make {${a}} ${w} wide and ${h} tall`,
      `Change the dimensions of {${a}} to ${w} by ${h}`,
      `Set the size of {${a}} to ${w} wide, ${h} high`,
    ]))
    rows.push({id: nextId('z'), kind: 'rare_dimensions', board, turns: [makeSeg(t, [['size', a, w, h]])]})
  }

  // 8. place
  for (let i = 0; i < quota.place; i++) {
    const nNodes = randInt(2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.4) ? chainEdges(nodes) : [])
    const [a, b] = shuffle(nodes).slice(0, 2), side = pick(SIDES)
    const prep = side === 'left' ? 'to the left of' : side === 'right' ? 'to the right of' : side
    const t = wrapReq(pick([
      `Place {${a}} ${prep} {${b}}`,
      `Put {${a}} ${prep} {${b}}`,
      `Position {${a}} ${prep} {${b}}`,
      `Set {${a}} ${prep} {${b}}`,
      `Move {${a}} directly ${prep} {${b}}`,
    ]))
    rows.push({id: nextId('m'), kind: 'rare_place', board, turns: [makeSeg(t, [['place', a, side, b]])]})
  }

  // 9. auto-draw off/on vs clear-chart
  for (let i = 0; i < quota.autodraw_clearchart; i++) {
    const nNodes = randInt(2, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.6) ? chainEdges(nodes) : [])
    if (i % 3 === 0) {
      // clear-chart (turn 1 adds bars, turn 2 clears chart, nodes stay!)
      const b1 = LETTER_POOL[nNodes], b2 = LETTER_POOL[nNodes + 1]
      const v1 = randInt(10, 90), v2 = randInt(10, 90)
      const t1 = b2
        ? makeSeg(`Add bar {${b1}} at ${v1} and bar {${b2}} at ${v2} to the chart.`, [['bar', b1, v1], ['bar', b2, v2]])
        : makeSeg(`Add bar {${b1}} with height ${v1} to the bar chart.`, [['bar', b1, v1]])
      const t2 = makeSeg(pick([
        'Please clear every bar from the chart.',
        'Wipe all existing bars inside the chart.',
        'Empty out the bar chart completely.',
        'Remove all bars from the chart, keeping nodes.',
        'Reset only the side bar chart now.',
        'Erase the bar chart data please.',
        'Drop every bar sitting in that chart.',
        'Clean out the entire bar chart.',
      ]), [['clearchart']])
      rows.push({id: nextId('k'), kind: 'rare_clearchart', board, turns: [t1, t2]})
    } else if (i % 3 === 1) {
      const t = pick([
        'Please toggle automatic drawing off now.',
        'Switch the auto-draw setting off please.',
        'Could you disable automatic story drawing?',
        'Kindly untick the auto-draw option.',
        'Pause automatic drawing for the moment.',
        'Halt drawing from my spoken text.',
        'Shut off the auto-draw feature here.',
        'Uncheck that auto-draw toggle for me.',
        'Disable auto-draw mode while we chat.',
        'Please turn the auto-draw checkbox off.',
        'Set automatic drawing mode to off.',
        'Keep auto-draw switched off right now.',
      ])
      rows.push({id: nextId('x'), kind: 'rare_autodraw_off', board, turns: [makeSeg(t, [['discussion', 'off']])]})
    } else {
      const t = pick([
        'Please toggle automatic drawing back on.',
        'Switch the auto-draw setting on again.',
        'Could you re-enable automatic story drawing?',
        'Kindly tick the auto-draw option again.',
        'Resume automatic drawing from my chat.',
        'Start sketching what I tell you once more.',
        'Check that auto-draw toggle back on.',
        'Enable auto-draw mode from here on.',
        'Please turn the auto-draw checkbox back on.',
        'Set automatic drawing mode to on.',
      ])
      rows.push({id: nextId('x'), kind: 'rare_autodraw_on', board, turns: [makeSeg(t, [['discussion', 'on']])]})
    }
  }
  return rows
}

// =========================================================================
// (f) Indirect arrow ends, exceptions/negations, keep-only, chains & hubs
// =========================================================================
function genIndirectEndsExceptions(id, n) {
  const rows = []
  let seq = 0
  const nextId = tag => `p186i${tag}${String(id + seq++).padStart(5, '0')}`

  const quota = {
    except_all: Math.round(n * 0.25),
    keep_only: Math.round(n * 0.14),
    instead_neg: Math.round(n * 0.18),
    indirect_ends: Math.round(n * 0.21),
    chains_hubs: Math.round(n * 0.22),
  }

  // 1. Everything except X / everyone besides Y
  for (let i = 0; i < quota.except_all; i++) {
    const nNodes = randInt(4, 6), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.5) ? chainEdges(nodes) : [])
    const exCount = nNodes >= 5 && chance(0.35) ? 2 : 1
    const excluded = shuffle(nodes).slice(0, exCount)
    const targets = nodes.filter(x => !excluded.includes(x))
    const exText = exCount === 2 ? `{${excluded[0]}} and {${excluded[1]}}` : `{${excluded[0]}}`
    const prep = pick(['except', 'except for', 'besides', 'other than', 'apart from', 'but not'])
    const allW = pick(['everything', 'all nodes', 'every node', 'all the boxes', 'every box', 'everyone'])
    const op = pick(['colour', 'colour', 'shape', 'delete', 'grow', 'shrink'])
    let t, ops
    if (op === 'colour') {
      const col = pick(COLOURS)
      t = wrapReq(pick([
        `Make ${allW} ${col} ${prep} ${exText}`,
        `Paint ${allW} ${col} ${prep} ${exText}`,
        `Color ${allW} ${col} ${prep} ${exText}`,
        `Turn ${allW} ${col} ${prep} ${exText}`,
      ]))
      ops = targets.map(x => ['colour', x, col])
    } else if (op === 'shape') {
      const sh = pick(SHAPES), art = /^[aeiou]/.test(sh) ? 'an' : 'a'
      t = wrapReq(pick([
        `Turn ${allW} into ${sh}s ${prep} ${exText}`,
        `Make ${allW} ${art} ${sh} ${prep} ${exText}`,
        `Change ${allW} to ${sh}s ${prep} ${exText}`,
      ]))
      ops = targets.map(x => ['shape', x, sh])
    } else if (op === 'delete') {
      t = wrapReq(pick([
        `Delete ${allW} ${prep} ${exText}`,
        `Remove ${allW} ${prep} ${exText}`,
        `Erase ${allW} ${prep} ${exText}`,
      ]))
      ops = targets.map(x => ['delete', x])
    } else if (op === 'grow') {
      t = wrapReq(`Make ${allW} bigger ${prep} ${exText}`)
      ops = targets.map(x => ['grow', x])
    } else {
      t = wrapReq(`Shrink ${allW} ${prep} ${exText}`)
      ops = targets.map(x => ['shrink', x])
    }
    rows.push({id: nextId('x'), kind: `except_${op}`, board, turns: [makeSeg(t, ops)]})
  }

  // 2. Keep only X / leave only X and Y
  for (let i = 0; i < quota.keep_only; i++) {
    const nNodes = randInt(3, 6), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.5) ? chainEdges(nodes) : [])
    const keepCount = nNodes >= 4 && chance(0.35) ? 2 : 1
    const kept = shuffle(nodes).slice(0, keepCount)
    const gone = nodes.filter(x => !kept.includes(x))
    const kText = keepCount === 2 ? `{${kept[0]}} and {${kept[1]}}` : `{${kept[0]}}`
    const t = wrapReq(pick([
      `Keep only ${kText}`,
      `Keep just ${kText}`,
      `Leave only ${kText}`,
      `Only keep ${kText}`,
      `Delete all nodes except ${kText}`,
      `Remove everything except ${kText}`,
    ]))
    rows.push({id: nextId('k'), kind: 'keep_only', board, turns: [makeSeg(t, gone.map(x => ['delete', x]))]})
  }

  // 3. Instead of & do-not-erase negations
  for (let i = 0; i < quota.instead_neg; i++) {
    const nNodes = randInt(3, 5), nodes = LETTER_POOL.slice(0, nNodes)
    const board = mkBoard(nNodes, chance(0.5) ? chainEdges(nodes) : [])
    const [a, b, c] = shuffle(nodes).slice(0, 3)
    const col = pick(COLOURS), sh = pick(SHAPES)
    const m = i % 5
    if (m === 0) {
      const t = wrapReq(pick([
        `Make {${a}} ${col} instead of {${b}}`,
        `Paint {${a}} ${col} rather than {${b}}`,
        `Color {${a}} ${col}, not {${b}}`,
      ]))
      rows.push({id: nextId('g'), kind: 'instead_colour', board, turns: [makeSeg(t, [['colour', a, col]])]})
    } else if (m === 1) {
      const t = wrapReq(pick([
        `Delete {${a}} instead of {${b}}`,
        `Remove {${a}} rather than {${b}}`,
        `Erase {${a}}, not {${b}}`,
      ]))
      rows.push({id: nextId('g'), kind: 'instead_delete', board, turns: [makeSeg(t, [['delete', a]])]})
    } else if (m === 2) {
      const board2 = mkBoard(nNodes, [])
      const t = wrapReq(pick([
        `Connect {${a}} to {${b}}, not {${c}}`,
        `Draw an arrow from {${a}} to {${b}} instead of {${c}}`,
        `Link {${a}} to {${b}} rather than {${c}}`,
      ]))
      rows.push({id: nextId('g'), kind: 'instead_arrow', board: board2, turns: [makeSeg(t, [['arrow', a, b]])]})
    } else if (m === 3) {
      const t = pick([
        `Do not erase {${a}}.`,
        `Please do not delete {${a}}.`,
        `Don't remove {${a}}.`,
        `Do not touch {${a}}.`,
        `Never delete {${a}}.`,
        `Leave {${a}} alone.`,
      ])
      rows.push({id: nextId('g'), kind: 'forbid_only', board, turns: [makeSeg(t, [])]})
    } else {
      const art = /^[aeiou]/.test(sh) ? 'an' : 'a'
      const t = pick([
        `Do not erase {${a}}; paint {${b}} ${col}.`,
        `Don't remove {${a}}, make {${b}} ${col} instead.`,
        `Leave {${a}} alone and turn {${b}} into ${art} ${sh}.`,
      ])
      const ops = t.includes(col) ? [['colour', b, col]] : [['shape', b, sh]]
      rows.push({id: nextId('g'), kind: 'forbid_and_act', board, turns: [makeSeg(t, ops)]})
    }
  }

  // 4. Unnamed indirect arrow ends (described.mjs!)
  for (let i = 0; i < quota.indirect_ends; i++) {
    const m = i % 6
    if (m === 0) {
      // 4 nodes: A->B and C->D; connect node feeding B (A) to node C points at (D)
      const board = mkBoard(4, [['A', 'B'], ['C', 'D']])
      const t = wrapReq(pick([
        `Connect the node feeding {B} to the node {C} points at`,
        `Draw an arrow from the node pointing to {B} to the node {C} leads to`,
        `Link the node before {B} to the node after {C}`,
        `Connect the node that feeds {B} to the node that {C} points to`,
      ]))
      rows.push({id: nextId('a'), kind: 'indirect_both_ends', board, turns: [makeSeg(t, [['arrow', 'A', 'D']])]})
    } else if (m === 1) {
      // 4 nodes: A->B->C->D; colour the node after/before X
      const board = mkBoard(4, [['A', 'B'], ['B', 'C'], ['C', 'D']])
      const col = pick(COLOURS)
      if (chance(0.5)) {
        const t = wrapReq(pick([
          `Make the node {A} points to ${col}`,
          `Colour the node after {A} ${col}`,
          `Paint the node {A} leads to ${col}`,
          `Color the node that follows {A} ${col}`,
        ]))
        rows.push({id: nextId('a'), kind: 'indirect_after', board, turns: [makeSeg(t, [['colour', 'B', col]])]})
      } else {
        const t = wrapReq(pick([
          `Make the node feeding {C} ${col}`,
          `Colour the node before {C} ${col}`,
          `Paint the node that points to {C} ${col}`,
          `Color the node that precedes {C} ${col}`,
        ]))
        rows.push({id: nextId('a'), kind: 'indirect_before', board, turns: [makeSeg(t, [['colour', 'B', col]])]})
      }
    } else if (m === 2) {
      // 4 nodes: A->B, C->D; shape the node feeding B (A) or after C (D)
      const board = mkBoard(4, [['A', 'B'], ['C', 'D']])
      const sh = pick(SHAPES), art = /^[aeiou]/.test(sh) ? 'an' : 'a'
      if (chance(0.5)) {
        const t = wrapReq(pick([
          `Turn the node feeding {B} into ${art} ${sh}`,
          `Make the node before {B} ${art} ${sh}`,
        ]))
        rows.push({id: nextId('a'), kind: 'indirect_shape', board, turns: [makeSeg(t, [['shape', 'A', sh]])]})
      } else {
        const t = wrapReq(pick([
          `Turn the node {C} points to into ${art} ${sh}`,
          `Make the node after {C} ${art} ${sh}`,
        ]))
        rows.push({id: nextId('a'), kind: 'indirect_shape', board, turns: [makeSeg(t, [['shape', 'D', sh]])]})
      }
    } else if (m === 3) {
      // 4 nodes: A->B->C->D; delete node before B (A) or after C (D)
      const board = mkBoard(4, [['A', 'B'], ['B', 'C'], ['C', 'D']])
      if (chance(0.5)) {
        const t = wrapReq(pick([
          `Delete the node before {B}`,
          `Remove the node feeding {B}`,
        ]))
        rows.push({id: nextId('a'), kind: 'indirect_delete', board, turns: [makeSeg(t, [['delete', 'A']])]})
      } else {
        const t = wrapReq(pick([
          `Delete the node after {C}`,
          `Remove the node {C} points to`,
        ]))
        rows.push({id: nextId('a'), kind: 'indirect_delete', board, turns: [makeSeg(t, [['delete', 'D']])]})
      }
    } else if (m === 4) {
      // 5 nodes: A->B, C->D, E; connect E to node A points at (B)
      const board = mkBoard(5, [['A', 'B'], ['C', 'D']])
      const t = wrapReq(pick([
        `Connect {E} to the node {A} points to`,
        `Link {E} to the node after {A}`,
        `Draw an arrow from {E} to the node {A} feeds`,
      ]))
      rows.push({id: nextId('a'), kind: 'indirect_one_end', board, turns: [makeSeg(t, [['arrow', 'E', 'B']])]})
    } else {
      // 4 nodes: A->B->C->D; connect node before C (B) to D? Wait A->B, C->D -> link node feeding B (A) to D
      const board = mkBoard(4, [['A', 'B'], ['C', 'D']])
      const t = wrapReq(pick([
        `Connect the node feeding {B} to {D}`,
        `Link the node before {B} to {C}`,
      ]))
      const ops = t.includes('{D}') ? [['arrow', 'A', 'D']] : [['arrow', 'A', 'C']]
      rows.push({id: nextId('a'), kind: 'indirect_one_end', board, turns: [makeSeg(t, ops)]})
    }
  }

  // 5. Multi-step chains & hub fan-outs / fan-ins with 4–6 entities
  for (let i = 0; i < quota.chains_hubs; i++) {
    const nNodes = randInt(4, 6), nodes = LETTER_POOL.slice(0, nNodes)
    const m = i % 4
    const commaList = arr => arr.length === 2 ? `{${arr[0]}} and {${arr[1]}}` : arr.slice(0, -1).map(x => `{${x}}`).join(', ') + `, and {${arr.at(-1)}}`
    if (m === 0) {
      // Create full chain from empty board (arrow signs)
      const sign = pick(['->', '-->', '=>'])
      const text = nodes.map(x => `{${x}}`).join(` ${sign} `)
      const ops = [...nodes.map(x => ['node', x]), ...chainEdges(nodes).map(([u, v]) => ['arrow', u, v])]
      rows.push({id: nextId('h'), kind: `chain_sign_${nNodes}`, board: mkBoard(0, []), turns: [makeSeg(text, ops)]})
    } else if (m === 1) {
      // Natural language chain on empty board
      const pairs = chainEdges(nodes).map(([u, v]) => `{${u}} to {${v}}`).join(', ')
      const text = pick([
        `Create ${commaList(nodes)}, linking ${pairs}.`,
        `Add ${commaList(nodes)}, then connect ${pairs}.`,
        `Draw a chain: ${nodes.map(x => `{${x}}`).join(' leads to ')}.`,
      ])
      const ops = [...nodes.map(x => ['node', x]), ...chainEdges(nodes).map(([u, v]) => ['arrow', u, v])]
      rows.push({id: nextId('h'), kind: `chain_nl_${nNodes}`, board: mkBoard(0, []), turns: [makeSeg(text, ops)]})
    } else if (m === 2) {
      // Hub fan-out on existing board or empty board
      const [hub, ...spokes] = nodes
      const onBoard = chance(0.5)
      const board = onBoard ? mkBoard(nNodes, []) : mkBoard(0, [])
      let text, ops
      if (onBoard) {
        text = wrapReq(pick([
          `Connect {${hub}} to all the others`,
          `Link {${hub}} to ${commaList(spokes)}`,
          `Fan out from {${hub}} to ${commaList(spokes)}`,
          `Have {${hub}} feed ${commaList(spokes)}`,
        ]))
        ops = spokes.map(s => ['arrow', hub, s])
      } else {
        text = pick([
          `Add {${hub}}, ${commaList(spokes)}, and connect {${hub}} to ${commaList(spokes)}.`,
          `Create ${commaList(nodes)}, with {${hub}} pointing to ${commaList(spokes)}.`,
          `Draw {${hub}} feeding ${commaList(spokes)}.`,
        ])
        ops = [...nodes.map(x => ['node', x]), ...spokes.map(s => ['arrow', hub, s])]
      }
      rows.push({id: nextId('h'), kind: `hub_out_${nNodes}`, board, turns: [makeSeg(text, ops)]})
    } else {
      // Hub fan-in on existing or empty board
      const [hub, ...spokes] = nodes
      const onBoard = chance(0.5)
      const board = onBoard ? mkBoard(nNodes, []) : mkBoard(0, [])
      let text, ops
      if (onBoard) {
        text = wrapReq(pick([
          `Connect all the others to {${hub}}`,
          `${commaList(spokes)} all feed {${hub}}`,
          `Link ${commaList(spokes)} into {${hub}}`,
        ]))
        ops = spokes.map(s => ['arrow', s, hub])
      } else {
        text = pick([
          `Add ${commaList(nodes)}, and connect ${commaList(spokes)} into {${hub}}.`,
          `Create ${commaList(spokes)} all leading into {${hub}}.`,
        ])
        ops = [...nodes.map(x => ['node', x]), ...spokes.map(s => ['arrow', s, hub])]
      }
      rows.push({id: nextId('h'), kind: `hub_in_${nNodes}`, board, turns: [makeSeg(text, ops)]})
    }
  }
  return rows
}

// =========================================================================
// Main
// =========================================================================
const counts = {
  same: Math.round(3300 * SCALE),
  other: Math.round(3400 * SCALE),
  remark: Math.round(3800 * SCALE),
  notool: Math.round(2800 * SCALE),
  rare: Math.round(4200 * SCALE),
  indirect: Math.round(3500 * SCALE),
}
const families = buildFamilies()
const files = {
  'same-again.jsonl': genSameAgain(1, counts.same),
  'other-contrast.jsonl': genOtherContrast(1, counts.other),
  'remark-vs-request.jsonl': genRemarkVsRequest(1, counts.remark),
  'no-tool.jsonl': genNoTool(1, counts.notool),
  'rare-ops.jsonl': genRareOps(1, counts.rare),
  'indirect-ends-exceptions.jsonl': genIndirectEndsExceptions(1, counts.indirect),
}

mkdirSync(join(OUT_DIR, 'authored'), {recursive: true})
writeFileSync(join(OUT_DIR, 'names.jsonl'), families.map(f => JSON.stringify(f)).join('\n') + '\n')

let total = 0
const summary = {}
for (const [name, rows] of Object.entries(files)) {
  for (const r of rows) {
    for (const turn of r.turns) {
      for (const seg of turn) {
        if (/\{[a-h]\}/.test(seg.text)) {
          throw new Error(`Lowercase placeholder in ${r.id}: ${seg.text}`)
        }
      }
    }
  }
  writeFileSync(join(OUT_DIR, 'authored', name), rows.map(r => JSON.stringify(r)).join('\n') + '\n')
  summary[name] = rows.length
  total += rows.length
}
console.log(JSON.stringify({seed: SEED, scale: SCALE, families: families.length, total, files: summary}, null, 2))
