import { board, seeded } from '../newyear/bloomShapes.js';
import { Stage, breath, clamp, ease, pose } from '../newyear/bloomStage.js';
import { gardenPlan, loosePetals, roundHead, stems, twigs } from './gardenShapes.js';

// =====================================================
// BLOOM TRIMS — the living decorations of the everyday homepage, played by LiveBlooms.jsx:
//   garland  roses, daisies and eucalyptus along the upper edge of a section
//   sprays   tall flowers that grow on both sides of the quote form
//   lilies   white lilies over a corner of the sympathy photograph: quiet and slow
// One unit is 100 pixels of the page, so flowers have the same size on every screen.
// =====================================================

const FAR = 12;
export const GREEN = { base: [0.24, 0.36, 0.14], rough: 0.7 };

/** A camera that sees one unit as 100 pixels; `raised`: it looks down a little from there. */
export function begin(stage, pointer, raised = 0) {
  const high = stage.height / 100;
  stage.begin({ eye: [pointer.x * 0.5, raised - pointer.y * 0.3, FAR], look: [pointer.x * 0.1, 0, 0], fov: (Math.atan(high / 2 / FAR) * 360) / Math.PI, shadows: Boolean(stage.lamp) });
}

// ---------------- garland ----------------

const SWAG = 4.6; // from one end of a swag to the other
const SAG = 0.46;
const swagAt = (k) => [(k - 0.5) * SWAG, -SAG * 4 * k * (1 - k), 0];

function swag() {
  const next = seeded(23);
  const list = [];
  for (let i = 0; i < 24; i += 1) {
    const k = (i + 0.5) / 24;
    const [x, y] = swagAt(k);
    const way = k < 0.5 ? 1 : -1; // the leaves grow towards the middle
    list.push({ kind: 'twig', colour: i % 3 === 1 ? 'leaf' : 'sage', at: [x, y + 0.02, (next() - 0.5) * 0.1], size: 0.44 + next() * 0.16, look: [way, (next() - 0.62) * 1.5, (next() - 0.3) * 0.8], pairs: 5, leaf: 0.29, droop: 0.3, late: Math.abs(k - 0.5) });
  }
  const bloom = (kind, colour, k, size, dx = 0, dy = 0, z = 0.16) => {
    const [x, y] = swagAt(k);
    list.push({ kind, colour, size, at: [x + dx, y + dy, z], look: [dx * 1.6 + (next() - 0.5) * 0.4, dy * 1.4 - 0.12, 1], petals: 22, rays: 17, florets: 24, late: Math.abs(k - 0.5) * 1.5 });
  };
  // the middle of the swag
  bloom('rose', 'blush', 0.5, 0.2, 0, -0.04, 0.22);
  bloom('rose', 'ivory', 0.5, 0.15, -0.3, 0.02);
  bloom('daisy', 'white', 0.5, 0.15, 0.3, -0.02);
  bloom('rose', 'peach', 0.5, 0.12, 0.14, 0.19, 0.1);
  bloom('daisy', 'white', 0.33, 0.13);
  bloom('rose', 'rose', 0.69, 0.13);
  bloom('breath', 'white', 0.41, 0.11);
  bloom('breath', 'white', 0.6, 0.11);
  bloom('daisy', 'white', 0.8, 0.11);
  bloom('rose', 'peach', 0.21, 0.12);
  // where two swags meet; the next one has the other half
  bloom('hydrangea', 'lilac', 0, 0.22, 0, -0.05, 0.1);
  bloom('rose', 'ivory', 0, 0.16, 0.24, -0.13, 0.2);
  bloom('rose', 'blush', 1, 0.17, -0.24, -0.14, 0.2);
  bloom('daisy', 'white', 0, 0.13, 0.06, -0.3, 0.2);
  return list;
}

const garland = {
  async build(host) {
    const list = swag();
    const plan = gardenPlan(list, 3);
    await breath();
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    return { stage, bunch: stage.bunch(plan, 5, 5, true), wood: stage.mesh(twigs(list.filter((one) => one.kind === 'twig'), 0.007)), wall: stage.mesh(board(40, 4)) };
  },
  paint({ stage, bunch, wood, wall }, { s, pointer }) {
    const wide = stage.width / 100;
    const size = stage.width < 640 ? 0.8 : 1;
    const count = Math.ceil(wide / (SWAG * size) / 2) * 2 + 1;
    const top = stage.height / 200 - 0.06;
    const draw = () => {
      for (let i = 0; i < count; i += 1) {
        const from = (i - (count - 1) / 2) * SWAG * size;
        if (Math.abs(from) - (SWAG * size) / 2 > wide / 2 + 0.4) continue;
        const wind = Math.sin(s * 0.8 + i * 1.3);
        const model = pose([from, top, 0], [wind * 0.05 + pointer.y * 0.06, 0, wind * 0.006], size);
        stage.solid(wood, model, GREEN);
        stage.petals(bunch, model, { time: s + i * 4, open: 0.3 + 0.7 * ease(s, 0.1 + i * 0.16, 1.7 + i * 0.16) });
      }
    };
    stage.cast({ centre: [0, top - 0.3, 0], half: [wide * 0.42 + 0.6, wide * 0.2 + 1.2], deep: wide * 0.3 + 3 }, draw);
    begin(stage, pointer);
    stage.solid(wall, pose([0, top - 0.5, -0.12]), { look: 'shadow', base: [0.5, 0.3, 0.2], alpha: 0.2, soft: 0.006 });
    draw();
  },
};

// ---------------- sprays ----------------

/** Flowers on tall stems that lean outwards from one foot. */
function spray(seed, mix) {
  const next = seeded(seed);
  const flowers = [];
  const greens = [];
  mix.forEach(([kind, colour, size, high], i) => {
    const lean = (i / (mix.length - 1) - 0.5) * 1.15 + (next() - 0.5) * 0.12;
    const at = [Math.sin(lean) * high * 0.72, Math.cos(lean) * high, (next() - 0.5) * 0.6 + (high < 2.6 ? 0.5 : 0)];
    flowers.push({ kind, colour, size, at, look: kind === 'tulip' ? [Math.sin(lean) * 0.8, 1, 0.35] : [Math.sin(lean) * 0.9 + (next() - 0.5) * 0.3, 0.42, 1], leaves: 3, late: clamp((high - 1.5) / 3) * 0.7 + next() * 0.3 });
    const k = 0.35 + next() * 0.25;
    greens.push({ kind: kind === 'tulip' ? 'blades' : 'leaves', colour: kind === 'tulip' ? 'fresh' : 'leaf', at: [at[0] * k, at[1] * k - 0.2, at[2]], size: kind === 'tulip' ? 0.72 : 0.3, look: kind === 'tulip' ? [lean, 1, 0.2] : [lean, 0.5, 1], count: kind === 'tulip' ? 2 : 4, late: 0 });
  });
  for (let i = 0; i < 9; i += 1) {
    const lean = (i / 8 - 0.5) * 1.9;
    greens.push({ kind: 'twig', colour: i % 2 ? 'leaf' : 'sage', at: [lean * 0.35, 0.2, next() * 0.4 - 0.3], size: 1.7 + next() * 1.1, look: [Math.sin(lean), 0.95, 0.1], pairs: 11, leaf: 0.13, droop: 0.16, late: 0 });
  }
  return { flowers, greens };
}

const sprays = {
  async build(host) {
    const sides = [
      spray(31, [['daisy', 'white', 0.26, 2.3], ['tulip', 'coral', 0.3, 3.5], ['rose', 'blush', 0.31, 2.7], ['lily', 'lily', 0.46, 4.1], ['hydrangea', 'sky', 0.42, 2.1], ['tulip', 'butter', 0.29, 3.7], ['rose', 'peach', 0.3, 3.0], ['daisy', 'white', 0.24, 3.4], ['rose', 'rose', 0.26, 2.0]]),
      spray(47, [['rose', 'peach', 0.28, 2.1], ['daisy', 'white', 0.25, 3.3], ['rose', 'ivory', 0.32, 2.8], ['tulip', 'coral', 0.3, 3.8], ['hydrangea', 'lilac', 0.44, 2.2], ['lily', 'lily', 0.46, 4.2], ['rose', 'blush', 0.31, 3.1], ['tulip', 'blush', 0.3, 3.5], ['daisy', 'white', 0.26, 2.3]]),
    ];
    const plans = [];
    for (const { flowers, greens } of sides) {
      plans.push([gardenPlan(flowers, 5), gardenPlan(greens, 8)]);
      await breath();
    }
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    return {
      stage,
      sides: sides.map(({ flowers, greens }, i) => ({
        bunch: stage.bunch(plans[i][0], 6, 6, true),
        greens: stage.bunch(plans[i][1], 6, 6, true),
        stems: stage.mesh(stems(flowers, (n) => [(n - 4) * 0.05, -0.3, 0], 0.024)),
        wood: stage.mesh(twigs(greens.filter((one) => one.kind === 'twig'), 0.012)),
      })),
      drift: stage.bunch(loosePetals(26, { size: [0.1, 0.17] }), 4, 4, true),
    };
  },
  paint({ stage, sides, drift }, { s, pointer }) {
    const wide = stage.width / 100;
    const high = stage.height / 100;
    const size = clamp((wide - 9.2) / 2 / 2.35, 0.55, 1.35);
    const grow = ease(s, 0, 2.2);
    const draw = () =>
      sides.forEach((side, i) => {
        const way = i ? 1 : -1;
        const wind = Math.sin(s * 0.55 + i * 2) * 0.018;
        const model = pose([way * (wide / 2 - 0.85 * size), -high / 2 - 0.1 - (1 - grow) * 3.4 * size, 0], [0, way * -0.18 + pointer.x * 0.1, wind - way * 0.07], size);
        stage.solid(side.stems, model, GREEN);
        stage.solid(side.wood, model, GREEN);
        stage.petals(side.greens, model, { time: s });
        stage.petals(side.bunch, model, { time: s, open: 0.12 + 0.88 * ease(s, 0.9, 3.4) });
      });
    stage.cast({ centre: [0, -high / 2 + 2.6, 0], half: [wide * 0.42 + 1, wide * 0.2 + 3], deep: wide * 0.3 + 4 }, draw);
    begin(stage, pointer);
    draw();
    stage.petals(drift, pose(), { time: s, open: 0.8 * ease(s, 1, 3), box: [wide, high, 2] });
  },
};

// ---------------- lilies ----------------

const lilies = {
  async build(host) {
    const next = seeded(5);
    const flowers = [
      { kind: 'lily', colour: 'white', size: 0.66, at: [0.1, 0.05, 0.3], look: [-0.35, -0.1, 1], late: 0 },
      { kind: 'lily', colour: 'white', size: 0.52, at: [0.95, 0.62, 0.05], look: [0.35, 0.3, 1], late: 0.5 },
      { kind: 'lily', colour: 'white', size: 0.46, at: [-0.62, 0.78, 0], look: [-0.5, 0.45, 1], late: 0.9 },
      ...roundHead({ mix: [['rose', 'ivory', 0.24], ['rose', 'white', 0.2], ['breath', 'white', 0.16]], count: 9, radius: 0.72, centre: [0.42, 0.42, -0.5], open: 1.5 }).map((one) => ({ ...one, look: [one.look[0] * 0.6, one.look[1] * 0.35, 1] })),
    ];
    const greens = Array.from({ length: 13 }, (_, i) => {
      const a = 0.3 + (i / 13) * Math.PI * 2;
      return { kind: 'twig', colour: i % 3 ? 'sage' : 'leaf', at: [0.35, 0.35, -0.55], size: 1.15 + next() * 0.35, look: [Math.cos(a), Math.sin(a), 0.15], pairs: 7, leaf: 0.17, droop: 0.16, late: 0 };
    });
    const plans = [gardenPlan(flowers, 4), gardenPlan(greens, 6)];
    await breath();
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    return { stage, bunch: stage.bunch(plans[0], 7, 8, true), greens: stage.bunch(plans[1], 5, 5, true), wood: stage.mesh(twigs(greens)), wall: stage.mesh(board(8, 8)) };
  },
  paint({ stage, bunch, greens, wood, wall }, { s, pointer }) {
    const size = stage.height / 360;
    const draw = () => {
      const model = pose([-0.12 * size, -0.3 * size, 0], [pointer.y * 0.05, pointer.x * 0.12 + Math.sin(s * 0.3) * 0.04, Math.sin(s * 0.4) * 0.012], size);
      stage.solid(wood, model, GREEN);
      stage.petals(greens, model, { time: s * 0.6 });
      stage.petals(bunch, model, { time: s * 0.6, open: 0.2 + 0.8 * ease(s, 0.3, 5) });
    };
    stage.cast({ half: [2, 2], deep: 4 }, draw);
    begin(stage, pointer);
    stage.solid(wall, pose([0, 0, -0.75]), { look: 'shadow', base: [0.3, 0.2, 0.14], alpha: 0.14, soft: 0.014 });
    draw();
  },
};

export const TRIMS = { garland, sprays, lilies };
