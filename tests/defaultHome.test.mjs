// The 3D parts of the everyday (default) homepage: only that theme has them, and their words repeat the
// shop's own facts. Run with `npm test`. No network access.
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { HOME_FAQ } from '../src/seo/core.js';
import { getCategory } from '../src/data/navigation.js';
import { ROOM, roomFlowers } from '../src/components/home/default/shopRoom.js';
import { TRIMS as GIFTS } from '../src/components/home/default/giftTrims.js';
import { TRIMS as RINGS } from '../src/components/home/default/ringScene.js';
import { gardenPlan, loosePetals, roundHead } from '../src/components/home/default/gardenShapes.js';
import { PARTS, STILL, STOPS } from '../src/components/home/default/shopScene.js';

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

test('only the default theme shows the 3D flowers, the shop story and the gift card', () => {
  const page = source('src/pages/HomePage.jsx');
  assert.match(page, /const isDefaultTheme = !isChristmasTheme && !isNewYearTheme;/);
  assert.match(page, /useHomeMotion\(page, isDefaultTheme\)/);
  assert.match(page, /\{isDefaultTheme && \(\s*<Suspense.*\n\s*<ShopMorning \/>/);
  assert.match(page, /\{isDefaultTheme && <LiveBlooms scene="lilies" \/>\}/);
  assert.match(page, /\{isDefaultTheme && <GiftCard3D \/>\}/);
});

test('Love & Romance and Birthday show the products of their own pages, in the default theme only', () => {
  const page = source('src/pages/HomePage.jsx');
  assert.deepEqual([...page.matchAll(/<GiftSection/g)].length, 2);
  for (const kind of ['love', 'birthday']) assert.match(page, new RegExp(`\\{isDefaultTheme && <GiftSection kind="${kind}" />\\}`));
  const section = source('src/components/home/default/GiftSection.jsx');
  const paths = [...section.matchAll(/^ {4}path: '([^']+)'/gm)].map((m) => m[1]);
  assert.deepEqual(paths, ['love-and-romance', 'birthday']);
  for (const path of paths) assert.ok(getCategory(path).sources?.length, `${path} has products`);
  assert.match(section, /listProducts\(\{ sources: getCategory\(gift\.path\)\.sources \}\)/);
  const occasions = source('src/components/occasion/occasionConfig.js');
  for (const [, words] of section.matchAll(/^ {4}(?:kicker|title|text|cta): '([^']+)'/gm)) assert.ok(occasions.includes(words), `said on the page too: ${words}`);
});

test('every 3D decoration that is asked for exists, and those of the hero belong to the default theme', () => {
  const hero = source('src/components/home/HeroCarousel.jsx');
  assert.match(hero, /!isChristmasTheme && !isNewYearTheme && HERO_TRIMS\[slide\.id\]/);
  const asked = [...hero.split('const HERO_TRIMS')[1].split('};')[0].matchAll(/'(hero\w+)'/g), ...source('src/components/home/default/GiftSection.jsx').matchAll(/^ {4}(?:edge|scene): '(\w+)'/gm)].map((m) => m[1]);
  for (const name of asked) assert.equal(typeof { ...GIFTS, ...RINGS }[name]?.paint, 'function', name);
});

test('a florist stands in a real room behind the shop window, not a photograph', () => {
  const scene = source('src/components/home/default/shopScene.js');
  assert.match(scene, /paintRoom\(stage, things\.room, t, place\)/);
  assert.doesNotMatch(scene, /photo/i);
  for (const file of ['florist.mp4', 'florist.webp', 'README.md']) assert.ok(existsSync(new URL(`../public/home/${file}`, import.meta.url)), file);
  for (const [name, make] of Object.entries(ROOM)) {
    const { data, faces } = make();
    assert.ok(faces.length > 0 && data.every(Number.isFinite), name);
    assert.ok(faces.every((n) => n < data.length / 8), `${name}: its faces`);
  }
  assert.ok(roomFlowers().every(Number.isFinite));
});

test('the live opening slide belongs to the default hero and comes first there', () => {
  const slides = source('src/data/heroSlides.js');
  const block = (name) => slides.slice(slides.indexOf(`export const ${name}`)).split('\n];')[0];
  const ids = [...block('ORIGINAL_HERO_SLIDES').matchAll(/^ {4}id: '([^']+)'/gm)].map((m) => m[1]);
  assert.equal(ids[0], 'fresh-today');
  for (const other of ['SEASONAL_HERO_SLIDES', 'NEW_YEAR_HERO_SLIDES']) {
    assert.doesNotMatch(block(other), /fresh-today|^ {4}live: true/m, other);
  }
});

test('the anniversary slide is one more slide of the default hero, in the words of its page', () => {
  const slides = source('src/data/heroSlides.js');
  const block = (name) => slides.slice(slides.indexOf(`export const ${name}`)).split('\n];')[0];
  const ids = [...block('ORIGINAL_HERO_SLIDES').matchAll(/^ {4}id: '([^']+)'/gm)].map((m) => m[1]);
  assert.deepEqual(ids, ['fresh-today', 'christmas', 'summer', 'birthday', 'anniversary', 'weddings', 'valentines', 'just-because'], 'all the others are still there');
  for (const other of ['SEASONAL_HERO_SLIDES', 'NEW_YEAR_HERO_SLIDES']) assert.doesNotMatch(block(other), /id: 'anniversary'/, other);
  const slide = block('ORIGINAL_HERO_SLIDES').split("id: 'anniversary'")[1].split('\n  },')[0];
  assert.match(slide, /to: '\/anniversary'/);
  const page = source('src/components/occasion/occasionConfig.js');
  for (const words of ['CELEBRATE YOUR LOVE STORY', 'Shop Anniversary Flowers', 'thoughtful anniversary flowers to honour every chapter you have written together.']) {
    assert.ok(slide.includes(words) && page.includes(words), words);
  }
});

test('the story says what the shop says elsewhere', () => {
  const words = source('src/components/home/default/ShopMorning.jsx');
  const facts = HOME_FAQ.map((f) => f.answer).join(' ');
  for (const fact of ['803 Danforth Ave', '2:00 PM EST', 'chilled in water', 'cardboard box', 'complimentary handwritten']) {
    assert.ok(words.includes(fact), `in the story: ${fact}`);
    assert.ok(facts.includes(fact), `in the shop's answers: ${fact}`);
  }
  assert.deepEqual([...words.matchAll(/<Link[^>]*to="([^"]+)"/g)].map((m) => m[1]), ['/shop-all'], 'one button');
});

test('the story has as many parts as stops, in order, and its still picture is the last moment', () => {
  const steps = [...source('src/components/home/default/ShopMorning.jsx').matchAll(/^ {4}step: '/gm)];
  assert.equal(PARTS.length, steps.length);
  assert.equal(STOPS.length, steps.length);
  STOPS.forEach((stop, i) => assert.ok(stop >= PARTS[i] && stop < (PARTS[i + 1] ?? 1.01), `stop ${i}`));
  assert.equal(STILL, 1);
});

test('every flower becomes whole petals: 14 finite numbers each', () => {
  const mix = ['rose', 'tulip', 'daisy', 'hydrangea', 'lily', 'breath'].map((kind) => [kind, 'blush', 0.1]);
  const head = roundHead({ mix, count: 12, radius: 0.3 });
  const leaves = ['twig', 'blades', 'leaves'].map((kind) => ({ kind, colour: 'leaf', at: [0, 0, 0], size: 0.2, look: [0, 1, 0.2] }));
  for (const plan of [gardenPlan([...head, ...leaves]), loosePetals(20)]) {
    assert.ok(plan.length > 0 && plan.length % 14 === 0);
    assert.ok(plan.every(Number.isFinite));
  }
});
