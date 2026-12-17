/* Grow Everything — Art v2 ("Ink & Glow") shared SVG helpers.
   All drawings are original vector illustrations in a 120x120 crop space. */

export const INK = '#1b1435';
export const INK_SOFT = '#2f2352';
export const WARM = '#ffcf7a';
export const COOL = '#a9e8ff';

export type Stop = [number | string, string, (number | string)?];

/** linear gradient def (objectBoundingBox coords 0..1) */
export const lin = (id: string, x1: number, y1: number, x2: number, y2: number, stops: Stop[]): string =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] !== undefined ? ` stop-opacity="${s[2]}"` : ''}/>`)
    .join('')}</linearGradient>`;

/** radial gradient def (objectBoundingBox coords 0..1) */
export const rad = (id: string, cx: number, cy: number, r: number, stops: Stop[], fx?: number, fy?: number): string =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx !== undefined ? ` fx="${fx}" fy="${fy}"` : ''}>${stops
    .map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] !== undefined ? ` stop-opacity="${s[2]}"` : ''}/>`)
    .join('')}</radialGradient>`;

export const defs = (...items: string[]): string => `<defs>${items.join('')}</defs>`;

/** soft multi-ring halo (no filters, cheap to repeat) */
export const halo = (cx: number, cy: number, r: number, color: string, op = 0.22): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${(op * 0.26).toFixed(3)}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${(r * 0.68).toFixed(1)}" fill="${color}" opacity="${(op * 0.44).toFixed(3)}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="${color}" opacity="${(op * 0.8).toFixed(3)}"/>`;

/** four point glint */
export const spark = (x: number, y: number, s: number, fill = '#fff7cf', op = 1): string =>
  `<path d="M${x} ${y - s} Q${x + s * 0.17} ${y - s * 0.17} ${x + s} ${y} Q${x + s * 0.17} ${y + s * 0.17} ${x} ${y + s} Q${x - s * 0.17} ${y + s * 0.17} ${x - s} ${y} Q${x - s * 0.17} ${y - s * 0.17} ${x} ${y - s}Z" fill="${fill}" opacity="${op}"/>`;

export const dot = (x: number, y: number, r: number, fill: string, op = 1): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}"/>`;

/** six point tiny star */
export const star6 = (x: number, y: number, r: number, fill = '#fff1b8', op = 1): string => {
  const pts: string[] = [];
  for (let i = 0; i < 12; i++) {
    const rr = i % 2 === 0 ? r : r * 0.42;
    const a = (Math.PI / 6) * i - Math.PI / 2;
    pts.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" opacity="${op}"/>`;
};

/** two-tone soil mound with warm speckles */
export const mound = (cx = 60, y = 111, rx = 31, top = '#4c3a6b'): string =>
  `<ellipse cx="${cx}" cy="${y + 3}" rx="${(rx + 8).toFixed(1)}" ry="${(rx * 0.22).toFixed(1)}" fill="#080a24" opacity=".42"/>` +
  `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${(rx * 0.245).toFixed(1)}" fill="#2a1f46" stroke="${INK}" stroke-width="2.8"/>` +
  `<path d="M${(cx - rx * 0.68).toFixed(1)} ${(y - 1.6).toFixed(1)} Q${cx} ${(y - rx * 0.34).toFixed(1)} ${(cx + rx * 0.68).toFixed(1)} ${(y - 1.6).toFixed(1)}" stroke="${top}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>` +
  `<circle cx="${(cx - rx * 0.42).toFixed(1)}" cy="${(y + 1).toFixed(1)}" r="1.3" fill="${top}" opacity=".8"/>` +
  `<circle cx="${(cx + rx * 0.3).toFixed(1)}" cy="${(y + 2.2).toFixed(1)}" r="1.1" fill="${top}" opacity=".7"/>` +
  `<circle cx="${(cx + rx * 0.52).toFixed(1)}" cy="${(y - 0.4).toFixed(1)}" r="1" fill="${WARM}" opacity=".55"/>`;

/** little ink grass tuft */
export const grass = (x: number, y: number, s = 1, color = '#3aa982', flip = 1, bladed = '#67d9a0'): string =>
  `<g transform="translate(${x} ${y}) scale(${(s * flip).toFixed(2)} ${s.toFixed(2)})">` +
  `<path d="M0 0 C-1 -5 -4 -9 -8 -11 C-4 -10 -1 -7 0 -3 C0 -8 1.5 -13 2.5 -17 C4 -11 4.5 -5 3 0Z" fill="${color}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` +
  `<path d="M1 -4 C4 -8 7 -10 11 -10 C8 -7 5 -5 2 -2Z" fill="${bladed}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
  `</g>`;

export interface LeafOpts {
  stroke?: string;
  sw?: number;
  vein?: string;
  hi?: string;
  veins?: boolean;
}

/** pointed, inked, glossy leaf. Grows upward from (x,y) and is rotated by `rot` degrees around its base. */
export const leaf = (x: number, y: number, len: number, wid: number, rot: number, fill: string, o: LeafOpts = {}): string => {
  const sw = o.sw ?? 3;
  const vein = o.vein ?? '#f2ffd8';
  const mid = `M0 ${(-len * 0.1).toFixed(1)} Q${(-wid * 0.08).toFixed(1)} ${(-len * 0.5).toFixed(1)} 0 ${(-len * 0.9).toFixed(1)}`;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<path d="M0 0 C${(-wid).toFixed(1)} ${(-len * 0.3).toFixed(1)} ${(-wid * 0.82).toFixed(1)} ${(-len * 0.76).toFixed(1)} 0 ${(-len).toFixed(1)} C${(wid * 0.84).toFixed(1)} ${(-len * 0.76).toFixed(1)} ${(wid * 1.04).toFixed(1)} ${(-len * 0.32).toFixed(1)} 0 0Z" fill="${fill}" stroke="${o.stroke ?? INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<path d="${mid}" stroke="${vein}" stroke-opacity=".62" stroke-width="${Math.max(1.5, len * 0.045).toFixed(1)}" fill="none" stroke-linecap="round"/>` +
    (o.veins === false ? '' :
      `<path d="M${(-wid * 0.5).toFixed(1)} ${(-len * 0.42).toFixed(1)} Q${(-wid * 0.24).toFixed(1)} ${(-len * 0.5).toFixed(1)} ${(-wid * 0.07).toFixed(1)} ${(-len * 0.62).toFixed(1)} M${(wid * 0.48).toFixed(1)} ${(-len * 0.4).toFixed(1)} Q${(wid * 0.24).toFixed(1)} ${(-len * 0.5).toFixed(1)} ${(wid * 0.07).toFixed(1)} ${(-len * 0.64).toFixed(1)}" stroke="${vein}" stroke-opacity=".34" stroke-width="1.5" fill="none" stroke-linecap="round"/>`) +
    (o.hi === 'none' ? '' :
      `<path d="M${(-wid * 0.56).toFixed(1)} ${(-len * 0.34).toFixed(1)} Q${(-wid * 0.42).toFixed(1)} ${(-len * 0.68).toFixed(1)} ${(-wid * 0.1).toFixed(1)} ${(-len * 0.85).toFixed(1)}" stroke="${o.hi ?? '#ffffff'}" stroke-opacity=".4" stroke-width="2.1" fill="none" stroke-linecap="round"/>`) +
    `</g>`;
};

/** glossy dew drop */
export const dew = (x: number, y: number, s = 1, color = '#d9fbff'): string =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  `<path d="M0 -5 C2.6 -1.6 4 0.6 3.4 2.6 C2.8 4.6 0.8 5.4 -0.6 5.2 C-2.8 4.8 -4 2.6 -3.4 0.4 C-2.8 -1.4 -1.2 -3 0 -5Z" fill="${color}" fill-opacity=".78" stroke="${INK}" stroke-width="1.6"/>` +
  `<ellipse cx="-1.3" cy="0.4" rx="0.9" ry="1.6" fill="#ffffff" opacity=".95" transform="rotate(24 -1.3 0.4)"/>` +
  `<circle cx="1.2" cy="2.6" r="0.7" fill="#ffffff" opacity=".7"/>` +
  `</g>`;

export interface EyeOpts {
  rx?: number;
  ry?: number;
  /** bright lower iris colour */
  hi?: string;
  /** main iris colour */
  mid?: string;
  /** deep upper iris colour */
  lo?: string;
  lash?: number;
  look?: number;
  lid?: boolean;
}

/** big glossy anime eye used by mascot plants */
export const eye = (cx: number, cy: number, o: EyeOpts = {}): string => {
  const rx = o.rx ?? 8.4;
  const ry = o.ry ?? 10;
  const hi = o.hi ?? '#c5fff2';
  const mid = o.mid ?? '#2ad0bb';
  const lo = o.lo ?? '#0b6f92';
  const lw = o.lash ?? 2.7;
  const lx = o.look ?? 0;
  return `<g>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${(ry + 0.7).toFixed(1)}" fill="#1d1738" stroke="${INK}" stroke-width="1.7"/>` +
    `<ellipse cx="${(cx + lx).toFixed(1)}" cy="${(cy + ry * 0.08).toFixed(1)}" rx="${(rx * 0.8).toFixed(1)}" ry="${(ry * 0.82).toFixed(1)}" fill="${mid}"/>` +
    `<ellipse cx="${(cx + lx).toFixed(1)}" cy="${(cy - ry * 0.2).toFixed(1)}" rx="${(rx * 0.7).toFixed(1)}" ry="${(ry * 0.5).toFixed(1)}" fill="${lo}" opacity=".78"/>` +
    `<ellipse cx="${(cx + lx).toFixed(1)}" cy="${(cy + ry * 0.42).toFixed(1)}" rx="${(rx * 0.56).toFixed(1)}" ry="${(ry * 0.36).toFixed(1)}" fill="${hi}" opacity=".92"/>` +
    `<ellipse cx="${(cx + lx).toFixed(1)}" cy="${(cy + ry * 0.1).toFixed(1)}" rx="${(rx * 0.33).toFixed(1)}" ry="${(ry * 0.42).toFixed(1)}" fill="#0e0a22"/>` +
    `<circle cx="${(cx - rx * 0.32 + lx).toFixed(1)}" cy="${(cy - ry * 0.4).toFixed(1)}" r="${(rx * 0.3).toFixed(1)}" fill="#ffffff"/>` +
    `<circle cx="${(cx + rx * 0.33 + lx).toFixed(1)}" cy="${(cy + ry * 0.34).toFixed(1)}" r="${(rx * 0.15).toFixed(1)}" fill="#ffffff" opacity=".92"/>` +
    `<circle cx="${(cx + rx * 0.08 + lx).toFixed(1)}" cy="${(cy - ry * 0.52).toFixed(1)}" r="${(rx * 0.1).toFixed(1)}" fill="${hi}"/>` +
    `<path d="M${(cx - rx * 1.1).toFixed(1)} ${(cy - ry * 0.18).toFixed(1)} Q${(cx - rx * 0.72).toFixed(1)} ${(cy - ry * 1.24).toFixed(1)} ${(cx - rx * 0.04).toFixed(1)} ${(cy - ry * 1.1).toFixed(1)} Q${(cx + rx * 0.72).toFixed(1)} ${(cy - ry * 1.16).toFixed(1)} ${(cx + rx * 1.08).toFixed(1)} ${(cy - ry * 0.22).toFixed(1)}" stroke="${INK}" stroke-width="${lw}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${(cx - rx * 1.06).toFixed(1)} ${(cy - ry * 0.2).toFixed(1)} L${(cx - rx * 1.42).toFixed(1)} ${(cy - ry * 0.58).toFixed(1)}" stroke="${INK}" stroke-width="${(lw * 0.86).toFixed(1)}" stroke-linecap="round"/>` +
    `<path d="M${(cx - rx * 0.55).toFixed(1)} ${(cy + ry * 0.96).toFixed(1)} Q${cx} ${(cy + ry * 1.14).toFixed(1)} ${(cx + rx * 0.55).toFixed(1)} ${(cy + ry * 0.92).toFixed(1)}" stroke="${INK}" stroke-width="${(lw * 0.62).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".85"/>` +
    (o.lid === false ? '' : `<path d="M${(cx - rx * 0.86).toFixed(1)} ${(cy - ry * 1.42).toFixed(1)} Q${(cx - rx * 0.1).toFixed(1)} ${(cy - ry * 1.78).toFixed(1)} ${(cx + rx * 0.74).toFixed(1)} ${(cy - ry * 1.38).toFixed(1)}" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>`) +
    `</g>`;
};

/** happy closed eye (^_^) */
export const eyeHappy = (cx: number, cy: number, w = 7, color = INK, sw = 2.8): string =>
  `<path d="M${cx - w} ${cy + w * 0.34} Q${cx} ${cy - w * 0.94} ${cx + w} ${cy + w * 0.34}" stroke="${color}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;

/** sparkly determined eye (mascot hero) */
export const eyeSharp = (cx: number, cy: number, flip = 1, o: EyeOpts = {}): string => {
  const rx = o.rx ?? 8.2;
  const ry = o.ry ?? 9.6;
  const hi = o.hi ?? '#fff2a8';
  const mid = o.mid ?? '#ff9d2e';
  const lo = o.lo ?? '#9a3a12';
  return `<g>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${(ry + 0.6).toFixed(1)}" fill="#1d1738" stroke="${INK}" stroke-width="1.7"/>` +
    `<ellipse cx="${cx}" cy="${cy + ry * 0.1}" rx="${(rx * 0.8).toFixed(1)}" ry="${(ry * 0.8).toFixed(1)}" fill="${mid}"/>` +
    `<ellipse cx="${cx}" cy="${cy - ry * 0.2}" rx="${(rx * 0.7).toFixed(1)}" ry="${(ry * 0.46).toFixed(1)}" fill="${lo}" opacity=".75"/>` +
    `<ellipse cx="${cx}" cy="${cy + ry * 0.42}" rx="${(rx * 0.55).toFixed(1)}" ry="${(ry * 0.34).toFixed(1)}" fill="${hi}" opacity=".95"/>` +
    `<ellipse cx="${cx}" cy="${cy + ry * 0.08}" rx="${(rx * 0.36).toFixed(1)}" ry="${(ry * 0.44).toFixed(1)}" fill="#0e0a22"/>` +
    `<circle cx="${(cx - rx * 0.34).toFixed(1)}" cy="${(cy - ry * 0.38).toFixed(1)}" r="${(rx * 0.28).toFixed(1)}" fill="#ffffff"/>` +
    `<circle cx="${(cx + rx * 0.32).toFixed(1)}" cy="${(cy + ry * 0.32).toFixed(1)}" r="${(rx * 0.14).toFixed(1)}" fill="#ffffff"/>` +
    `<path d="M${(cx - rx * 1.16).toFixed(1)} ${(cy - ry * 0.5).toFixed(1)} L${(cx - rx * 0.2).toFixed(1)} ${(cy - ry * 1.06).toFixed(1)} Q${(cx + rx * 0.72).toFixed(1)} ${(cy - ry * 1.2).toFixed(1)} ${(cx + rx * 1.1).toFixed(1)} ${(cy - ry * 0.36).toFixed(1)}" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="scale(${flip} 1) translate(${flip === 1 ? 0 : -cx * 2} 0)"/>` +
    `</g>`;
};

export const blush = (cx: number, cy: number, rx = 7, ry = 4, op = 0.55): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ge2-blush)"/>` +
  `<path d="M${cx - rx * 0.45} ${cy + ry * 0.4} l${rx * 0.22} ${-ry * 0.5} M${cx - rx * 0.05} ${cy + ry * 0.45} l${rx * 0.22} ${-ry * 0.55} M${cx + rx * 0.35} ${cy + ry * 0.38} l${rx * 0.2} ${-ry * 0.45}" stroke="#ff5f7e" stroke-width="1.3" stroke-linecap="round" opacity="${op + 0.12}"/>`;

export const BLUSH_DEF = rad('ge2-blush', 0.5, 0.5, 0.5, [[0, '#ff7d95', 0.78], [1, '#ff7d95', 0]]);

/** open happy mouth */
export const mouthOpen = (cx: number, cy: number, w: number, h: number): string =>
  `<path d="M${cx - w} ${cy - h * 0.12} Q${cx} ${cy + h * 0.1} ${cx + w} ${cy - h * 0.12} Q${cx + w * 0.86} ${cy + h} ${cx} ${cy + h} Q${cx - w * 0.86} ${cy + h} ${cx - w} ${cy - h * 0.12}Z" fill="#4d1736" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<path d="M${cx - w * 0.52} ${cy + h * 0.52} Q${cx} ${cy + h * 0.22} ${cx + w * 0.52} ${cy + h * 0.52} Q${cx + w * 0.3} ${cy + h * 0.94} ${cx} ${cy + h * 0.94} Q${cx - w * 0.3} ${cy + h * 0.94} ${cx - w * 0.52} ${cy + h * 0.52}Z" fill="#ff8fa3"/>` +
  `<path d="M${cx - w * 0.42} ${cy + h * 0.02} L${cx - w * 0.26} ${cy + h * 0.22} L${cx - w * 0.12} ${cy + h * 0.02}Z" fill="#fff8ee" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;

export const mouthSmile = (cx: number, cy: number, w: number, sw = 2.6): string =>
  `<path d="M${cx - w} ${cy - w * 0.16} Q${cx} ${cy + w * 0.86} ${cx + w} ${cy - w * 0.16}" stroke="${INK}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;

export const mouthCat = (cx: number, cy: number, w: number, sw = 2.4): string =>
  `<path d="M${cx - w} ${cy} Q${cx - w * 0.5} ${cy + w * 0.72} ${cx} ${cy} Q${cx + w * 0.5} ${cy + w * 0.72} ${cx + w} ${cy}" stroke="${INK}" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const mouthWow = (cx: number, cy: number, r = 3.6): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.86).toFixed(1)}" ry="${r}" fill="#4d1736" stroke="${INK}" stroke-width="2.3"/>` +
  `<ellipse cx="${cx}" cy="${(cy + r * 0.34).toFixed(1)}" rx="${(r * 0.46).toFixed(1)}" ry="${(r * 0.36).toFixed(1)}" fill="#ff8fa3"/>`;

/** buckle star polygon points for small decorations */
export const starPts = (cx: number, cy: number, outer: number, inner: number, points = 5): string => {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
};
