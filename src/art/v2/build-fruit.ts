/* Grow Everything — Art v2 builders: carrot, tomato, strawberry, pumpkin families. */
import { INK, COOL, halo, spark, mound, leaf, dew, eye, eyeSharp, blush, mouthOpen, mouthCat, mouthSmile } from './core';
import { G, FacePal, calyx, type Stage } from './crops-kit';

/* --------------------------------- carrot --------------------------------- */

export interface CarrotOpts {
  body: string; leafA: string; leafB: string; eye: FacePal; glow?: string;
  back?: string; front?: string; leaves?: boolean; mouth?: string; sparkles?: boolean;
}

export const carrotArt = (o: CarrotOpts) => `${mound(60, 112, 30)}
  ${o.glow ? halo(60, 66, 58, o.glow, 0.28) : ''}
  ${o.back ?? ''}
  ${o.leaves === false ? '' : `${leaf(56, 50, 36, 12, -36, G(o.leafA))}
  ${leaf(62, 48, 41, 12.5, -6, G(o.leafB))}
  ${leaf(67, 50, 34, 11.5, 32, G(o.leafA))}`}
  <g transform="rotate(2 60 90)">
    <path d="M36 62 C34 46 46 40 60 40 C74 40 86 46 84 62 C82 80 72 100 63 114 C61 117 58 117 56 113 C46 98 38 80 36 62 Z" fill="${G(o.body)}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M75 48 C83 56 84 68 81 80 C78 94 70 104 64 112 C72 100 77 82 76 64 Z" fill="#7a3510" opacity=".3"/>
    <path d="M45 55 C43 68 47 84 55 99" stroke="#fff6dc" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/>
    <path d="M79 68 C77 82 71 96 64 106" stroke="${COOL}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>
    <path d="M44 72 Q50 75 54 74 M77 78 Q71 80 67 79 M49 88 Q55 90 58 89 M71 94 Q65 96 62 95" stroke="#b85417" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M38 80 C28 79 23 71 25 64 C32 66 38 72 40 78 Z" fill="${G(o.body)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M83 80 C93 79 98 71 96 64 C89 66 83 72 81 78 Z" fill="${G(o.body)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${eye(51, 67, { rx: 7.6, ry: 9.4, ...o.eye, lash: 2.9 })}
    ${eye(71, 67, { rx: 7.6, ry: 9.4, ...o.eye, lash: 2.9 })}
    ${blush(42.5, 80, 5.6, 3.2)}${blush(79.5, 80, 5.6, 3.2)}
    ${o.mouth ?? mouthCat(61, 79, 5.6)}
  </g>
  ${o.leaves === false ? '' : leaf(61, 49, 17, 7, 8, G(o.leafB), { sw: 2.6 })}
  ${dew(80, 96, 0.7)}
  ${o.sparkles === false ? '' : `${spark(22, 44, 4.2, '#fff3c4')}${spark(98, 34, 3.4, '#ffffff', 0.9)}`}
  ${o.front ?? ''}`;

/* --------------------------------- tomato --------------------------------- */

export interface TomatoOpts {
  body: string; leafA: string; leafB: string; eye: FacePal; glow?: string;
  back?: string; front?: string; calyx?: string; mouth?: string; sharp?: boolean; hideLeaves?: boolean;
}

export const tomatoArt = (o: TomatoOpts) => `${mound(60, 112, 35)}
  ${o.glow ? halo(60, 72, 58, o.glow, 0.24) : ''}
  ${o.back ?? ''}
  <path d="M58 112 C54 98 56 82 58 66" stroke="${INK}" stroke-width="7.6" fill="none" stroke-linecap="round"/>
  <path d="M58 112 C54 98 56 82 58 66" stroke="#3f9a58" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${o.hideLeaves ? '' : `${leaf(48, 92, 30, 13, -66, G(o.leafA))}
  ${leaf(86, 94, 28, 12.5, 62, G(o.leafB))}
  ${leaf(38, 102, 22, 9.5, -74, G(o.leafB))}
  ${leaf(92, 103, 21, 9, 72, G(o.leafA))}`}
  <circle cx="93" cy="87" r="13.5" fill="${G(o.body)}" stroke="${INK}" stroke-width="3.4"/>
  <ellipse cx="88" cy="81" rx="3.4" ry="2.2" fill="#fff" opacity=".6" transform="rotate(-30 88 81)"/>
  ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="93" cy="74.5" rx="3.4" ry="6.4" fill="${G(o.leafA)}" stroke="${INK}" stroke-width="2" transform="rotate(${a} 93 76)"/>`).join('')}
  <path d="M60 43 C82 41 99 56 97 77 C95 97 79 109 60 109 C41 109 25 97 23 77 C21 56 38 41 60 43 Z" fill="${G(o.body)}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M85 53 C98 63 101 84 89 98 C93 84 93 66 84 55 Z" fill="#7c1028" opacity=".5"/>
  <path d="M100 79 C98 92 90 101 80 106" stroke="${COOL}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".4"/>
  <path d="M44 51 C38 62 36 76 38 88" stroke="#ff9aa0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".35"/>
  <ellipse cx="42" cy="64" rx="9" ry="14" fill="#ffffff" opacity=".34" transform="rotate(26 42 64)"/>
  <ellipse cx="37.5" cy="58" rx="3" ry="5" fill="#ffffff" opacity=".7" transform="rotate(26 37.5 58)"/>
  ${o.calyx ?? calyx(o.leafA, o.leafB, 60, 46)}
  ${o.sharp
    ? `${eyeSharp(48, 72, 1, { rx: 8, ry: 9.8, ...o.eye, lash: 3 })}${eyeSharp(72, 72, -1, { rx: 8, ry: 9.8, ...o.eye, lash: 3 })}`
    : `${eye(48, 72, { rx: 8.4, ry: 10.2, ...o.eye, lash: 3 })}${eye(72, 72, { rx: 8.4, ry: 10.2, ...o.eye, lash: 3 })}`}
  ${blush(38, 84, 6.4, 3.6)}${blush(82, 84, 6.4, 3.6)}
  ${o.mouth ?? mouthOpen(60, 84, 7, 5.4)}
  ${dew(85, 74, 0.8)}
  ${spark(15, 44, 4.2, '#fff3c4')}${spark(105, 48, 3.2, '#ffffff', 0.9)}
  ${o.front ?? ''}`;

/* ------------------------------- strawberry -------------------------------- */

export interface StrawberryOpts {
  body: string; leafA: string; leafB: string; eye: FacePal; glow?: string;
  back?: string; front?: string; crown?: string; happy?: boolean; mouth?: string;
}

export const strawberryArt = (o: StrawberryOpts) => `${mound(60, 112, 30)}
  ${o.glow ? halo(60, 70, 54, o.glow, 0.28) : ''}
  ${o.back ?? ''}
  ${leaf(36, 58, 28, 11.5, -66, G(o.leafA))}
  ${leaf(84, 58, 28, 11.5, 64, G(o.leafB))}
  <path d="M32 63 C30 47 44 41 60 45 C76 41 90 47 88 63 C86 85 70 105 63 114 C61 117 58 117 56 114 C48 103 34 85 32 63 Z" fill="${G(o.body)}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M80 52 C88 64 84 84 68 104 C76 90 80 72 77 58 Z" fill="#7c0f30" opacity=".42"/>
  <path d="M86 66 C84 84 72 102 62 112" stroke="${COOL}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".4"/>
  <path d="M42 60 C39 72 44 88 52 99" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
  <ellipse cx="42" cy="57" rx="5.4" ry="3.2" fill="#fff" opacity=".72" transform="rotate(-26 42 57)"/>
  ${([[36, 74, -24], [84, 74, 22], [38, 89, -14], [82, 89, 14], [47, 102, -10], [73, 102, 10], [60, 108, 0]] as [number, number, number][]).map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="1.5" ry="2.5" fill="#ffe08a" stroke="#9a6a14" stroke-width=".7" transform="rotate(${r} ${x} ${y})"/>`).join('')}
  ${o.crown ?? `${leaf(60, 51, 24, 9.5, -64, G(o.leafA), { sw: 2.8 })}${leaf(60, 51, 24, 9.5, 62, G(o.leafB), { sw: 2.8 })}${leaf(60, 50, 21, 8.5, -30, G(o.leafB), { sw: 2.8 })}${leaf(60, 50, 21, 8.5, 28, G(o.leafA), { sw: 2.8 })}${leaf(60, 50, 19, 8, 0, G(o.leafA), { sw: 2.8 })}`}
  ${o.happy
    ? `<path d="M40 76 Q44.5 70 49 76" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M71 76 Q75.5 70 80 76" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M41 75 L38 72 M79 75 L82 72" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
    : `${eye(49, 75, { rx: 8, ry: 9.8, ...o.eye, lash: 3 })}${eye(71, 75, { rx: 8, ry: 9.8, ...o.eye, lash: 3 })}`}
  ${blush(40, 86, 6.2, 3.6)}${blush(80, 86, 6.2, 3.6)}
  ${o.mouth ?? mouthOpen(60, 86, 6.4, 5)}
  ${dew(86, 64, 0.7)}
  ${spark(15, 46, 4.2, '#fff3c4')}${spark(105, 50, 3.2, '#ffffff', 0.9)}
  ${o.front ?? ''}`;

/* --------------------------------- pumpkin -------------------------------- */

export interface PumpkinOpts {
  body: string; side: string; leafA: string; leafB: string; stem?: string; stemColor?: string;
  eye?: FacePal; glow?: string; back?: string; front?: string; face?: string;
  stemTop?: string; sharp?: boolean; noVine?: boolean; sparkles?: boolean;
}

export const pumpkinArt = (o: PumpkinOpts) => `${mound(60, 112, 42)}
  ${o.glow ? halo(60, 82, 60, o.glow, 0.26) : ''}
  ${o.back ?? ''}
  ${o.noVine ? '' : `<path d="M88 62 C96 52 108 58 104 68 C101 74 94 72 96 65" stroke="${INK}" stroke-width="5.4" fill="none" stroke-linecap="round"/>
  <path d="M88 62 C96 52 108 58 104 68 C101 74 94 72 96 65" stroke="${o.stemColor ?? '#58b06a'}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`}
  ${leaf(24, 102, 32, 13.5, -74, G(o.leafA))}
  ${leaf(96, 102, 32, 13.5, 72, G(o.leafB))}
  <ellipse cx="34" cy="84" rx="22" ry="27" fill="${G(o.side)}" stroke="${INK}" stroke-width="3.8"/>
  <ellipse cx="86" cy="84" rx="22" ry="27" fill="${G(o.side)}" stroke="${INK}" stroke-width="3.8"/>
  <ellipse cx="34" cy="84" rx="21.4" ry="26.4" fill="${G(o.body)}" opacity=".4"/>
  <ellipse cx="86" cy="84" rx="21.4" ry="26.4" fill="${G(o.body)}" opacity=".4"/>
  <ellipse cx="34" cy="88" rx="12" ry="17" fill="#4a1c08" opacity=".18"/>
  <ellipse cx="86" cy="88" rx="12" ry="17" fill="#4a1c08" opacity=".22"/>
  <ellipse cx="60" cy="84" rx="28.5" ry="28" fill="${G(o.body)}" stroke="${INK}" stroke-width="3.8"/>
  <path d="M46 63 C40 75 40 95 47 107" stroke="#8f3a10" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>
  <path d="M74 63 C80 75 80 95 73 107" stroke="#8f3a10" stroke-width="2.4" fill="none" opacity=".42" stroke-linecap="round"/>
  <path d="M60 58 C56 74 56 96 60 110" stroke="#fff1c4" stroke-width="2" fill="none" opacity=".26" stroke-linecap="round"/>
  <ellipse cx="32" cy="70" rx="5" ry="9.5" fill="#fff" opacity=".38" transform="rotate(18 32 70)"/>
  <ellipse cx="51" cy="64" rx="4.6" ry="8" fill="#fff" opacity=".4" transform="rotate(16 51 64)"/>
  ${o.sparkles === false ? '' : `<path d="M72 54 L76 58 M82 64 L85 69" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>`}
  <path d="M53 57 C51 49 56 43 62 41 L69 43 C64 49 64 53 67 58 C62 62 58 62 53 57 Z" fill="${G(o.stem ?? 'g-leaf')}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  ${o.stemTop ?? ''}
  ${o.face ?? `${o.sharp
    ? `${eyeSharp(50, 83, 1, { rx: 7, ry: 8.6, ...(o.eye ?? { hi: '#d8fff2', mid: '#2ad0bb', lo: '#0b6f92' }) })}${eyeSharp(70, 83, -1, { rx: 7, ry: 8.6, ...(o.eye ?? { hi: '#d8fff2', mid: '#2ad0bb', lo: '#0b6f92' }) })}`
    : `${eye(50, 83, { rx: 7.4, ry: 9.2, ...(o.eye ?? { hi: '#d8fff2', mid: '#2ad0bb', lo: '#0b6f92' }), lash: 2.8 })}${eye(70, 83, { rx: 7.4, ry: 9.2, ...(o.eye ?? { hi: '#d8fff2', mid: '#2ad0bb', lo: '#0b6f92' }), lash: 2.8 })}`}
    ${blush(41, 93, 5.6, 3.2)}${blush(79, 93, 5.6, 3.2)}
    ${mouthOpen(60, 92, 6.6, 5.2)}`}
  ${o.front ?? ''}
  ${o.sparkles === false ? '' : `${spark(14, 50, 4.2, '#fff3c4')}${spark(106, 54, 3.2, '#ffffff', 0.9)}`}`;

/* ---------------------------- pumpkin growth ------------------------------ */

export const pumpkinFlowerBud = (leafA: string, leafB: string) => `${mound(60, 112, 32)}
  <path d="M60 112 C56 102 62 92 60 80" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C56 102 62 92 60 80" stroke="#4f9a54" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  <path d="M88 94 C100 88 104 74 96 68" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M88 94 C100 88 104 74 96 68" stroke="#58b06a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${leaf(44, 100, 32, 14, -66, G(leafA))}
  ${leaf(76, 100, 30, 13, 62, G(leafB))}
  ${leaf(58, 88, 22, 9.5, -42, G(leafB))}
  <circle cx="60" cy="74" r="13" fill="${G('g-leaf-lime')}" stroke="${INK}" stroke-width="3.2"/>
  ${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="60" cy="58" rx="5.6" ry="12" fill="${G('g-leaf-gold')}" stroke="${INK}" stroke-width="2.6" transform="rotate(${a} 60 68)"/>`).join('')}
  <circle cx="60" cy="68" r="7.5" fill="${G('g-bud-gold')}" stroke="${INK}" stroke-width="2.6"/>
  <circle cx="58" cy="66" r="2" fill="#fff" opacity=".8"/>
  ${spark(88, 52, 3.6, '#fff3c4')}`;

export const pumpkinStages = (leafA: string, leafB: string) => ({
  0: `${mound(60, 112, 19)}<path d="M60 112 C60 104 60 98 60 92" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 112 C60 104 60 98 60 92" stroke="#4f9a54" stroke-width="3.6" stroke-linecap="round" fill="none"/>${leaf(60, 97, 28, 12, -58, G(leafA))}${leaf(60, 96, 26, 11.5, 54, G(leafB))}${leaf(60, 94, 13, 5.5, -4, G('g-bud-green'), { sw: 2.4 })}${spark(86, 76, 3.4, '#fff3c4', 0.85)}`,
  1: `${mound(60, 112, 26)}<path d="M60 112 C57 100 63 88 61 76" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M60 112 C57 100 63 88 61 76" stroke="#4f9a54" stroke-width="4.4" stroke-linecap="round" fill="none"/>${leaf(57, 100, 34, 15, -66, G(leafA))}${leaf(63, 99, 32, 14.5, 62, G(leafB))}${leaf(61, 88, 26, 11, -46, G(leafB))}${leaf(62, 86, 24, 10.5, 44, G(leafA))}${leaf(61, 78, 16, 7, 2, G('g-bud-gold'), { sw: 2.4 })}`,
  2: pumpkinFlowerBud(leafA, leafB),
}) as Record<Stage, string>;
