/* Grow Everything — Art v2 crop registry part 1: 8 garden + 8 hybrid crops. */
import { INK, COOL, halo, spark, leaf, dot, dew } from './core';
import { G, FacePal, EYE_TEAL, EYE_EMERALD, EYE_AMBER, EYE_VIOLET, EYE_SKY, EYE_ROSE, EYE_GOLD, sproutStage, youngStage, budStage, tinyStar, type GrowPal, type Stage } from './crops-kit';
import { carrotArt, tomatoArt, strawberryArt, pumpkinArt, pumpkinStages } from './build-fruit';
import { mushroomArt, mushroomStages, crystalClusterArt, crystalStages, sunflowerArt, sunflowerStages, rubberArt, rubberStages, type CrystalPal } from './build-magic';

export const CRY_VIOLET: CrystalPal = { a: 'g-crystal-violet', aLt: 'g-crystal-violet-lt', b: 'g-crystal-cyan', c: 'g-crystal-pink', glow: '#9d7bff', light: '#e6dcff' };
export const CRY_GOLD: CrystalPal = { a: 'g-crystal-gold', aLt: 'g-crystal-gold-lt', b: 'g-crystal-cyan', c: 'g-crystal-cream', glow: '#ffe6a0', light: '#fffbe8' };
export const CRY_SKY: CrystalPal = { a: 'g-crystal-sky', aLt: 'g-crystal-sky-lt', b: 'g-crystal-violet', c: 'g-crystal-pink', glow: '#8fb8ff', light: '#e6f6ff' };

const GP: Record<string, GrowPal> = {
  carrot: { a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-orange' },
  tomato: { a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-green' },
  tomatoSun: { a: 'g-leaf-gold', b: 'g-leaf', bud: 'g-bud-gold' },
  straw: { a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-pink' },
  strawSun: { a: 'g-leaf-gold', b: 'g-leaf', bud: 'g-bud-gold' },
  strawAngel: { a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-cream' },
  sun: { a: 'g-leaf', b: 'g-leaf-deep', bud: 'g-bud-gold' },
  glow: { a: 'g-leaf-mint', b: 'g-leaf-teal', bud: 'g-bud-cyan', stem: '#2fb8a0', hi: '#d8fff6' },
  space: { a: 'g-leaf-violet', b: 'g-leaf-cosmic', bud: 'g-bud-violet' },
  ruby: { a: 'g-leaf-ruby', b: 'g-leaf-deep', bud: 'g-bud-red', stem: '#a83a58' },
  cosmic: { a: 'g-leaf-cosmic', b: 'g-leaf-night', bud: 'g-bud-violet', stem: '#4a54b8' },
  moon: { a: 'g-leaf-night', b: 'g-leaf-deep', bud: 'g-bud-cream', stem: '#3f7fa8' },
  witch: { a: 'g-leaf-violet', b: 'g-leaf-cosmic', bud: 'g-bud-violet' },
  angel: { a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-gold' },
};

const grow3 = (p: GrowPal) => [sproutStage(p), youngStage(p), budStage(p)] as const;
const pick = (p: GrowPal, s: Stage) => (s === 0 ? sproutStage(p) : s === 1 ? youngStage(p) : budStage(p));

/* tiny helper for glowing spots inside crops */
const glowDots = (col: string, pts: [number, number, number][]) =>
  pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${col}" opacity=".2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity=".95"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.38}" fill="#fff" opacity=".85"/>`).join('');

/* ------------------------------ garden crops ------------------------------ */

const carrotRipe = carrotArt({ body: 'g-carrot', leafA: 'g-leaf-lime', leafB: 'g-leaf', eye: EYE_TEAL });
const tomatoRipe = tomatoArt({ body: 'g-tomato', leafA: 'g-leaf-lime', leafB: 'g-leaf', eye: EYE_TEAL });
const mushSpots: [number, number, number, string?][] = [[74, 39, 5.6], [88, 57, 4], [60, 34, 3], [31, 67, 3.4], [50, 60, 2.2]];
const mushroomRipe = mushroomArt({ cap: 'g-mush-teal', stem: 'g-mush-stem', glow: '#3ee8d4', spots: mushSpots, eye: EYE_AMBER, front: `<circle cx="16" cy="54" r="2.4" fill="#b8fff2" opacity=".9"/><circle cx="104" cy="48" r="2" fill="#b8fff2" opacity=".9"/><circle cx="16" cy="54" r="7" fill="#6ff5e4" opacity=".22"/><circle cx="104" cy="48" r="6" fill="#6ff5e4" opacity=".22"/>` });
const mushroomYoung = mushroomStages('g-mush-teal', 'g-mush-stem', '#3ee8d4', 'g-leaf-teal', mushSpots);
const strawberryRipe = strawberryArt({ body: 'g-straw', leafA: 'g-leaf-lime', leafB: 'g-leaf', eye: EYE_AMBER });
const sunflowerRipe = sunflowerArt({ petal: 'g-petal', petalBack: 'g-petal-back', disc: 'g-disc', leafA: 'g-leaf', leafB: 'g-leaf-deep' });
const sunflowerYoung = sunflowerStages('g-leaf', 'g-leaf-deep');
const pumpkinRipe = pumpkinArt({ body: 'g-pump', side: 'g-pump-side', leafA: 'g-leaf', leafB: 'g-leaf-deep', eye: EYE_TEAL });
const pumpkinYoung = pumpkinStages('g-leaf', 'g-leaf-deep');
const rubberRipe = rubberArt({ body: 'g-rubber', leafA: 'g-leaf-teal', leafB: 'g-leaf', eye: EYE_AMBER });
const rubberYoung = rubberStages('g-rubber', 'g-leaf-teal', 'g-leaf');
const crystalRipe = crystalClusterArt(CRY_VIOLET);
const crystalYoung = crystalStages(CRY_VIOLET);

/* ------------------------------ hybrid crops ------------------------------ */

const sunCrown = (cy = 46) => `<g>${[-82, -56, -30, -4, 22, 48, 76].map((a) => leaf(60, cy + 2, a === -4 || a === 22 ? 31 : 26, 8.6, a, G('g-leaf-gold'), { sw: 2.8, vein: '#fffbe8' })).join('')}
  <circle cx="60" cy="${cy + 2}" r="8" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.8"/>
  <circle cx="57.6" cy="${cy - 0.6}" r="2.2" fill="#fff" opacity=".8"/></g>`;

const glowcarrotRipe = carrotArt({
  body: 'g-carrot-glow', leafA: 'g-leaf-mint', leafB: 'g-leaf-teal', eye: EYE_TEAL, glow: '#5cf2cf',
  back: `${halo(60, 52, 40, '#8ffff0', 0.22)}`,
  front: `${glowDots('#8ffff0', [[50, 94, 2.4], [68, 90, 2], [58, 105, 1.8], [74, 74, 1.6]])}${spark(26, 40, 4, '#b8fff2')}${spark(98, 56, 3.2, '#d8fff6')}`,
});
const suntomatoRipe = tomatoArt({
  body: 'g-tomato-sun', leafA: 'g-leaf-gold', leafB: 'g-leaf-gold', eye: EYE_EMERALD, glow: '#ffb627', calyx: sunCrown(46),
  front: `${glowDots('#fff3b0', [[40, 96, 2], [80, 98, 1.8]])}${spark(14, 56, 3.8, '#fff3c4')}${spark(106, 62, 3.2, '#fff3c4')}`,
});
const rubypumpkinRipe = pumpkinArt({
  body: 'g-pump-ruby', side: 'g-pump-ruby-side', leafA: 'g-leaf-ruby', leafB: 'g-leaf-deep', stem: 'g-crystal-pink', stemColor: '#ff9bc0',
  eye: EYE_GOLD, glow: '#ff4f86',
  back: `${halo(60, 60, 36, '#ff9bc0', 0.2)}`,
  stemTop: `<polygon points="62,36 67,41 62,48 57,41" fill="#ffe0ee" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
  front: `<polygon points="27,80 32,73 38,80 32,88" fill="${G('g-crystal-pink')}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><polygon points="81,92 86,85 92,92 86,100" fill="${G('g-crystal-pink')}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M72 60 C81 66 87 76 87 86" stroke="#ffd6e4" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><path d="M32 74 L32 85" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/><path d="M24 64 L32 68 L36 76" stroke="#ffd6e4" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".5"/>${spark(16, 46, 4, '#ffd0de')}${spark(104, 44, 3.4, '#fff')}`,
});
const sunstrawberryRipe = strawberryArt({
  body: 'g-straw-sun', leafA: 'g-leaf-gold', leafB: 'g-leaf', eye: EYE_EMERALD, glow: '#ffd23f',
  back: `${halo(60, 52, 38, '#fff3b0', 0.26)}`,
  crown: `<g>${[-76, -48, -20, 8, 36, 64].map((a) => leaf(60, 52, 27, 8.6, a, G('g-leaf-gold'), { sw: 2.8 })).join('')}${leaf(60, 51, 19, 8, -6, G('g-leaf-lime'), { sw: 2.6 })}</g>`,
  front: `${glowDots('#fff6c9', [[34, 66, 1.8], [86, 66, 1.8]])}${spark(14, 42, 3.8, '#fff3c4')}${spark(106, 46, 3.2, '#fff3c4')}`,
});
const crystalmushroomRipe = mushroomArt({
  cap: 'g-mush-crystal', stem: 'g-mush-stem-crystal', glow: '#b58cff', capDark: '#4a2f9c',
  spots: [[75, 43, 5.4, '#f0e4ff'], [88, 60, 3.8, '#b8ecff'], [62, 34, 2.8, '#ffd6f8'], [30, 68, 3.2, '#c8f0ff']],
  eye: EYE_VIOLET,
  back: `<polygon points="24,72 18,48 30,64" fill="${G('g-crystal-cyan')}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><polygon points="96,70 104,50 104,74" fill="${G('g-crystal-pink')}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
  front: `<path d="M60 26 L73 46 L62 82 M36 41 L60 53 L88 45" stroke="#fff" stroke-opacity=".34" stroke-width="2" fill="none" stroke-linejoin="round"/><polygon points="82,34 90,42 84,55 75,46" fill="#fff" opacity=".34"/><polygon points="22,108 28,90 36,94 38,108" fill="${G('g-crystal-cyan')}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><polygon points="80,108 86,92 94,88 96,106" fill="${G('g-crystal-pink')}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>${spark(17, 32, 4.2, '#f0e0ff')}${spark(104, 28, 3.4, '#fff')}`,
});
const crystalmushroomYoung = mushroomStages('g-mush-crystal', 'g-mush-stem-crystal', '#b58cff', 'g-leaf-violet', [[75, 43, 5.4, '#f0e4ff'], [88, 60, 3.8, '#b8ecff']]);
const cosmicpumpkinRipe = pumpkinArt({
  body: 'g-pump-cosmic', side: 'g-pump-cosmic-side', leafA: 'g-leaf-cosmic', leafB: 'g-leaf-night', stem: 'g-crystal-violet', stemColor: '#8f9cff',
  eye: EYE_GOLD, glow: '#7c7bff',
  back: `<g transform="rotate(-14 60 88)"><path d="M15 88 C26 76 94 76 105 88" stroke="${INK}" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M15 88 C26 76 94 76 105 88" stroke="#ffd76a" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`,
  stemTop: `${spark(64, 36, 5, '#ffe27a')}`,
  front: `<g transform="rotate(-14 60 88)"><path d="M15 88 C30 102 90 102 105 88" stroke="${INK}" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="M15 88 C30 102 90 102 105 88" stroke="#ffd76a" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M22 89 C36 99 84 99 98 89" stroke="#fff6d0" stroke-width="1.3" fill="none" opacity=".7" stroke-linecap="round"/></g>${tinyStar(40, 76, 3.6)}${tinyStar(74, 70, 3)}${tinyStar(82, 96, 3.2)}${tinyStar(50, 99, 2.4)}${spark(45, 66, 3.4, '#c8d0ff')}<path d="M68 68 C61 70 59 78 63 84 C65 86 68 87 72 86 C65 85 64 76 71 71 Z" fill="#ffe27a" opacity=".95"/>`,
});
const cosmicpumpkinYoung = pumpkinStages('g-leaf-cosmic', 'g-leaf-night');
const mooncrystalRipe = crystalClusterArt(CRY_GOLD, {
  face: EYE_SKY, closed: true,
  back: `<path d="M28 12 C15 18 12 34 22 43 C17 33 20 22 32 17 Z" fill="#ffe9a6" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>${tinyStar(42, 18, 3)}${tinyStar(98, 22, 3.4)}${tinyStar(18, 56, 2.4)}`,
  front: `${halo(60, 40, 24, '#fffbe8', 0.3)}${spark(104, 44, 3.6, '#fffbe8')}${spark(14, 34, 2.8, '#fff')}`,
});
const mooncrystalYoung = crystalStages(CRY_GOLD);
const spacecarrotRipe = carrotArt({
  body: 'g-carrot-space', leafA: 'g-leaf-violet', leafB: 'g-leaf-cosmic', eye: EYE_AMBER, glow: '#8f8cff',
  back: `<g transform="rotate(-12 60 96)"><path d="M18 96 C28 82 92 82 102 96" stroke="${INK}" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M18 96 C28 82 92 82 102 96" stroke="#ffd76a" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>${tinyStar(34, 30, 3)}${tinyStar(90, 26, 2.6)}`,
  front: `<g transform="rotate(-12 60 96)"><path d="M18 96 C28 108 92 108 102 96" stroke="${INK}" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="M18 96 C28 108 92 108 102 96" stroke="#ffd76a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 97 C36 105 84 105 96 97" stroke="#fff6d0" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/></g>${tinyStar(99, 92, 4.4, '#67e8f9')}${tinyStar(64, 88, 2.6, '#fff3b0')}${tinyStar(54, 104, 2.2, '#fff')}${spark(24, 40, 3.8, '#b8c8ff')}`,
});

/* ------------------------------ registry part 1 --------------------------- */

export const REG_GARDEN_HYBRID: Record<string, (stage: Stage) => string> = {
  /* garden */
  carrot: (s) => (s === 3 ? carrotRipe : pick(GP.carrot, s)),
  tomato: (s) => (s === 3 ? tomatoRipe : pick(GP.tomato, s)),
  mushroom: (s) => (s === 3 ? mushroomRipe : mushroomYoung[s]),
  strawberry: (s) => (s === 3 ? strawberryRipe : pick(GP.straw, s)),
  sunflower: (s) => (s === 3 ? sunflowerRipe : sunflowerYoung[s]),
  pumpkin: (s) => (s === 3 ? pumpkinRipe : pumpkinYoung[s]),
  rubber: (s) => (s === 3 ? rubberRipe : rubberYoung[s]),
  crystal: (s) => (s === 3 ? crystalRipe : crystalYoung[s]),
  /* hybrid */
  glowcarrot: (s) => (s === 3 ? glowcarrotRipe : pick(GP.glow, s)),
  suntomato: (s) => (s === 3 ? suntomatoRipe : pick(GP.tomatoSun, s)),
  rubypumpkin: (s) => (s === 3 ? rubypumpkinRipe : pumpkinStages('g-leaf-ruby', 'g-leaf-deep')[s]),
  sunstrawberry: (s) => (s === 3 ? sunstrawberryRipe : pick(GP.strawSun, s)),
  crystalmushroom: (s) => (s === 3 ? crystalmushroomRipe : crystalmushroomYoung[s]),
  cosmicpumpkin: (s) => (s === 3 ? cosmicpumpkinRipe : cosmicpumpkinYoung[s]),
  mooncrystal: (s) => (s === 3 ? mooncrystalRipe : mooncrystalYoung[s]),
  spacecarrot: (s) => (s === 3 ? spacecarrotRipe : pick(GP.space, s)),
};

export { grow3, GP, EYE_TEAL, EYE_EMERALD, EYE_AMBER, EYE_VIOLET, EYE_SKY, EYE_ROSE, EYE_GOLD, COOL, dot, dew };
