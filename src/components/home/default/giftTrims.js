import { board, curl, lathe, pack, seeded, solidText } from '../newyear/bloomShapes.js';
import { GOLD, Stage, TAU, breath, clamp, ease, multiply, pose, settle } from '../newyear/bloomStage.js';
import { boxes, ground, merge, sphere, tube } from '../../occasion/officeShapes.js';
import { GREEN, begin } from './bloomTrims.js';
import { bow, gardenPlan, loosePetals, roundHead, strip, twigs, unit } from './gardenShapes.js';

// =====================================================
// GIFT TRIMS — the 3D decorations of the Love & Romance and Birthday parts of the everyday homepage
// (GiftSection.jsx and the matching hero slides), played by LiveBlooms.jsx:
//   hearts      satin hearts on ribbons along the upper edge of the section
//   roseheart   a heart of roses that blooms round the heading
//   bunting     pennants along the upper edge
//   party       a cake with fresh flowers, presents and balloons
//   heroHearts, heroBalloons   a few of them on the slides for Valentine's and birthdays
// One unit is 100 pixels of the page, as in bloomTrims.js.
// =====================================================

const SATIN = {
  wine: { base: [0.44, 0.04, 0.11], rough: 0.24 },
  rose: { base: [0.68, 0.13, 0.25], rough: 0.24 },
  blush: { base: [0.97, 0.56, 0.6], rough: 0.28 },
  ivory: { base: [1, 0.91, 0.84], rough: 0.3 },
  gold: { ...GOLD, rough: 0.2 },
};
/** Stretches a thing that is one unit high. */
const tall = (k) => new Float32Array([1, 0, 0, 0, 0, k, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

// ---------------- hearts ----------------

/** The outline of a heart, 1.9 wide, its point down; `t` runs from the dip at the top clockwise round to it again. */
const outline = (t) => [(16 * Math.sin(t) ** 3) / 17, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17 + 0.12];

/** A full, soft heart; `deep` is half its thickness. */
function heart(deep = 0.46) {
  const [around, up] = [72, 18];
  const at = (i, j) => {
    const [x, y] = outline((i / around) * TAU);
    const a = (j / up - 0.5) * Math.PI;
    return [x * Math.cos(a), y * Math.cos(a), deep * Math.sin(a)];
  };
  const points = [];
  const faces = [];
  for (let j = 0; j <= up; j += 1) {
    for (let i = 0; i <= around; i += 1) {
      const [a, b, c, d] = [at(i + 0.1, j), at(i - 0.1, j), at(i, j + 0.1), at(i, j - 0.1)];
      const [u, v] = [a.map((n, k) => n - b[k]), c.map((n, k) => n - d[k])];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const p = at(i, j);
      if (Math.hypot(...n) < 1e-7) n = [0, 0, j ? 1 : -1];
      else if (n[0] * p[0] + n[1] * p[1] + n[2] * p[2] < 0) n = n.map((one) => -one);
      points.push([...p, ...unit(n), 0, 0]);
      if (j && i) {
        const e = j * (around + 1) + i;
        faces.push(e - around - 2, e - around - 1, e - 1, e - around - 1, e, e - 1);
      }
    }
  }
  return pack(points, faces);
}

/** What a hanging heart is made of. */
const hanging = (stage) => ({
  heart: stage.mesh(heart()),
  ribbon: stage.mesh(strip([[0, 0, 0], [0, -0.5, 0], [0, -1, 0]], () => 0.045, [1, 0, 0])),
  bow: stage.mesh(bow()),
});

/** One heart on its ribbon, swinging softly from `at`. */
function hang(stage, { heart: shape, ribbon, bow: knot }, { at, drop, size, satin, silk = SATIN.blush, phase = 0 }, s, pointer) {
  const swing = Math.sin(s * 0.9 + phase) * 0.05 + pointer.x * 0.05;
  const from = pose(at, [0, Math.sin(s * 0.45 + phase * 2) * 0.5, swing]);
  stage.solid(ribbon, multiply(from, tall(drop)), silk);
  stage.solid(shape, multiply(from, pose([0, -drop - size * 0.42, 0], [0, 0, 0], size)), satin);
  stage.solid(knot, multiply(from, pose([0, -drop + size * 0.02, size * 0.34], [0, 0, 0], size * 1.5)), silk);
}

const SWAG = 3.9; // from one end of a swag to the other
const swagAt = (k, sag) => [(k - 0.5) * SWAG, -sag * 4 * k * (1 - k), 0];
/** Roses where two swags meet. */
const rosette = (colours) => [
  { kind: 'rose', colour: colours[0], size: 0.19, at: [0, -0.05, 0.16], look: [0, -0.1, 1], late: 0 },
  { kind: 'rose', colour: colours[1], size: 0.14, at: [-0.24, -0.02, 0.1], look: [-0.5, 0, 1], late: 0.5 },
  { kind: 'rose', colour: colours[2], size: 0.14, at: [0.23, -0.08, 0.1], look: [0.5, -0.1, 1], late: 0.7 },
  { kind: 'breath', colour: 'white', size: 0.1, at: [0.06, -0.24, 0.1], look: [0, -0.4, 1], late: 0.9 },
  ...[-1, 1].flatMap((way) => [0, 1].map((i) => ({ kind: 'twig', colour: i ? 'leaf' : 'sage', at: [way * 0.1, 0, 0.02], size: 0.5 - i * 0.12, look: [way, -0.3 - i * 0.5, 0.2], pairs: 5, leaf: 0.28, droop: 0.2, late: 0 }))),
];

/** Something that repeats along the upper edge: draws `one(model, i)` for every swag and for where they meet. */
function repeat(stage, draw) {
  const wide = stage.width / 100;
  const size = stage.width < 640 ? 0.78 : 1;
  const top = stage.height / 200 - 0.05;
  const count = Math.ceil(wide / (SWAG * size) / 2) * 2 + 1;
  return () => {
    for (let i = 0; i < count; i += 1) {
      const from = (i - (count - 1) / 2) * SWAG * size;
      if (Math.abs(from) - (SWAG * size) / 2 > wide / 2 + 0.5) continue;
      draw(pose([from, top, 0], [0, 0, 0], size), i);
    }
  };
}
const shadowOnWall = (stage) => stage.cast.bind(stage, { centre: [0, stage.height / 200 - 0.6, 0], half: [(stage.width / 100) * 0.42 + 0.8, (stage.width / 100) * 0.2 + 1.3], deep: (stage.width / 100) * 0.3 + 3 });
const WALL = { look: 'shadow', base: [0.5, 0.24, 0.24], alpha: 0.17, soft: 0.006 };

const hearts = {
  async build(host) {
    const plan = gardenPlan(rosette(['rose', 'blush', 'ivory']), 4);
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    const line = Array.from({ length: 25 }, (_, i) => swagAt(i / 24, 0.3));
    const next = seeded(12);
    const row = [[0.16, 'blush', 0.17], [0.3, 'rose', 0.23], [0.5, 'wine', 0.28], [0.68, 'blush', 0.21], [0.84, 'gold', 0.13]].map(([k, name, size], i) => ({
      at: swagAt(k, 0.3),
      drop: [0.34, 0.16, 0.3, 0.1, 0.42][i],
      size,
      satin: SATIN[name],
      silk: name === 'blush' ? SATIN.ivory : SATIN.blush,
      phase: next() * TAU,
    }));
    return { stage, row, parts: hanging(stage), cord: stage.mesh(strip(line, () => 0.07, [0, 1, 0])), roses: stage.bunch(plan, 5, 5, true), wood: stage.mesh(twigs(rosette(['rose', 'rose', 'rose']).filter((one) => one.kind === 'twig'), 0.007)), wall: stage.mesh(board(40, 5)) };
  },
  paint({ stage, row, parts, cord, roses, wood, wall }, { s, pointer }) {
    const draw = repeat(stage, (model, i) => {
      stage.solid(cord, model, SATIN.blush);
      for (const one of row) {
        const [x, y, z] = one.at;
        const size = model[0];
        hang(stage, parts, { ...one, at: [x * size + model[12], y * size + model[13], z], drop: one.drop * size, size: one.size * size, phase: one.phase + i * 1.7 }, s, pointer);
      }
      const end = multiply(model, pose([SWAG / 2, 0, 0]));
      stage.solid(wood, end, GREEN);
      stage.petals(roses, end, { time: s + i * 3, open: 0.25 + 0.75 * ease(s, 0.2 + i * 0.14, 1.8 + i * 0.14) });
    });
    shadowOnWall(stage)(draw);
    begin(stage, pointer);
    stage.solid(wall, pose([0, stage.height / 200 - 0.6, -0.14]), WALL);
    draw();
  },
};

// ---------------- the heart of roses ----------------

const WIDE = 1.88; // the outline is made this much larger
/** Places along the outline, the same way apart, from the point at the bottom up to the dip: [x, y, outwards x, y, how far up 0 … 1] */
function places(count, shift = 0) {
  const fine = Array.from({ length: 721 }, (_, i) => outline((i / 720) * TAU).map((v) => v * WIDE));
  const far = [0];
  for (let i = 1; i < fine.length; i += 1) far.push(far[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  const whole = far[720];
  return Array.from({ length: count }, (_, n) => {
    const aim = (((n + shift) / count) % 1) * whole;
    const i = clamp(far.findIndex((d) => d >= aim), 1, 719);
    const way = unit([fine[i - 1][1] - fine[i + 1][1], fine[i + 1][0] - fine[i - 1][0]]).map((v) => v); // across the line
    const out = way[0] * fine[i][0] + way[1] * (fine[i][1] + 0.3) < 0 ? way.map((v) => -v) : way;
    return [...fine[i], ...out, Math.abs(aim / whole - 0.5) * 2];
  });
}

const roseheart = {
  async build(host) {
    const next = seeded(29);
    const flowers = [];
    const greens = [];
    const row = ['rose', 'wine', 'blush', 'rose', 'ivory', 'wine', 'blush', 'rose', 'peach'];
    places(27).forEach(([x, y, ox, oy, k], i) => {
      const off = (next() - 0.5) * 0.1;
      flowers.push({ kind: 'rose', colour: row[i % row.length], size: 0.215 + next() * 0.05, at: [x + ox * off, y + oy * off, 0.16 + next() * 0.06], look: [ox * 0.35 + (next() - 0.5) * 0.3, oy * 0.35 + (next() - 0.5) * 0.2, 1], late: k * 0.9 });
    });
    places(30, 0.5).forEach(([x, y, ox, oy, k], i) => {
      const off = (i % 2 ? 0.2 : -0.17) + (next() - 0.5) * 0.06;
      const small = i % 5 === 2;
      flowers.push({ kind: small ? 'breath' : 'rose', colour: small ? 'white' : ['blush', 'ivory', 'rose', 'blush', 'peach'][(i * 3) % 5], size: small ? 0.14 : 0.145 + next() * 0.04, at: [x + ox * off, y + oy * off, 0.04 + next() * 0.06], look: [ox * off * 3.4, oy * off * 3.4, 1], petals: 18, late: Math.min(1, k * 0.9 + 0.1) });
    });
    places(46, 0.25).forEach(([x, y, ox, oy], i) => {
      const side = i % 3 === 2 ? -0.75 : 1;
      const [ax, ay] = [-oy, ox].map((v) => v * (i % 2 ? 1 : -1) * 0.8);
      greens.push({ kind: 'twig', colour: i % 3 ? 'leaf' : 'sage', at: [x, y, -0.04], size: (side > 0 ? 0.46 : 0.32) + next() * 0.12, look: [ox * side + ax, oy * side + ay, 0.15 + next() * 0.3], pairs: 5, leaf: 0.27, droop: 0.08, late: 0 });
    });
    const plans = [gardenPlan(flowers, 6), gardenPlan(greens, 8)];
    await breath();
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    return {
      stage,
      flowers: stage.bunch(plans[0], 6, 6, true),
      greens: stage.bunch(plans[1], 4, 5, true),
      wood: stage.mesh(twigs(greens, 0.006)),
      parts: hanging(stage),
      drift: stage.bunch(loosePetals(11, { size: [0.1, 0.16], colours: ['rose', 'blush', 'blush'] }), 4, 4, true),
      wall: stage.mesh(board(9, 9)),
    };
  },
  paint({ stage, flowers, greens, wood, parts, drift, wall }, { s, pointer }) {
    const [wide, high] = [stage.width / 100, stage.height / 100];
    const size = Math.min(wide / 5.05, high / 4.75); // the scene reaches a little over its place, so that no petal is cut off
    const grow = ease(s, 0, 1.4);
    const wind = Math.sin(s * 0.5) * 0.012;
    const model = pose([0, 0.02 * size, 0], [pointer.y * 0.06, pointer.x * 0.1 + Math.sin(s * 0.32) * 0.03, wind], size * (0.9 + 0.1 * grow));
    const draw = () => {
      stage.solid(wood, model, GREEN);
      stage.petals(greens, model, { time: s * 0.7 });
      stage.petals(flowers, model, { time: s * 0.7, open: 0.14 + 0.86 * ease(s, 0.3, 4.2) });
      const [x, y] = outline(0).map((v) => v * WIDE);
      hang(stage, parts, { at: [model[0] * x + model[4] * y, model[1] * x + model[5] * y + model[13], 0.1 * size], drop: 0.2 * size, size: 0.15 * size, satin: SATIN.rose, silk: SATIN.ivory }, s, pointer);
    };
    stage.cast({ half: [2.6 * size, 2.6 * size], deep: 5 }, draw);
    begin(stage, pointer);
    stage.solid(wall, pose([0, 0, -0.2]), { ...WALL, alpha: 0.2, soft: 0.01 });
    draw();
    stage.petals(drift, pose(), { time: s, open: 0.75 * ease(s, 1.5, 4), box: [wide, high * 1.1, 1.6] });
  },
};

// ---------------- birthday ----------------

const SUGAR = {
  blush: { base: [1, 0.76, 0.74], rough: 0.55 },
  butter: { base: [1, 0.84, 0.56], rough: 0.55 },
  sky: { base: [0.66, 0.79, 0.93], rough: 0.55 },
  sage: { base: [0.66, 0.77, 0.62], rough: 0.55 },
  rose: { base: [0.9, 0.42, 0.48], rough: 0.5 },
  ivory: { base: [1, 0.95, 0.88], rough: 0.55 },
};
const BALLOONS = {
  blush: { base: [1, 0.6, 0.66], rough: 0.13 },
  rose: { base: [0.84, 0.25, 0.36], rough: 0.13 },
  butter: { base: [1, 0.78, 0.42], rough: 0.13 },
  ivory: { base: [1, 0.93, 0.85], rough: 0.16 },
  gold: { ...GOLD, rough: 0.16 },
};

/** A rubber balloon, 2 wide, with its knot. */
const balloon = () =>
  lathe([[0.001, -1.43], [0.1, -1.44], [0.045, -1.35], [0.07, -1.29], ...Array.from({ length: 27 }, (_, i) => {
    const a = 0.07 + (i / 26) * (Math.PI - 0.07);
    const y = -Math.cos(a);
    return [Math.max(0.001, Math.sin(a) * (y < 0 ? 1 - 0.13 * y * y : 1)), y * (y < 0 ? 1.28 : 1.02)];
  })], { around: 48 });
/** What a balloon on its curled ribbon is made of. */
const floating = (stage, length = 1.5) => ({ balloon: stage.mesh(balloon()), string: stage.mesh(curl({ length, turns: 4, radius: 0.035, width: 0.02 })) });

/** `rise` 0 … 1: how far it has come up. */
function float(stage, { balloon: shape, string }, { at: [x, y, z], size, colour, phase }, s, pointer, rise = 1) {
  const lift = Math.sin(s * 0.7 + phase) * 0.05 - (1 - rise) * 3.6;
  const tilt = Math.sin(s * 0.55 + phase) * 0.05 + pointer.x * 0.05;
  const model = pose([x + Math.sin(s * 0.4 + phase) * 0.03, y + lift, z], [0, phase, tilt], size);
  stage.solid(string, pose([model[12] - model[4] * 1.42, model[13] - model[5] * 1.42, z], [0, phase, tilt * -0.6]), SATIN.ivory);
  stage.solid(shape, model, BALLOONS[colour]);
}

const bunting = {
  async build(host) {
    const plan = gardenPlan([{ kind: 'daisy', colour: 'white', size: 0.19, at: [0, -0.05, 0.14], look: [0, -0.1, 1], late: 0 }, ...rosette(['peach', 'blush', 'butter']).slice(1)], 4);
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    const line = Array.from({ length: 25 }, (_, i) => swagAt(i / 24, 0.36));
    const [w, h] = [0.2, 0.46];
    const points = [[-w, 0], [w, 0], [0, -h]];
    return {
      stage,
      cord: stage.mesh(tube(line, 0.013, 8)),
      pennant: stage.mesh(pack([...points.map(([x, y]) => [x, y, 0.004, x * 0.9, 0, 1, 0, 0]), ...points.map(([x, y]) => [x, y, -0.004, x * 0.9, 0, -1, 0, 0])], [0, 2, 1, 3, 4, 5])),
      roses: stage.bunch(plan, 5, 5, true),
      wood: stage.mesh(twigs(rosette(['rose', 'rose', 'rose']).filter((one) => one.kind === 'twig'), 0.007)),
      wall: stage.mesh(board(40, 5)),
    };
  },
  paint({ stage, cord, pennant, roses, wood, wall }, { s, pointer }) {
    const order = ['blush', 'butter', 'ivory', 'sky', 'rose', 'sage'];
    const flags = 8;
    const draw = repeat(stage, (model, i) => {
      stage.solid(cord, model, SATIN.ivory);
      for (let n = 0; n < flags; n += 1) {
        const k = (n + 1) / (flags + 1);
        const wind = Math.sin(s * 1.5 + i * 2 + n * 0.9) * 0.16 + pointer.y * 0.1;
        stage.solid(pennant, multiply(model, pose(swagAt(k, 0.36), [wind, Math.sin(s * 0.8 + n) * 0.06, (k - 0.5) * -0.7])), SUGAR[order[(n + i * flags) % order.length]]);
      }
      const end = multiply(model, pose([SWAG / 2, 0, 0]));
      stage.solid(wood, end, GREEN);
      stage.petals(roses, end, { time: s + i * 3, open: 0.25 + 0.75 * ease(s, 0.2 + i * 0.14, 1.8 + i * 0.14) });
    });
    shadowOnWall(stage)(draw);
    begin(stage, pointer);
    stage.solid(wall, pose([0, stage.height / 200 - 0.6, -0.14]), { ...WALL, base: [0.45, 0.32, 0.2] });
    draw();
  },
};

const [STAND, LOW, HIGH] = [0.34, 0.62, 0.56]; // how high the stand and the two tiers of the cake are
/** One tier: its sides, softly rounded at the top. */
const tier = (r, h) => lathe([[r - 0.02, 0], [r, 0.03], [r, h - 0.07], [r - 0.02, h - 0.02], [r - 0.07, h], [0.001, h]], { around: 72 });
const pearls = (r, y, size) => {
  const count = Math.round((TAU * r) / (size * 1.9));
  return Array.from({ length: count }, (_, i) => [sphere(size, 10), { at: [Math.cos((i / count) * TAU) * r, y, Math.sin((i / count) * TAU) * r] }]);
};
const band = (r, y, h) => lathe([[r + 0.004, y], [r + 0.012, y + 0.01], [r + 0.012, y + h - 0.01], [r + 0.004, y + h]], { around: 72 });

/** The flowers on the cake: a full bunch on top, and a trail down to its foot. */
function icing() {
  const [one, two] = [STAND + LOW, STAND + LOW + HIGH];
  const trail = [[0.2, two + 0.05, 0.5, 0.19, 'rose', 'blush'], [0.42, two - 0.14, 0.5, 0.16, 'rose', 'peach'], [0.58, one + 0.2, 0.56, 0.17, 'rose', 'ivory'], [0.33, one + 0.13, 0.66, 0.13, 'daisy', 'white'], [0.76, one + 0.06, 0.6, 0.19, 'rose', 'rose'], [0.92, one - 0.14, 0.56, 0.15, 'rose', 'butter'], [0.6, one - 0.02, 0.85, 0.14, 'daisy', 'white'], [0.8, one - 0.26, 0.78, 0.17, 'rose', 'blush'], [1.0, one - 0.42, 0.62, 0.13, 'rose', 'peach']];
  const top = roundHead({ mix: [['rose', 'blush', 0.2], ['rose', 'ivory', 0.18], ['rose', 'peach', 0.19], ['daisy', 'white', 0.15], ['rose', 'rose', 0.17], ['rose', 'butter', 0.16]], count: 13, radius: 0.36, centre: [-0.1, two - 0.08, 0.05], open: 1.45, seed: 3 });
  const greens = [...top.filter((_, i) => i % 2).map(({ at, look }) => ({ at, look })), ...trail.map(([x, y, z]) => ({ at: [x, y, z], look: [0.5, 0.1, 1] }))].map(({ at, look }, i) => ({ kind: 'leaves', colour: 'leaf', at: at.map((v, k) => (k === 1 ? v - 0.03 : v * 0.96)), size: 0.15, look, count: 3 + (i % 2), late: 0 }));
  return [...top, ...trail.map(([x, y, z, size, kind, colour], i) => ({ kind, colour, size, at: [x, y, z], look: [x * 0.7, 0.35, 1], late: 0.3 + i * 0.07 })), ...greens];
}

/** The presents: [x, z, width, height, turn, paper, ribbon, how high it stands] */
const PRESENTS = [
  [-1.56, 0.15, 0.95, 0.74, 0.28, 'blush', 'ivory', 0],
  [-1.5, 0.12, 0.6, 0.46, -0.16, 'butter', 'rose', 0.74],
  [1.62, 0.3, 0.86, 0.6, -0.3, 'sage', 'ivory', 0],
];
const AIR = [
  { at: [-1.95, 2.95, -0.9], size: 0.44, colour: 'rose', phase: 0.4 },
  { at: [-1.1, 3.35, -1.2], size: 0.46, colour: 'ivory', phase: 2.1 },
  { at: [-1.5, 2.2, -0.7], size: 0.36, colour: 'butter', phase: 4 },
  { at: [1.3, 3.3, -1.2], size: 0.47, colour: 'blush', phase: 1.2 },
  { at: [2.02, 2.7, -0.9], size: 0.42, colour: 'gold', phase: 3.1 },
  { at: [1.5, 2.05, -0.7], size: 0.34, colour: 'rose', phase: 5.2 },
];

const party = {
  async build(host) {
    await Promise.race([document.fonts?.load("400 120px 'Great Vibes'", 'Happy Birthday') ?? null, new Promise((done) => setTimeout(done, 1200))]).catch(() => {});
    const flowers = gardenPlan(icing(), 9);
    await breath();
    const words = solidText('Happy Birthday', { face: (size) => `400 ${size}px 'Great Vibes', cursive`, unit: 'H', grain: 1 / 56, edge: 0.06, thick: 0.12, bold: 0.045 });
    await breath();
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    const mesh = (one) => stage.mesh(one);
    const [one, two] = [STAND + LOW, STAND + LOW + HIGH];
    return {
      stage,
      flowers: stage.bunch(flowers, 6, 6, true),
      cake: mesh(merge([[tier(0.94, LOW), { at: [0, STAND, 0] }], [tier(0.62, HIGH), { at: [0, one, 0] }], ...pearls(0.955, STAND + 0.035, 0.05), ...pearls(0.635, one + 0.035, 0.042), ...pearls(0.57, two + 0.005, 0.036)])),
      bands: mesh(merge([[band(0.94, STAND + 0.1, 0.13)], [band(0.62, one + 0.09, 0.11)]])),
      stand: mesh(lathe([[0.001, 0], [0.5, 0], [0.5, 0.03], [0.2, 0.07], [0.12, 0.14], [0.12, 0.2], [0.3, 0.27], [1.12, 0.29], [1.16, 0.33], [1.14, STAND], [0.001, STAND]], { around: 80 })),
      rim: mesh(lathe([[1.15, 0.315], [1.175, 0.33], [1.15, 0.345]], { around: 80 })),
      words: mesh(words.mesh),
      wide: words.wide,
      rods: mesh(merge([-0.42, 0.42].map((x) => [tube([[x, 0, 0], [x, 0.66, 0]], 0.012, 8)]))),
      presents: PRESENTS.map(([x, z, w, h, turn, paper, ribbon, y]) => ({
        at: [x, y, z],
        turn,
        h,
        paper: SUGAR[paper],
        ribbon: ribbon === 'rose' ? SATIN.rose : SATIN[ribbon],
        box: mesh(boxes([{ at: [0, 0, 0], size: [w, h - 0.13, w * 0.86] }, { at: [0, h - 0.15, 0], size: [w + 0.06, 0.15, w * 0.86 + 0.06] }], 0.014)),
        band: mesh(boxes([{ at: [0, 0, 0], size: [0.13, h + 0.006, w * 0.86 + 0.075] }, { at: [0, 0, 0], size: [w + 0.075, h + 0.006, 0.13] }], 0.004)),
      })),
      bow: mesh(bow()),
      air: floating(stage),
      floor: mesh(ground(14, 8)),
    };
  },
  paint({ stage, flowers, cake, bands, stand, rim, words, wide, rods, presents, bow: knot, air, floor }, { s, pointer }) {
    const [w, h] = [stage.width / 100, stage.height / 100];
    const size = Math.min(w / 6.3, h / 4.45);
    const foot = -h / 2 + 0.42 * size;
    const scene = pose([0, foot, 0], [0, pointer.x * 0.1, 0], size);
    const on = (at, turn = [0, 0, 0], k = 1) => multiply(scene, pose(at, turn, k));
    const top = STAND + LOW + HIGH;
    const draw = (shadows) => {
      stage.solid(stand, scene, SATIN.ivory);
      stage.solid(rim, scene, SATIN.gold);
      stage.solid(cake, scene, { base: [1, 0.955, 0.9], rough: 0.5 });
      stage.solid(bands, scene, SATIN.blush);
      stage.petals(flowers, scene, { time: s * 0.5, open: 0.3 + 0.7 * ease(s, 0.3, 3) });
      const up = settle(clamp(s - 0.9));
      stage.solid(rods, on([0, top - 0.06, -0.16], [0, 0, 0], Math.max(0.001, up)), SATIN.gold);
      stage.solid(words, on([0, top + 0.56, -0.16], [0, Math.sin(s * 0.6) * 0.05, 0], Math.max(0.001, (up * 2.1) / wide)), SATIN.gold);
      presents.forEach(({ at, turn, h: high, paper, ribbon, box, band: round }, i) => {
        const drop = (1 - settle(clamp((s - 0.3 - i * 0.25) / 1.1))) * 0.5;
        const spot = [at[0], at[1] + drop, at[2]];
        stage.solid(box, on(spot, [0, turn, 0]), paper);
        stage.solid(round, on(spot, [0, turn, 0]), ribbon);
        stage.solid(knot, on([spot[0], spot[1] + high + 0.05, spot[2]], [-0.5, turn, 0], 1.75), ribbon);
      });
      if (shadows === true) return; // those of the balloons would fall outside the picture
      for (const [i, one] of AIR.entries()) {
        const [x, y, z] = one.at;
        float(stage, air, { ...one, at: [x * size, foot + y * size, z * size], size: one.size * size }, s, pointer, ease(s, 0.2 + i * 0.22, 2.2 + i * 0.22));
      }
    };
    stage.cast({ centre: [0, foot + 1.7 * size, 0], half: [3.6 * size, 3 * size], deep: 7 * size }, () => draw(true));
    begin(stage, pointer, 1.5);
    stage.solid(floor, pose([0, foot, 0.4]), { look: 'shadow', base: [0.45, 0.3, 0.2], alpha: 0.26, soft: 0.012 });
    draw();
  },
};

// ---------------- the hero slides ----------------
// Quiet, and in the free space between the words and the flowers of the photograph, never in front of them.
// On tablets and phones there is no such space: only a few petals there, and on phones two balloons beside the flowers.

const slide = (stage) => ({ wide: stage.width / 100, high: stage.height / 100, phone: stage.width < 640, room: stage.width >= 1240 });

const heroHearts = {
  async build(host) {
    const stage = await Stage.open(host, { sharpest: 1.5, needs: ['garden'] });
    return { stage, parts: hanging(stage), drift: stage.bunch(loosePetals(16, { size: [0.1, 0.17], colours: ['rose', 'blush', 'blush', 'ivory'] }), 4, 4, true) };
  },
  paint({ stage, parts, drift }, { s, pointer }) {
    const { wide, high, phone, room } = slide(stage);
    const size = clamp(wide / 13.5, 0.76, 1.1);
    begin(stage, pointer);
    if (room) {
      [[-0.62, 0.5, 0.18, 'blush', 0], [0, 0.98, 0.27, 'rose', 1.4], [0.5, 0.42, 0.14, 'gold', 2.9], [1.02, 0.74, 0.21, 'wine', 4.1]].forEach(([x, drop, big, satin, phase], i) => {
        const down = ease(s, i * 0.18, 1.3 + i * 0.18);
        hang(stage, parts, { at: [x * size, high / 2 + (1 - down) * 1.8, 0], drop: drop * size, size: big * size, satin: SATIN[satin], silk: satin === 'blush' ? SATIN.ivory : SATIN.blush, phase }, s, pointer);
      });
    }
    stage.petals(drift, pose([phone ? 0 : wide * 0.2, phone ? -high * 0.24 : 0, 0]), { time: s * 0.7, open: 0.7 * ease(s, 0.4, 2), box: [phone ? wide : wide * 0.56, phone ? high * 0.5 : high, 1.4] });
  },
};

const heroBalloons = {
  async build(host) {
    const stage = await Stage.open(host, { sharpest: 1.5 });
    return { stage, air: floating(stage, 1.9) };
  },
  paint({ stage, air }, { s, pointer }) {
    const { wide, high, phone, room } = slide(stage);
    const size = phone ? 0.5 : clamp(wide / 13.5, 0.76, 1.1);
    begin(stage, pointer);
    if (!phone && !room) return;
    const all = phone
      ? [[-wide / 2 + 0.34, -high * 0.05, 0.42, 'blush', 0.5], [-wide / 2 + 0.72, -high * 0.02, 0.34, 'gold', 2.2]]
      : [[-0.12 * size, 1.2 * size, 0.36, 'ivory', 0.5], [0.66 * size, 0.98 * size, 0.42, 'blush', 2.2], [0.14 * size, 0.34 * size, 0.3, 'gold', 3.7]];
    all.forEach(([x, y, big, colour, phase], i) => {
      float(stage, air, { at: [x, y, -i * 0.2], size: big * size, colour, phase }, s, pointer, ease(s, 0.1 + i * 0.25, 2.4 + i * 0.25));
    });
  },
};

export const TRIMS = { hearts, roseheart, bunting, party, heroHearts, heroBalloons };
