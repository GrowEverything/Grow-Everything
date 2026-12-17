/* Grow Everything — Art v2 ("Ink & Glow") item icons: 3 charms + 8 theme items, 100x100.
   Paint servers live in the shared `ge2-*` defs (injected once via artDefsHtml). */
import { INK, spark, starPts } from './core';

const G = (name: string) => `url(#ge2-${name})`;

const star = (cx: number, cy: number, outer: number, fill = '#ffe27a', sw = 2.6, inner = 0.46, points = 5, rot = 0) =>
  `<polygon points="${starPts(cx, cy, outer, outer * inner, points)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;

const ART: Record<string, () => string> = {
  meteor: () => `
    <circle cx="44" cy="64" r="46" fill="${G('i-glow')}" opacity=".5"/>
    <path d="M50 68 C56 46 74 22 97 3 C90 20 88 32 82 46 C77 58 68 66 56 72 Z" fill="${G('i-tail')}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M58 62 C64 48 76 34 88 24 C84 36 82 44 78 52 C74 58 68 62 60 66 Z" fill="#fff3b0" opacity=".85"/>
    <polygon points="17,62 29,43 51,40 63,55 57,77 38,87 21,80" fill="${G('i-rock')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <polygon points="29,43 51,40 63,55 49,58 34,54" fill="#ffffff" opacity=".32"/>
    <polygon points="17,62 34,70 57,77 38,87 21,80" fill="#1c145a" opacity=".35"/>
    <ellipse cx="34" cy="67" rx="5.4" ry="4.2" fill="#4a3abc" stroke="${INK}" stroke-width="2" transform="rotate(-18 34 67)"/>
    <ellipse cx="49" cy="68" rx="3.4" ry="2.8" fill="#4a3abc" stroke="${INK}" stroke-width="1.8"/>
    <ellipse cx="37" cy="79" rx="2.4" ry="2" fill="#4a3abc"/>
    <path d="M32 45.4 L50 42.6 L61 55.4" stroke="#ffe9a6" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".85"/>
    <circle cx="57" cy="54" r="1.8" fill="#fff" opacity=".9"/>
    ${spark(13, 38, 6, '#ffe9a6')}${spark(86, 72, 5, '#bfe9ff')}${spark(68, 28, 3.6, '#ffffff')}${spark(26, 20, 3, '#ffe9a6', 0.85)}
  `,
  stardust: () => `
    <circle cx="50" cy="56" r="42" fill="${G('i-glow')}" opacity=".55"/>
    <g transform="rotate(-7 50 54)">
      <rect x="41" y="8" width="18" height="15" rx="4.5" fill="${G('i-wood')}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M46 12 V19 M51 11 V19 M56 12 V19" stroke="#6f4428" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <rect x="37" y="22" width="26" height="9" rx="3.5" fill="${G('i-cyan')}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M37 31 C24 39 15 51 15 63 C15 81 31 93 50 93 C69 93 85 81 85 63 C85 51 76 39 63 31 Z" fill="#eafaff" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M20 68 C24 56 34 54 42 61 C48 51 60 53 64 62 C72 57 80 62 81 70 C80 83 67 91 50 91 C33 91 22 82 20 68 Z" fill="${G('i-gold')}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M27 72 C31 66 38 68 43 71 C49 65 57 68 61 72 C66 68 72 70 75 74" stroke="#fff7d0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M27 46 C23 53 22 62 25 70" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
      <circle cx="29" cy="39" r="2.8" fill="#ffffff" opacity=".9"/>
      <path d="M69 40 C74 46 77 54 77 62" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".55"/>
      ${spark(38, 78, 7.5, '#fffbe8')}${spark(60, 74, 4.6, '#fff3b0')}${spark(52, 62, 3, '#ffffff')}
      <circle cx="45" cy="70" r="1.6" fill="#fff"/><circle cx="68" cy="82" r="1.8" fill="#fff"/><circle cx="34" cy="85" r="1.4" fill="#fff3b0"/>
    </g>
    ${spark(86, 26, 7.5, '#ffe27a')}${spark(14, 36, 5.4, '#fff3c4')}${spark(76, 10, 4, '#ffffff')}${spark(88, 54, 3.2, '#ffe9a6', 0.9)}${spark(10, 64, 3.2, '#fff', 0.9)}
  `,
  moonlight: () => `
    <circle cx="50" cy="54" r="46" fill="${G('i-cyan-glow')}" opacity=".6"/>
    <circle cx="78" cy="24" r="17" fill="${G('i-cyan-glow')}" opacity=".95"/>
    <path d="M62 10 C34 12 12 32 12 56 C12 78 30 94 52 94 C64 94 76 89 86 80 C72 82 58 78 48 68 C34 54 34 28 52 14 C55 12 58 10 62 10 Z" fill="${G('i-moon')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M22 58 C22 42 34 28 50 20" stroke="#fffbe8" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M25 70 C28 79 34 85 42 89" stroke="#fffbe8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M44 34 C40 44 42 54 50 62" stroke="#d89a34" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M84 76 C70 84 52 86 38 78" stroke="#4a9ad8" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".45" stroke-dasharray="1 6"/>
    ${spark(78, 24, 12, '#9fe8ff')}${spark(78, 24, 6.4, '#ffffff')}${spark(88, 52, 5.4, '#ffe9a6')}${spark(64, 84, 4.4, '#d7f8ff')}${spark(12, 28, 3.4, '#ffe9a6', 0.9)}${spark(90, 76, 3, '#ffffff', 0.9)}
  `,
  strawhat: () => `
    <circle cx="50" cy="56" r="44" fill="${G('i-glow')}" opacity=".35"/>
    <ellipse cx="50" cy="64" rx="44" ry="16" fill="${G('i-straw')}" stroke="${INK}" stroke-width="4.4"/>
    <path d="M8 66 Q50 84 92 66" stroke="#b87a1e" stroke-width="2.8" fill="none" opacity=".6" stroke-linecap="round"/>
    <path d="M18 58 Q50 44 82 58" stroke="#fff8d4" stroke-width="2.8" fill="none" opacity=".65" stroke-linecap="round"/>
    <path d="M26 62 C26 30 36 15 50 15 C64 15 74 30 74 62 Q50 70 26 62 Z" fill="${G('i-straw')}" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M27 54 Q50 63 73 54 L74 63 Q50 72 26 63 Z" fill="${G('i-red')}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M30 57.6 Q50 65 70 57.6" stroke="#ffb4b4" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M35 44 C37 32 42 24 47 20 M45 48 C46 36 49 27 53 22 M57 48 C58 38 62 30 67 26" stroke="#b87a1e" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".62"/>
    <path d="M32 38 C36 26 42 20 48 18" stroke="#fff8d4" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".75"/>
    ${spark(84, 26, 7, '#fff3c4')}${spark(16, 38, 5, '#ffffff')}${spark(88, 48, 3.4, '#ffe9a6', 0.9)}
  `,
  spacehelmet: () => `
    <circle cx="50" cy="44" r="42" fill="${G('i-cyan-glow')}" opacity=".55"/>
    <circle cx="50" cy="44" r="34" fill="#bfeaff" opacity=".38"/>
    <circle cx="50" cy="44" r="34" fill="${G('i-sky')}" opacity=".4" stroke="${INK}" stroke-width="4.6"/>
    <circle cx="50" cy="44" r="30" fill="none" stroke="#e6fbff" stroke-width="2.4" opacity=".9"/>
    <path d="M25 41 C28 29 38 21 51 19" stroke="#ffffff" stroke-width="5.6" fill="none" stroke-linecap="round" opacity=".88"/>
    <path d="M23 50 C23 54 24 58 26 62" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M72 60 C71 66 67 71 62 75" stroke="#ffffff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".6"/>
    ${spark(60, 40, 4.4, '#ffffff', 0.9)}${spark(66, 54, 2.8, '#d7f8ff', 0.85)}
    <path d="M67 26 L77 13" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
    <circle cx="79" cy="10.6" r="5.6" fill="${G('i-red')}" stroke="${INK}" stroke-width="3"/>
    <circle cx="77.4" cy="8.8" r="1.6" fill="#fff" opacity=".8"/>
    <rect x="17" y="73" width="66" height="17" rx="8.5" fill="${G('i-steel')}" stroke="${INK}" stroke-width="4.2"/>
    <path d="M26 78 C36 75.6 50 75.2 62 76" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="29" cy="81.6" r="3.6" fill="#ff5f6d" stroke="${INK}" stroke-width="2"/><circle cx="39" cy="81.6" r="3.6" fill="#ffd257" stroke="${INK}" stroke-width="2"/><circle cx="49" cy="81.6" r="3.6" fill="#5ce6c0" stroke="${INK}" stroke-width="2"/>
    <path d="M58 81.6 H72" stroke="#7f93c8" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 5.4"/>
    ${spark(13, 20, 6, '#bfeaff')}${spark(88, 38, 4.2, '#ffffff')}
  `,
  bamboosword: () => `
    <circle cx="52" cy="48" r="42" fill="${G('i-cyan-glow')}" opacity=".35"/>
    <path d="M38 64 L86 12" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
    <path d="M38 64 L86 12" stroke="${G('i-bamboo')}" stroke-width="10" stroke-linecap="round"/>
    <path d="M36 60 L80 13" stroke="#eaffd8" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
    <path d="M46 59 L54 66 M59 44 L67 51 M72 29 L80 36" stroke="#1f7446" stroke-width="3" stroke-linecap="round"/>
    <path d="M84 15 L92 5 L89 15 L86 18 Z" fill="${G('i-bamboo')}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 58 L44 72" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M30 58 L44 72" stroke="${G('i-gold')}" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M36 66 L20 85" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <path d="M36 66 L20 85" stroke="${G('i-wood')}" stroke-width="7.6" stroke-linecap="round"/>
    <path d="M32 64 L38 70 M27 72 L33 78 M22 80 L28 86" stroke="#ffe08a" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
    <circle cx="20" cy="85" r="5" fill="${G('i-gold')}" stroke="${INK}" stroke-width="2.8"/>
    <path d="M18 89 C10 92 8 97 14 98 C18 97 20 94 21 90 Z" fill="${G('i-red')}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    ${spark(86, 56, 6.4, '#ffe9a6')}${spark(16, 34, 5, '#ffffff')}${spark(72, 64, 3.4, '#bfeaff', 0.9)}
  `,
  chefhat: () => `
    <circle cx="50" cy="46" r="42" fill="${G('i-glow')}" opacity=".4"/>
    <path d="M24 62 C10 60 8 44 22 38 C20 20 44 11 54 26 C64 6 92 10 88 32 C102 38 98 60 80 62 Z" fill="${G('i-white')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M38 38 C40 30 46 26 52 28 M64 28 C70 22 78 26 78 34" stroke="#c2b09c" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M30 32 C36 22 46 18 56 20" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".95"/>
    <rect x="22" y="59" width="58" height="25" rx="8" fill="${G('i-white')}" stroke="${INK}" stroke-width="4.2"/>
    <path d="M34 66 V77 M46 66 V77 M58 66 V77 M70 66 V77" stroke="#c2b09c" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M28 64 C42 61 62 61 76 64" stroke="#ffffff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".85"/>
    ${spark(86, 18, 6.4, '#ffe9a6')}${spark(11, 74, 4.8, '#ffffff')}${spark(90, 66, 3.2, '#ffe9a6', 0.9)}
  `,
  angelswings: () => {
    const wing = `<g>
      <path d="M48 54 C32 31 12 29 8 42 C16 42 18 48 14 54 C24 54 26 60 24 67 C34 63 42 67 48 80 Z" fill="${G('i-wing')}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M40 48 C32 48 26 52 20 58 M40 60 C34 60 30 62 26 66 M41 70 C38 70 34 72 31 75" stroke="#9dbfe8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M14 44 C20 42 26 42 32 44" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
    </g>`;
    return `
    <circle cx="50" cy="58" r="40" fill="${G('i-glow')}" opacity=".6"/>
    <ellipse cx="50" cy="14" rx="22" ry="6.6" fill="none" stroke="${INK}" stroke-width="8.4"/>
    <ellipse cx="50" cy="14" rx="22" ry="6.6" fill="none" stroke="#ffd257" stroke-width="4.4"/>
    <path d="M35 13 C40 9.6 48 8.6 56 9.6" stroke="#fff8d4" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${wing}<g transform="translate(100 0) scale(-1 1)">${wing}</g>
    ${spark(50, 62, 12, '#ffe27a')}${spark(50, 62, 6, '#fffbe8')}
    ${spark(12, 82, 4.6, '#ffe9a6')}${spark(88, 82, 4.6, '#bfeaff')}${spark(84, 26, 4, '#ffffff', 0.95)}
    `;
  },
  witchhat: () => `
    <circle cx="50" cy="52" r="44" fill="${G('i-cyan-glow')}" opacity=".32"/>
    <ellipse cx="50" cy="72" rx="44" ry="13.5" fill="${G('i-violet')}" stroke="${INK}" stroke-width="4.4"/>
    <path d="M16 68 C24 70 30 71 34 72" stroke="#e2d4ff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M21 70 C33 51 46 27 71 7 C64 26 68 50 83 70 Q52 81 21 70 Z" fill="${G('i-violet')}" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M22 62 Q52 73 82 63 L83 71 Q52 82 21 71 Z" fill="${G('i-gold')}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    ${star(52, 70, 7.4, '#fff0a8', 2.8)}
    <path d="M41 52 C45 42 52 32 60 22" stroke="#e2d4ff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".72"/>
    <path d="M48 46 C50 40 54 35 58 31" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M20 74 Q50 86 82 74" stroke="#1c1050" stroke-width="2.6" fill="none" opacity=".4" stroke-linecap="round"/>
    <circle cx="70" cy="10" r="3.6" fill="${G('i-gold')}" stroke="${INK}" stroke-width="2.4"/>
    ${spark(86, 30, 7.4, '#ffe9a6')}${spark(12, 38, 5.2, '#e9d5ff')}${spark(76, 46, 3.4, '#ffffff')}${spark(24, 22, 3.2, '#e9d5ff', 0.85)}
  `,
  catmask: () => `
    <circle cx="50" cy="48" r="42" fill="${G('i-cyan-glow')}" opacity=".42"/>
    <path d="M12 66 C16 28 84 28 88 66" stroke="${INK}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M12 66 C16 28 84 28 88 66" stroke="#b8a6ff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M22 52 C28 38 38 32 50 30" stroke="#e6deff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
    <polygon points="8,62 15,9 48,42" fill="${G('i-cyan')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <polygon points="19,50 23,25 39,40" fill="#f4b8ff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M17 48 L19 24 M19 24 L38 39" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".65" stroke-linecap="round"/>
    <polygon points="92,62 85,9 52,42" fill="${G('i-cyan')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <polygon points="81,50 77,25 61,40" fill="#f4b8ff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M83 48 L81 24 M81 24 L62 39" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".65" stroke-linecap="round"/>
    <polygon points="50,34 60,47 50,62 40,47" fill="${G('i-gold')}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="50,40 54.4,47 50,55 45.6,47" fill="#fff7d6"/>
    <circle cx="48" cy="44" r="1.4" fill="#fff"/>
    <path d="M26 78 L11 74 M26 86 L13 88 M74 78 L89 74 M74 86 L87 88" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
    ${spark(85, 72, 5.6, '#ffe9a6')}${spark(12, 86, 4.2, '#bfeaff')}${spark(79, 18, 3.6, '#ffffff')}
  `,
  redscarf: () => `
    <circle cx="50" cy="52" r="44" fill="${G('i-glow')}" opacity=".35"/>
    <path d="M8 36 C22 22 42 24 56 36 C68 47 80 44 92 29 L92 52 C84 66 68 70 52 58 C40 48 26 48 14 60 Z" fill="${G('i-red')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M38 52 C42 68 36 82 24 92 L48 93 C58 82 58 66 52 52 Z" fill="${G('i-red')}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M38 58 C42 70 38 82 30 88 L42 88 C48 80 48 68 46 58 Z" fill="#8c142c" opacity=".4"/>
    <path d="M17 38 C28 29 42 32 52 41" stroke="#ffb4b4" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".82"/>
    <path d="M62 53 C70 56 77 53 84 46" stroke="#ffb4b4" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M43 64 C44 73 41 81 35 86" stroke="#ffb4b4" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M56 60 C64 66 76 64 86 54" stroke="#8c142c" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".55"/>
    <circle cx="47" cy="48" r="9.4" fill="${G('i-red')}" stroke="${INK}" stroke-width="4"/>
    <path d="M42.6 45 C44 42.6 47 41.8 50 42.4" stroke="#ffc8c8" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>
    ${star(47, 48, 4.6, '#ffe27a', 2.2)}
    ${spark(86, 74, 6, '#ffe9a6')}${spark(12, 80, 4.6, '#ffd0de')}${spark(78, 15, 4.2, '#ffffff')}
  `,
};

export function itemIconV2(id: string, size = 72, cls = ''): string {
  const art = ART[id];
  if (!art) return '';
  return `<svg class="item-icon v2 ${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${art()}</svg>`;
}
