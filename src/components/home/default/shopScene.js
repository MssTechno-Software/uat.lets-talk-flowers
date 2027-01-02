import { board, lathe, pack, ring, seeded, solidText } from '../newyear/bloomShapes.js';
import { GOLD, Stage, TAU, breath, clamp, ease, lerp, multiply, pose, settle } from '../newyear/bloomStage.js';
import { boxes, ground, merge, tube } from '../../occasion/officeShapes.js';
import { ROOM, paintRoom, roomFlowers, shadeRoom } from './shopRoom.js';
import { along, bow, gardenPlan, loosePetals, roundHead, stems, unit } from './gardenShapes.js';

// =====================================================
// SHOP SCENE — everything on the stage of ShopMorning.jsx, and where it is at each moment `p` (0 … 1) of the story.
// `t` is the running time, for wind and light.
//
// A flower shop on a bright morning: the awning rolls out, the sign turns to Open and the buckets come into
// bloom. Stems rise from them and cross in a hand-tied bouquet, paper closes round it, a ribbon is tied and a card
// goes in. In the end it stands on the table in front of the shop, ready to go.
// Measures are metres: the street is y = 0, the wall of the house z = 0, the visitor stands at z > 0.
// =====================================================

const FOV = 30;

export const PARTS = [0, 0.25, 0.52, 0.8]; // where each part of the story begins
export const STOPS = [0, 0.42, 0.73, 1]; // and where it is best seen
export const STILL = 1; // the moment shown when nothing moves
export const FONTS = ["600 120px 'Cormorant Garamond'", "400 120px 'Great Vibes'"];

const AWNING = [0.02, 0.17];
const SIGN = [0.09, 0.15];
const BLOOM = [0.05, 0.25];
const GATHER = [0.28, 0.5];
const WRAP = [0.54, 0.63];
const TIE = [0.62, 0.69];
const CARD = [0.67, 0.74];
const DOWN = [0.79, 0.88];

const SAGE = { base: [0.34, 0.43, 0.33], rough: 0.42 };
const CREAM = { base: [1, 0.95, 0.87], rough: 0.5 };
const ZINC = { base: [0.72, 0.74, 0.75], metal: 0.85, rough: 0.34 };
const GREEN = { base: [0.24, 0.38, 0.13], rough: 0.6 };
const TABLE = [1.15, 0.74, 2.15]; // the middle of its top
const TIED = 0.34; // from where the stems cross down to the table

// ---------------- pictures ----------------

const paper = (w, h) => {
  const sheet = document.createElement('canvas');
  Object.assign(sheet, { width: w, height: h });
  return [sheet, sheet.getContext('2d')];
};

/** Brick, painted white long ago. */
function bricks() {
  const [sheet, pen] = paper(1024, 1024);
  const next = seeded(61);
  pen.fillStyle = '#d3c6b4';
  pen.fillRect(0, 0, 1024, 1024);
  const [w, h] = [128, 1024 / 20];
  for (let row = 0; row < 20; row += 1) {
    for (let i = -1; i < 9; i += 1) {
      const x = i * w + (row % 2 ? w / 2 : 0);
      const light = 226 + next() * 20;
      pen.fillStyle = `rgb(${light}, ${light - 8 - next() * 4}, ${light - 20 - next() * 8})`;
      pen.beginPath();
      pen.roundRect(x + 3, row * h + 3, w - 6, h - 6, 5);
      pen.fill();
      pen.fillStyle = 'rgba(255, 252, 244, 0.55)'; // light on its upper edge
      pen.fillRect(x + 5, row * h + 4, w - 10, 4);
      pen.fillStyle = 'rgba(122, 96, 72, 0.16)';
      pen.fillRect(x + 5, row * h + h - 9, w - 10, 4);
      if (next() < 0.14) {
        pen.fillStyle = `rgba(190, 130, 104, ${0.14 + next() * 0.2})`; // the paint is worn
        pen.beginPath();
        pen.ellipse(x + w * (0.2 + next() * 0.6), row * h + h * 0.5, 10 + next() * 24, 6 + next() * 9, next(), 0, TAU);
        pen.fill();
      }
    }
  }
  return sheet;
}

/** The canvas of the awning: broad stripes, a little sun in them. */
function canvasStripes() {
  const [sheet, pen] = paper(1024, 256);
  const stripes = 22;
  for (let i = 0; i < stripes; i += 1) {
    pen.fillStyle = i % 2 ? '#fff6ea' : '#d98d9b';
    pen.fillRect((i * 1024) / stripes, 0, 1024 / stripes + 1, 256);
  }
  const fold = pen.createLinearGradient(0, 0, 0, 256);
  [[0, 'rgba(90, 50, 44, 0.2)'], [0.2, 'rgba(90, 50, 44, 0)'], [1, 'rgba(255, 255, 255, 0.1)']].forEach(([at, colour]) => fold.addColorStop(at, colour));
  pen.fillStyle = fold;
  pen.fillRect(0, 0, 1024, 256);
  return sheet;
}

function sign(word, under) {
  const [sheet, pen] = paper(512, 352);
  pen.fillStyle = '#fffaf1';
  pen.fillRect(0, 0, 512, 352);
  pen.strokeStyle = '#5a6a4c';
  pen.lineWidth = 8;
  pen.strokeRect(20, 20, 472, 312);
  pen.fillStyle = '#4a5a3e';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.font = "400 150px 'Great Vibes', cursive";
  pen.fillText(word, 256, 150);
  pen.font = "600 42px 'Cormorant Garamond', Georgia, serif";
  pen.letterSpacing = '4px';
  pen.fillText(under, 256, 272);
  return sheet;
}

function greeting() {
  const [sheet, pen] = paper(640, 440);
  pen.fillStyle = '#fffdf8';
  pen.fillRect(0, 0, 640, 440);
  pen.strokeStyle = '#d7a2ab';
  pen.lineWidth = 6;
  pen.strokeRect(20, 20, 600, 400);
  pen.fillStyle = '#7d3346';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.font = "400 128px 'Great Vibes', cursive";
  pen.fillText('Just for you', 320, 196, 560);
  pen.font = "600 36px 'Cormorant Garamond', Georgia, serif";
  pen.letterSpacing = '3px';
  pen.fillText('WRITTEN BY HAND', 320, 316);
  return sheet;
}

// ---------------- shapes ----------------

/** A sheet of paper round the stems: a wide cone above the ribbon, a short skirt below it; `high`: its waved edge. */
function wrapping(half, high, seed) {
  const points = [];
  const faces = [];
  const [across, up] = [26, 12];
  for (let j = 0; j <= up; j += 1) {
    for (let i = 0; i <= across; i += 1) {
      const a = (i / across - 0.5) * 2 * half;
      const edge = high * (1 - 0.16 * (a / half) ** 2) + 0.02 * Math.cos(a * 3.1 + seed) + 0.008 * Math.sin(a * 11 + seed * 3);
      const y = lerp(-0.15, edge, j / up);
      const pleat = 1 + 0.05 * Math.sin(a * 9 + seed) * clamp(Math.abs(y) * 4);
      const r = (y > 0 ? 0.06 + 0.64 * y ** 0.84 : 0.06 + 0.3 * -y) * pleat;
      points.push([Math.sin(a) * r, y, Math.cos(a) * r, Math.sin(a), y > 0 ? -0.7 : 0.3, Math.cos(a), i / across, 1 - j / up]);
    }
  }
  for (let j = 0; j < up; j += 1) for (let i = 0; i < across; i += 1) faces.push(...[0, 1, across + 1, 1, across + 2, across + 1].map((n) => j * (across + 1) + i + n));
  return pack(points, faces);
}

/** The awning's canvas, rolled out one metre, and its waved edge. */
function awning(wide) {
  const roof = pack(
    [[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([x, z]) => [(x * wide) / 2, 0, z, 0, 1, 0, x / 2 + 0.5, z * 0.9]),
    [0, 1, 2, 0, 2, 3],
  );
  const points = [];
  const faces = [];
  const waves = 22;
  const steps = waves * 8;
  for (let i = 0; i <= steps; i += 1) {
    const k = i / steps;
    const drop = 0.13 + 0.07 * Math.abs(Math.sin(k * waves * Math.PI));
    points.push([(k - 0.5) * wide, 0, 0, 0, 0.1, 1, k, 0.9], [(k - 0.5) * wide, -drop, 0.012, 0, 0.1, 1, k, 1]);
    if (i) faces.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
  }
  return [roof, pack(points, faces)];
}

// ---------------- the shop ----------------

/** The painted wood of the front, and its cream parts. */
function front() {
  const wood = [
    { at: [-2.72, 0, 0.1], size: [0.34, 2.95, 0.24] },
    { at: [0.86, 0, 0.09], size: [0.24, 2.95, 0.2] },
    { at: [2.52, 0, 0.1], size: [0.34, 2.95, 0.24] },
    { at: [-2.72, 0, 0.13], size: [0.42, 0.26, 0.32] },
    { at: [2.52, 0, 0.13], size: [0.42, 0.26, 0.32] },
    { at: [-0.1, 2.93, 0.13], size: [5.7, 0.58, 0.3] }, // the board with our name
    { at: [-0.1, 3.51, 0.18], size: [5.95, 0.09, 0.44] },
    { at: [-0.1, 3.6, 0.21], size: [6.1, 0.06, 0.54] },
    { at: [-0.9, 0, 0.06], size: [3.3, 0.6, 0.16] }, // below the window
    { at: [-0.9, 0.6, 0.14], size: [3.34, 0.06, 0.34] },
    ...[-1.98, -0.9, 0.18].map((x) => ({ at: [x, 0.13, 0.15], size: [0.94, 0.34, 0.035], edge: 0.014 })),
    { at: [-0.9, 2.86, 0.06], size: [3.3, 0.1, 0.14] },
    ...[-1.45, -0.35].map((x) => ({ at: [x, 0.66, 0.05], size: [0.05, 2.2, 0.07] })), // bars of the window
    { at: [-0.9, 2.32, 0.05], size: [3.3, 0.05, 0.07] },
    // the door
    { at: [1.66, 2.5, 0.05], size: [1.4, 0.1, 0.14] },
    ...[0.995, 2.33].map((x) => ({ at: [x, 0, 0.02], size: [0.07, 2.52, 0.05] })), // its frame
    { at: [1.1, 0.06, 0.04], size: [0.17, 2.4, 0.08] },
    { at: [2.22, 0.06, 0.04], size: [0.17, 2.4, 0.08] },
    { at: [1.66, 0.06, 0.04], size: [1.1, 0.72, 0.08] },
    { at: [1.66, 0.2, 0.09], size: [0.78, 0.44, 0.03], edge: 0.012 },
    { at: [1.66, 2.3, 0.04], size: [1.1, 0.18, 0.08] },
    { at: [1.66, 2.6, 0.05], size: [1.4, 0.06, 0.07] },
  ];
  const stone = [
    { at: [1.66, 0, 0.3], size: [1.5, 0.06, 0.62] },
    { at: [-3.06, 0, 0.04], size: [0.34, 4.6, 0.12] },
    { at: [2.86, 0, 0.04], size: [0.34, 4.6, 0.12] },
  ];
  return [boxes(wood, 0.014), boxes(stone, 0.012)];
}

/** The wall of the house, open where the shop is; the picture of bricks is 2.1 metres wide. */
function house() {
  const points = [];
  const faces = [];
  for (const [x0, y0, x1, y1] of [[-14, 0, -2.86, 7], [2.66, 0, 14, 7], [-2.86, 2.9, 2.66, 7]]) {
    const first = points.length;
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) points.push([x, y, 0, 0, 0, 1, x / 2.1, -y / 2.1]);
    faces.push(...[0, 1, 2, 0, 2, 3].map((n) => first + n));
  }
  return pack(points, faces);
}

const BUCKET = [[0.001, 0], [0.112, 0], [0.118, 0.008], [0.15, 0.27], [0.158, 0.276], [0.158, 0.29], [0.15, 0.293], [0.144, 0.285], [0.112, 0.06], [0.001, 0.05]];
/** The flowers in front of the window: [x, y, z, size, count, mix]; the back row stands on crates. */
const BUCKETS = [
  [-2.25, 0.34, 0.62, 1.12, 11, [['hydrangea', 'sky', 0.13], ['hydrangea', 'lilac', 0.125]]],
  [-1.62, 0.34, 0.6, 1.1, 15, [['tulip', 'coral', 0.105], ['tulip', 'butter', 0.1], ['tulip', 'coral', 0.1]]],
  [-0.98, 0.34, 0.62, 1.12, 15, [['rose', 'blush', 0.1], ['rose', 'ivory', 0.1], ['rose', 'blush', 0.092]]],
  [-0.34, 0.34, 0.6, 1.1, 12, [['lily', 'lily', 0.16], ['lily', 'white', 0.15]]],
  [0.3, 0.34, 0.62, 1.12, 14, [['rose', 'rose', 0.096], ['rose', 'wine', 0.092], ['rose', 'rose', 0.1]]],
  [-1.95, 0, 1.14, 1.05, 17, [['daisy', 'white', 0.1], ['daisy', 'white', 0.09]]],
  [-1.28, 0, 1.2, 1.06, 14, [['rose', 'peach', 0.1], ['rose', 'butter', 0.095], ['rose', 'peach', 0.105]]],
  [-0.62, 0, 1.16, 1.04, 15, [['tulip', 'blush', 0.1], ['tulip', 'white', 0.1]]],
  [0.02, 0, 1.2, 1.05, 11, [['hydrangea', 'white', 0.12], ['daisy', 'white', 0.09]]],
  [2.62, 0, 0.78, 1.5, 12, [['hydrangea', 'blush', 0.11], ['hydrangea', 'white', 0.115]]],
];
const MOUTH = 0.27; // where the flowers leave the bucket

function buckets() {
  const flowers = [];
  const greens = [];
  const lines = [];
  BUCKETS.forEach(([x, y, z, size, count, mix], n) => {
    const high = mix[0][0] === 'tulip' ? 0.3 : 0.25;
    const head = roundHead({ mix, count, radius: 0.24 * size, centre: [x, y + MOUTH * size + high * 0.55, z], open: 1.28, flat: 1.15, seed: 11 + n, late: (_, chance) => clamp((x + 2.4) / 5.2) * 0.75 + chance * 0.25 });
    flowers.push(...head);
    lines.push(stems(head, (i) => [x + Math.cos(i * 2.4) * 0.07, y + 0.12, z + Math.sin(i * 2.4) * 0.07], 0.0065));
    const leafy = mix[0][0] === 'tulip';
    greens.push(...head.filter((_, i) => i % 2 === 0).map(({ at }, i) => ({ kind: leafy ? 'blades' : 'leaves', colour: leafy ? 'fresh' : 'leaf', at: [lerp(x, at[0], 0.5), y + MOUTH * size + (leafy ? -0.05 : 0.05), lerp(z, at[2], 0.5)], size: leafy ? 0.2 : 0.095, look: leafy ? [(at[0] - x) * 2, 1, (at[2] - z) * 2] : [(at[0] - x) * 3, 0.5, (at[2] - z) * 3 + 0.4], count: leafy ? 3 : 5, seed: i, late: 0 })));
  });
  return { flowers, greens, lines: merge(lines.map((one) => [one])) };
}

// ---------------- the bouquet ----------------

/** Every stem: [kind, colour, size, the bucket it comes from (-1: eucalyptus)]. */
const CHOSEN = [
  ['lily', 'lily', 0.15, 3], ['rose', 'blush', 0.108, 2], ['rose', 'peach', 0.1, 6], ['hydrangea', 'sky', 0.12, 0], ['rose', 'rose', 0.1, 4], ['tulip', 'coral', 0.105, 1],
  ['lily', 'lily', 0.15, 3], ['rose', 'ivory', 0.105, 2], ['tulip', 'butter', 0.1, 1], ['rose', 'peach', 0.108, 6], ['daisy', 'white', 0.095, 5], ['rose', 'rose', 0.108, 4],
  ['tulip', 'coral', 0.1, 1], ['daisy', 'white', 0.095, 5], ['daisy', 'white', 0.1, 5], ['rose', 'blush', 0.105, 2], ['rose', 'blush', 0.11, 2], ['hydrangea', 'lilac', 0.115, 0],
  ['rose', 'butter', 0.1, 6], ['rose', 'peach', 0.106, 6], ['lily', 'white', 0.14, 3], ['rose', 'rose', 0.1, 4], ['rose', 'ivory', 0.11, 2], ['daisy', 'white', 0.095, 5],
  ['twig', 'sage', 0.3, -1], ['twig', 'leaf', 0.3, -1], ['twig', 'sage', 0.32, -1], ['twig', 'sage', 0.3, -1], ['twig', 'leaf', 0.3, -1], ['twig', 'sage', 0.32, -1], ['twig', 'sage', 0.3, -1],
];
const FLOWERS = CHOSEN.filter(([kind]) => kind !== 'twig').length;

function chosen() {
  const next = seeded(77);
  return CHOSEN.map(([kind, colour, size, from], i) => {
    const green = kind === 'twig';
    const k = green ? 1 : (i + 0.4) / FLOWERS;
    const tilt = green ? 0.56 : Math.sqrt(k) * 0.56;
    const a = green ? ((i - FLOWERS) / 7) * TAU + 0.4 : i * 2.399963;
    const towards = (angle) => [Math.sin(angle) * Math.cos(a), Math.cos(angle), Math.sin(angle) * Math.sin(a)];
    const [x, y, z, high] = BUCKETS[Math.max(0, from)];
    return {
      name: `${kind} ${colour}`,
      flower: { kind, colour, size },
      long: green ? 0.32 : 0.64 - 0.05 * k, // from where the stems cross to the flower
      way: towards(tilt),
      face: towards(green ? tilt : tilt * 2.1), // the flowers look further out than their stems
      turn: next() * TAU,
      start: green ? [2.9, 1.0 + next() * 0.3, 2.9] : [x + (next() - 0.5) * 0.2, y + MOUTH * high + 0.1, z + 0.05],
      lean: [(next() - 0.5) * 0.3, 1, 0.12],
      when: (i % FLOWERS) / FLOWERS,
    };
  });
}

// ---------------- everything ----------------

/** `florist`: her first picture, see film() in bloomStage.js. */
export async function build(host, phone, florist) {
  const opening = Stage.open(host, { sharpest: 1.5, most: 2.4, needs: ['garden', 'office', 'special', 'figure'] });
  opening.catch(() => {}); // reported by the await below
  const list = chosen();
  const models = new Map(list.map((one) => [one.name, one.flower]));
  const makers = {
    buckets,
    front,
    awning: () => awning(5.1),
    name: () => solidText('Let’s Talk Flowers', { face: (size) => `600 ${size}px 'Cormorant Garamond', Georgia, serif`, unit: 'L', grain: 1 / 64, edge: 0.06, thick: 0.16, bold: 0.03 }),
    number: () => solidText('803', { face: (size) => `600 ${size}px 'Cormorant Garamond', Georgia, serif`, grain: 1 / 64, edge: 0.06, thick: 0.16, bold: 0.03 }),
    wraps: () => [wrapping(1.7, 0.56, 0), wrapping(1.3, 0.43, 2), wrapping(1.3, 0.4, 4)],
    bow,
    shadeTree: () => {
      const next = seeded(90);
      return gardenPlan(Array.from({ length: 52 }, () => ({ kind: 'leaves', colour: 'leaf', count: 5, at: [(next() - 0.5) * 7.5, (next() - 0.5) * 4, (next() - 0.5) * 1.2], size: 0.24 + next() * 0.12, look: [next() - 0.5, next() - 0.3, 1] })), 4);
    },
  };
  const made = {};
  for (const [name, make] of Object.entries(makers)) {
    made[name] = make();
    await breath();
  }
  const heads = {};
  for (const [name, flower] of models) {
    const green = flower.kind === 'twig';
    const plan = [green ? { ...flower, at: [0, 0, 0], look: [0, 1, 0.01], droop: 0.1, pairs: 7, leaf: 0.2, late: 0 } : { ...flower, at: [0, 0, 0], look: [0, 1, 0.001], late: 0 }];
    if (flower.kind === 'rose') plan.push({ kind: 'leaves', colour: 'leaf', at: [0, -0.12, 0], size: 0.085, look: [0, 1, 0.2], count: 3, late: 0 });
    heads[name] = gardenPlan(plan, 7 + name.length);
  }
  const plans = [gardenPlan(made.buckets.flowers, 5), gardenPlan(made.buckets.greens, 9)];
  await breath();
  const room = Object.entries(ROOM).map(([name, make]) => [name, make()]);
  const shelves = roomFlowers();
  await breath();
  const stage = await opening;
  await breath();
  const mesh = (one) => stage.mesh(one);
  const turned = (profile, around = 48) => mesh(lathe(profile, { around }));
  const pails = BUCKETS.map(([x, y, z, size]) => ({ at: [x, y, z], size }));
  const oneBucket = lathe(BUCKET, { around: 40 });
  return {
    stage,
    list,
    wall: mesh(house()),
    bricks: stage.picture(bricks()),
    street: mesh(ground(30, 9)),
    wood: mesh(made.front[0]),
    stone: mesh(made.front[1]),
    room: { ...Object.fromEntries(room.map(([name, one]) => [name, mesh(one)])), flowers: stage.bunch(shelves, 3, 4, true), florist: florist ? stage.film(florist) : null },
    panes: mesh(merge([[board(3.2, 2.2), { at: [-0.9, 1.76, 0.05] }], [board(1.0, 1.56), { at: [1.66, 1.54, 0.04] }]])),
    roof: mesh(made.awning[0]),
    valance: mesh(made.awning[1]),
    rod: mesh(tube([[-2.56, 0, 0], [2.56, 0, 0]], 0.018, 10)),
    stripes: stage.picture(canvasStripes()),
    name: mesh(made.name.mesh),
    nameWide: made.name.wide,
    number: mesh(made.number.mesh),
    sign: mesh(board(0.42, 0.29)),
    open: stage.picture(sign('Open', 'GOOD MORNING')),
    closed: stage.picture(sign('Closed', 'SEE YOU AT DAWN')),
    handle: mesh(tube([[0, -0.16, 0], [0, -0.16, 0.06], [0, 0.16, 0.06], [0, 0.16, 0]], 0.014, 10)),
    pails: mesh(merge(pails.map(({ at, size }) => [oneBucket, { at, size }]))),
    bands: mesh(merge(pails.map(({ at: [x, y, z], size }) => [lathe([0, 0.5, 1].map((k) => [0.133 + 0.0045 * Math.sin(k * Math.PI), 0.12 + k * 0.014]), { around: 40 }), { at: [x, y, z], size }]))),
    crates: mesh(boxes(BUCKETS.filter(([, y]) => y > 0).flatMap(([x, y, z]) => [0, 1, 2].map((i) => ({ at: [x, i * (y / 3) + 0.006, z], size: [0.58, y / 3 - 0.014, 0.44] }))), 0.008)),
    flowers: stage.bunch(plans[0], phone ? 4 : 5, phone ? 4 : 5, true),
    greens: stage.bunch(plans[1], 4, 5, true),
    lines: mesh(made.buckets.lines),
    heads: Object.fromEntries(Object.entries(heads).map(([name, plan]) => [name, stage.bunch(plan, 7, 7, true)])),
    stem: mesh(tube([[0, 1, 0], [0.005, 0.5, 0.004], [0, 0, 0]], 0.0075, 7)), // one long
    wraps: made.wraps.map(mesh),
    band: mesh(lathe([[0.071, -0.03], [0.076, -0.018], [0.076, 0.018], [0.071, 0.03]], { around: 40 })),
    bow: mesh(made.bow),
    card: mesh(board(0.235, 0.162)),
    greeting: stage.picture(greeting()),
    tableTop: turned([[0.001, 0], [0.4, 0], [0.41, -0.008], [0.41, -0.026], [0.4, -0.032], [0.001, -0.032]], 80),
    tableRim: mesh(ring(0.411, 0.009, 90)),
    tableLeg: turned([[0.001, -0.032], [0.05, -0.032], [0.05, -0.05], [0.022, -0.07], [0.02, -0.4], [0.03, -0.42], [0.02, -0.44], [0.022, -0.62], [0.06, -0.68], [0.2, -0.72], [0.21, -0.74]], 40),
    tree: stage.bunch(made.shadeTree, 3, 4, true),
    drift: stage.bunch(loosePetals(phone ? 26 : 50, { size: [0.035, 0.06], colours: ['blush', 'ivory', 'rose', 'peach'] }), 4, 4, true),
  };
}

// ---------------- one moment of the story ----------------

/** Stretches along z: the awning rolls out. */
const stretch = (k) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, k, 0, 0, 0, 0, 1]);
/** A stem that is 1 long, made to reach from `low` to `high`. */
const reach = (low, high) => new Float32Array([1, 0, 0, 0, 0, high - low, 0, 0, 0, 0, 1, 0, 0, low, 0, 1]);

/** Where the middle of the scene is on the stage: -1 … 1 across and up. */
const middleOf = (p, phone) => (phone ? [0, 0.34] : [lerp(0.3, 0.36, ease(p, 0.22, 0.36)), 0]);

/** The camera: [p, eye, look]. */
const PATH = [
  [0, [-1.1, 1.85, 9.2], [-0.15, 1.85, 0]],
  [0.17, [-0.3, 1.56, 5.5], [-0.1, 1.5, 0]], // she greets us
  [0.23, [-0.2, 1.55, 5.4], [-0.02, 1.49, 0]],
  [0.42, [0.55, 1.5, 5.7], [0.7, 1.16, 1.6]],
  [0.58, [0.95, 1.62, 5.6], [1.12, 1.4, 2.15]],
  [0.76, [1.4, 1.58, 5.35], [1.14, 1.41, 2.15]],
  [1, [0.55, 1.5, 7.7], [0.45, 1.5, 0.6]],
];
function cameraAt(p) {
  const i = Math.max(1, PATH.findIndex(([at]) => at >= p));
  const [[from, eye, look], [to, eye2, look2]] = [PATH[i - 1], PATH[i]];
  const k = ease(p, from, to);
  return [eye.map((v, n) => lerp(v, eye2[n], k)), look.map((v, n) => lerp(v, look2[n], k))];
}

/**
 * Draws the moment `p`.
 * @param {{x: number, y: number}} pointer  -1 … 1, the scene turns a little towards it
 */
export function paint(things, p, t, pointer = { x: 0, y: 0 }, phone = false) {
  const { stage } = things;
  const aspect = stage.width / stage.height;
  const out = ease(p, ...AWNING);
  const roll = lerp(0.1, 1.12, out) + Math.sin(t * 1.1) * 0.004 * out;
  const canopy = multiply(pose([-0.1, 2.9, 0.26], [lerp(0.9, 0.42, out), 0, 0]), stretch(roll));
  const edge = [canopy[12] + canopy[8], canopy[13] + canopy[9], canopy[14] + canopy[10]];
  const flutter = Math.sin(t * 1.7) * 0.05 * out;
  const open = ease(p, ...BLOOM);
  const turn = (1 - ease(p, ...SIGN)) * Math.PI + Math.sin(t * 1.3) * 0.03;
  const down = ease(p, ...DOWN);
  const rest = TABLE[1] + TIED;
  const centre = [TABLE[0], lerp(rest + 0.1 + Math.sin(t * 0.9) * 0.008, rest, down), TABLE[2]];
  const sway = Math.sin(t * 0.35) * 0.07;
  const spin = (Math.min(p, WRAP[0]) - WRAP[0]) * 5 + sway; // it turns in the hand until the paper is round it

  // where every stem is now: it rises from its bucket, travels in an arc and crosses the others
  const placed = things.list.map((one) => {
    const k = clamp((p - lerp(GATHER[0], GATHER[1] - 0.1, one.when)) / 0.1);
    if (k <= 0) return null;
    const go = ease(k);
    const [c, s] = [Math.cos(spin), Math.sin(spin)];
    const spun = ([x, y, z]) => [x * c + z * s, y, z * c - x * s];
    const way = spun(one.way);
    const at = one.start.map((v, i) => lerp(v, centre[i], go) + (i === 1 ? Math.sin(go * Math.PI) * 0.55 : i === 2 ? Math.sin(go * Math.PI) * 0.35 : 0));
    const join = ease(k, 0.25, 1);
    const stem = unit(one.lean.map((v, i) => lerp(v, way[i], join)));
    const face = spun(one.face).map((v, i) => lerp(stem[i], v, join));
    const turned = one.turn + (1 - go) * 2;
    const size = ease(k, 0, 0.12);
    return { ...one, model: along(at, stem, turned, size), crown: along(at.map((v, i) => v + stem[i] * one.long * size), face, turned, size) };
  });

  const wrap = ease(p, ...WRAP);
  const tie = clamp((p - TIE[0]) / (TIE[1] - TIE[0]));
  const write = ease(p, ...CARD);
  const bouquet = () => {
    for (const one of placed) {
      if (!one) continue;
      stage.solid(things.stem, multiply(one.model, reach(-TIED / one.way[1], one.long)), GREEN);
      stage.petals(things.heads[one.name], one.crown, { time: t, open: 1 });
    }
    if (wrap > 0) {
      // three sheets come up from below and close one after the other
      things.wraps.forEach((sheet, i) => {
        const k = ease(wrap, i * 0.16, 0.68 + i * 0.16);
        if (k <= 0) return;
        const own = sway + [Math.PI, 1, -0.95][i];
        stage.solid(sheet, pose([centre[0] + Math.sin(own) * (1 - k) * 0.5, centre[1] - (1 - k) * 1.5, centre[2] + Math.cos(own) * (1 - k) * 0.5], [(1 - k) * 0.5, own, 0], 1), { base: i === 0 ? [1, 0.9, 0.84] : [0.98, 0.79, 0.77], rough: 0.72 });
      });
    }
    if (tie > 0) {
      const satin = { base: [0.66, 0.16, 0.28], rough: 0.26 };
      stage.solid(things.band, pose(centre, [0, 0, 0], ease(tie, 0, 0.4)), satin);
      stage.solid(things.bow, pose([centre[0], centre[1], centre[2] + 0.07], [0, 0.08 + Math.sin(t) * 0.02, 0], Math.max(0.001, settle(clamp((tie - 0.3) / 0.7)) * 1.15)), satin);
    }
    if (write > 0) {
      const card = pose([centre[0] + 0.17, centre[1] + lerp(1.1, 0.4, write), centre[2] + 0.36], [-0.2, 0.2 + (1 - write) * 4.5, -0.1]);
      stage.solid(things.card, card, { picture: things.greeting, rough: 0.6 });
    }
  };
  const shop = () => {
    stage.solid(things.wood, pose(), SAGE);
    stage.solid(things.stone, pose(), CREAM);
    stage.solid(things.roof, canopy, { picture: things.stripes, rough: 0.85 });
    stage.solid(things.valance, pose(edge, [flutter, 0, 0]), { picture: things.stripes, rough: 0.85 });
    stage.solid(things.pails, pose(), ZINC);
    stage.solid(things.crates, pose(), { base: [0.66, 0.47, 0.3], rough: 0.7, look: 'wood', office: true, grid: [1.6, 0.113, 0, 0] });
    stage.petals(things.flowers, pose(), { time: t, open: 0.1 + 0.9 * open });
    stage.petals(things.greens, pose(), { time: t });
    stage.solid(things.tableTop, pose(TABLE), { base: [1.02, 0.98, 0.92], rough: 0.16, look: 'marble', office: true, grid: [30, 30, 0, 0] });
    stage.solid(things.tableLeg, pose(TABLE), { base: [0.22, 0.2, 0.17], metal: 0.5, rough: 0.35 });
    bouquet();
  };
  stage.cast({ centre: [0.1, 1.5, 1], half: [3.9, 2.7], deep: 8 }, () => {
    shop();
    shadeRoom(stage, things.room);
    // a tree we never see: its leaves move in the morning light on the wall
    stage.petals(things.tree, pose([-4.6, 5.4, 5.6], [0, 0, Math.sin(t * 0.5) * 0.02]), { time: t * 1.4 });
  });

  const [eye, look] = cameraAt(p);
  if (phone) for (const spot of [eye, look]) spot[0] -= 0.44 * ease(p, 0.8, 1); // our whole name fits
  const near = ease(p, 0.3, 0.55) * (1 - ease(p, 0.8, 1));
  const far = phone ? lerp(2.02, 1.28, near) : Math.max(1, 1.5 / aspect); // upright screens see as much of the shop from further away
  const place = [look[0] + (eye[0] - look[0]) * far + pointer.x * 0.35, look[1] + (eye[1] - look[1]) * far - pointer.y * 0.12, look[2] + (eye[2] - look[2]) * far];
  stage.begin({
    eye: place,
    look,
    fov: FOV,
    shift: things.alone ? [0, 0] : middleOf(p, phone),
    shadows: true,
  });
  paintRoom(stage, things.room, t, place);
  stage.solid(things.wall, pose([0, 0, 0]), { picture: things.bricks, rough: 0.9, soft: 0.009 });
  stage.solid(things.street, pose([0, 0, 3.5]), { base: [0.93, 0.87, 0.79], rough: 0.6, soft: 0.007, look: 'marble', office: true, grid: [0.9, 0.62, 0.008, 0] });
  shop();
  stage.solid(things.bands, pose(), { base: [0.93, 0.72, 0.72], rough: 0.5 });
  stage.solid(things.lines, pose(), GREEN);
  stage.solid(things.rod, pose([-0.1, edge[1] + 0.005, edge[2]]), { ...GOLD, rough: 0.2 });
  stage.solid(things.name, pose([-0.1, 3.1, 0.3], [0, 0, 0], 0.27), { ...GOLD, rough: 0.14 });
  stage.solid(things.number, pose([1.66, 2.68, 0.1], [0, 0, 0], 0.13), { ...GOLD, rough: 0.14 });
  stage.solid(things.handle, pose([2.2, 1.2, 0.08]), GOLD);
  const hung = pose([1.66, 1.72, 0.11], [0, turn, 0]);
  const shown = Math.cos(turn) > 0;
  stage.solid(things.sign, shown ? hung : multiply(hung, pose([0, 0, 0], [0, Math.PI, 0])), { picture: shown ? things.open : things.closed, rough: 0.6 });
  stage.solid(things.tableRim, pose([TABLE[0], TABLE[1] - 0.016, TABLE[2]], [Math.PI / 2, 0, 0]), GOLD);
  stage.solid(things.panes, pose(), { look: 'glass', alpha: 0.7 });
  stage.petals(things.drift, pose([0.6, 1.7, 2.6]), { time: t, open: 0.25 + 0.5 * open, box: [7, 3.6, 2.6] });
}
