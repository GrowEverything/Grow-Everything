/* Grow Everything — Art v2 crop registry part 2: 8 themed mascot crops. */
import { INK, halo, spark, mound, leaf, eye, blush, mouthOpen, mouthCat } from './core';
import { G, EYE_TEAL, EYE_EMERALD, EYE_AMBER, EYE_VIOLET, EYE_SKY, EYE_GOLD, sproutStage, youngStage, budStage, tinyStar, type Stage } from './crops-kit';
import { carrotArt, tomatoArt, strawberryArt, pumpkinArt, pumpkinStages } from './build-fruit';
import { mushroomArt, crystalStages, sunflowerArt, sunflowerStages, rubberArt, rubberStages } from './build-magic';
import { GP, CRY_SKY } from './crops-garden-hybrid';

/* ------------------------------- 17. luffy -------------------------------- */
const luffyRipe = rubberArt({
  body: 'g-rubber-gold', leafA: 'g-leaf', leafB: 'g-leaf-lime', eye: EYE_AMBER, glow: '#ffcf6a', leaves: false,
  mouth: mouthOpen(60, 82, 9, 6.8),
  back: `${halo(60, 34, 34, '#ffe08a', 0.36)}`,
  front: `<g>
    <ellipse cx="60" cy="42" rx="42" ry="10.5" fill="${G('g-hat')}" stroke="${INK}" stroke-width="3.6"/>
    <path d="M22 45 Q60 56 98 43" stroke="#c98a2e" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/>
    <path d="M34 42 C34 18 46 7 60 7 C74 7 86 18 86 42 Q60 50 34 42 Z" fill="${G('g-hat')}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M36 37 Q60 45 84 37 L84 44 Q60 52 36 44 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M44 34 C45 22 51 14 57 11 M52 35 C53 25 57 18 62 15 M64 36 C65 27 69 21 74 18" stroke="#b87a1e" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M42 22 C48 14 56 11 64 11" stroke="#fff8d0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
    ${tinyStar(61, 44, 4.4, '#fff3b0')}
  </g>${spark(13, 32, 4, '#fff3c4')}${spark(106, 52, 3.4, '#fff')}`,
});

/* --------------------------- 18. space pumpkin ---------------------------- */
const spacepumpkinRipe = pumpkinArt({
  body: 'g-pump', side: 'g-pump-side', leafA: 'g-leaf-night', leafB: 'g-leaf-cosmic', eye: EYE_SKY, glow: '#8fd8ff',
  stem: 'g-suit', stemColor: '#8fa8e8', noVine: true, sparkles: false,
  stemTop: `<path d="M66 44 C68 36 72 32 76 28" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="77.5" cy="26" r="7" fill="#ff6b6b" opacity=".25"/><circle cx="77.5" cy="26" r="4.6" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="2.6"/>`,
  back: `<g><rect x="14" y="66" width="18" height="34" rx="8" fill="${G('g-suit')}" stroke="${INK}" stroke-width="3.4"/><rect x="88" y="66" width="18" height="34" rx="8" fill="${G('g-suit')}" stroke="${INK}" stroke-width="3.4"/><path d="M19 76 H27 M19 86 H27 M93 76 H101 M93 86 H101" stroke="#7f93c8" stroke-width="2.4" stroke-linecap="round"/></g>`,
  front: `<g>
    <ellipse cx="60" cy="76" rx="45" ry="38" fill="#bfe9ff" fill-opacity=".14" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="60" cy="76" rx="43" ry="36" fill="none" stroke="#d7f2ff" stroke-width="2.4" opacity=".85"/>
    <path d="M26 64 C31 48 43 39 57 35" stroke="#fff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M92 84 C90 92 86 98 80 102" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
    ${tinyStar(88, 56, 3.6, '#fff')}${tinyStar(32, 88, 2.6, '#fff')}
    <rect x="36" y="105" width="48" height="11" rx="5.5" fill="${G('g-suit')}" stroke="${INK}" stroke-width="3"/>
    <circle cx="46" cy="110.5" r="2.2" fill="#ff6b6b"/><circle cx="54" cy="110.5" r="2.2" fill="#ffd76a"/><circle cx="62" cy="110.5" r="2.2" fill="#5ce6c0"/>
  </g>${spark(11, 46, 4, '#d7f2ff')}${spark(108, 44, 3.4, '#ffe9a6')}`,
});

/* ---------------------------- 19. sword tomato ---------------------------- */
const swordtomatoRipe = tomatoArt({
  body: 'g-tomato', leafA: 'g-leaf-lime', leafB: 'g-leaf', eye: EYE_AMBER, sharp: true, glow: '#ff6b6b',
  mouth: `<path d="M52 84 Q60 92 68 84 Q65 92 60 92 Q55 92 52 84 Z" fill="#5c1228" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M55.6 86 L58 88.4 L60.2 85.6 Z" fill="#fff8ec"/>`,
  back: `<g>
    <path d="M34 90 C16 92 10 102 18 108 C22 102 30 98 42 98 Z" fill="${G('g-leaf')}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M86 102 L106 34" stroke="${INK}" stroke-width="9.6" stroke-linecap="round"/>
    <path d="M86 102 L106 34" stroke="${G('g-steel')}" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M87.4 100 L103 48" stroke="#fff" stroke-width="1.6" opacity=".75" stroke-linecap="round"/>
    <path d="M94 82 L99 84 M99 66 L104 68" stroke="#5a72a8" stroke-width="2.2" stroke-linecap="round"/>
  </g>`,
  front: `<g>
    <path d="M30 59 C44 53 76 53 90 59 L90 66 C76 61 44 61 30 66 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M88 61 C98 57 104 64 110 59 C106 68 99 72 90 68 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M89 65 C97 70 98 80 90 88 C93 79 91 73 85 69 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="89" cy="64" r="4.4" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.4"/>
    <path d="M82 106 L94 92" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M82 106 L94 92" stroke="#9a6238" stroke-width="5" stroke-linecap="round"/>
    <path d="M87 88 L100 99" stroke="${INK}" stroke-width="7.6" stroke-linecap="round"/>
    <path d="M87 88 L100 99" stroke="#ffd76a" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M80 110 C76 114 80 118 85 115" stroke="#e14b4b" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  </g>${spark(14, 42, 4.2, '#ffe9a6')}${spark(110, 30, 3.4, '#fff')}`,
});

/* --------------------------- 20. chef mushroom ---------------------------- */
const chefmushroomRipe = mushroomArt({
  cap: 'g-mush-teal', stem: 'g-mush-stem', glow: '#49f2df', eye: EYE_EMERALD,
  spots: [[76, 48, 5.2, '#eafff9'], [89, 64, 3.6, '#eafff9'], [28, 68, 3.2, '#eafff9'], [47, 54, 2.4, '#eafff9']],
  back: `${halo(60, 14, 26, '#fff6e0', 0.28)}`,
  front: `<g>
    <path d="M36 27 C25 27 23 13 37 12 C39 3 54 1 60 10 C68 2 82 6 81 15 C93 17 91 29 80 29 L80 34 Q60 39 36 34 Z" fill="${G('g-suit')}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M46 16 C48 12 52 11 55 13 M66 14 C71 11 76 14 77 19" stroke="#b8c8e8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <rect x="37" y="28" width="44" height="11" rx="4.5" fill="${G('g-suit')}" stroke="${INK}" stroke-width="3"/>
    <path d="M45 33.5 H73" stroke="#b8c8e8" stroke-width="2.2" stroke-dasharray="2 5" stroke-linecap="round"/>
    <path d="M92 94 L108 79" stroke="${INK}" stroke-width="7.4" stroke-linecap="round"/>
    <path d="M92 94 L108 79" stroke="#9a6238" stroke-width="3.8" stroke-linecap="round"/>
    <g transform="rotate(-18 98 86)">
      <ellipse cx="98" cy="86" rx="16" ry="10.5" fill="${G('g-pan')}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="98" cy="85" rx="11.5" ry="7" fill="#2a2f4e"/>
      <path d="M91 85 C92 80 101 79 105 83 C104 89 95 91 91 85 Z" fill="#fffaf0" stroke="${INK}" stroke-width="2"/>
      <circle cx="99" cy="85" r="3.6" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="97.6" cy="83.6" r="1" fill="#fff" opacity=".8"/>
    </g>
    <path d="M108 64 C112 58 107 54 111 48 M115 68 C119 63 115 58 118 53" stroke="#d7f2ff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
  </g>${spark(15, 40, 4.2, '#e6fffb')}${spark(28, 18, 3.2, '#fff')}`,
});

/* -------------------------- 21. angel strawberry -------------------------- */
const wingL = `<g fill="${G('g-wing')}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
    <path d="M38 80 C20 74 8 58 14 44 C20 36 30 40 27 51 C25 58 32 64 42 70 Z"/>
    <path d="M36 87 C22 91 10 85 8 74 C14 69 20 70 25 74 C26 80 31 82 40 82 Z"/>
    <path d="M40 93 C28 99 17 97 13 89 C19 85 27 85 40 86 Z"/>
  </g>
  <path d="M22 54 C24 58 28 62 34 66 M20 76 C24 78 28 80 32 80" stroke="#a8c9f5" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`;

const angelstrawberryRipe = strawberryArt({
  body: 'g-straw-angel', leafA: 'g-leaf-lime', leafB: 'g-leaf', eye: EYE_VIOLET, happy: true, glow: '#ffe08a',
  back: `${wingL}<g transform="translate(120 0) scale(-1 1)">${wingL}</g>`,
  front: `<g>
    <ellipse cx="60" cy="19" rx="21" ry="5.6" fill="none" stroke="${INK}" stroke-width="8"/>
    <ellipse cx="60" cy="19" rx="21" ry="5.6" fill="none" stroke="#ffe27a" stroke-width="4"/>
    <ellipse cx="60" cy="19" rx="21" ry="5.6" fill="none" stroke="#fff7cf" stroke-width="1.4"/>
    <path d="M45 17 C50 14.6 56 14 62 14.6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>
  </g>${halo(60, 19, 28, '#fff3b0', 0.32)}${tinyStar(20, 30, 3.4, '#fff3b0')}${tinyStar(102, 32, 3.8, '#fff')}${spark(104, 62, 3.2, '#fff3c4')}${spark(14, 66, 3.6, '#ffe9a6')}`,
});

/* ---------------------------- 22. witch carrot ---------------------------- */
const witchcarrotRipe = carrotArt({
  body: 'g-carrot', leafA: 'g-leaf-violet', leafB: 'g-leaf-cosmic', eye: EYE_VIOLET, glow: '#b48cff', leaves: false,
  mouth: `${mouthCat(61, 79, 5.2)}<path d="M65 82 L67 86 L69 81.6 Z" fill="#fff8ec" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`,
  back: `<g><path d="M99 108 L105 52" stroke="${INK}" stroke-width="6.6" stroke-linecap="round"/><path d="M99 108 L105 52" stroke="#9a6a44" stroke-width="3.2" stroke-linecap="round"/><path d="M105 66 C96 62 96 74 102 74" stroke="${INK}" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M105 66 C96 62 96 74 102 74" stroke="#ffd76a" stroke-width="2.6" fill="none" stroke-linecap="round"/>${halo(104, 42, 22, '#ffe27a', 0.4)}</g>`,
  front: `<g>
    <g transform="rotate(-12 104 42)">${spark(104, 42, 10.5, '#ffe27a')}${spark(104, 42, 5.4, '#fffbe8')}</g>
    <ellipse cx="60" cy="45" rx="37" ry="10.5" fill="${G('g-hat-witch')}" stroke="${INK}" stroke-width="3.6"/>
    <path d="M40 43 C47 27 59 11 77 5 C73 17 75 31 84 43 Q60 51 40 43 Z" fill="${G('g-hat-witch')}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M41 38 Q60 46 83 38 L83 45 Q60 53 40 45 Z" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    ${spark(60, 46, 5, '#fffbe8')}
    <path d="M54 34 C58 24 64 16 71 11" stroke="#d8c8ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M48 41 L52 39.4 L52.6 36 L55.6 35" stroke="#fff3c4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="69" cy="26" r="2.6" fill="#ffe27a" opacity=".9"/>
  </g>${spark(22, 52, 3.8, '#e9d5ff')}${spark(88, 68, 3, '#fff')}`,
});

/* ---------------------------- 23. cat crystal ----------------------------- */
const catcrystalRipe = `${halo(60, 64, 60, '#8fb8ff', 0.4)}
  ${mound(60, 112, 33)}
  <path d="M78 102 C96 104 108 92 102 80 C98 72 88 74 90 82" stroke="${INK}" stroke-width="10.5" fill="none" stroke-linecap="round"/>
  <path d="M78 102 C96 104 108 92 102 80 C98 72 88 74 90 82" stroke="${G('g-crystal-sky')}" stroke-width="5.6" fill="none" stroke-linecap="round"/>
  <path d="M84 100 C94 99 100 92 99 85" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
  <polygon points="28,60 29,15 57,38" fill="${G('g-crystal-violet')}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="34,50 35,27 49,40" fill="${G('g-crystal-pink')}" opacity=".92"/>
  <polygon points="92,60 91,15 63,38" fill="${G('g-crystal-violet')}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="86,50 85,27 71,40" fill="${G('g-crystal-pink')}" opacity=".92"/>
  <path d="M60 26 C78 30 90 44 93 66 C96 88 84 108 60 110 C36 108 24 88 27 66 C30 44 42 30 60 26 Z" fill="${G('g-crystal-sky')}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M60 26 C42 30 30 44 27 66 C24 88 36 108 60 110 C46 98 40 78 44 58 C48 42 54 32 60 26 Z" fill="${G('g-crystal-sky-lt')}" opacity=".74"/>
  <path d="M60 26 C78 30 90 44 93 66 C96 88 84 108 60 110 C76 100 82 82 78 62 C74 44 68 34 60 26 Z" fill="#1a1160" opacity=".22"/>
  <path d="M60 26 L60 110 M30 52 L60 66 L90 52 M28 84 L60 94 L92 84" stroke="#ffffff" stroke-opacity=".42" stroke-width="2" fill="none"/>
  <polygon points="66,34 76,46 72,64 64,48" fill="#fff" opacity=".5"/>
  <path d="M49,64 L46.4,69.4 L50,69.2 Z" fill="#fff" opacity=".55"/>
  <path d="M34 78 L20 74 M34 84 L20 86 M86 78 L100 74 M86 84 L100 86" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
  <polygon points="60,96 62.4,98.6 65,99 63.2,101.2 63.6,104 60,102.6 56.4,104 56.8,101.2 55,99 57.6,98.6" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
  ${eye(49, 74, { rx: 7, ry: 8.8, ...EYE_AMBER, lash: 2.8 })}
  ${eye(71, 74, { rx: 7, ry: 8.8, ...EYE_AMBER, lash: 2.8 })}
  ${blush(41, 83, 5.2, 3)}${blush(79, 83, 5.2, 3)}
  ${mouthCat(60, 82, 5.2)}
  ${spark(20, 34, 4.6, '#e6f6ff')}${spark(102, 28, 3.8, '#fff')}${spark(100, 62, 2.8, '#ffe9a6')}`;

/* ---------------------------- 24. hero flower ----------------------------- */
const heroflowerRipe = sunflowerArt({
  petal: 'g-petal', petalBack: 'g-petal-back', disc: 'g-disc', leafA: 'g-leaf', leafB: 'g-leaf-deep', glow: '#ffcf5a',
  eye: EYE_SKY,
  back: `<g>
    <path d="M38 76 C14 80 5 100 16 114 C20 102 30 94 48 92 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M34 86 C22 92 18 102 20 108" stroke="#ff9b9b" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
    ${halo(60, 48, 40, '#fff0b0', 0.24)}
  </g>`,
  face: `<g>
    <path d="M39 43 Q60 36 81 43 L79 52 Q60 46 41 52 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="51.5" cy="50.4" rx="6.4" ry="4.8" fill="#fff8ec" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="68.5" cy="50.4" rx="6.4" ry="4.8" fill="#fff8ec" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="52.6" cy="50.4" r="2.6" fill="${INK}"/><circle cx="67.4" cy="50.4" r="2.6" fill="${INK}"/>
    <circle cx="51.6" cy="49.2" r=".9" fill="#fff"/><circle cx="66.4" cy="49.2" r=".9" fill="#fff"/>
    <path d="M44 43.6 L54 42.4 M66 42.4 L76 43.6" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M53 58.6 Q60 64.4 67 58" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M58 61.8 L60 65.8 L62 61.8 Z" fill="#fff8ec" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="45" cy="58" rx="3.4" ry="2" fill="#ff7d95" opacity=".5"/><ellipse cx="75" cy="58" rx="3.4" ry="2" fill="#ff7d95" opacity=".5"/>
  </g>`,
  front: `<g>
    <path d="M35 70 C20 68 11 74 6 83 C14 81 21 83 25 87 C29 80 36 78 43 78 Z" fill="${G('g-ribbon-red')}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M14 78 C20 76 26 76 32 77" stroke="#ff9b9b" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>
    <circle cx="38" cy="74" r="3.6" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.2"/>
    ${leaf(88, 94, 24, 10, 96, G('g-leaf'), { sw: 3 })}
  </g>${spark(13, 30, 4.2, '#fff3c4')}${spark(106, 26, 3.4, '#fff')}${tinyStar(100, 64, 3, '#ffe9a6')}${tinyStar(22, 54, 2.6, '#ffe9a6')}`,
});

/* ------------------------------ registry part 2 --------------------------- */
export const REG_MASCOTS: Record<string, (stage: Stage) => string> = {
  luffy: (s) => (s === 3 ? luffyRipe : rubberStages('g-rubber-gold', 'g-leaf-lime', 'g-leaf')[s]),
  spacepumpkin: (s) => (s === 3 ? spacepumpkinRipe : pumpkinStages('g-leaf-night', 'g-leaf-cosmic')[s]),
  swordtomato: (s) => (s === 3 ? swordtomatoRipe : s === 0 ? sproutStage(GP.tomato) : s === 1 ? youngStage(GP.tomato) : budStage(GP.tomato)),
  chefmushroom: (s) => (s === 3 ? chefmushroomRipe : s === 0 ? sproutStage({ a: 'g-leaf-teal', b: 'g-leaf', bud: 'g-bud-cyan', stem: '#2f9a98' }) : s === 1 ? youngStage({ a: 'g-leaf-teal', b: 'g-leaf', bud: 'g-bud-cyan', stem: '#2f9a98' }) : budStage({ a: 'g-leaf-teal', b: 'g-leaf', bud: 'g-bud-cyan', stem: '#2f9a98' })),
  angelstrawberry: (s) => (s === 3 ? angelstrawberryRipe : s === 0 ? sproutStage({ a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-gold' }) : s === 1 ? youngStage({ a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-gold' }) : budStage({ a: 'g-leaf-lime', b: 'g-leaf', bud: 'g-bud-gold' })),
  witchcarrot: (s) => (s === 3 ? witchcarrotRipe : s === 0 ? sproutStage(GP.witch) : s === 1 ? youngStage(GP.witch) : budStage(GP.witch)),
  catcrystal: (s) => (s === 3 ? catcrystalRipe : crystalStages(CRY_SKY)[s]),
  heroflower: (s) => (s === 3 ? heroflowerRipe : sunflowerStages('g-leaf', 'g-leaf-deep')[s]),
};
