import { lathe, seeded } from '../newyear/bloomShapes.js';
import { Stage, TAU, breath, clamp, ease, pose, project } from '../newyear/bloomStage.js';
import { ground } from '../../occasion/officeShapes.js';
import { gardenPlan, loosePetals, roundHead, stems, twigs } from './gardenShapes.js';

// =====================================================
// BOUQUET SCENE — the opening slide of the everyday hero (played by HeroBouquet.jsx): a vase of today's flowers on
// a table by the window. They open when the slide comes in; a tap turns the vase and throws petals.
// The vase stands on y = 0.
// =====================================================

const FOV = 26;
const FAR = 9; // from the camera to the vase
const HIGH = 2 * FAR * Math.tan((FOV * Math.PI) / 360); // height of the picture at the vase
const NECK = 1.14; // the mouth of the vase
const MIDDLE = 1.62; // the middle of the flowers

const MIX = [
  ['rose', 'blush', 0.25], ['lily', 'lily', 0.36], ['rose', 'peach', 0.23], ['hydrangea', 'sky', 0.3], ['tulip', 'coral', 0.25], ['rose', 'ivory', 0.26], ['daisy', 'white', 0.22], ['rose', 'rose', 0.22],
  ['tulip', 'butter', 0.24], ['hydrangea', 'lilac', 0.28], ['daisy', 'white', 0.2], ['rose', 'blush', 0.27], ['breath', 'white', 0.16],
];

function greenery() {
  const next = seeded(8);
  return Array.from({ length: 17 }, (_, i) => {
    const a = (i / 17) * TAU + next() * 0.3;
    const up = 0.25 + next() * 0.95;
    return { kind: 'twig', colour: i % 3 ? 'sage' : 'leaf', at: [Math.cos(a) * 0.3, NECK + 0.1, Math.sin(a) * 0.3], size: 0.95 + next() * 0.45, look: [Math.cos(a), up, Math.sin(a) * 0.8], droop: 0.3, pairs: 8, leaf: 0.19, late: 0 };
  });
}
/** Cut flowers that still lie on the table. */
const LYING = [
  { kind: 'rose', colour: 'blush', at: [-1.28, 0.13, 0.62], size: 0.22, look: [-0.7, 0.5, 0.7], leaves: 3 },
  { kind: 'daisy', colour: 'white', at: [1.28, 0.12, 0.72], size: 0.22, look: [0.5, 0.75, 0.8] },
  { kind: 'rose', colour: 'peach', at: [1.72, 0.12, 0.35], size: 0.19, look: [0.6, 0.6, 0.7], leaves: 3 },
  { kind: 'twig', colour: 'sage', at: [-1.0, 0.06, 0.95], size: 0.9, look: [-1, 0.08, 0.1], droop: 0, pairs: 6 },
  { kind: 'twig', colour: 'sage', at: [1.05, 0.05, 1.05], size: 0.85, look: [1, 0.06, -0.1], droop: 0, pairs: 6 },
];

export async function build(host) {
  const opening = Stage.open(host, { sharpest: 1.5, needs: ['garden', 'office'] });
  opening.catch(() => {}); // reported by the await below
  const flowers = roundHead({ mix: MIX, count: 42, radius: 0.78, centre: [0, MIDDLE, 0], open: 1.72, late: (k, chance) => k * 0.6 + chance * 0.4 });
  const twigs_ = greenery();
  const plans = [];
  for (const plan of [() => gardenPlan(flowers, 5), () => gardenPlan([...twigs_, ...LYING], 9), () => stems(flowers, (i) => [Math.cos(i * 1.7) * 0.2, NECK - 0.2, Math.sin(i * 1.7) * 0.2])]) {
    plans.push(plan());
    await breath();
  }
  const stage = await opening;
  return {
    stage,
    flowers: stage.bunch(plans[0], 6, 6, true),
    greens: stage.bunch(plans[1], 6, 6, true),
    stems: stage.mesh(plans[2]),
    twigs: stage.mesh(twigs([...twigs_, ...LYING.filter((one) => one.kind === 'twig')])),
    vase: stage.mesh(lathe([[0.001, 0], [0.3, 0], [0.325, 0.02], [0.35, 0.07], [0.45, 0.24], [0.5, 0.42], [0.495, 0.58], [0.43, 0.76], [0.33, 0.9], [0.285, 1.0], [0.29, 1.08], [0.335, 1.14], [0.345, 1.155], [0.325, 1.16], [0.27, 1.08], [0.26, 0.98], [0.001, 0.9]], { around: 96 })),
    table: stage.mesh(ground(16, 5)),
    drift: stage.bunch(loosePetals(46, { colours: ['blush', 'ivory', 'rose', 'peach'] }), 4, 4, true),
    thrown: stage.bunch(loosePetals(90, { colours: ['blush', 'rose', 'peach', 'ivory', 'butter'], size: [0.08, 0.15], seed: 12 }), 4, 4, true),
    tapped: -9,
  };
}

const CERAMIC = { base: [0.97, 0.92, 0.85], rough: 0.24 };

/** Draws the scene `s` seconds after it began. */
export function paint(things, { s, pointer }, still) {
  const { stage } = things;
  const aspect = stage.width / stage.height;
  const phone = stage.width < 640;
  const size = phone ? Math.min(0.78, (HIGH * aspect * 0.9) / 2.9) : Math.min(1.36, (HIGH * aspect * 0.42) / 2.5);
  const floor = phone ? -1.92 : -1.84;
  const since = s - things.tapped;
  const twirl = since < 3 ? ease(since, 0, 2.2) * TAU : 0;
  const open = still ? 1 : 0.16 + 0.84 * ease(s, 0.05, 1.9);
  const shut = since < 2.4 ? 0.34 * Math.sin(clamp(since / 2.2) * Math.PI) : 0;
  const model = pose([0, floor, 0], [0, (still ? 0.1 : Math.sin(s * 0.3) * 0.22) + pointer.x * 0.4 + twirl, 0], size);
  const lying = pose([0, floor, 0], [0, 0, 0], size);

  const draw = () => {
    stage.solid(things.vase, model, CERAMIC);
    stage.solid(things.stems, model, { base: [0.24, 0.38, 0.13], rough: 0.6 });
    stage.solid(things.twigs, model, { base: [0.36, 0.3, 0.18], rough: 0.8 });
    stage.petals(things.flowers, model, { time: s, open: open - shut });
    stage.petals(things.greens, model, { time: s, open: 1 });
  };
  stage.cast({ centre: [0, floor + 1.4 * size, 0], half: [phone ? 2 : 3.1, 2.3], deep: 6 }, draw);
  stage.begin({ eye: [pointer.x * 0.35, 0.7 - pointer.y * 0.2, FAR], look: [0, phone ? 0 : -0.02, 0], fov: FOV, shift: [phone ? 0 : 0.46, 0], shadows: true });
  stage.solid(things.table, lying, { base: [1.0, 0.94, 0.86], rough: 0.34, soft: 0.01, look: 'marble', office: true, grid: [30, 30, 0, 0] });
  draw();
  const box = phone ? [4, 2.5, 2.6] : [7.5, 4.8, 2.6]; // on phones below the words
  if (!still) stage.petals(things.drift, pose([0, phone ? -0.95 : 0.1, 0.5]), { time: s + 9, open: 0.6 * ease(s, 0.4, 1.8), box });
  if (since > 0 && since < 2.6) stage.petals(things.thrown, pose([0, floor + MIDDLE * size, 0.3]), { time: s, burst: since / 2.6, box: [3.4, 2.3, 2.4] });
}

/** x, y in pixels from the top left of the scene. */
export function tap(things, x, y, s) {
  const { stage } = things;
  const [cx, cy] = project(stage.view, [0, -0.1, 0], stage.width, stage.height);
  if (s - things.tapped < 2.3 || Math.hypot(x - cx, (y - cy) * 0.7) > (stage.height / HIGH) * 1.5) return;
  things.tapped = s;
}
