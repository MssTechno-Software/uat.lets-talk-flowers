import { board, coupe, lathe, pack, seeded } from '../newyear/bloomShapes.js';
import { GOLD, Stage, TAU, breath, clamp, ease, multiply, pose } from '../newyear/bloomStage.js';
import { boxes, ground, merge, sphere, tube } from '../../occasion/officeShapes.js';
import { gardenPlan, loosePetals, twigs, unit } from './gardenShapes.js';

// =====================================================
// RING SCENE — the anniversary slide of the everyday hero (played by LiveBlooms.jsx): two wedding rings, one through the
// other, stand in a full bed of blush, champagne and ivory roses on a marble table, with a card and two glasses, in
// the sun of a bright room. The roses open when the slide comes in.
// The table is y = 0; everything is measured in units of about the radius of a ring.
// =====================================================

const FOV = 26;
const FAR = 9; // from the camera to the rings
const HIGH = 2 * FAR * Math.tan((FOV * Math.PI) / 360); // height of the picture at the rings

const ROUND = 0.95; // the radius of a ring
const LEFT = pose([-0.5, 1.07, 0], [0.18, 0.2, 0]); // one leans forward and the other back: so they pass through each other
const RIGHT = pose([0.5, 1.07, 0], [-0.18, -0.2, 0]);
const on = (m, [x, y, z]) => [0, 1, 2].map((i) => m[i] * x + m[4 + i] * y + m[8 + i] * z + m[12 + i]);

const IVORY_GOLD = { base: [1, 0.74, 0.42], metal: 1, rough: 0.07 };
const PAPER = { base: [1, 0.96, 0.9], rough: 0.7 };
const WALL = { base: [1.12, 0.9, 0.775], rough: 0.95, soft: 0.02 };

/** A wedding band: round on the outside, `wide` from front to back. */
const band = (wide, thick) => lathe(Array.from({ length: 29 }, (_, i) => {
  const a = (-i / 28) * TAU;
  return [ROUND + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.8 * thick, Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.8 * wide];
}), { around: 160, flat: true });

/** A cut diamond, its widest part at y = 0; every facet is flat, so that it sparkles when it turns. */
function diamond(size) {
  const ring = (count, r, y, shift = 0) => Array.from({ length: count }, (_, i) => [Math.cos(((i + shift) / count) * TAU) * r * size, y * size, Math.sin(((i + shift) / count) * TAU) * r * size]);
  const [table, star, girdle] = [ring(8, 0.56, 0.36), ring(8, 0.8, 0.2, 0.5), ring(16, 1, 0)];
  const tip = [0, -0.86 * size, 0];
  const middle = [0, 0.36 * size, 0];
  const points = [];
  const facet = (a, b, c) => {
    const [u, v] = [b.map((n, i) => n - a[i]), c.map((n, i) => n - a[i])];
    let n = unit([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]);
    if (n[0] * a[0] + n[1] * (a[1] + 0.1 * size) + n[2] * a[2] < 0) n = n.map((one) => -one);
    points.push(...[a, b, c].map((p) => [...p, ...n, 0, 0]));
  };
  for (let i = 0; i < 8; i += 1) {
    const [j, g] = [(i + 1) % 8, (k) => girdle[(k + 16) % 16]];
    facet(middle, table[i], table[j]);
    facet(table[i], table[j], star[i]);
    facet(star[i], table[j], g(2 * i + 2));
    facet(star[i], table[i], g(2 * i));
    facet(star[i], g(2 * i), g(2 * i + 1));
    facet(star[i], g(2 * i + 1), g(2 * i + 2));
    facet(tip, g(2 * i), g(2 * i + 1));
    facet(tip, g(2 * i + 1), g(2 * i + 2));
  }
  return pack(points, points.map((_, i) => i));
}

const STONE = { at: [0, ROUND + 0.245, 0], size: 0.205 };
/** What holds the diamond on its ring. */
function setting() {
  const claws = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * TAU;
    const out = (r, y) => [Math.cos(a) * r, STONE.at[1] + y, Math.sin(a) * r];
    return [[tube([out(0.05, -0.2), out(0.14, -0.11), out(0.205, 0), out(0.19, 0.045)], 0.017, 10)], [sphere(0.024, 12), { at: out(0.188, 0.05) }]];
  });
  return merge(claws.flat());
}

const ROSES = [['blush', 0.24], ['ivory', 0.23], ['peach', 0.22], ['blush', 0.26], ['ivory', 0.25], ['rose', 0.2], ['peach', 0.24]];
/** The bed of roses at the foot of the rings, those that climb on them, and green between them. */
function planting() {
  const next = seeded(52);
  const roses = [];
  const greens = [];
  const count = 46;
  for (let i = 0; i < count; i += 1) {
    const tilt = Math.sqrt((i + 0.5) / count) * 1.5;
    const a = i * 2.399963 + 0.5;
    const way = [Math.sin(tilt) * Math.cos(a), Math.cos(tilt), Math.sin(tilt) * Math.sin(a)];
    const [colour, size] = ROSES[i % ROSES.length];
    const far = 0.94 + next() * 0.12;
    roses.push({ kind: 'rose', colour, size: size * (0.9 + next() * 0.22), at: [way[0] * 1.5 * far, 0.12 + way[1] * 0.46 * far, way[2] * 0.62 * far + 0.08], look: [way[0] * 0.75, way[1] * 1.1 + 0.15, way[2] + 0.35], late: clamp((i / count) * 0.5 + next() * 0.3) });
  }
  for (const [ring, side] of [[LEFT, -1], [RIGHT, 1]]) {
    for (let i = 0; i < 9; i += 1) {
      const k = i / 8;
      const a = -0.62 + k * 1.62; // from the foot up along the outer side
      const out = ROUND + 0.02 + (i % 2 ? 0.07 : -0.05);
      const at = on(ring, [Math.cos(a) * out * side, Math.sin(a) * out, 0.12 + (i % 3) * 0.02]);
      roses.push({ kind: 'rose', colour: ['blush', 'ivory', 'peach', 'rose', 'ivory', 'blush', 'peach', 'blush', 'ivory'][i], size: 0.235 - k * 0.13, at, look: [side * (0.45 + 0.2 * (i % 2)), 0.25 + k * 0.3, 1], petals: 20, late: 0.35 + k * 0.65 });
      greens.push({ kind: 'twig', colour: i % 2 ? 'sage' : 'leaf', at: on(ring, [Math.cos(a) * ROUND * side, Math.sin(a) * ROUND, 0]), size: 0.5 - k * 0.2, look: [side * Math.cos(a) - Math.sin(a) * side * 0.9, Math.sin(a) + Math.cos(a) * 0.9, 0.25], pairs: 5, leaf: 0.22, droop: 0.05, late: 0 });
    }
  }
  for (let i = 0; i < 18; i += 1) {
    const a = (i / 18) * TAU + next() * 0.2;
    if (Math.sin(a) > 0.35 && Math.abs(Math.cos(a)) < 0.8) continue; // not in front of the roses
    greens.push({ kind: 'twig', colour: i % 3 ? 'sage' : 'leaf', at: [Math.cos(a) * 1.2, 0.16, Math.sin(a) * 0.45 + 0.08], size: 0.62 + next() * 0.3, look: [Math.cos(a) * 1.2, 0.18 + next() * 0.45, Math.sin(a) * 0.8 + 0.1], pairs: 7, leaf: 0.2, droop: 0.22, late: 0 });
  }
  for (let i = 0; i < 12; i += 1) roses.push({ kind: 'breath', colour: 'white', size: 0.15, at: [(next() - 0.5) * 2.7, 0.42 + next() * 0.16, 0.25 + next() * 0.35], look: [0, 1, 0.5], late: 0.5 });
  return [roses, greens];
}

/** The front of the card. */
function greeting() {
  const sheet = document.createElement('canvas');
  Object.assign(sheet, { width: 720, height: 960 });
  const pen = sheet.getContext('2d');
  pen.fillStyle = '#fffaf2';
  pen.fillRect(0, 0, 720, 960);
  pen.strokeStyle = '#c79a52';
  for (const [inset, width] of [[40, 7], [58, 2.5]]) {
    pen.lineWidth = width;
    pen.strokeRect(inset, inset, 720 - 2 * inset, 960 - 2 * inset);
  }
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillStyle = pen.strokeStyle = '#7a2b3a';
  pen.lineWidth = 3;
  pen.font = "400 176px 'Great Vibes', cursive";
  pen.fillText('Happy', 350, 350);
  pen.strokeText('Happy', 350, 350);
  pen.font = "400 146px 'Great Vibes', cursive";
  pen.fillText('Anniversary', 360, 528, 590);
  pen.strokeText('Anniversary', 360, 528, 590);
  pen.fillStyle = '#c0576a';
  pen.translate(360, 700);
  pen.beginPath();
  for (let i = 0; i <= 60; i += 1) {
    const t = (i / 60) * TAU;
    pen.lineTo(16 * Math.sin(t) ** 3 * 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 3);
  }
  pen.fill();
  return sheet;
}

/** The wall with its mouldings. */
function wall() {
  const frames = [-5.1, -1.7, 1.7, 5.1].flatMap((x) => [[1.42, 2.9, 0.055], [1.27, 2.6, 0.03]].flatMap(([half, high, thick]) => [
    { at: [x, 1.85 - high / 2, 0.02], size: [half * 2, thick, 0.05] },
    { at: [x, 1.85 + high / 2, 0.02], size: [half * 2, thick, 0.05] },
    { at: [x - half, 1.85 - high / 2, 0.02], size: [thick, high + thick, 0.05] },
    { at: [x + half, 1.85 - high / 2, 0.02], size: [thick, high + thick, 0.05] },
  ]));
  return merge([[board(30, 16)], [boxes(frames, 0.014)]]);
}

async function build(host) {
  const opening = Stage.open(host, { sharpest: 1.5, needs: ['garden', 'office', 'special'] });
  opening.catch(() => {}); // reported by the await below
  await Promise.race([document.fonts?.load("400 120px 'Great Vibes'", 'Happy Anniversary') ?? null, new Promise((done) => setTimeout(done, 1200))]).catch(() => {});
  const [roses, greens] = planting();
  const plans = [gardenPlan(roses, 15)];
  await breath();
  plans.push(gardenPlan(greens, 16));
  const wood = twigs(greens, 0.007);
  const next = seeded(7);
  const leaves = gardenPlan(Array.from({ length: 46 }, () => ({ kind: 'leaves', colour: 'leaf', count: 5, at: [(next() - 0.5) * 7, (next() - 0.5) * 3, (next() - 0.5) * 1.2], size: 0.26 + next() * 0.14, look: [next() - 0.5, next() - 0.3, 1] })), 4);
  await breath();
  const stage = await opening;
  const mesh = (one) => stage.mesh(one);
  const glass = coupe();
  return {
    stage,
    wall: mesh(wall()),
    table: mesh(ground(30, 7)),
    rings: [mesh(band(0.115, 0.05)), mesh(band(0.085, 0.045))],
    diamond: mesh(diamond(STONE.size)),
    setting: mesh(setting()),
    roses: stage.bunch(plans[0], 6, 6, true),
    greens: stage.bunch(plans[1], 4, 5, true),
    wood: mesh(wood),
    card: mesh(board(0.84, 1.12)),
    cover: mesh(boxes([{ at: [0, -0.56, -0.008], size: [0.84, 1.12, 0.012] }], 0.003)),
    greeting: stage.picture(greeting()),
    glass: mesh(glass.glass),
    lip: mesh(glass.lip),
    wine: mesh(glass.wine),
    tree: stage.bunch(leaves, 3, 4, true),
    drift: stage.bunch(loosePetals(26, { size: [0.07, 0.12], colours: ['blush', 'ivory', 'peach', 'blush'] }), 4, 4, true),
  };
}

function paint(things, { s, pointer }) {
  const { stage } = things;
  const aspect = stage.width / stage.height;
  const phone = stage.width < 640;
  const size = phone ? Math.min(0.82, (HIGH * aspect) / 3.45) : Math.min(1.2, (HIGH * aspect * 0.45) / 4.75);
  const floor = phone ? -1.84 : -1.78;
  const model = pose([0, floor, 0], [0, Math.sin(s * 0.32) * 0.1 + pointer.x * 0.16, 0], size);
  const fixed = (at, turn = [0, 0, 0], k = 1) => multiply(pose([0, floor, 0], [0, 0, 0], size), pose(at, turn, k));
  const open = 0.18 + 0.82 * ease(s, 0.1, 2.6);
  const cards = phone ? [1.02, 0.365, 0.82, 0.66] : [1.86, 0.555, 0.62, 1];
  const glasses = phone ? [] : [[-1.98, 0.5, 0.62], [-2.3, -0.2, 0.62]];
  const ringed = (i, more = null) => multiply(model, more ? multiply(i ? RIGHT : LEFT, more) : i ? RIGHT : LEFT);
  const card = fixed(cards.slice(0, 3), [-0.16, -0.26, 0], cards[3]);

  const draw = () => {
    things.rings.forEach((ring, i) => stage.solid(ring, ringed(i), i ? IVORY_GOLD : { ...GOLD, rough: 0.08 }));
    stage.solid(things.setting, ringed(1), IVORY_GOLD);
    stage.solid(things.diamond, ringed(1, pose(STONE.at, [0, 0.3, 0])), { base: [0.96, 0.99, 1.06], metal: 1, rough: 0.015 });
    stage.solid(things.wood, model, { base: [0.3, 0.36, 0.16], rough: 0.7 });
    stage.petals(things.greens, model, { time: s * 0.7 });
    stage.petals(things.roses, model, { time: s * 0.7, open });
    stage.solid(things.cover, card, PAPER);
    for (const [x, z, k] of glasses) stage.solid(things.wine, fixed([x, 0, z], [0, 0, 0], k), { look: 'wine', alpha: 0.96 });
  };
  stage.cast({ centre: [0, floor + 1.4 * size, 0], half: [phone ? 2.6 : 3.9, 2.9], deep: 9 }, () => {
    draw();
    // a tree outside the window: the sun falls through its leaves
    stage.petals(things.tree, pose([-4.3, 4.1, 4.3], [0, 0, Math.sin(s * 0.45) * 0.025]), { time: s * 1.2 });
  });
  stage.begin({ eye: [pointer.x * 0.35, 0.75 - pointer.y * 0.18, FAR], look: [0, 0, 0], fov: FOV, shift: [phone ? 0 : 0.47, 0], shadows: true });
  stage.solid(things.wall, pose([0, floor, -2.1]), WALL);
  stage.solid(things.table, pose([0, floor, 1.2]), { base: [1.04, 0.985, 0.92], rough: 0.2, soft: 0.012, look: 'marble', office: true, grid: [30, 30, 0, 0] });
  draw();
  stage.solid(things.card, multiply(card, pose([0, 0, 0.0005])), { picture: things.greeting, rough: 0.6 });
  for (const [x, z, k] of glasses) {
    const at = fixed([x, 0, z], [0, 0, 0], k);
    stage.solid(things.glass, at, { look: 'glass' });
    stage.solid(things.lip, at, IVORY_GOLD);
  }
  stage.petals(things.drift, pose([0, phone ? -0.9 : 0.1, 0.5]), { time: s * 0.8 + 9, open: 0.6 * ease(s, 0.6, 2.4), box: phone ? [3.4, 2.6, 2] : [6.4, 4.6, 2.4] });
}

export const TRIMS = { heroRings: { build, paint } };
