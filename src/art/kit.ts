// Shared tiny SVG drawing helpers for the hand-drawn Grow Everything look.
export const OUT = '#1a1c3a';
export const OUT_SOFT = '#16324a';

export const leafSvg = (
  x: number, y: number, rx: number, ry: number, rot: number, fill: string,
  opts: { stroke?: string; vein?: string; sw?: number; opacity?: number } = {},
) => `<g transform="rotate(${rot} ${x} ${y})" opacity="${opts.opacity ?? 1}">
  <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${opts.stroke ?? OUT}" stroke-width="${opts.sw ?? 3}"/>
  <path d="M${x - rx * 0.62} ${y} Q${x} ${y - ry * 0.4} ${x + rx * 0.62} ${y}" stroke="${opts.vein ?? '#ffffff'}" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
</g>`;

export const spark = (x: number, y: number, s: number, fill = '#fff6c9', op = 0.95) =>
  `<path d="M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z" fill="${fill}" opacity="${op}"/>`;

export const dot = (x: number, y: number, r: number, fill: string, op = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}"/>`;

export const ground = (cx = 60, y = 112, rx = 28) =>
  `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="5.5" fill="#2a1a12" opacity=".42"/>`;

export const sprout = (c = '#79d65a', dark = '#2f8f56') => `${ground()}
  <path d="M60 112 C60 102 60 96 60 88" stroke="${dark}" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M60 96 C48 96 39 89 37 78 C49 76 58 84 60 96Z" fill="${c}" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M60 96 C72 96 81 89 83 78 C71 76 62 84 60 96Z" fill="${c}" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M41 82 Q50 86 56 93" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>`;

export const eyeOpen = (cx: number, cy: number, r = 7, iris = '#3d55d9', dark = '#1b2145', lookX = 0, lookY = 0) => `
  <ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.86).toFixed(1)}" ry="${r}" fill="${dark}"/>
  <circle cx="${(cx + r * 0.12 + lookX).toFixed(1)}" cy="${(cy + r * 0.26 + lookY).toFixed(1)}" r="${(r * 0.6).toFixed(1)}" fill="${iris}"/>
  <circle cx="${(cx + r * 0.12 + lookX).toFixed(1)}" cy="${(cy + r * 0.34 + lookY).toFixed(1)}" r="${(r * 0.32).toFixed(1)}" fill="#0e1030"/>
  <circle cx="${(cx - r * 0.28).toFixed(1)}" cy="${(cy - r * 0.32).toFixed(1)}" r="${(r * 0.34).toFixed(1)}" fill="#ffffff"/>
  <circle cx="${(cx + r * 0.34).toFixed(1)}" cy="${(cy + r * 0.12).toFixed(1)}" r="${(r * 0.15).toFixed(1)}" fill="#ffffff" opacity=".85"/>`;

export const eyeHappy = (cx: number, cy: number, r = 7, dark = '#1b2145') =>
  `<path d="M${cx - r} ${cy + r * 0.28} Q${cx} ${cy - r * 1.05} ${cx + r} ${cy + r * 0.28}" stroke="${dark}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;

export const eyeCalm = (cx: number, cy: number, r = 7, dark = '#1b2145') =>
  `<path d="M${cx - r} ${cy - r * 0.1} Q${cx} ${cy + r * 0.85} ${cx + r} ${cy - r * 0.1}" stroke="${dark}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;

export const blush = (x: number, y: number, rx = 8, ry = 4.5, color = '#ff8d84', op = 0.55) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${op}"/>`;

export const smile = (x: number, y: number, s = 7, fill = '#5a2438', stroke = OUT) =>
  `<path d="M${x - s} ${y} Q${x} ${y + s * 1.15} ${x + s} ${y} Z" fill="${fill}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>`;

export const catSmile = (x: number, y: number, s = 6, stroke = OUT) =>
  `<path d="M${x - s} ${y} Q${x - s * 0.5} ${y + s * 0.8} ${x} ${y} Q${x + s * 0.5} ${y + s * 0.8} ${x + s} ${y}" stroke="${stroke}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const ellipseWithOutline = (cx: number, cy: number, rx: number, ry: number, fill: string, sw = 3.4, stroke = OUT) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
