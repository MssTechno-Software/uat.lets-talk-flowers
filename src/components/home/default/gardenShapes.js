import { facing, pack, seeded } from '../newyear/bloomShapes.js';
import { TAU, gardenDye } from '../newyear/bloomStage.js';
import { merge, oval, tube } from '../../occasion/officeShapes.js';

// =====================================================
// GARDEN SHAPES — the flowers of the everyday homepage: roses, tulips, daisies, hydrangeas, lilies, eucalyptus.
// Everything is calculated (no model files). A plan tells the `garden` program of bloomStage.js where every
// petal and leaf belongs, 14 numbers each.
// =====================================================

const GOLDEN = 2.399963;
const [ROSE, LEAF, TULIP, RAY, HEART, FLORET, LILY, STAMEN, BLADE, ROUND, LOOSE] = [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export const unit = (v) => {
  const size = Math.hypot(...v) || 1;
  return v.map((n) => n / size);
};
/** The direction `v`, turned by `q`. */
function swing([x, y, z, w], v) {
  const t = [y * v[2] - z * v[1] + w * v[0], z * v[0] - x * v[2] + w * v[1], x * v[1] - y * v[0] + w * v[2]];
  return [v[0] + 2 * (y * t[2] - z * t[1]), v[1] + 2 * (z * t[0] - x * t[2]), v[2] + 2 * (x * t[1] - y * t[0])];
}
/** The angle at which a petal of a flower turned by `q` points in the direction `way`. */
function angleTo([x, y, z, w], way) {
  const [across, up] = swing([-x, -y, -z, w], way);
  return Math.atan2(up, across);
}

const KINDS = {
  rose(add, { petals = 24, leaves = 0 }, next) {
    const turn = next() * TAU;
    for (let i = 0; i < petals; i += 1) add(ROSE, turn + i * GOLDEN, i / (petals - 1));
    for (let i = 0; i < leaves; i += 1) add(LEAF, turn + (i / leaves) * TAU + next() * 0.8, 0.75 + next() * 0.45, 'leaf');
  },
  tulip(add, flower, next) {
    const turn = next() * TAU;
    for (let i = 0; i < 6; i += 1) add(TULIP, turn + (i * TAU) / 6, i % 2);
  },
  daisy(add, { rays = 21 }, next) {
    const turn = next() * TAU;
    for (let i = 0; i < rays; i += 1) add(RAY, turn + (i * TAU) / rays, i % 2);
    add(HEART, 0, 0, 'pollen');
  },
  hydrangea(add, { at, size, look, florets = 34 }, next) {
    const q = facing(...look);
    for (let i = 0; i < florets; i += 1) {
      // on the ball, more of them towards the viewer
      const y = 1 - 1.5 * ((i + 0.5) / florets);
      const r = Math.sqrt(1 - y * y);
      const out = swing(q, [Math.cos(i * GOLDEN) * r, Math.sin(i * GOLDEN) * r, y]);
      const turn = next() * TAU;
      const deep = 0.82 + next() * 0.16;
      const own = { at: at.map((v, k) => v + out[k] * size * deep), size: size * (0.3 + next() * 0.07), q: facing(...out.map((v) => v + (next() - 0.5) * 0.35)) };
      for (let k = 0; k < 4; k += 1) add(FLORET, turn + (k * TAU) / 4, (deep - 0.82) / 0.16, undefined, own);
    }
  },
  lily(add, flower, next) {
    const turn = next() * TAU;
    for (let i = 0; i < 6; i += 1) add(LILY, turn + (i * TAU) / 6, i % 2);
    for (let i = 0; i < 6; i += 1) add(STAMEN, turn + 0.5 + (i * TAU) / 6, next(), 'stamen');
  },
  /** Baby's breath: a small cloud of white stars. */
  breath(add, { at, size, look, stars = 14 }, next) {
    const way = unit(look);
    for (let i = 0; i < stars; i += 1) {
      const own = { at: at.map((v, k) => v + (next() - 0.5) * size * 2 + way[k] * size * next()), size: size * 0.15, q: facing(...way.map((v) => v + (next() - 0.5) * 1.2)) };
      const turn = next() * TAU;
      for (let k = 0; k < 5; k += 1) add(FLORET, turn + (k * TAU) / 5, 1, undefined, own);
    }
  },
  /** A twig of eucalyptus: round leaves in pairs; `size` is its length. */
  twig(add, { at, size, look, pairs = 8, droop = 0.25, leaf = 0.2 }, next) {
    const way = unit(look);
    for (let i = 0; i < pairs; i += 1) {
      const k = (i + 0.6) / pairs;
      const spot = twigAt({ at, size, way, droop }, k);
      const own = { at: spot, size: size * leaf * (1.15 - 0.6 * k) };
      for (const side of [-1, 1]) {
        const q = facing((next() - 0.5) * 0.9, 0.35 + next() * 0.5, 0.9);
        const spread = [way[1] * side + way[0] * 0.7, -way[0] * side + way[1] * 0.7, way[2] * 0.7 + (next() - 0.5) * 0.9];
        add(ROUND, angleTo(q, spread) + (next() - 0.5) * 0.5, 0.85 + next() * 0.3, undefined, { ...own, q });
      }
    }
    add(ROUND, 0.4, 0.5, undefined, { at: twigAt({ at, size, way, droop }, 1), size: size * leaf, q: facing(0.2, 0.4, 1) });
  },
  /** The long leaves of tulips, from where they leave the stem. */
  blades(add, { count = 3 }, next) {
    const turn = next() * TAU;
    for (let i = 0; i < count; i += 1) add(BLADE, turn + (i * TAU) / count + next() * 0.7, 0.75 + next() * 0.4);
  },
  leaves(add, { count = 5 }, next) {
    const turn = next() * TAU;
    for (let i = 0; i < count; i += 1) add(LEAF, turn + (i * TAU) / count + next() * 0.6, 0.8 + next() * 0.4);
  },
};
const twigAt = ({ at, size, way, droop }, k) => at.map((v, i) => v + way[i] * size * k - (i === 1 ? droop * size * k * k : 0));

/**
 * @param {Array<{kind: string, colour: string, at: number[], size: number, look: number[], late?: number}>} flowers
 *   `look`: where it turns its face (a twig: where it grows) · `late`: 0 opens first … 1 last
 */
export function gardenPlan(flowers, seed = 7) {
  const next = seeded(seed);
  const out = [];
  for (const flower of flowers) {
    const { late = next() } = flower;
    const q = facing(...flower.look);
    const add = (kind, angle, t, colour = flower.colour, own = {}) => out.push(...(own.at ?? flower.at), own.size ?? flower.size, ...(own.q ?? q), kind, angle, t, next(), gardenDye(colour), late);
    KINDS[flower.kind](add, flower, next);
  }
  return new Float32Array(out);
}

/** Petals on the air, see `box` in bloomStage.js. */
export function loosePetals(count, { colours = ['blush', 'ivory', 'rose'], size = [0.09, 0.16], seed = 3 } = {}) {
  const next = seeded(seed);
  const out = [];
  for (let i = 0; i < count; i += 1) {
    out.push(next(), next(), next(), size[0] + next() * (size[1] - size[0]), 0, 0, 0, 1, LOOSE, next() * TAU, 0.5 + next() * 0.5, next(), gardenDye(colours[i % colours.length]), 0);
  }
  return new Float32Array(out);
}

/**
 * A full, round head of flowers.
 * @param {Array<[kind: string, colour: string, size: number]>} mix  they come round again and again
 * @param {number} open  how far it opens to the sides, radians from straight up
 */
export function roundHead({ mix, count, radius, centre = [0, 0, 0], open = 1.35, flat = 1, seed = 11, late = (k) => k }) {
  const next = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    const k = (i + 0.5) / count;
    const tilt = Math.sqrt(k) * open;
    const a = i * GOLDEN;
    const way = [Math.sin(tilt) * Math.cos(a), Math.cos(tilt) * flat, Math.sin(tilt) * Math.sin(a)];
    const [kind, colour, size] = mix[i % mix.length];
    const far = radius * (0.9 + next() * 0.16);
    return {
      kind,
      colour,
      size: size * (0.9 + next() * 0.2),
      at: centre.map((v, n) => v + way[n] * far),
      look: [way[0] + (next() - 0.5) * 0.25, way[1] + 0.12, way[2] + 0.12],
      late: late(k, next()),
    };
  });
}

/** Stems from every flower to the place where they are held, slightly bent, as one mesh. */
export function stems(flowers, foot, thick = 0.014) {
  return merge(
    flowers.map(({ at }, i) => {
      const end = foot(i);
      const middle = at.map((v, k) => (v + end[k]) / 2 + (k === 1 ? 0.04 : (end[k] - v) * 0.12));
      return [tube([at, middle, end], thick, 6)];
    }),
  );
}
/** The wood of twigs. */
export const twigs = (list, thick = 0.008) =>
  merge(list.map(({ at, size, look, droop = 0.25 }) => [tube([0, 0.3, 0.6, 1].map((k) => twigAt({ at, size, way: unit(look), droop }, k)), thick, 5)]));

// ---------------- ribbon ----------------

/** A flat strip that follows a line, as ribbon does; `wide(k)` is its width along `across`, k = 0 … 1 on the way. */
export function strip(line, wide, across) {
  const points = [];
  const faces = [];
  line.forEach((p, i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    const d = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
    const n = unit([d[1] * across[2] - d[2] * across[1], d[2] * across[0] - d[0] * across[2], d[0] * across[1] - d[1] * across[0]]);
    const half = wide(i / (line.length - 1)) / 2;
    for (const side of [-half, half]) points.push([...p.map((v, k) => v + across[k] * side), ...n, 0, 0]);
    if (i) faces.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
  });
  return pack(points, faces);
}

/** The bow: two full loops, two tails and a knot. */
export function bow() {
  const loop = (way) => Array.from({ length: 25 }, (_, i) => {
    const a = (i / 24) * TAU;
    return [way * 0.07 * (1 - Math.cos(a)), 0.016 * (1 - Math.cos(a)), 0.012 + 0.036 * Math.sin(a) * (1.2 - 0.6 * Math.cos(a))];
  });
  const full = (k) => 0.026 + 0.05 * Math.sin(k * Math.PI);
  const tail = (way) => Array.from({ length: 14 }, (_, i) => {
    const k = i / 13;
    return [way * (0.012 + 0.085 * k), -0.26 * k, 0.05 * k + 0.014 * Math.sin(k * 7 + way)];
  });
  return merge([-1, 1].flatMap((way) => [[strip(loop(way), full, unit([0.12 * way, 1, 0]))], [strip(tail(way), () => 0.04, unit([1, 0.25 * way, 0.25]))]]).concat([[oval([[0.001, -0.021], [0.6, -0.02], [0.95, -0.012], [1, 0], [0.95, 0.012], [0.6, 0.02], [0.001, 0.021]], 0.021, 0.02, 24), { at: [0, 0, 0.018] }]]));
}

/** Puts a thing that stands along y into the direction `way`; `turn`: how far it is turned round itself. */
export function along(at, way, turn = 0, size = 1) {
  const y = unit(way);
  const side = unit(Math.abs(y[1]) > 0.999 ? [1, 0, 0] : [y[1], -y[0], 0]);
  const x0 = unit(side.map((v, i) => v - y[i] * (side[0] * y[0] + side[1] * y[1] + side[2] * y[2])));
  const z0 = [x0[1] * y[2] - x0[2] * y[1], x0[2] * y[0] - x0[0] * y[2], x0[0] * y[1] - x0[1] * y[0]];
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const x = x0.map((v, i) => v * c - z0[i] * s);
  const z = x0.map((v, i) => v * s + z0[i] * c);
  return new Float32Array([...x.map((v) => v * size), 0, ...y.map((v) => v * size), 0, ...z.map((v) => v * size), 0, ...at, 1]);
}
