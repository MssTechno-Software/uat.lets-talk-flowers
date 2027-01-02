import { lathe, pack } from '../newyear/bloomShapes.js';
import { GOLD, clamp, pose } from '../newyear/bloomStage.js';
import { boxes, merge, tube } from '../../occasion/officeShapes.js';
import { gardenPlan, roundHead } from './gardenShapes.js';

// =====================================================
// SHOP ROOM — what is behind the window and the door of SHOP SCENE: a bright plastered room with oak shelves full of
// vases, brass lamps and a workbench, and our florist behind it with a bouquet in her arms.
//
// She is a 3D render of her own (public/home, see README there), a film with a see-through ground that stands in the room and
// turns a little towards the visitor; she looks at her flowers, then up at us with a smile, and goes back to work.
// Measures as in shopScene.js: metres, the street is y = 0, the wall of the house z = 0, the room z < 0.
// =====================================================

const BACK = -2.55;
const HER = { at: [0.06, 1.375, -0.72], size: 1.05, from: -0.05 }; // the middle of her picture (1 x 1 m), and the angle it was taken from

const OAK = { base: [0.78, 0.58, 0.38], rough: 0.55, look: 'wood', office: true, grid: [2.4, 0.16, 0, 0], soft: 0.012 };
const PLASTER = { base: [1.1, 1.04, 0.96], rough: 0.95, soft: 0.02 };
const GLAZES = {
  cream: { base: [1, 0.95, 0.87], rough: 0.25 },
  blush: { base: [0.93, 0.66, 0.62], rough: 0.3 },
  sage: { base: [0.5, 0.62, 0.5], rough: 0.25 },
};

const VASES = [
  [[0.001, 0], [0.05, 0], [0.075, 0.03], [0.085, 0.08], [0.07, 0.14], [0.042, 0.18], [0.05, 0.2], [0.044, 0.2], [0.036, 0.18], [0.001, 0.14]],
  [[0.001, 0], [0.06, 0], [0.066, 0.01], [0.072, 0.17], [0.076, 0.18], [0.068, 0.18], [0.062, 0.03], [0.001, 0.03]],
  [[0.001, 0], [0.045, 0], [0.05, 0.02], [0.095, 0.1], [0.098, 0.14], [0.09, 0.165], [0.082, 0.16], [0.001, 0.1]],
];
const TOPS = [0.18, 0.17, 0.14]; // how high the flowers stand in each
const SHELVES = [1.2, 1.7, 2.2];
/** [x, shelf, vase, glaze, flowers]; without flowers it is a vase for sale. */
const ROW = [
  [-2.5, 0, 1, 'cream', [['hydrangea', 'sky', 0.1]]],
  [-2.05, 0, 2, 'blush', [['rose', 'ivory', 0.075], ['rose', 'blush', 0.07]]],
  [-1.62, 0, 0, 'sage', [['tulip', 'butter', 0.075], ['tulip', 'white', 0.075]]],
  [-1.2, 0, 1, 'cream', [['rose', 'rose', 0.07], ['rose', 'blush', 0.075]]],
  [-0.82, 0, 2, 'sage', [['daisy', 'white', 0.07]]],
  [-2.4, 1, 0, 'blush', null],
  [-2.12, 1, 1, 'sage', null],
  [-1.72, 1, 2, 'cream', [['rose', 'peach', 0.075], ['rose', 'butter', 0.07]]],
  [-1.28, 1, 0, 'cream', null],
  [-0.9, 1, 1, 'blush', [['hydrangea', 'white', 0.1]]],
  [-2.3, 2, 2, 'cream', [['daisy', 'white', 0.07], ['rose', 'blush', 0.07]]],
  [-1.5, 2, 1, 'sage', null],
  [-1.24, 2, 0, 'blush', null],
  [0.86, 0, 2, 'cream', [['rose', 'blush', 0.075], ['rose', 'ivory', 0.07]]],
  [1.28, 0, 0, 'blush', [['tulip', 'coral', 0.075], ['tulip', 'blush', 0.07]]],
  [1.72, 0, 1, 'cream', [['hydrangea', 'lilac', 0.1]]],
  [2.16, 0, 2, 'sage', [['rose', 'peach', 0.075], ['daisy', 'white', 0.07]]],
  [0.9, 1, 1, 'sage', null],
  [1.16, 1, 0, 'cream', null],
  [1.6, 1, 2, 'blush', [['rose', 'ivory', 0.075], ['rose', 'butter', 0.07]]],
  [2.1, 1, 1, 'cream', [['hydrangea', 'blush', 0.1]]],
  [1.0, 2, 2, 'sage', null],
  [1.9, 2, 0, 'cream', null],
];
/** Two large arrangements on stands, one of them behind the door: [x, z, height of the stand, flowers] */
const GRAND = [
  [1.95, -1.5, 0.86, [['hydrangea', 'white', 0.12], ['rose', 'blush', 0.1], ['lily', 'white', 0.13], ['rose', 'peach', 0.1], ['rose', 'ivory', 0.1]]],
  [-2.35, -1.45, 0.8, [['rose', 'rose', 0.1], ['hydrangea', 'sky', 0.12], ['rose', 'ivory', 0.1], ['rose', 'blush', 0.1]]],
];
const LAMPS = [[-1.95, 2.42, -1.3], [-0.78, 2.5, -1.3], [1.02, 2.5, -1.3]];

/** Everything that does not move, ready to be given to a stage: a list of steps, because each of them takes a moment. */
export const ROOM = {
  plaster: () => boxes([
    { at: [-0.1, 0, BACK - 0.05], size: [6.2, 3.1, 0.1] },
    { at: [-3.05, 0, -1.3], size: [0.1, 3.1, 2.5] },
    { at: [2.85, 0, -1.3], size: [0.1, 3.1, 2.5] },
    { at: [-0.1, 3.0, -1.3], size: [6, 0.06, 2.5] },
  ], 0.004),
  oak: () => boxes([
    ...SHELVES.flatMap((y) => [{ at: [-1.62, y - 0.035, BACK + 0.17], size: [2.1, 0.035, 0.3] }, { at: [1.58, y - 0.035, BACK + 0.17], size: [1.72, 0.035, 0.3] }]),
    { at: [-0.1, 0, -1.3], size: [6, 0.01, 2.5] }, // the floor
    { at: [-0.05, 0.9, -0.4], size: [1.9, 0.05, 0.46] }, // the top of her workbench
  ], 0.006),
  bench: () => boxes([{ at: [-0.05, 0, -0.4], size: [1.8, 0.9, 0.4] }], 0.01),
  brackets: () => merge(SHELVES.flatMap((y) => [-2.45, -0.8, 0.9, 2.26].map((x) => [tube([[x, y - 0.17, BACK + 0.01], [x, y - 0.045, BACK + 0.03], [x, y - 0.042, BACK + 0.28]], 0.008, 6)]))),
  lamps: () => merge(LAMPS.flatMap(([x, y, z]) => [
    [lathe([[0.02, 0.17], [0.03, 0.14], [0.07, 0.12], [0.13, 0.07], [0.165, 0], [0.158, 0], [0.12, 0.066], [0.001, 0.11]], { around: 40 }), { at: [x, y, z] }],
    [tube([[x, y + 0.16, z], [x, 3.0, z]], 0.005, 6)],
  ])),
  bulbs: () => merge(LAMPS.map(([x, y, z]) => [lathe([[0.001, 0], [0.03, 0.012], [0.042, 0.04], [0.03, 0.07], [0.001, 0.08]], { around: 20 }), { at: [x, y + 0.012, z] }])),
  ...Object.fromEntries(Object.keys(GLAZES).map((glaze) => [glaze, () => merge(ROW.filter((one) => one[3] === glaze).map(([x, shelf, vase]) => [lathe(VASES[vase], { around: 28 }), { at: [x, SHELVES[shelf], BACK + 0.18] }]))])),
  stands: () => merge(GRAND.map(([x, z, high]) => [lathe([[0.001, 0], [0.17, 0], [0.17, 0.04], [0.1, 0.1], [0.08, 0.2], [0.085, high - 0.14], [0.15, high - 0.05], [0.16, high], [0.07, high], [0.09, high + 0.04], [0.135, high + 0.13], [0.11, high + 0.24], [0.09, high + 0.26], [0.001, high + 0.2]], { around: 40 }), { at: [x, 0, z] }])),
  // rolls of paper at hand
  rolls: () => merge([[-0.84, 0.44, -0.3], [-0.73, 0.36, -0.42]].map(([x, high, z]) => [lathe([[0.001, 0], [0.042, 0], [0.042, high], [0.018, high], [0.016, high - 0.03]], { around: 24 }), { at: [x, 0.95, z] }])),
  her: () => pack([[-0.5, -0.5, 0, 0, 0, 1, 0, 1], [0.5, -0.5, 0, 0, 0, 1, 1, 1], [0.5, 0.5, 0, 0, 0, 1, 1, 0], [-0.5, 0.5, 0, 0, 0, 1, 0, 0]], [0, 1, 2, 0, 2, 3]),
};

/** The flowers on the shelves. */
export function roomFlowers() {
  const out = [];
  ROW.forEach(([x, shelf, vase, , mix], n) => {
    if (!mix) return;
    const at = [x, SHELVES[shelf] + TOPS[vase] + 0.02, BACK + 0.18];
    const head = roundHead({ mix, count: mix[0][0] === 'hydrangea' ? 3 : 7, radius: 0.09, centre: at, open: 1.35, seed: 40 + n, late: () => 0 }).map((one) => ({ ...one, petals: 15, florets: 20 }));
    out.push(...head, ...[0, 1, 2].map((i) => ({ kind: 'leaves', colour: i ? 'leaf' : 'sage', at: [at[0] + (i - 1) * 0.07, at[1] - 0.01, at[2] + 0.05], size: 0.085, look: [i - 1, 0.2, 0.9], count: 4, late: 0 })));
  });
  GRAND.forEach(([x, z, high, mix], n) => {
    const at = [x, high + 0.36, z];
    out.push(...roundHead({ mix, count: 19, radius: 0.27, centre: at, open: 1.5, flat: 1.25, seed: 70 + n, late: () => 0 }));
    for (let i = 0; i < 9; i += 1) out.push({ kind: 'twig', colour: i % 2 ? 'leaf' : 'sage', at: [x, high + 0.3, z], size: 0.5, look: [Math.sin(i * 2.4) * 0.9, 0.45 + (i % 3) * 0.3, Math.cos(i * 2.4) * 0.6 + 0.3], pairs: 6, leaf: 0.2, droop: 0.2, late: 0 });
  });
  return gardenPlan(out, 21);
}

/** What throws a shadow in the room. */
export function shadeRoom(stage, room) {
  for (const name of ['oak', 'bench', 'stands', ...Object.keys(GLAZES)]) stage.solid(room[name], pose());
}

/** Draws the room; `t`: the running time, `eye`: where the visitor stands. */
export function paintRoom(stage, room, t, eye) {
  const here = pose();
  stage.solid(room.plaster, here, PLASTER);
  stage.solid(room.oak, here, OAK);
  stage.solid(room.brackets, here, { ...GOLD, rough: 0.3 });
  for (const [glaze, look] of Object.entries(GLAZES)) stage.solid(room[glaze], here, look);
  stage.solid(room.stands, here, GLAZES.cream);
  stage.petals(room.flowers, here, { time: t * 0.5 });
  stage.solid(room.lamps, here, { ...GOLD, rough: 0.22 });
  stage.solid(room.bulbs, here, { base: [2.6, 2.2, 1.6], rough: 1 });
  if (room.florist) {
    const turn = clamp(Math.atan2(eye[0] - HER.at[0], eye[2] - HER.at[2]) - HER.from, -0.3, 0.3);
    stage.figure(room.her, pose(HER.at, [0, turn, 0], HER.size), { picture: room.florist, base: [1.02, 1.01, 1] });
  }
  stage.solid(room.bench, here, { base: [0.34, 0.43, 0.33], rough: 0.5 });
  stage.solid(room.rolls, here, { base: [0.96, 0.8, 0.76], rough: 0.7 });
}
