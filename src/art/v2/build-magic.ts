/* Grow Everything — Art v2 builders: mushroom, crystal, sunflower and rubber families. */
import { INK, COOL, halo, spark, mound, leaf, eye, eyeHappy, blush, mouthOpen, mouthCat, mouthSmile } from './core';
import { G, FacePal, EYE_TEAL, EYE_VIOLET, EYE_AMBER, EYE_EMERALD, type Stage } from './crops-kit';

/* -------------------------------- mushroom -------------------------------- */

export interface MushroomOpts {
  cap: string; stem: string; glow: string; spots: [number, number, number, string?][];
  eye?: FacePal; capDark?: string; back?: string; front?: string; face?: string; noFace?: boolean;
}

export const mushroomArt = (o: MushroomOpts) => `${halo(60, 60, 60, o.glow, 0.36)}
  ${mound(60, 112, 31)}
  ${o.back ?? ''}
  <path d="M47 112 C43 100 44 86 50 76 L72 76 C78 86 79 100 75 112 C66 115 56 115 47 112 Z" fill="${G(o.stem)}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M68 80 C73 90 74 102 71 112 L75 112 C79 100 78 86 72 76 Z" fill="#5a4a8a" opacity=".24"/>
  <path d="M50 78 C57 88 67 88 74 78 L72 74 L50 74 Z" fill="${o.capDark ?? '#2f7a8c'}" opacity=".55"/>
  <path d="M20 73 C18 45 37 24 60 24 C83 24 102 45 100 73 C90 82 76 85 60 85 C44 85 30 82 20 73 Z" fill="${G(o.cap)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M82 36 C94 46 99 60 98 72 C94 76 89 79 82 81 C88 68 88 50 80 38 Z" fill="#0c2f6e" opacity=".3"/>
  <ellipse cx="42" cy="45" rx="13" ry="7" fill="#fff" opacity=".4" transform="rotate(-30 42 45)"/>
  <ellipse cx="33" cy="62" rx="5.2" ry="3.2" fill="#fff" opacity=".32" transform="rotate(-48 33 62)"/>
  ${o.spots.map(([x, y, r, col]) => `<circle cx="${x}" cy="${y}" r="${r + 1.6}" fill="${col ?? '#ffffff'}" opacity=".32"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col ?? '#f6fffb'}" opacity=".9"/><circle cx="${(x - r * 0.3).toFixed(1)}" cy="${(y - r * 0.32).toFixed(1)}" r="${(r * 0.34).toFixed(1)}" fill="#ffffff" opacity=".9"/>`).join('')}
  <path d="M23 71 C35 80 85 80 97 71" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>
  ${o.noFace ? '' : (o.face ?? `${eye(52, 95, { rx: 5.6, ry: 7.2, ...(o.eye ?? EYE_AMBER), lash: 2.4 })}${eye(68, 95, { rx: 5.6, ry: 7.2, ...(o.eye ?? EYE_AMBER), lash: 2.4 })}
    ${blush(45.5, 102, 4.2, 2.6)}${blush(74.5, 102, 4.2, 2.6)}
    ${mouthSmile(60, 102.5, 4.2, 2.4)}`)}
  ${o.front ?? ''}
  ${spark(17, 38, 4.2, '#e6fffb')}${spark(104, 32, 3.4, '#ffffff', 0.9)}`;

export const mushroomStages = (cap: string, stem: string, glow: string, leafA: string, spots: [number, number, number, string?][]) => ({
  0: `${halo(60, 96, 26, glow, 0.4)}${mound(60, 112, 18)}<path d="M54 112 C53 104 53 98 56 93 L65 93 C68 98 68 104 67 112 Z" fill="${G(stem)}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/><path d="M42 94 C42 80 50 72 60 72 C70 72 78 80 78 94 C70 99 50 99 42 94 Z" fill="${G(cap)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="52" cy="81" rx="5" ry="3" fill="#fff" opacity=".45" transform="rotate(-26 52 81)"/><circle cx="66" cy="86" r="3.2" fill="#ffffff" opacity=".85"/><circle cx="28" cy="88" r="2" fill="${glow}" opacity=".9"/><circle cx="92" cy="80" r="1.6" fill="${glow}" opacity=".9"/><circle cx="28" cy="88" r="5" fill="${glow}" opacity=".2"/>`,
  1: `${halo(60, 84, 38, glow, 0.42)}${mound(60, 112, 23)}<path d="M50 112 C48 102 48 94 52 86 L68 86 C72 94 72 102 70 112 Z" fill="${G(stem)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><path d="M52 88 C58 94 64 94 70 88 L68 84 L52 84 Z" fill="${cap}" opacity=".45"/><path d="M26 86 C26 66 40 54 60 54 C80 54 94 66 94 86 C84 93 72 95 60 95 C48 95 36 93 26 86 Z" fill="${G(cap)}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/><ellipse cx="45" cy="68" rx="9" ry="5" fill="#fff" opacity=".42" transform="rotate(-28 45 68)"/><circle cx="76" cy="74" r="4.6" fill="#ffffff" opacity=".85"/><circle cx="38" cy="84" r="3" fill="#ffffff" opacity=".8"/><circle cx="24" cy="66" r="2.2" fill="${glow}" opacity=".9"/><circle cx="98" cy="60" r="1.8" fill="${glow}" opacity=".9"/><circle cx="24" cy="66" r="6" fill="${glow}" opacity=".2"/><circle cx="98" cy="60" r="5" fill="${glow}" opacity=".2"/>${leaf(46, 104, 16, 7, -56, G(leafA), { sw: 2.6 })}`,
  2: `${halo(60, 70, 50, glow, 0.4)}${mound(60, 112, 28)}<path d="M48 112 C45 100 46 88 52 78 L70 78 C76 88 77 100 74 112 C66 115 56 115 48 112 Z" fill="${G(stem)}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/><path d="M51 80 C57 88 65 88 71 80 L69 76 L52 76 Z" fill="${cap}" opacity=".45"/><path d="M22 78 C21 52 38 33 60 33 C82 33 99 52 98 78 C88 86 75 89 60 89 C45 89 32 86 22 78 Z" fill="${G(cap)}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/><ellipse cx="42" cy="52" rx="11" ry="6" fill="#fff" opacity=".42" transform="rotate(-30 42 52)"/>${spots.slice(0, 3).map(([x, y, r, col]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col ?? '#f6fffb'}" opacity=".88"/>`).join('')}<circle cx="22" cy="50" r="2.2" fill="${glow}" opacity=".9"/><circle cx="100" cy="44" r="1.8" fill="${glow}" opacity=".9"/><circle cx="22" cy="50" r="6" fill="${glow}" opacity=".2"/><circle cx="100" cy="44" r="5" fill="${glow}" opacity=".2"/>`,
}) as Record<Stage, string>;

/* --------------------------------- crystal -------------------------------- */

export interface CrystalPal { a: string; aLt: string; b: string; c: string; glow: string; light: string; }

export interface CrystalOpts {
  face?: FacePal; back?: string; front?: string; plain?: boolean; closed?: boolean; faceY?: number;
}

export const crystalClusterArt = (pal: CrystalPal, o: CrystalOpts = {}) => {
  const ey = o.faceY ?? 72;
  const f = o.face ?? EYE_VIOLET;
  return `${halo(60, 64, 60, pal.glow, 0.38)}
  ${mound(60, 112, 36)}
  ${o.back ?? ''}
  <polygon points="27,46 45,62 42,102 26,94 15,72" fill="${G(pal.b)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="27,46 45,62 42,102 34,76" fill="#ffffff" opacity=".28"/>
  <path d="M27 46 L33 76 L34 100" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.8" fill="none"/>
  <polygon points="93,38 106,64 100,96 84,104 79,74" fill="${G(pal.c)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="93,38 106,64 100,96 92,74" fill="#ffffff" opacity=".26"/>
  <path d="M93 38 L95 78 L88 100" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.8" fill="none"/>
  <polygon points="60,10 79,36 83,76 71,108 60,114 49,108 37,76 41,36" fill="${G(pal.a)}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
  <polygon points="60,10 41,36 37,76 49,108 60,114" fill="${G(pal.aLt)}" opacity=".74"/>
  <polygon points="60,10 79,36 83,76 71,108 60,114" fill="#120a3a" opacity=".2"/>
  <path d="M60 10 L60 114 M41 36 L60 52 L79 36 M37 76 L60 86 L83 76" stroke="#ffffff" stroke-opacity=".42" stroke-width="2" fill="none"/>
  <polygon points="66,22 72,34 68,52 62,38" fill="#ffffff" opacity=".5"/>
  <path d="M45 58 L48 82" stroke="#ffffff" stroke-width="3.2" opacity=".5" stroke-linecap="round"/>
  <polygon points="42,98 54,92 57,110 44,112" fill="${G(pal.b)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="66,94 79,99 76,112 64,112" fill="${G(pal.c)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  ${o.plain ? '' : (o.closed
    ? `<path d="M${46} ${ey} Q${50} ${ey + 3.4} ${54} ${ey} M${66} ${ey} Q${70} ${ey + 3.4} ${74} ${ey}" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
       ${blush(44, ey + 9, 4.8, 2.8)}${blush(76, ey + 9, 4.8, 2.8)}
       ${mouthCat(60, ey + 10, 4.6)}`
    : `${eye(51.5, ey, { rx: 6.4, ry: 8, ...f, lash: 2.6 })}${eye(68.5, ey, { rx: 6.4, ry: 8, ...f, lash: 2.6 })}
       ${blush(44.5, ey + 9.5, 4.6, 2.8)}${blush(75.5, ey + 9.5, 4.6, 2.8)}
       ${mouthCat(60, ey + 10, 4.4)}`)}
  ${spark(21, 34, 5, pal.light)}${spark(101, 28, 4, '#ffffff')}${spark(88, 56, 2.8, pal.light)}
  ${o.front ?? ''}`;
};

export const crystalStages = (pal: CrystalPal) => ({
  0: `${halo(60, 96, 24, pal.glow, 0.4)}${mound(60, 112, 18)}<polygon points="54,112 57,96 60,92 63,96 66,112" fill="${G(pal.a)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><polygon points="60,92 63,96 66,112 60,112" fill="${G(pal.b)}" opacity=".8"/><path d="M59 96 L59 108" stroke="#fff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>${spark(78, 82, 3.4, pal.light)}${spark(42, 88, 2.6, '#ffffff')}`,
  1: `${halo(60, 90, 34, pal.glow, 0.4)}${mound(60, 112, 23)}<polygon points="42,112 46,94 52,88 56,96 56,112" fill="${G(pal.b)}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/><polygon points="60,112 63,84 69,76 75,86 77,112" fill="${G(pal.a)}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/><polygon points="69,76 75,86 77,112 68,112" fill="${G(pal.aLt)}" opacity=".7"/><path d="M68 84 L69 104" stroke="#fff" stroke-width="1.8" opacity=".6" stroke-linecap="round"/>${spark(84, 70, 3.4, pal.light)}${spark(34, 80, 2.8, '#ffffff')}`,
  2: `${halo(60, 76, 46, pal.glow, 0.4)}${mound(60, 112, 29)}<polygon points="30,112 35,84 44,74 49,88 50,112" fill="${G(pal.b)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><polygon points="82,112 86,88 92,80 98,94 99,112" fill="${G(pal.c)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><polygon points="58,112 60,66 66,52 74,68 78,112" fill="${G(pal.a)}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/><polygon points="66,52 74,68 78,112 67,112" fill="${G(pal.aLt)}" opacity=".72"/><path d="M65 62 L68 104" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/>${spark(24, 56, 3.8, pal.light)}${spark(98, 48, 3.2, '#ffffff')}${spark(84, 70, 2.6, pal.light)}`,
}) as Record<Stage, string>;

/* -------------------------------- sunflower ------------------------------- */

export interface SunflowerOpts {
  petal: string; petalBack: string; disc: string; leafA: string; leafB: string; glow?: string;
  eye?: FacePal; back?: string; front?: string; face?: string; stemHi?: boolean; extraPetals?: number;
}

export const sunflowerArt = (o: SunflowerOpts) => {
  const f = o.eye ?? EYE_AMBER;
  const ring = (n: number) => Array.from({ length: n }, (_, i) => ((360 / n) * i).toFixed(2));
  const petalPath = (fill: string, sw: number) => `<path d="M60 30 C51.6 21 52 11 60 5 C68 11 68.4 21 60 30 Z" fill="${G(fill)}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M60 27 L60 10" stroke="#fffbe0" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>`;
  const nBack = 14 + (o.extraPetals ?? 0);
  const nFront = 14;
  return `${mound(60, 112, 26)}
  ${halo(60, 48, 56, o.glow ?? '#ffd24d', 0.3)}
  ${o.back ?? ''}
  <path d="M60 112 C57 100 62 88 60 72" stroke="${INK}" stroke-width="8.4" fill="none" stroke-linecap="round"/>
  <path d="M60 112 C57 100 62 88 60 72" stroke="#3f9a58" stroke-width="4.6" fill="none" stroke-linecap="round"/>
  <path d="M58 102 C56 94 57 86 59 78" stroke="#a8f0a8" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".65"/>
  ${leaf(57, 102, 32, 14, -64, G(o.leafA), { sw: 3.2 })}
  ${leaf(63, 100, 30, 13, 62, G(o.leafB), { sw: 3.2 })}
  ${leaf(60, 86, 22, 9, -50, G(o.leafB), { sw: 2.8 })}
  <g>${ring(nBack).map((a) => `<g transform="rotate(${a} 60 48)">${`<g transform="rotate(12.3 60 48)"><path d="M60 31 C51 21.5 51.6 11 60 4.5 C68.4 11 69 21.5 60 31 Z" fill="${G(o.petalBack)}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/></g>`}</g>`).join('')}</g>
  <g>${ring(nFront).map((a) => `<g transform="rotate(${a} 60 48)">${petalPath(o.petal, 2.6)}</g>`).join('')}</g>
  <circle cx="60" cy="48" r="21.5" fill="${G(o.disc)}" stroke="${INK}" stroke-width="3.8"/>
  <circle cx="60" cy="48" r="16.4" fill="none" stroke="#3d1f0c" stroke-width="1.8" opacity=".35" stroke-dasharray="1.5 4.6" stroke-linecap="round"/>
  <path d="M45 40 C47 33 52 29 58 28" stroke="#ffe3a8" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
  ${o.face ?? `${eye(51.5, 47.5, { rx: 6.2, ry: 7.8, ...f, lash: 2.6 })}${eye(68.5, 47.5, { rx: 6.2, ry: 7.8, ...f, lash: 2.6 })}
  ${blush(45.5, 55.5, 4.4, 2.6)}${blush(74.5, 55.5, 4.4, 2.6)}
  ${mouthOpen(60, 55, 4.8, 3.8)}`}
  ${o.front ?? ''}
  ${spark(14, 34, 4.2, '#fff3c4')}${spark(106, 30, 3.4, '#ffffff', 0.9)}${spark(102, 76, 2.8, '#fff3c4', 0.8)}`;
};

export const sunflowerStages = (leafA: string, leafB: string) => ({
  0: sproutStageLocal(leafA, leafB),
  1: `${mound(60, 112, 24)}<path d="M60 112 C57 102 61 92 60 80" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M60 112 C57 102 61 92 60 80" stroke="#3f9a58" stroke-width="4.4" stroke-linecap="round" fill="none"/>${leaf(59, 101, 30, 12.5, -62, G(leafA))}${leaf(61, 100, 28, 12, 58, G(leafB))}${leaf(61, 90, 23, 10, -42, G(leafB))}${leaf(61, 88, 21, 9.5, 40, G(leafA))}<ellipse cx="60" cy="74" rx="9" ry="11" fill="${G('g-bud-green')}" stroke="${INK}" stroke-width="3.2"/><path d="M52 74 Q60 66 68 74 M51 78 Q60 90 69 78" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M54 72 Q60 66 66 72" stroke="${G('g-bud-gold')}" stroke-width="5" fill="none" stroke-linecap="round"/>${spark(86, 62, 3.4, '#fff3c4')}`,
  2: `${mound(60, 112, 26)}<path d="M60 112 C57 102 62 90 60 72" stroke="${INK}" stroke-width="8.4" stroke-linecap="round" fill="none"/><path d="M60 112 C57 102 62 90 60 72" stroke="#3f9a58" stroke-width="4.6" stroke-linecap="round" fill="none"/>${leaf(58, 101, 31, 13.5, -64, G(leafA), { sw: 3.2 })}${leaf(62, 100, 29, 13, 62, G(leafB), { sw: 3.2 })}${leaf(60, 86, 22, 9.5, -50, G(leafB), { sw: 2.8 })}<g>${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a} 60 56)"><ellipse cx="60" cy="41" rx="7" ry="14" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.8"/></g>`).join('')}</g><circle cx="60" cy="56" r="15" fill="${G('g-leaf-lime')}" stroke="${INK}" stroke-width="3.4"/><path d="M52 56 Q56 62 60 56 Q64 62 68 56" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M47 51 Q60 38 73 51" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/><ellipse cx="52" cy="48" rx="3.6" ry="5.4" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.4"/><ellipse cx="68" cy="48" rx="3.6" ry="5.4" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.4"/><path d="M60 40 V30" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="28" r="5" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.6"/>${spark(90, 58, 3.6, '#fff3c4')}${spark(28, 74, 2.8, '#fff3c4')}`,
}) as Record<Stage, string>;

const sproutStageLocal = (leafA: string, leafB: string) => `${mound(60, 112, 19)}<path d="M60 112 C60 104 60 98 60 92" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 112 C60 104 60 98 60 92" stroke="#3f9a58" stroke-width="3.6" stroke-linecap="round" fill="none"/>${leaf(60, 97, 27, 11, -56, G(leafA))}${leaf(60, 96, 25, 10.5, 52, G(leafB))}${leaf(60, 94, 13, 5.5, -4, G('g-bud-green'), { sw: 2.4 })}${spark(86, 76, 3.4, '#fff3c4', 0.85)}`;

/* --------------------------------- rubber --------------------------------- */

export interface RubberOpts {
  body: string; leafA: string; leafB: string; eye: FacePal; glow?: string;
  back?: string; front?: string; leaves?: boolean; mouth?: string; coil?: boolean;
}

export const rubberArt = (o: RubberOpts) => `${mound(60, 112, 31)}
  ${halo(60, 66, 52, o.glow ?? '#5ce6c4', 0.28)}
  ${o.back ?? ''}
  ${o.coil === false ? '' : `<ellipse cx="60" cy="108" rx="21" ry="6.4" fill="none" stroke="${INK}" stroke-width="8"/>
  <ellipse cx="60" cy="108" rx="21" ry="6.4" fill="none" stroke="#2bb99e" stroke-width="4"/>
  <ellipse cx="60" cy="101" rx="15" ry="5" fill="none" stroke="${INK}" stroke-width="7.4"/>
  <ellipse cx="60" cy="101" rx="15" ry="5" fill="none" stroke="#63e6c4" stroke-width="3.6"/>`}
  ${leaf(31, 82, 23, 10, -104, G(o.leafA), { sw: 3.2 })}
  ${leaf(89, 82, 23, 10, 102, G(o.leafB), { sw: 3.2 })}
  <path d="M60 40 C80 40 91 56 90 74 C89 92 78 102 60 102 C42 102 31 92 30 74 C29 56 40 40 60 40 Z" fill="${G(o.body)}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M80 48 C88 58 90 74 86 86 C84 94 78 100 70 103 C82 96 86 84 85 70 C84 60 82 52 80 48 Z" fill="#0c5a54" opacity=".4"/>
  <path d="M86 70 C85 86 76 98 64 102" stroke="${COOL}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".45"/>
  <ellipse cx="44" cy="55" rx="8" ry="12" fill="#fff" opacity=".42" transform="rotate(28 44 55)"/>
  <circle cx="38.5" cy="51" r="3" fill="#fff" opacity=".85"/>
  <path d="M42 93 C50 100 72 100 82 91" stroke="#e6fff6" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".5"/>
  ${o.leaves === false ? '' : `${leaf(57, 43, 32, 12.5, -38, G(o.leafA))}
  ${leaf(63, 43, 34, 12.5, 36, G(o.leafB))}
  <path d="M61 44 C60 36 66 30 72 34 C76 37 73 43 68 41" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M61 44 C60 36 66 30 72 34 C76 37 73 43 68 41" stroke="#63e6c4" stroke-width="3" fill="none" stroke-linecap="round"/>`}
  ${eye(49, 71, { rx: 8, ry: 9.8, ...o.eye, lash: 3 })}
  ${eye(71, 71, { rx: 8, ry: 9.8, ...o.eye, lash: 3 })}
  ${blush(40, 82, 6, 3.4)}${blush(80, 82, 6, 3.4)}
  ${o.mouth ?? mouthOpen(60, 82, 7.4, 5.8)}
  ${spark(15, 56, 3.8, '#d5fff2')}${spark(105, 50, 3.2, '#ffffff')}
  ${o.front ?? ''}`;

export const rubberStages = (body: string, leafA: string, leafB: string) => ({
  0: `${mound(60, 112, 19)}<path d="M60 112 C60 104 60 98 60 92" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 112 C60 104 60 98 60 92" stroke="#2bb99e" stroke-width="3.6" stroke-linecap="round" fill="none"/>${leaf(60, 97, 28, 12, -58, G(leafA))}${leaf(60, 96, 26, 11.5, 54, G(leafB))}${spark(86, 76, 3.4, '#d5fff2', 0.85)}`,
  1: `${mound(60, 112, 23)}<ellipse cx="60" cy="106" rx="12" ry="4" fill="none" stroke="${INK}" stroke-width="6.4"/><ellipse cx="60" cy="106" rx="12" ry="4" fill="none" stroke="#2bb99e" stroke-width="3.2"/><ellipse cx="60" cy="96" rx="14" ry="13" fill="${G(body)}" stroke="${INK}" stroke-width="3.4"${''}/><ellipse cx="55" cy="92" rx="4" ry="2.6" fill="#fff" opacity=".5" transform="rotate(28 55 92)"/>${leaf(55, 86, 22, 9.5, -40, G(leafA), { sw: 3 })}${leaf(65, 86, 22, 9.5, 38, G(leafB), { sw: 3 })}<path d="M47 97 Q51 101 55 97 Q59 101 63 97" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${spark(86, 74, 3.4, '#d5fff2')}`,
  2: `${mound(60, 112, 27)}<ellipse cx="60" cy="108" rx="19" ry="6" fill="none" stroke="${INK}" stroke-width="7.6"/><ellipse cx="60" cy="108" rx="19" ry="6" fill="none" stroke="#2bb99e" stroke-width="3.8"/><ellipse cx="60" cy="100" rx="14" ry="5" fill="none" stroke="${INK}" stroke-width="7"/><ellipse cx="60" cy="100" rx="14" ry="5" fill="none" stroke="#63e6c4" stroke-width="3.4"/><path d="M60 56 C76 56 84 68 83 82 C82 94 74 100 60 100 C46 100 38 94 37 82 C36 68 44 56 60 56 Z" fill="${G(body)}" stroke="${INK}" stroke-width="3.6"/>${leaf(52, 60, 25, 10.5, -46, G(leafA), { sw: 3 })}${leaf(68, 60, 25, 10.5, 44, G(leafB), { sw: 3 })}<ellipse cx="50" cy="70" rx="5.4" ry="8" fill="#fff" opacity=".45" transform="rotate(28 50 70)"/><path d="M47 82 Q52 86 57 82 M63 82 Q68 86 73 82" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="88" rx="4.4" ry="2.4" fill="#ff7d95" opacity=".5"/><ellipse cx="75" cy="88" rx="4.4" ry="2.4" fill="#ff7d95" opacity=".5"/><path d="M57 90 Q60 92.4 63 90" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${spark(90, 68, 3.6, '#d5fff2')}`,
}) as Record<Stage, string>;

export { EYE_TEAL, EYE_VIOLET, EYE_AMBER, EYE_EMERALD, eyeHappy, mouthCat, mouthSmile };
