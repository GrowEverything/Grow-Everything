/* Grow Everything — Art v2 ("Ink & Glow") crop kit: palettes, stage helpers, shared parts. */
import { INK, halo, spark, mound, leaf, eye, eyeHappy, blush, mouthCat, mouthSmile, mouthOpen } from './core';

export type Stage = 0 | 1 | 2 | 3;

/** gradient reference into the shared global `ge2-*` defs */
export const G = (name: string) => `url(#ge2-${name})`;

export interface FacePal { hi: string; mid: string; lo: string; }

export const EYE_TEAL: FacePal = { hi: '#d8fff2', mid: '#2ad0bb', lo: '#0b6f92' };
export const EYE_EMERALD: FacePal = { hi: '#dcffd8', mid: '#4fd47a', lo: '#147a58' };
export const EYE_AMBER: FacePal = { hi: '#fff3b0', mid: '#ffb02e', lo: '#9a4a10' };
export const EYE_VIOLET: FacePal = { hi: '#f0e4ff', mid: '#a98bff', lo: '#4f36b8' };
export const EYE_SKY: FacePal = { hi: '#e4fbff', mid: '#6fd8ff', lo: '#2a6fd0' };
export const EYE_ROSE: FacePal = { hi: '#ffe0ec', mid: '#ff7fa2', lo: '#b02a5c' };
export const EYE_GOLD: FacePal = { hi: '#fffbe0', mid: '#ffd84d', lo: '#c27a14' };

/* ------------------------------ growth stages ------------------------------ */

export interface GrowPal { a: string; b: string; bud: string; stem?: string; hi?: string; }

/** stage 0 — tiny two-leaf sprout popping out of the soil */
export const sproutStage = (p: GrowPal) => `${mound(60, 112, 19)}
  ${halo(60, 94, 24, '#ffe6a0', 0.14)}
  <path d="M60 112 C60 104 60 98 60 92" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C60 104 60 98 60 92" stroke="${p.stem ?? '#3f9a58'}" stroke-width="3.6" stroke-linecap="round" fill="none"/>
  ${leaf(60, 97, 27, 11, -56, G(p.a))}
  ${leaf(60, 96, 25, 10.5, 52, G(p.b))}
  ${leaf(60, 94, 13, 5.5, -4, G(p.bud), { sw: 2.4 })}
  ${spark(86, 76, 3.4, '#fff3c4', 0.85)}${spark(33, 86, 2.6, '#fff3c4', 0.7)}`;

/** stage 1 — young plant with four leaves */
export const youngStage = (p: GrowPal) => `${mound(60, 112, 24)}
  <path d="M60 112 C58 100 62 88 61 76" stroke="${INK}" stroke-width="7.6" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C58 100 62 88 61 76" stroke="${p.stem ?? '#3f9a58'}" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M58 101 C56 96 55 91 55 86" stroke="${p.hi ?? '#a8f0a8'}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
  ${leaf(59, 100, 30, 12.5, -62, G(p.a))}
  ${leaf(61, 99, 28, 12, 58, G(p.b))}
  ${leaf(61, 88, 24, 10, -42, G(p.b))}
  ${leaf(61, 86, 22, 9.5, 40, G(p.a))}
  ${leaf(61, 78, 15, 6.5, 2, G(p.bud), { sw: 2.4 })}
  ${spark(90, 66, 3.6, '#fff3c4', 0.9)}${spark(28, 84, 2.8, '#fff3c4', 0.7)}`;

export interface BudOpts { rx?: number; ry?: number; cy?: number; cx?: number; extra?: string; }

/** stage 2 — tall stem with a sleepy glowing bud ready to bloom */
export const budStage = (p: GrowPal, o: BudOpts = {}) => {
  const rx = o.rx ?? 10.5;
  const ry = o.ry ?? 13;
  const cx = o.cx ?? 62;
  const cy = o.cy ?? 54;
  const top = cy - ry;
  const bot = cy + ry;
  return `${mound(60, 112, 28)}
  ${halo(cx, cy, 30, '#ffe6a0', 0.16)}
  <path d="M60 112 C57 100 63 86 62 72" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M60 112 C57 100 63 86 62 72" stroke="${p.stem ?? '#3f9a58'}" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  <path d="M58 102 C56 96 56 90 57 84" stroke="${p.hi ?? '#a8f0a8'}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>
  ${leaf(58, 101, 32, 13.5, -64, G(p.a))}
  ${leaf(62, 100, 30, 12.5, 60, G(p.b))}
  ${leaf(61, 86, 25, 10.5, -48, G(p.b))}
  ${leaf(62, 84, 23, 10, 46, G(p.a))}
  <path d="M${cx} ${cy} C${cx + rx * 1.02} ${cy - ry * 0.5} ${cx + rx} ${cy + ry * 0.42} ${cx} ${bot} C${cx - rx} ${cy + ry * 0.42} ${cx - rx * 1.02} ${cy - ry * 0.5} ${cx} ${cy} Z" fill="${G(p.bud)}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M${cx - rx * 0.52} ${cy - ry * 0.28} C${cx - rx * 0.82} ${cy} ${cx - rx * 0.74} ${cy + ry * 0.36} ${cx - rx * 0.34} ${cy + ry * 0.68}" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".6"/>
  <circle cx="${cx + rx * 0.42}" cy="${cy + ry * 0.28}" r="${(rx * 0.14).toFixed(1)}" fill="#ffffff" opacity=".5"/>
  ${leaf(cx, bot - 2, 17, 7, -54, G(p.b), { sw: 2.8 })}
  ${leaf(cx, bot - 2, 17, 7, 52, G(p.a), { sw: 2.8 })}
  ${leaf(cx, bot, 14, 6, 4, G(p.b), { sw: 2.6 })}
  <g opacity=".9">
    <path d="M${cx - 5.2} ${cy + 0.5} Q${cx - 2.6} ${cy + 3.4} ${cx} ${cy + 0.5} Q${cx + 2.6} ${cy + 3.4} ${cx + 5.2} ${cy + 0.5}" stroke="${INK}" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${cx - 1.6} ${cy + 5.6} Q${cx} ${cy + 7.2} ${cx + 1.6} ${cy + 5.6}" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="${cx - 8.4}" cy="${cy + 5.2}" rx="3" ry="1.8" fill="#ff7d95" opacity=".55"/>
    <ellipse cx="${cx + 8.4}" cy="${cy + 5.2}" rx="3" ry="1.8" fill="#ff7d95" opacity=".55"/>
  </g>
  ${o.extra ?? ''}
  ${spark(92, 62, 3.8, '#fff3c4', 0.9)}${spark(26, 58, 2.8, '#fff3c4', 0.75)}`;
};

/** tiny closed-eye expression used on buds */
export const closedEyes = (cx: number, cy: number, gap = 5.2) =>
  `<path d="M${cx - gap - 2.4} ${cy} Q${cx - gap + 0.2} ${cy + 3.2} ${cx - gap + 2.4} ${cy} Q${cx - gap + 0.2} ${cy + 3.2} ${cx - gap - 2.4} ${cy}" stroke="${INK}" stroke-width="2.1" fill="none" stroke-linecap="round"/>`;

/* ------------------------------ shared parts ------------------------------ */

/** five-point leafy calyx sitting on top of a fruit */
export const calyx = (leafA: string, leafB: string, cx = 60, cy = 46, size = 1) =>
  `${[-66, -32, 2, 34, 68].map((a, i) => leaf(cx, cy + 2, (i % 2 ? 21 : 24) * size, 8.6 * size, a, G(i % 2 ? leafB : leafA), { sw: 2.7 })).join('')}
  <path d="M${cx} ${cy + 2} C${cx - 1} ${cy - 7} ${cx + 4} ${cy - 11} ${cx + 7} ${cy - 16}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M${cx} ${cy + 2} C${cx - 1} ${cy - 7} ${cx + 4} ${cy - 11} ${cx + 7} ${cy - 16}" stroke="#4aa85c" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;

/** ring of pointed petals around (60, cy) */
export const petalsRing = (n: number, r0: number, len: number, wid: number, fill: string, sw: number, cy = 48, offsetDeg = 0) =>
  `<g transform="rotate(${offsetDeg} 60 ${cy})">` +
  Array.from({ length: n }, (_, i) => {
    const a = ((360 / n) * i).toFixed(2);
    const r = r0;
    const t = cy - r0;
    return `<g transform="rotate(${a} 60 ${cy})">` +
      `<path d="M60 ${t} C${(60 - wid).toFixed(1)} ${(t - len * 0.34).toFixed(1)} ${(60 - wid * 0.82).toFixed(1)} ${(t - len * 0.8).toFixed(1)} 60 ${(t - len).toFixed(1)} C${(60 + wid * 0.82).toFixed(1)} ${(t - len * 0.8).toFixed(1)} ${(60 + wid).toFixed(1)} ${(t - len * 0.34).toFixed(1)} 60 ${t} Z" fill="${G(fill)}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<path d="M60 ${(t - 3).toFixed(1)} L60 ${(t - len * 0.74).toFixed(1)}" stroke="#fffbe0" stroke-opacity=".6" stroke-width="1.7" stroke-linecap="round"/>` +
      `</g>`;
  }).join('') + `</g>`;

/** floating glowing spores */
export const spores = (col: string, pts: [number, number, number][]) =>
  pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${(r * 2.6).toFixed(1)}" fill="${col}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity=".9"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${(r * 0.4).toFixed(1)}" fill="#ffffff" opacity=".85"/>`).join('');

/** tiny gold star */
export const tinyStar = (x: number, y: number, r: number, fill = '#ffe27a', op = 1) => {
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const rr = i % 2 === 0 ? r : r * 0.36;
    const a = (Math.PI / 4) * i - Math.PI / 2;
    pts.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" opacity="${op}"/>`;
};

/** small satin bow */
export const bow = (cx: number, cy: number, s: number, fill: string, dark: string) => `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M-2 0 C-10 -9 -19 -8 -18 -1 C-19 6 -10 8 -2 2 Z" fill="${G(fill)}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M2 0 C10 -9 19 -8 18 -1 C19 6 10 8 2 2 Z" fill="${G(fill)}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-3 2 L-9 13 L-3 11 L-1 14 L1 3 Z" fill="${dark}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M3 2 L9 13 L3 11 L1 14 L-1 3 Z" fill="${dark}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="0" cy="1" r="4.6" fill="${G(fill)}" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="-1.4" cy="-0.6" r="1.2" fill="#fff" opacity=".7"/>
  </g>`;

export { eye, eyeHappy, blush, mouthCat, mouthSmile, mouthOpen };
