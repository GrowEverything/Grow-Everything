/* Small UI icons + big illustrated sprites, all original SVG for Grow Everything */
import { OUT, spark } from './kit';

const starPath = (cx: number, cy: number, outer: number, inner: number, points = 5) => {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return pts.join(' ');
};

export function starSvg(x: number, y: number, size: number, fill = '#ffd24d', stroke = OUT, sw = 2.4): string {
  return `<polygon points="${starPath(x, y, size, size * 0.48)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

const GLYPHS: Record<string, string> = {
  coin: `<circle cx="12" cy="12" r="9.4" fill="#ffcf4d" stroke="${OUT}" stroke-width="2.4"/><circle cx="12" cy="12" r="6.4" fill="#ffe28a"/><path d="M12 7.7 L13.4 10.6 L16.3 12 L13.4 13.4 L12 16.3 L10.6 13.4 L7.7 12 L10.6 10.6Z" fill="#c67a16"/>`,
  book: `<path d="M2.8 5.6 C6 4 9 4 12 6 C15 4 18 4 21.2 5.6 V18.4 C18 17 15 17 12 19 C9 17 6 17 2.8 18.4Z" fill="#a9dcff" stroke="${OUT}" stroke-width="2.3" stroke-linejoin="round"/><path d="M12 6 V19" stroke="${OUT}" stroke-width="2.1"/><path d="M8.2 8.4 C9.2 9 9.6 10 9.6 11 C8.2 11 7.4 10.2 7.4 9.2 C7.4 8.7 7.8 8.4 8.2 8.4Z" fill="#3b9a62" stroke="#1f5e3a" stroke-width="1.2"/><path d="M9.5 10.7 C10.8 10.7 11.8 10 12 9.1 C11 8.5 9.8 9.2 9.5 10.7Z" fill="#6fd07c" stroke="#1f5e3a" stroke-width="1.1"/>`,
  sprout: `<path d="M12 21 V11.5" stroke="#2d8a58" stroke-width="2.8" stroke-linecap="round"/><path d="M12 13 C6.5 13 3.5 9.5 3 5.5 C7.5 5 11.2 7.5 12 12Z" fill="#6fd07c" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 11.5 C17.5 11.5 20.5 8 21 4 C16.5 3.5 12.8 6 12 10.5Z" fill="#9de68f" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/>`,
  soundOn: `<path d="M3.5 9.5 H7.5 L12.5 5.5 V18.5 L7.5 14.5 H3.5Z" fill="currentColor" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 8.5 C17.5 10 17.5 14 15.5 15.5 M18.2 6 C21.5 9 21.5 15 18.2 18" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  soundOff: `<path d="M3.5 9.5 H7.5 L12.5 5.5 V18.5 L7.5 14.5 H3.5Z" fill="currentColor" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9.5 L20.5 14.5 M20.5 9.5 L15.5 14.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>`,
  help: `<path d="M9 8.8 C9 6.5 10.4 5.2 12.2 5.2 C14.1 5.2 15.4 6.5 15.4 8.2 C15.4 10.8 12 11 12 13.6" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.6" fill="currentColor"/>`,
  close: `<path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  hanger: `<path d="M12 7.5 C12 5.8 13.6 5 14.6 5.8 C15.6 6.6 15.4 8 14.2 8.7 L12 10 L3.5 15.6 C2.4 16.4 3 18 4.5 18 H19.5 C21 18 21.6 16.4 20.5 15.6 L12 10" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  bag: `<path d="M7.5 8.5 H16.5 L18.5 19.5 H5.5Z" fill="currentColor" stroke="${OUT}" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.5 C9 5.8 10.2 4.5 12 4.5 C13.8 4.5 15 5.8 15 8.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  drop: `<path d="M12 3 C12 3 5.2 10.8 5.2 15.4 A6.8 6.8 0 0 0 18.8 15.4 C18.8 10.8 12 3 12 3Z" fill="#7fd7ff" stroke="${OUT}" stroke-width="2.1" stroke-linejoin="round"/><path d="M8.8 14.8 C8.8 16.6 10 17.8 11.6 18" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>`,
  basket: `<path d="M4.5 9.5 H19.5 L17.6 19.5 H6.4Z" fill="#ffc46b" stroke="${OUT}" stroke-width="2.1" stroke-linejoin="round"/><path d="M8.5 9.5 C8.5 5.8 10 4 12 4 C14 4 15.5 5.8 15.5 9.5" stroke="${OUT}" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M8 12.5 L9 17.5 M12 12.5 V17.5 M16 12.5 L15 17.5" stroke="#b9792e" stroke-width="1.8" stroke-linecap="round"/>`,
  check: `<path d="M5 12.5 L10 17.5 L19.5 6.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  lock: `<rect x="5.5" y="10.5" width="13" height="10" rx="3" fill="currentColor" stroke="${OUT}" stroke-width="1.8"/><path d="M8.2 10.5 V8 C8.2 5.2 10 3.5 12 3.5 C14 3.5 15.8 5.2 15.8 8 V10.5" stroke="${OUT}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="12" cy="15" r="1.7" fill="${OUT}"/><path d="M12 15 V18" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/>`,
  clock: `<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M12 7.2 V12 L15.6 14" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  star: `<polygon points="${starPath(12, 12, 9.4, 4.5)}" fill="currentColor" stroke="${OUT}" stroke-width="1.7" stroke-linejoin="round"/>`,
  sparkle: `<path d="M12 2.8 Q13 10.5 21.2 12 Q13 13.5 12 21.2 Q11 13.5 2.8 12 Q11 10.5 12 2.8Z" fill="currentColor"/>`,
  cart: `<path d="M3 5 H6 L8.5 15 H18.5 L21 8 H7" stroke="${OUT}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="19" r="2" fill="currentColor" stroke="${OUT}" stroke-width="1.5"/><circle cx="17" cy="19" r="2" fill="currentColor" stroke="${OUT}" stroke-width="1.5"/>`,
  capsule: `<g transform="rotate(-32 12 12)"><rect x="4" y="8.5" width="16" height="7" rx="3.5" fill="#ff8fa8" stroke="${OUT}" stroke-width="1.9"/><path d="M12 8.5 H16.5 A3.5 3.5 0 0 1 16.5 15.5 H12Z" fill="#fff3da" stroke="${OUT}" stroke-width="1.9"/><path d="M8 10.4 H11" stroke="#ffd0dc" stroke-width="1.6" stroke-linecap="round"/></g>`,
  mixer: `<path d="M5 10 C5 16 8 18.5 12 18.5 C16 18.5 19 16 19 10Z" fill="#b39bff" stroke="${OUT}" stroke-width="2.1" stroke-linejoin="round"/><rect x="3.5" y="7.5" width="17" height="4" rx="2" fill="#ffd76a" stroke="${OUT}" stroke-width="2"/><circle cx="10" cy="13.5" r="1.5" fill="#fff"/><circle cx="14.5" cy="12" r="1.1" fill="#fff"/>`,
  note: `<path d="M9.5 17.5 V6.5 L18 4.5 V15.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="7" cy="17.8" rx="3" ry="2.3" fill="currentColor" stroke="${OUT}" stroke-width="1.5"/><ellipse cx="15.5" cy="15.8" rx="3" ry="2.3" fill="currentColor" stroke="${OUT}" stroke-width="1.5"/>`,
  refresh: `<path d="M19 8 C17.5 5 14.5 3.5 11.5 4 C7.5 4.6 4.5 8 4.3 12 M5 16 C6.5 19 9.5 20.5 12.5 20 C16.5 19.4 19.5 16 19.7 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19.5 3.5 V8 H15 M4.5 20.5 V16 H9" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  arrowRight: `<path d="M4 12 H19 M13.5 6.5 L19.5 12 L13.5 17.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  arrowLeft: `<path d="M20 12 H5 M10.5 6.5 L4.5 12 L10.5 17.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  info: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="7.6" r="1.5" fill="currentColor"/><path d="M12 11 V16.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`,
  heart: `<path d="M12 20 C4.5 15 3 10.8 3 8.2 C3 5.4 5.2 3.6 7.6 3.6 C9.5 3.6 11 4.8 12 6.4 C13 4.8 14.5 3.6 16.4 3.6 C18.8 3.6 21 5.4 21 8.2 C21 10.8 19.5 15 12 20Z" fill="currentColor" stroke="${OUT}" stroke-width="1.7" stroke-linejoin="round"/>`,
  trash: `<path d="M5.5 7 H18.5 M9 7 V4.5 H15 V7 M7 7 L8 19.5 H16 L17 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
};

export function uiIcon(name: string, size = 22, cls = ''): string {
  const glyph = GLYPHS[name] ?? GLYPHS.sparkle;
  return `<svg class="ui-icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${glyph}</svg>`;
}

/* --------------------------- Big capsule machine -------------------------- */

function capsule(cx: number, cy: number, r: number, rot: number, a: string, b: string): string {
  return `<g transform="rotate(${rot} ${cx} ${cy})">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${a}" stroke="${OUT}" stroke-width="3"/>
    <path d="M${cx - r} ${cy} A${r} ${r} 0 0 0 ${cx + r} ${cy} Z" fill="${b}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${cx - r * 0.34}" cy="${cy - r * 0.4}" r="${r * 0.2}" fill="#ffffff" opacity=".8"/>
  </g>`;
}

export function capsuleMachineSvg(size = 200, uid = 'cap'): string {
  const caps = [
    capsule(78, 74, 16, -22, '#ff8fa8', '#fff0cf'),
    capsule(115, 58, 15, 24, '#6be0c2', '#fff7d6'),
    capsule(130, 90, 16, 12, '#ffd76a', '#ff9a3d'),
    capsule(93, 106, 16, 38, '#b39bff', '#eadfff'),
    capsule(62, 100, 13, -34, '#ffa25c', '#ffe6bf'),
    capsule(104, 82, 13, 5, '#ff7a9e', '#ffe27a'),
    capsule(146, 68, 11, 30, '#6bb8f5', '#e6f6ff'),
  ].join('');
  return `<svg class="sprite capsule-machine" width="${size}" height="${Math.round(size * 1.15)}" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${uid}-globe"><circle cx="100" cy="78" r="59"/></clipPath>
      <radialGradient id="${uid}-glass" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".45" stop-color="#d6f3ff" stop-opacity=".5"/><stop offset="1" stop-color="#8fd5f5" stop-opacity=".35"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="219" rx="72" ry="8.5" fill="#0b0c26" opacity=".45"/>
    ${spark(24, 58, 7, '#ffe9a6')}${spark(182, 92, 6, '#ffffff')}${spark(166, 26, 4.4, '#bfeaff')}${spark(36, 22, 4, '#ffd0e0')}
    <rect x="40" y="207" width="120" height="14" rx="7" fill="#5b3fa8" stroke="${OUT}" stroke-width="4"/>
    <rect x="42" y="142" width="116" height="72" rx="22" fill="#ff7a9e" stroke="${OUT}" stroke-width="4.5"/>
    <path d="M54 152 H64 V200 H54 C50 188 50 164 54 152Z" fill="#ffa6c0" opacity=".8"/>
    <circle cx="64" cy="160" r="3" fill="#ffd6e1"/><circle cx="64" cy="192" r="3" fill="#ffd6e1"/>
    <rect x="76" y="156" width="68" height="44" rx="12" fill="#fff3da" stroke="${OUT}" stroke-width="3.4"/>
    <rect x="84" y="165" width="15" height="25" rx="5" fill="#3a2a5e" stroke="${OUT}" stroke-width="2.6"/>
    <circle cx="91.5" cy="171" r="4.2" fill="#ffd24d" stroke="${OUT}" stroke-width="2"/>
    <path d="M91.5 173.5 V183" stroke="#ffd24d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="122" cy="178" r="12" fill="#ffd24d" stroke="${OUT}" stroke-width="3.4"/>
    <circle cx="122" cy="178" r="5.4" fill="#ff8f3d" stroke="${OUT}" stroke-width="2.2"/>
    <path d="M122 166.5 V170" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="74" y="188" width="52" height="18" rx="9" fill="#3a2a5e" stroke="${OUT}" stroke-width="3.4"/>
    <circle cx="100" cy="197" r="8.4" fill="#ffd76a" stroke="${OUT}" stroke-width="2.8"/>
    <path d="M92 197 A8 8 0 0 0 108 197 Z" fill="#ff9a3d" stroke="${OUT}" stroke-width="2.8"/>
    <circle cx="97" cy="193.5" r="1.8" fill="#ffffff" opacity=".8"/>
    <rect x="52" y="132" width="96" height="18" rx="9" fill="#ffd76a" stroke="${OUT}" stroke-width="4"/>
    <circle cx="66" cy="141" r="2.6" fill="#c98a2e"/><circle cx="100" cy="141" r="2.6" fill="#c98a2e"/><circle cx="134" cy="141" r="2.6" fill="#c98a2e"/>
    <circle cx="100" cy="78" r="62" fill="#c9ecff" fill-opacity=".55"/>
    <g clip-path="url(#${uid}-globe)">${caps}</g>
    <circle cx="100" cy="78" r="61" fill="url(#${uid}-glass)"/>
    <circle cx="100" cy="78" r="61" fill="none" stroke="${OUT}" stroke-width="4.5"/>
    <path d="M56 66 C60 44 78 26 102 24" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M142 108 C138 118 132 126 124 132" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
  </svg>`;
}

/* ----------------------------- Mixer machine ----------------------------- */

export function mixerMachineSvg(size = 220, uid = 'mix'): string {
  return `<svg class="sprite mixer-machine" width="${size}" height="${Math.round(size * 0.86)}" viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${uid}-bowl"><path d="M48 96 C48 134 76 152 110 152 C144 152 172 134 172 96 Z"/></clipPath>
      <linearGradient id="${uid}-liquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7b4ff"/><stop offset="1" stop-color="#6d51e8"/></linearGradient>
    </defs>
    <ellipse cx="110" cy="178" rx="74" ry="8" fill="#0b0c26" opacity=".42"/>
    ${spark(22, 64, 6.5, '#ffe9a6')}${spark(198, 86, 5, '#bfeaff')}${spark(182, 22, 4, '#ffffff')}
    <g opacity=".9">
      <circle cx="60" cy="48" r="9" fill="#e8dcff"/><circle cx="72" cy="38" r="12" fill="#f3edff"/><circle cx="86" cy="48" r="8" fill="#e8dcff"/>
      <circle cx="146" cy="18" r="6" fill="#d9ffef"/><circle cx="156" cy="10" r="8" fill="#ecfff8"/>
    </g>
    <path d="M130 82 V54 C130 44 138 38 150 38 H164" stroke="${OUT}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M130 82 V54 C130 44 138 38 150 38 H164" stroke="#f0a35c" stroke-width="8.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M131 70 H131" stroke="#ffd6a6" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="38" r="15" fill="#fff3da" stroke="${OUT}" stroke-width="3.8"/>
    <path d="M180 38 L188 30" stroke="#e14b4b" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="38" r="3" fill="${OUT}"/>
    <path d="M88 82 V58 C88 50 82 46 72 46" stroke="${OUT}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 82 V58 C88 50 82 46 72 46" stroke="#7b6be0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="44" y="138" width="132" height="34" rx="17" fill="#6d5bd0" stroke="${OUT}" stroke-width="4.4"/>
    <path d="M58 146 H132" stroke="#9a8bea" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="58" cy="173" r="9" fill="#3a2a7a" stroke="${OUT}" stroke-width="3.6"/>
    <circle cx="162" cy="173" r="9" fill="#3a2a7a" stroke="${OUT}" stroke-width="3.6"/>
    <circle cx="152" cy="155" r="7.5" fill="#ffd76a" stroke="${OUT}" stroke-width="3"/>
    <path d="M152 155 L156 151.5" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="74" cy="155" r="4" fill="#6be0c2" stroke="${OUT}" stroke-width="2"/>
    <circle cx="88" cy="155" r="4" fill="#ff8fa8" stroke="${OUT}" stroke-width="2"/>
    <circle cx="102" cy="155" r="4" fill="#ffd76a" stroke="${OUT}" stroke-width="2"/>
    <g clip-path="url(#${uid}-bowl)">
      <rect x="40" y="90" width="140" height="70" fill="#e3d9ff"/>
      <path d="M42 108 C58 100 72 116 90 110 C108 104 122 116 140 110 C154 106 166 110 178 106 V160 H42Z" fill="url(#${uid}-liquid)"/>
      <path d="M52 122 C64 116 74 126 88 122 C102 118 112 128 126 122 C140 117 150 125 168 120" stroke="#e3d9ff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".65"/>
      <circle cx="84" cy="136" r="6.5" fill="#d9ccff" opacity=".85"/><circle cx="92" cy="126" r="3.6" fill="#ffffff" opacity=".8"/>
      <circle cx="128" cy="134" r="8" fill="#a48bf0" opacity=".8"/><circle cx="136" cy="124" r="4" fill="#ffffff" opacity=".75"/>
      <circle cx="110" cy="142" r="4" fill="#6be0c2" opacity=".85"/>
      <path d="M68 142 C64 132 70 124 78 126 C80 134 76 141 68 142Z" fill="#8be08b" stroke="#2d7a4a" stroke-width="2"/>
      ${spark(114, 124, 6, '#fff3b8')}
    </g>
    <path d="M48 96 C48 134 76 152 110 152 C144 152 172 134 172 96 Z" fill="none" stroke="${OUT}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M60 104 C62 122 72 134 86 142" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    <circle cx="48" cy="116" r="15" fill="#ffd76a" stroke="${OUT}" stroke-width="3.8"/>
    <circle cx="48" cy="116" r="6.4" fill="#c98a2e" stroke="${OUT}" stroke-width="2.4"/>
    <rect x="38" y="80" width="144" height="20" rx="10" fill="#ffcf5c" stroke="${OUT}" stroke-width="4.5"/>
    <path d="M56 86 H164" stroke="#fff0b8" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
    <circle cx="54" cy="90" r="2.4" fill="#b9792e"/><circle cx="96" cy="90" r="2.4" fill="#b9792e"/><circle cx="138" cy="90" r="2.4" fill="#b9792e"/><circle cx="166" cy="90" r="2.4" fill="#b9792e"/>
  </svg>`;
}

/* ------------------------------ Dock icons ------------------------------- */

export const DOCK_ICONS: Record<string, string> = {
  capsule: `
    <ellipse cx="32" cy="56" rx="19" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <rect x="13" y="46" width="38" height="9" rx="4.5" fill="#5b3fa8" stroke="${OUT}" stroke-width="2.8"/>
    <rect x="16" y="32" width="32" height="18" rx="7" fill="#ff7a9e" stroke="${OUT}" stroke-width="2.8"/>
    <rect x="21" y="36" width="10" height="10" rx="3" fill="#fff3da" stroke="${OUT}" stroke-width="2"/>
    <circle cx="40" cy="41" r="4.4" fill="#ffd24d" stroke="${OUT}" stroke-width="2"/>
    <rect x="20" y="28" width="24" height="6" rx="3" fill="#ffd76a" stroke="${OUT}" stroke-width="2.4"/>
    <circle cx="32" cy="20" r="16" fill="#c9ecff" stroke="${OUT}" stroke-width="2.8"/>
    <circle cx="26" cy="22" r="5.6" fill="#ff8fa8" stroke="${OUT}" stroke-width="1.8"/><path d="M20.4 22 A5.6 5.6 0 0 0 31.6 22Z" fill="#fff0cf" stroke="${OUT}" stroke-width="1.8"/>
    <circle cx="38" cy="18" r="5.2" fill="#6be0c2" stroke="${OUT}" stroke-width="1.8"/><path d="M32.8 18 A5.2 5.2 0 0 0 43.2 18Z" fill="#fff7d6" stroke="${OUT}" stroke-width="1.8"/>
    <circle cx="33" cy="27" r="4.6" fill="#ffd76a" stroke="${OUT}" stroke-width="1.8"/>
    <path d="M22 13 C24 9 28 6.5 32 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
  `,
  mixer: `
    <ellipse cx="32" cy="56" rx="18" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <path d="M14 36 V27 C14 23 18 21 22 21" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 36 V27 C14 23 18 21 22 21" stroke="#7b6be0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M44 35 C44 48 39 56 32 56 C25 56 20 48 20 35Z" fill="#b39bff" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M23 42 C26 46 30 48 33 48 C37 48 40 45 42 40 C39 44 36 45 32 45 C28 45 25 44 23 42Z" fill="#7a5cf0"/>
    <circle cx="27" cy="40" r="2.4" fill="#fff" opacity=".8"/><circle cx="36" cy="38" r="3" fill="#d9ccff" opacity=".8"/>
    <rect x="16" y="30" width="32" height="8" rx="4" fill="#ffcf5c" stroke="${OUT}" stroke-width="2.8"/>
    <circle cx="23" cy="34" r="1.3" fill="#b9792e"/><circle cx="32" cy="34" r="1.3" fill="#b9792e"/><circle cx="41" cy="34" r="1.3" fill="#b9792e"/>
    ${spark(12, 14, 4, '#ffe9a6')}${spark(52, 20, 3.2, '#bfeaff')}${spark(44, 10, 2.4, '#ffffff')}
  `,
  merchant: `
    <ellipse cx="32" cy="56" rx="22" ry="3.8" fill="#0b0c26" opacity=".3"/>
    <path d="M14 26 H26 L30 42 H48 L51 29 H26" fill="none"/>
    <path d="M12 23 H50 V28 H12Z" fill="#fff3da" stroke="${OUT}" stroke-width="2.6"/>
    <path d="M13 23 L16 15 H30 L28 23Z" fill="#ff7a9e" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M28 23 L30 15 H40 L40 23Z" fill="#fff3da" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M40 23 L40 15 H48 L51 23Z" fill="#ffb454" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M14 28 H50 L47 43 H17Z" fill="#ffd76a" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="23" cy="36" r="4" fill="#ff8f3d" stroke="${OUT}" stroke-width="2"/><circle cx="36" cy="36" r="4" fill="#6be0c2" stroke="${OUT}" stroke-width="2"/>
    <circle cx="22" cy="49" r="5.4" fill="#5b3fa8" stroke="${OUT}" stroke-width="2.8"/><circle cx="22" cy="49" r="1.8" fill="#ffd76a"/>
    <circle cx="43" cy="49" r="5.4" fill="#5b3fa8" stroke="${OUT}" stroke-width="2.8"/><circle cx="43" cy="49" r="1.8" fill="#ffd76a"/>
    <path d="M50 28 V34" stroke="${OUT}" stroke-width="2.4"/><circle cx="50" cy="37" r="3.6" fill="#ffe27a" stroke="${OUT}" stroke-width="2"/>
    ${spark(10, 38, 3.4, '#ffe9a6')}
  `,
  sell: `
    <ellipse cx="32" cy="56" rx="18" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <circle cx="46" cy="46" r="7" fill="#ffd24d" stroke="${OUT}" stroke-width="2.6"/><circle cx="46" cy="46" r="3" fill="#ffe28a"/>
    <path d="M18 26 C18 19 24 15 32 15 C40 15 46 19 46 26 L48 49 C48 53 42 56 32 56 C22 56 16 53 16 49Z" fill="#ffcf5c" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M21 24 C24 21 28 20 32 20" stroke="#fff0b8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M20 26 C25 29 26 32 24 36 M44 26 C39 29 38 32 40 36" stroke="#b9792e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M32 28 C36 32 38 36 38 40 C38 44 35 47 32 47 C29 47 26 44 26 40 C26 36 28 32 32 28Z" fill="#fff7d6" stroke="${OUT}" stroke-width="2.2"/>
    <path d="M32 33 V43 M29 36 H35" stroke="#c98a2e" stroke-width="2.2" stroke-linecap="round"/>
    ${spark(12, 18, 4, '#ffe9a6')}${spark(52, 26, 3, '#ffffff')}
  `,
  book: `
    <ellipse cx="32" cy="56" rx="20" ry="3.6" fill="#0b0c26" opacity=".3"/>
    <path d="M10 20 C16 17 22 17 32 22 C42 17 48 17 54 20 V48 C48 45 42 45 32 50 C22 45 16 45 10 48Z" fill="#a9dcff" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M13 20 V46 M51 20 V46" stroke="#5a9fd6" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 22 V50" stroke="${OUT}" stroke-width="2.6"/>
    <path d="M32 36 V26" stroke="#2d8a58" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 30 C27 30 23 27 22 23 C27 22 31 25 32 29Z" fill="#6fd07c" stroke="${OUT}" stroke-width="2"/>
    <path d="M32 28 C37 28 41 25 42 21 C37 20 33 23 32 27Z" fill="#9de68f" stroke="${OUT}" stroke-width="2"/>
    <path d="M38 36 H47 M38 41 H45 M17 36 H26 M17 41 H24" stroke="#5a9fd6" stroke-width="2.2" stroke-linecap="round"/>
    ${spark(48, 12, 4.4, '#ffe27a')}${spark(14, 12, 3.2, '#ffffff')}
  `,
  music: `
    <path d="M24 46 V18 L46 12 V40" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 46 V18 L46 12 V40" stroke="#ffd76a" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="19" cy="46" rx="8" ry="6" fill="#ff7a9e" stroke="${OUT}" stroke-width="2.8"/><ellipse cx="41" cy="40" rx="8" ry="6" fill="#ff7a9e" stroke="${OUT}" stroke-width="2.8"/>
    ${spark(14, 16, 4.4, '#ffe9a6')}${spark(52, 28, 3.4, '#bfeaff')}${spark(14, 32, 2.6, '#ffffff')}
  `,
  bag: `
    <ellipse cx="32" cy="56" rx="18" ry="3.4" fill="#0b0c26" opacity=".28"/>
    <path d="M20 20 C20 12 24 8 32 8 C40 8 44 12 44 20" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M16 24 C16 18 22 16 32 16 C42 16 48 18 48 24 L52 48 C52 53 42 57 32 57 C22 57 12 53 12 48Z" fill="#8f8cf5" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M20 24 C24 22 28 21 32 21" stroke="#c6c4ff" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M22 32 H42 V44 C42 48 38 50 32 50 C26 50 22 48 22 44Z" fill="#e6e3ff" stroke="${OUT}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="32" cy="40" r="4" fill="#ffd76a" stroke="${OUT}" stroke-width="2"/>
  `,
};

export function dockIcon(name: string, size = 54): string {
  const art = DOCK_ICONS[name] ?? '';
  return `<svg class="dock-icon" width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${art}</svg>`;
}
