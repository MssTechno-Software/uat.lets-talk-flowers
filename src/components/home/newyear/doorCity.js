// =====================================================
// DOOR CITY — what waits behind the doors to the new year (doorScene.js): a terrace with roses, all of Toronto
// around the CN Tower, and fireworks that open like flowers above it.
//
// Same measures as the doors: the terrace is at y = 0 and begins at z = 0, the city lies far below and behind it.
// Buildings melt into the page's own sky the further away they are (.nyd-scene in midnight-doors.css).
// =====================================================

import { boxes, ground, merge } from '../../occasion/officeShapes.js';
import { burstPlan, cnTower, lathe, loosePlan, ring, rosePlan, seeded } from './bloomShapes.js';
import { GOLD, breath, clamp, dye, ease, multiply, pose } from './bloomStage.js';

const STREET = -6; // how far the city lies below the terrace
const RAIL = -7.6; // where the terrace ends
const HAZE = [0, 0, 27, 57]; // buildings begin to melt into the sky here, and are gone there
const TOWER = [-5.7, STREET, -30];
const TALL = 16.6; // the CN Tower

const MARBLE = { base: [1.02, 0.95, 0.87], rough: 0.2, look: 'marble', office: true, grid: [1.1, 1.1, 0.008, 0] };
const FACADES = {
  stone: { base: [1.16, 1.02, 0.86], rough: 0.6, grid: [0.18, 0.235, 0.05, 0.1], iris: 1 },
  ribs: { base: [1.2, 1.1, 0.98], rough: 0.5, grid: [0.15, 1.9, 0.042, 0], iris: 1 },
  brick: { base: [0.88, 0.54, 0.44], rough: 0.7, grid: [0.2, 0.27, 0.055, 0.12], iris: 1 },
  glass: { base: [0.86, 0.92, 0.92], rough: 0.16, grid: [0.17, 0.25, 0.014, 0.07], iris: 0.1 },
  bronze: { base: [0.5, 0.38, 0.3], rough: 0.25, grid: [0.15, 0.25, 0.024, 0.12], iris: 0.35 },
  gold: { base: [1.1, 0.72, 0.34], metal: 0.8, rough: 0.2, grid: [0.17, 0.25, 0.018, 0.16], iris: 0.45 },
};

// Fireworks, round after round: [seconds, x, y, z, reach, colour, only light?]
const SHELLS = [
  [0.0, 0.5, 4.9, -24, 2.3, 'rose'],
  [0.8, -3.0, 7.4, -25, 2.8, 'ivory'],
  [1.3, 6.2, 6.4, -26, 2.2, 'gold', true],
  [1.7, 3.4, 7.8, -24, 2.9, 'wine'],
  [2.3, -10.6, 6.9, -25, 3.0, 'gold'],
  [2.8, -7.4, 8.8, -26, 2.4, 'blush', true],
  [3.2, 0.2, 8.4, -22, 3.0, 'blush'],
  [3.9, 10.4, 8.0, -25, 2.6, 'champagne'],
  [4.4, -9.4, 8.3, -23, 2.5, 'rose'],
  [4.9, 1.4, 6.6, -26, 2.8, 'ivory', true],
  [5.3, 4.4, 5.9, -25, 2.4, 'gold'],
  [5.9, -1.6, 8.3, -23, 3.1, 'wine'],
  [6.4, -13.0, 8.4, -26, 2.6, 'champagne', true],
  [6.8, -11.2, 5.4, -26, 2.3, 'blush'],
  [7.4, 7.0, 8.4, -24, 2.7, 'rose'],
  [8.0, 1.6, 7.6, -23, 2.8, 'ivory'],
];
/** What glows in each of them. */
const LIGHT = { ivory: [1, 0.97, 0.88], champagne: [1, 0.9, 0.7], blush: [1, 0.8, 0.82], rose: [1, 0.66, 0.74], wine: [1, 0.55, 0.58], gold: [1, 0.86, 0.5] };
const ROUND = 8.6;
const LIFE = 4;
const TAIL = 9; // glowing points behind each other in one streak

// ---------------- the city ----------------

/** Toronto from the south: its landmarks in the middle, and street after street around them. */
function toronto() {
  const next = seeded(93);
  const parts = { stone: [], ribs: [], brick: [], glass: [], bronze: [], gold: [] };
  const taken = [];
  const put = (kind, x, z, w, d, h, turn = 0, from = 0) => parts[kind].push({ at: [x, from, z], size: [w, h, d], turn });
  const keep = (x, z, r) => taken.push([x, z, r]);

  // First Canadian Place: white, its corners cut out, two masts
  put('stone', 1.3, -31, 2.3, 1.7, 11.3);
  put('stone', 1.3, -31, 1.7, 2.3, 11.3);
  put('stone', 1.3, -31, 1.5, 1.5, 0.4, 0, 11.3);
  put('stone', 0.95, -31, 0.05, 0.05, 1.9, 0, 11.7);
  put('stone', 1.65, -31, 0.05, 0.05, 1.5, 0, 11.7);
  // Scotia Plaza: red granite, stepping up to a notch
  put('brick', 4.0, -32, 1.9, 1.9, 9.6);
  put('brick', 3.55, -32, 1.0, 1.7, 10.8);
  put('brick', 4.5, -32, 0.6, 1.5, 10.2);
  // the two towers of Brookfield Place, stepped, with a light crown
  for (const [x, z, h] of [[5.9, -29, 8.6], [7.9, -30.5, 7.5]]) {
    put('glass', x, z, 1.9, 1.9, h - 1.4);
    put('glass', x, z, 1.45, 1.45, h - 0.6);
    put('gold', x, z, 0.95, 0.95, h);
  }
  // Toronto-Dominion Centre: the dark, quiet ones
  put('bronze', -0.9, -29, 1.7, 1.3, 7.9);
  put('bronze', 2.9, -27.6, 1.5, 1.3, 6.6);
  // Royal Bank Plaza: folded walls of golden glass
  for (const [x, z, h] of [[0.1, -26, 5.7], [1.4, -26.4, 6.5]]) for (const k of [-1, 0, 1]) put('gold', x + k * 0.38, z, 0.52, 0.52, h - Math.abs(k) * 0.25, Math.PI / 4);
  // Aura and One Bloor, further north
  put('glass', -2.7, -38, 1.8, 1.7, 10.4);
  put('glass', -2.7, -38, 1.4, 1.4, 12.6);
  put('ribs', 9.8, -39, 1.6, 1.6, 11.4);
  // the condominiums beside the tower
  put('glass', -9.4, -29.4, 1.3, 1.3, 7.4, 0.3);
  put('glass', -11.3, -30.4, 1.4, 1.3, 8.2, 0.2);
  put('stone', -13.2, -29.6, 1.4, 1.4, 6.6, 0.1);
  put('stone', -3.6, -28.4, 1.1, 1.3, 5.2);
  for (const [x, z, r] of [[1.3, -31, 1.9], [4, -32, 1.7], [5.9, -29, 1.6], [7.9, -30.5, 1.6], [-0.9, -29, 1.3], [2.9, -27.6, 1.2], [0.8, -26.2, 1.5], [-2.7, -38, 1.4], [9.8, -39, 1.4], [-9.4, -29.4, 1.2], [-11.3, -30.4, 1.2], [-13.2, -29.6, 1.2], [-3.6, -28.4, 1.1], [TOWER[0], TOWER[2], 2.2], [-9, -25, 3.1]]) keep(x, z, r);

  // street after street, high around the middle, lower towards the edges
  const kinds = ['stone', 'glass', 'ribs', 'brick', 'glass', 'stone', 'bronze', 'glass', 'ribs'];
  for (let row = 0; row < 11; row += 1) {
    const z = -20.5 - row * 3.1;
    const wide = 15 + row * 2.4;
    for (let x = -wide; x < wide; x += 1.25 + next() * 0.8) {
      const at = [x + next() * 0.3, z + (next() - 0.5) * 1.1];
      const w = 0.8 + next() * 0.7;
      if (taken.some(([a, b, r]) => Math.hypot(a - at[0], b - at[1]) < r + w * 0.45)) continue;
      const middle = Math.exp(-(((at[0] - 2) / (8 + row)) ** 2));
      const h = (row < 2 ? 1.5 + next() * 2 : 2.4 + next() * 2.4 + middle * (1.4 + next() * 3.6)) + (row > 5 ? next() * 1.6 : 0);
      const kind = kinds[Math.floor(next() * kinds.length)];
      const d = 0.85 + next() * 0.6;
      const turn = (next() - 0.5) * 0.16;
      put(kind, ...at, w, d, h, turn);
      if (next() > 0.45) put(kind, ...at, w * 0.7, d * 0.7, 0.35 + next() * 0.7, turn, h); // a step back at the top
      else put('stone', ...at, w * 0.4, d * 0.4, 0.22, turn, h);
    }
  }
  // the nearest first: what they hide costs nothing
  for (const list of Object.values(parts)) list.sort((a, b) => b.at[2] - a.at[2]);
  return parts;
}

/** The model of the tower, as slender as the real one. */
const slender = () => {
  const mesh = cnTower();
  for (let i = 0; i < mesh.data.length; i += 8) {
    const slim = mesh.data[i + 1] > 0.61 && mesh.data[i + 1] < 0.68 ? 0.74 : 0.66;
    for (const k of [0, 2]) {
      mesh.data[i + k] *= slim;
      mesh.data[i + 3 + k] /= slim;
    }
  }
  return mesh;
};

/** The white dome beside the tower. */
const dome = () => {
  const shell = Array.from({ length: 15 }, (_, i) => {
    const a = (i / 14) * (Math.PI / 2);
    return [Math.cos(a) * 2.35 + 0.0005, 1.05 + Math.sin(a) * 1.75];
  });
  return lathe([[2.5, 0], [2.5, 0.95], [2.42, 1.05], ...shell], { around: 48 });
};

/** Roses all along the rail of the terrace. */
function railRoses(phone) {
  const next = seeded(5);
  const colours = ['ivory', 'blush', 'rose', 'champagne', 'ivory', 'wine', 'blush'].map(dye);
  const half = phone ? 4.2 : 7.4;
  const count = phone ? 30 : 52;
  return rosePlan(
    Array.from({ length: count }, (_, i) => ({
      at: [((i + 0.5) / count) * half * 2 - half + (next() - 0.5) * 0.1, 1.04 + next() * 0.13, RAIL + 0.02 + (i % 2 ? 0.13 : -0.05)],
      size: 0.17 + next() * 0.07,
      look: [(next() - 0.5) * 0.9, 0.75, 1],
      colour: colours[(i * 3) % 7],
      petals: 17,
      leaves: 3,
      late: next() * 0.5,
    })),
    23,
  );
}

export async function buildCity(stage, { phone }) {
  const parts = toronto();
  await breath();
  const roses = railRoses(phone);
  const shell = loosePlan(phone ? 120 : 180, { seed: 15, ball: true });
  for (let i = 0; i < shell.length; i += 8) { // a hollow ball: its sparks fly almost equally far
    const far = (0.84 + 0.16 * shell[i + 3]) / Math.hypot(shell[i], shell[i + 1], shell[i + 2]);
    for (let k = 0; k < 3; k += 1) shell[i + k] *= far;
  }
  await breath();
  const baluster = lathe([[0.1, 0], [0.1, 0.05], [0.055, 0.08], [0.05, 0.12], [0.09, 0.24], [0.085, 0.32], [0.04, 0.48], [0.036, 0.6], [0.06, 0.66], [0.06, 0.7], [0.09, 0.72], [0.09, 0.78]], { around: 16 });
  return {
    facades: Object.entries(parts).map(([kind, list]) => [stage.mesh(boxes(list, 0.02)), { ...FACADES[kind], look: 'windows', office: true, fade: HAZE }]),
    tower: stage.mesh(slender()),
    band: stage.mesh(ring(0.0672, 0.0022, 64)),
    panes: stage.mesh(merge([[lathe([[0.0672, 0.6325], [0.0672, 0.6415]], { around: 48 })], [lathe([[0.0268, 0.7995], [0.0268, 0.812]], { around: 32 })]])),
    dome: stage.mesh(dome()),
    streets: stage.mesh(ground(120, 60)),
    terrace: stage.mesh(ground(18, 8)),
    rail: stage.mesh(merge([
      ...Array.from({ length: 45 }, (_, i) => [baluster, { at: [(i - 22) * 0.36, 0.1, RAIL] }]),
      [boxes([{ at: [0, 0, RAIL], size: [16.4, 0.1, 0.28] }, { at: [0, 0.88, RAIL], size: [16.4, 0.1, 0.3] }], 0.016)],
    ])),
    roses: stage.bunch(roses, 4, 5),
    flower: stage.bunch(burstPlan(phone ? 76 : 104, phone ? 36 : 50), 2, 5),
    sparks: stage.loose(shell),
    trail: stage.loose(loosePlan(70, { seed: 19 })),
    lights: stage.loose(loosePlan(phone ? 40 : 80, { seed: 31 })),
  };
}

/** The buildings, also for the shadows they throw on each other. */
export function drawBuildings(stage, city) {
  const down = pose([0, STREET, 0]);
  const tower = pose(TOWER, [0, 0.5, 0], TALL);
  for (const [mesh, facade] of city.facades) stage.solid(mesh, down, facade);
  stage.solid(city.tower, tower, { base: [1.12, 0.99, 0.87], rough: 0.5, office: true, fade: HAZE });
  stage.solid(city.dome, pose([-9, STREET, -25]), { base: [1.16, 1.08, 0.98], rough: 0.35, office: true, fade: HAZE });
  if (stage.casting) return;
  stage.solid(city.panes, tower, { base: [0.3, 0.3, 0.32], rough: 0.08 });
  stage.solid(city.band, multiply(tower, pose([0, 0.63, 0], [-Math.PI / 2, 0, 0])), GOLD);
}

/**
 * Draws everything behind the doors, but not the sky.
 * @param {number} now.since  seconds since the doors began to open
 * @param {number} now.there  0 … 1: how far the visitor has come
 */
export function paintCity(stage, city, { s, since, there, still, phone }) {
  stage.solid(city.terrace, pose([0, -0.004, -4.1]), { ...MARBLE, soft: 0.01 });
  stage.solid(city.rail, pose(), { base: [1.1, 1.02, 0.94], rough: 0.4 });
  stage.petals(city.roses, pose(), { time: s, open: 0.55 + 0.45 * ease(since, 0.6, 5) });
  drawBuildings(stage, city);
  stage.solid(city.streets, pose([0, STREET, -46]), { base: [0.86, 0.78, 0.62], rough: 0.9, office: true, fade: HAZE });

  // The first shells climb while the visitor is still walking. Round after round, never twice in the same place.
  const size = phone ? 0.86 : 1;
  SHELLS.forEach(([from, x, y, z, reach, colour, bare], i) => {
    const gone = since - 1.2 - from;
    const round = Math.floor(gone / ROUND);
    const age = still ? (i % 2 ? -1 : 0.9 + (i % 3) * 0.4) : gone < 0 ? gone : gone - round * ROUND;
    const aside = x + (still ? 0 : Math.sin(round * 2.4 + i) * 1.3);
    const at = [phone ? aside * 0.44 - 1.1 : aside, y + (phone ? 1.3 : 0) + (still ? 0 : Math.sin(round * 1.7 + i * 2) * 0.4), z];
    const base = LIGHT[colour];
    // the next rocket is on its way before the last round has ended
    const climb = still ? 0 : ((gone < 0 ? gone : age - ROUND) + 1.1) / 1.25;
    if (climb > 0) stage.dots(city.trail, { way: 2, time: s, age: climb, size: 0.34, centre: at, spread: [1.6, 6.5, 0], base: [1, 0.9, 0.62], crisp: 0.5 });
    if (age <= 0 || age >= LIFE) return;
    // a flash, a flower, and streaks of light that fly out beyond its petals and sink
    stage.dots(city.sparks, { way: 1, time: s, age: age / 0.8, size: 5, centre: at, spread: [0.05, 0.05, 0.05], base, count: 4 });
    if (!bare) {
      const fade = 1 - ease(age, 2.7, LIFE);
      stage.petals(city.flower, pose(at, [0.25, s * 0.05 + x, x * 0.3]), { time: s, burst: clamp(age / 1.9), reach: reach * size * (0.25 + 0.75 * fade) * Math.min(1, fade * 3), colour: dye(colour) });
    }
    const wide = reach * size * (bare ? 1.3 : 1.55);
    for (let k = 0; k < TAIL; k += 1) {
      stage.dots(city.sparks, { way: 1, time: k ? 0 : s, age: (age - k * 0.045) / 3, size: 0.3 - k * 0.018, centre: at, spread: [wide, wide, wide], base, alpha: 1 - k / (TAIL + 1), crisp: k ? 0 : 0.6 });
    }
  });
  stage.dots(city.lights, { time: s, size: 0.16, centre: [0, 3.2, -6], spread: [phone ? 6 : 12, 5, 5], base: [1, 0.86, 0.55], alpha: 0.7 * there, crisp: 1 });
}
