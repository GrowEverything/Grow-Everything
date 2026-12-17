import {
  OUT, leafSvg, spark, dot, ground, sprout, eyeOpen, eyeHappy, eyeCalm, blush, smile, catSmile,
} from './kit';

export type Stage = 0 | 1 | 2 | 3;

const wrap = (inner: string, cls = '') =>
  `<g class="crop-art ${cls}">${inner}</g>`;

/* ------------------------------- helpers ------------------------------- */

const frond = (pts: [number, number][], color: string, dark: string, size = 1) => {
  let s = `<path d="M${pts[0][0]} ${pts[0][1]} Q${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}" stroke="${dark}" stroke-width="${4.2 * size}" fill="none" stroke-linecap="round"/>`;
  pts.slice(1).forEach(([x, y], i) => {
    const dir = i === pts.length - 2 ? 1 : -1;
    for (let k = 0; k < 3; k++) {
      const t = 0.35 + k * 0.28;
      const lx = pts[1][0] + (x - pts[1][0]) * t + (i === 0 ? 0 : 0);
      const ly = pts[1][1] + (y - pts[1][1]) * t;
      s += leafSvg(lx - 7 * dir * (k % 2 ? 1 : -1), ly + 2, 9 * size, 3.4 * size, -38 * dir - 20 * k, color, { stroke: dark, sw: 2.2 });
      s += leafSvg(lx + 7 * dir * (k % 2 ? 1 : -1), ly - 2, 9 * size, 3.4 * size, 38 * dir + 18 * k, k % 2 ? color : dark, { stroke: dark, sw: 2.2 });
    }
  });
  return s;
};

/* --------------------------------- carrots ------------------------------ */

const carrotRipe = (
  f: { body: string; shade: string; light: string; leaf: string; leafDark: string; glow?: string },
) => {
  const glowShadow = f.glow ? `style="filter:drop-shadow(0 0 7px ${f.glow})"` : '';
  return `${ground()}
  <g ${glowShadow}>
    ${frond([[60, 88], [50, 66], [36, 38]], f.leaf, f.leafDark)}
    ${frond([[60, 88], [61, 62], [63, 24]], f.leaf, f.leafDark)}
    ${frond([[60, 88], [72, 68], [88, 40]], f.leaf, f.leafDark)}
  </g>
  <path d="M42 113 C42 98 45 85 53 78 Q60 73 67 78 C75 85 78 98 78 113 Z" fill="${f.body}" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M60 79 C68 82 72 96 72 111 L78 111 C78 98 75 85 67 78 Z" fill="${f.shade}" opacity=".85"/>
  <path d="M50 87 Q53 99 52 108" stroke="${f.light}" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".85"/>
  <path d="M47 93 Q60 98 72 93 M48 102 Q60 107 72 102" stroke="${f.shade}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  ${f.glow ? spark(30, 58, 5, '#c8fff3') + spark(92, 66, 4, '#c8fff3') + spark(72, 40, 3.4, '#ffffff') : ''}`;
};

const carrotBud = (leaf = '#58c46a', dark = '#2f8b54') => `${ground()}
  ${frond([[60, 108], [54, 88], [44, 64]], leaf, dark, 0.88)}
  ${frond([[60, 108], [62, 86], [66, 52]], leaf, dark, 0.88)}
  ${frond([[60, 108], [68, 90], [80, 68]], leaf, dark, 0.88)}
  <ellipse cx="60" cy="110" rx="14" ry="5" fill="#3a281d" opacity=".55"/>`;

const carrotYoung = (leaf = '#58c46a', dark = '#2f8b54') => `${ground()}
  ${frond([[60, 108], [55, 96], [46, 82]], leaf, dark, 0.62)}
  ${frond([[60, 108], [65, 96], [74, 82]], leaf, dark, 0.62)}
  <ellipse cx="60" cy="110" rx="13" ry="4.5" fill="#3a281d" opacity=".55"/>`;

/* -------------------------------- tomato -------------------------------- */

const tomatoFruit = (cx: number, cy: number, r: number, main: string, dark: string, light: string, petals = false, glow?: string) => {
  const pet = petals
    ? Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy - r - 6}" rx="${r * 0.3}" ry="${r * 0.52}" fill="#ffd23f" stroke="${OUT}" stroke-width="2.6"/></g>`).join('')
    : '';
  const star = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 72 - 90) * Math.PI / 180;
    const x = cx + Math.cos(a) * r * 0.62;
    const y = cy - r * 0.66 + Math.sin(a) * r * 0.36;
    return `<ellipse cx="${x}" cy="${y}" rx="${r * 0.24}" ry="${r * 0.12}" fill="#3e9e58" stroke="#1f6138" stroke-width="2" transform="rotate(${i * 72} ${cx} ${cy - r * 0.66})"/>`;
  }).join('');
  return `<g ${glow ? `style="filter:drop-shadow(0 0 6px ${glow})"` : ''}>
    ${pet}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${main}" stroke="${OUT}" stroke-width="3.4"/>
    <path d="M${cx - r * 0.72} ${cy + r * 0.25} A${r * 0.8} ${r * 0.8} 0 0 0 ${cx + r * 0.1} ${cy + r * 0.8} A${r * 1.05} ${r * 1.05} 0 0 1 ${cx - r * 0.72} ${cy + r * 0.25}Z" fill="${dark}" opacity=".7"/>
    <ellipse cx="${cx - r * 0.36}" cy="${cy - r * 0.36}" rx="${r * 0.26}" ry="${r * 0.17}" fill="${light}" opacity=".9" transform="rotate(-30 ${cx - r * 0.36} ${cy - r * 0.36})"/>
    ${star}
    <circle cx="${cx}" cy="${cy - r * 0.72}" r="${r * 0.12}" fill="#2f7d47"/>
  </g>`;
};

const tomatoBush = (flower = true) => `${ground(60, 112, 36)}
  <path d="M60 111 C58 94 54 82 46 72 M60 111 C62 94 68 82 78 74 M60 111 C60 96 60 82 60 64" stroke="#2f7d47" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  ${leafSvg(40, 88, 18, 8, -32, '#4fae5c')}
  ${leafSvg(82, 90, 18, 8, 30, '#439e55')}
  ${leafSvg(44, 102, 16, 7, 18, '#398f52')}
  ${leafSvg(78, 102, 16, 7, -16, '#4fae5c')}
  ${leafSvg(60, 60, 13, 6.5, -6, '#5cbc66')}
  ${flower
    ? [[44, 66], [74, 68], [60, 48]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-6.5" rx="3.4" ry="6" fill="#ffe27a" stroke="#b98a2f" stroke-width="1.6" transform="rotate(${a})"/>`).join('')}<circle r="3.2" fill="#ffb13d" stroke="#a8641b" stroke-width="1.6"/></g>`).join('')
    : ''}`;

/* ------------------------------- mushroom ------------------------------- */

const mushroomRipe = (capA = '#46e6d2', capB = '#1b9cb8', glow = '#49f2df') => `<g style="filter:drop-shadow(0 0 7px ${glow})">
  <ellipse cx="60" cy="76" rx="42" ry="30" fill="${glow}" opacity=".14"/>
  ${ground(60, 112, 34)}
  <path d="M24 106 C24 96 28 88 34 86 L42 92 C46 98 46 104 46 108 Z" fill="#dff5ec" stroke="${OUT}" stroke-width="3"/>
  <path d="M76 108 C76 98 78 92 84 88 C90 90 94 98 94 108 Z" fill="#dff5ec" stroke="${OUT}" stroke-width="3"/>
  <path d="M38 86 C38 80 42 78 46 78 L54 78 C58 82 56 90 52 92 Z" fill="${capA}" stroke="${OUT}" stroke-width="3"/>
  <path d="M66 92 C64 86 68 80 74 80 L82 82 C86 86 84 92 78 94 Z" fill="${capB}" stroke="${OUT}" stroke-width="3"/>
  <path d="M52 112 C48 98 48 84 52 76 L68 76 C72 86 72 100 68 112 Z" fill="#eef9f2" stroke="${OUT}" stroke-width="3.4"/>
  <path d="M60 80 C66 84 68 98 64 109 L68 109 C72 98 72 86 68 78 Z" fill="#bfe2da" opacity=".8"/>
  <path d="M26 66 C26 42 42 28 60 28 C78 28 94 42 94 66 C86 74 74 76 60 76 C46 76 34 74 26 66Z" fill="${capA}" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M60 29 C78 29 93 43 93 65 C87 71 76 74 62 75 C74 62 74 44 60 29Z" fill="${capB}" opacity=".75"/>
  <path d="M38 46 C42 37 50 33 58 32" stroke="#e8fffb" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M34 68 Q60 78 88 68" stroke="#0f6f88" stroke-width="2.4" fill="none" opacity=".55"/>
  <ellipse cx="46" cy="48" rx="5.2" ry="3.8" fill="#eafff9" transform="rotate(-20 46 48)"/>
  <ellipse cx="68" cy="40" rx="4.2" ry="3.2" fill="#eafff9" transform="rotate(12 68 40)"/>
  <ellipse cx="78" cy="54" rx="5.6" ry="4" fill="#eafff9" transform="rotate(24 78 54)"/>
  <ellipse cx="56" cy="60" rx="3.6" ry="2.8" fill="#eafff9"/>
  ${spark(24, 40, 4.5, '#c9fff7')}${spark(98, 44, 3.6, '#ffffff')}
</g>`;

const mushroomBud = (cap = '#46e6d2') => `${ground(60, 112, 30)}
  <path d="M46 112 C44 102 46 94 50 92 L56 94 C58 100 58 106 58 112 Z" fill="#eef9f2" stroke="${OUT}" stroke-width="3"/>
  <path d="M64 112 C64 102 66 94 70 92 L76 94 C80 100 78 108 76 112 Z" fill="#eef9f2" stroke="${OUT}" stroke-width="3"/>
  <ellipse cx="52" cy="90" rx="10" ry="12" fill="${cap}" stroke="${OUT}" stroke-width="3"/>
  <ellipse cx="72" cy="92" rx="8" ry="10" fill="#2fb8c8" stroke="${OUT}" stroke-width="3"/>
  <ellipse cx="48" cy="86" rx="2.6" ry="2" fill="#eafff9"/>`;

const mushroomYoung = () => `${ground(60, 112, 26)}
  <path d="M50 112 C50 104 50 100 52 98 M70 112 C70 104 70 100 68 98" stroke="#eef9f2" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="52" cy="98" rx="7" ry="5.5" fill="#46e6d2" stroke="${OUT}" stroke-width="2.8"/>
  <ellipse cx="68" cy="99" rx="6" ry="4.8" fill="#2fb8c8" stroke="${OUT}" stroke-width="2.8"/>
  <circle cx="59" cy="109" r="4" fill="#46e6d2" stroke="${OUT}" stroke-width="2.4"/>`;

/* ------------------------------- strawberry ------------------------------ */

const berry = (cx: number, cy: number, s: number, main = '#ff4d6d', dark = '#c2183f', petals = false, glow?: string) => `<g transform="translate(${cx} ${cy}) scale(${s})" ${glow ? `style="filter:drop-shadow(0 0 6px ${glow})"` : ''}>
  ${petals ? Array.from({ length: 9 }, (_, i) => `<ellipse cx="0" cy="-24" rx="5" ry="11" fill="#ffd23f" stroke="${OUT}" stroke-width="2.4" transform="rotate(${(i - 4) * 24})"/>`).join('') : ''}
  <path d="M-15 -11 C-17 2 -9 15 0 23 C9 15 17 2 15 -11 C11 -19 3 -19 0 -15 C-3 -19 -11 -19 -15 -11Z" fill="${main}" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M4 -10 C10 -4 11 6 2 20 C10 14 16 3 15 -10 Z" fill="${dark}" opacity=".65"/>
  <ellipse cx="-7" cy="-4" rx="3" ry="4.6" fill="#ffb3c1" opacity=".85" transform="rotate(20 -7 -4)"/>
  ${[[-9, 3], [0, 1], [8, 3], [-4, 10], [5, 10], [0, 16], [-10, -6], [7, -5]].map(([x, y]) => dot(x, y, 1.1, '#ffe08a')).join('')}
  ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-17" rx="4" ry="8" fill="#48b060" stroke="#1e6b3c" stroke-width="1.8" transform="rotate(${a})"/>`).join('')}
  <path d="M0 -16 L0 -26" stroke="#1e6b3c" stroke-width="3.4" stroke-linecap="round"/>
</g>`;

const strawberryFlower = (cx: number, cy: number, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})">
  ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="4.6" ry="8" fill="#fff7ee" stroke="${OUT}" stroke-width="2" transform="rotate(${a})"/>`).join('')}
  <circle r="4.4" fill="#ffcf4d" stroke="#a8641b" stroke-width="1.8"/>
</g>`;

const strawberryRipe = (main = '#ff4d6d', dark = '#c2183f', petals = false, glow?: string) => `${ground(60, 112, 36)}
  <path d="M60 108 C60 98 60 92 60 86" stroke="#2c7f48" stroke-width="4" stroke-linecap="round"/>
  ${leafSvg(38, 100, 21, 9, -28, '#48ad60')}
  ${leafSvg(82, 100, 21, 9, 28, '#3c9c56')}
  ${leafSvg(46, 88, 18, 8, -52, '#5cc070')}
  ${leafSvg(74, 88, 18, 8, 52, '#48ad60')}
  ${leafSvg(60, 82, 12, 6, -4, '#66ca76')}
  ${berry(40, 88, 0.92, main, dark, petals, glow)}
  ${berry(80, 88, 0.92, main, dark, petals, glow)}
  ${berry(60, 74, 1.02, main, dark, petals, glow)}`;

const strawberryBud = () => `${ground(60, 112, 34)}
  <path d="M60 108 C60 100 60 96 60 90" stroke="#2c7f48" stroke-width="4" stroke-linecap="round"/>
  ${leafSvg(40, 102, 20, 9, -26, '#48ad60')}
  ${leafSvg(80, 102, 20, 9, 26, '#3c9c56')}
  ${leafSvg(50, 90, 16, 7.5, -50, '#5cc070')}
  ${leafSvg(70, 90, 16, 7.5, 50, '#48ad60')}
  ${strawberryFlower(42, 86)}${strawberryFlower(78, 86)}${strawberryFlower(60, 76, 1.1)}`;

const strawberryYoung = () => `${ground(60, 112, 30)}
  ${leafSvg(46, 104, 17, 8, -24, '#48ad60')}
  ${leafSvg(74, 104, 17, 8, 24, '#3c9c56')}
  ${leafSvg(52, 94, 14, 7, -54, '#5cc070')}
  ${leafSvg(68, 94, 14, 7, 54, '#48ad60')}
  <ellipse cx="60" cy="94" rx="6" ry="7" fill="#66ca76" stroke="${OUT}" stroke-width="2.6"/>`;

/* -------------------------------- sunflower ------------------------------ */

const sunflowerHead = (cx: number, cy: number, r = 1, petals = 12, glow = true) => {
  const petalCount = Array.from({ length: petals }, (_, i) => {
    const a = (i * 360) / petals;
    return `<g transform="rotate(${a} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy - 27 * r}" rx="${8.4 * r}" ry="${18 * r}" fill="#ffd23f" stroke="${OUT}" stroke-width="3"/><path d="M${cx} ${cy - 39 * r} L${cx} ${cy - 18 * r}" stroke="#e0a31e" stroke-width="2" stroke-linecap="round"/></g>`;
  }).join('');
  return `<g ${glow ? 'style="filter:drop-shadow(0 0 8px rgba(255,210,70,.45))"' : ''}>
    ${petalCount}
    <circle cx="${cx}" cy="${cy}" r="${17.5 * r}" fill="#8a5322" stroke="${OUT}" stroke-width="3.4"/>
    <circle cx="${cx}" cy="${cy}" r="${12 * r}" fill="#a8682d"/>
    ${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return dot(cx + Math.cos(a) * 7.2 * r, cy + Math.sin(a) * 7.2 * r, 1.7 * r, '#5f3514'); }).join('')}
    <circle cx="${cx}" cy="${cy}" r="${3 * r}" fill="#5f3514"/>
    <path d="M${cx - 12 * r} ${cy - 9 * r} Q${cx - 6 * r} ${cy - 16 * r} ${cx + 3 * r} ${cy - 15 * r}" stroke="#ffe9a8" stroke-width="${2.4 * r}" fill="none" stroke-linecap="round" opacity=".55"/>
  </g>`;
};

const sunflowerRipe = () => `${ground(60, 112, 26)}
  <path d="M60 112 C58 94 56 76 60 52" stroke="#3f9a58" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M60 112 C58 94 56 76 60 52" stroke="#7bd27f" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6" transform="translate(-1.4 0)"/>
  ${leafSvg(42, 92, 20, 9, -32, '#4fb164')}
  ${leafSvg(78, 84, 20, 9, 28, '#42a25a')}
  ${sunflowerHead(61, 38, 1)}`;

const sunflowerBud = () => `${ground(60, 112, 24)}
  <path d="M60 112 C58 96 58 82 60 66" stroke="#3f9a58" stroke-width="5.4" fill="none" stroke-linecap="round"/>
  ${leafSvg(46, 94, 17, 8, -30, '#4fb164')}
  ${leafSvg(74, 90, 17, 8, 28, '#42a25a')}
  <g transform="translate(60 60)">
    ${Array.from({ length: 7 }, (_, i) => `<ellipse cx="0" cy="-9" rx="5" ry="10" fill="#ffd23f" stroke="${OUT}" stroke-width="2.4" transform="rotate(${(i - 3) * 26})"/>`).join('')}
    <ellipse cx="0" cy="0" rx="12" ry="15" fill="#58b76a" stroke="${OUT}" stroke-width="3"/>
    <path d="M-6 -8 Q0 -13 6 -8" stroke="#b8f0b0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </g>`;

const sunflowerYoung = () => `${ground(60, 112, 24)}
  <path d="M60 112 C58 102 58 94 60 84" stroke="#3f9a58" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="60" cy="84" rx="8" ry="9" fill="#58b76a" stroke="${OUT}" stroke-width="2.8"/>
  ${leafSvg(46, 102, 15, 7, -28, '#4fb164')}
  ${leafSvg(74, 100, 15, 7, 28, '#42a25a')}`;

/* --------------------------------- pumpkin ------------------------------- */

const pumpkinBody = (main = '#ff8f2e', light = '#ffb65c', dark = '#d8621e', stem = '#4f9a54') => `${ground(60, 112, 44)}
  ${leafSvg(26, 98, 22, 11, -22, '#3f9c5c')}
  ${leafSvg(96, 100, 22, 11, 24, '#358c52')}
  <path d="M86 92 C100 82 106 88 100 94 C96 98 90 94 94 90" stroke="#5cb56b" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="60" cy="84" rx="37" ry="26" fill="${main}" stroke="${OUT}" stroke-width="3.6"/>
  <path d="M40 62 C26 68 23 92 36 106 C30 94 32 76 44 66Z" fill="${dark}" opacity=".8"/>
  <path d="M60 58 C48 66 46 96 58 110 C52 96 52 72 60 58Z" fill="${dark}" opacity=".55"/>
  <path d="M60 58 C72 66 74 96 62 110 C68 96 68 72 60 58Z" fill="${dark}" opacity=".55"/>
  <path d="M80 64 C94 70 97 92 84 106 C90 94 88 76 76 66Z" fill="${dark}" opacity=".8"/>
  <ellipse cx="48" cy="72" rx="10" ry="5.5" fill="${light}" opacity=".85" transform="rotate(-24 48 72)"/>
  <path d="M55 60 C55 52 59 48 64 45 L71 47 C66 52 66 56 67 60 Z" fill="${stem}" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M67 58 C76 56 80 50 78 46" stroke="${stem}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;

/* --------------------------------- rubber -------------------------------- */

const rubberRipe = () => `${ground(60, 112, 32)}
  <g style="filter:drop-shadow(0 0 6px rgba(80,230,190,.35))">
    <path d="M66 98 C86 92 90 108 76 108 C68 108 68 98 78 98" stroke="#2ba98d" stroke-width="6.5" fill="none" stroke-linecap="round"/>
    <path d="M66 98 C86 92 90 108 76 108 C68 108 68 98 78 98" stroke="#63e6c4" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M50 112 C48 94 50 78 56 62 C58 56 60 52 63 48 L73 50 C68 62 66 80 69 112 Z" fill="#41cfa8" stroke="${OUT}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M56 104 C55 88 57 72 62 58" stroke="#c5ffef" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/>
    ${leafSvg(44, 58, 22, 11, -38, '#5ae0bb')}
    ${leafSvg(86, 52, 22, 11, 34, '#37bfa0')}
    ${leafSvg(64, 38, 22, 10, -12, '#7df0d0')}
    ${leafSvg(74, 72, 17, 8, 26, '#48d3b3')}
    <path d="M34 78 C30 84 34 90 38 86 C41 83 38 78 34 78Z" fill="#d6f7ff" stroke="#4f8fb3" stroke-width="2"/>
    <path d="M94 70 C90 77 94 83 98 79 C101 76 98 70 94 70Z" fill="#d6f7ff" stroke="#4f8fb3" stroke-width="2"/>
    ${spark(30, 42, 4, '#d5fff2')}${spark(98, 36, 3.4, '#ffffff')}
  </g>`;

const rubberBud = () => `${ground(60, 112, 28)}
  <path d="M52 112 C52 96 54 82 60 70 L68 72 C64 84 64 98 67 112 Z" fill="#41cfa8" stroke="${OUT}" stroke-width="3.3"/>
  ${leafSvg(48, 74, 17, 8, -38, '#5ae0bb')}
  ${leafSvg(78, 70, 17, 8, 32, '#37bfa0')}
  <path d="M64 54 C70 44 80 48 76 56 C73 61 66 58 70 52" stroke="#58e3c0" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M42 92 C38 98 42 104 46 100 C49 97 46 92 42 92Z" fill="#d6f7ff" stroke="#4f8fb3" stroke-width="2"/>`;

const rubberYoung = () => `${ground(60, 112, 24)}
  <path d="M55 112 C55 102 56 94 60 86 L66 88 C63 96 64 104 65 112 Z" fill="#41cfa8" stroke="${OUT}" stroke-width="3"/>
  ${leafSvg(50, 88, 14, 7, -34, '#5ae0bb')}
  ${leafSvg(72, 86, 14, 7, 30, '#37bfa0')}`;

/* --------------------------------- crystal ------------------------------- */

const crystalCluster = (
  col: { a: string; b: string; c: string; light: string; glow: string },
  scale = 1,
  withMoon = false,
) => {
  const s = scale;
  return `<g ${'style="filter:drop-shadow(0 0 8px ' + col.glow + ')"'}>
    ${ground(60, 112, 34 * s)}
    <ellipse cx="60" cy="86" rx="${40 * s}" ry="${26 * s}" fill="${col.glow}" opacity=".13"/>
    ${withMoon ? `<path d="M28 34 C14 44 15 64 30 72 C22 62 22 46 32 38 Z" fill="#ffe9a6" stroke="${OUT}" stroke-width="2.6" style="filter:drop-shadow(0 0 6px #ffe9a6)"/>` : ''}
    <polygon points="60,${112 - 98 * s} 72,${112 - 76 * s} 71,${112 - 26 * s} 62,${112 - 10 * s} 51,${112 - 20 * s} 48,${112 - 72 * s}" fill="${col.a}" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="60,${112 - 98 * s} 60,${112 - 12 * s} 51,${112 - 20 * s} 48,${112 - 72 * s}" fill="${col.light}" opacity=".62"/>
    <path d="M60 ${112 - 98 * s} L62 ${112 - 12 * s}" stroke="#ffffff" stroke-width="2" opacity=".55"/>
    <polygon points="29,${112 - 60 * s} 43,${112 - 70 * s} 48,${112 - 22 * s} 37,${112 - 10 * s} 24,${112 - 32 * s}" fill="${col.b}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="43,${112 - 70 * s} 46,${112 - 34 * s} 37,${112 - 10 * s} 34,${112 - 40 * s}" fill="${col.light}" opacity=".55"/>
    <polygon points="78,${112 - 64 * s} 93,${112 - 54 * s} 97,${112 - 28 * s} 84,${112 - 10 * s} 72,${112 - 22 * s}" fill="${col.c}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="78,${112 - 64 * s} 84,${112 - 10 * s} 79,${112 - 30 * s}" fill="#ffffff" opacity=".4"/>
    <polygon points="44,${112 - 16 * s} 54,${112 - 24 * s} 64,${112 - 18 * s} 58,${112 - 4 * s} 46,${112 - 4 * s}" fill="${col.b}" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>
    ${spark(24, 46 * s + 10, 4.4 * s, col.light)}${spark(98, 40 * s + 10, 3.6 * s, '#ffffff')}${spark(72, 24 * s + 4, 3.2 * s, col.light)}
  </g>`;
};

const crystalRipe = () => crystalCluster({ a: '#8f7cf6', b: '#59d8f2', c: '#ee9bff', light: '#d9d0ff', glow: '#9d7bff' }, 1);
const crystalBud = () => `<g style="filter:drop-shadow(0 0 6px #9d7bff)">${ground(60, 112, 24)}
  <polygon points="46,112 50,90 58,84 62,112" fill="#59d8f2" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="58,112 62,82 72,88 74,112" fill="#8f7cf6" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="62,82 66,94 64,110 76,110 72,88" fill="#d9d0ff" opacity=".55"/>
  ${spark(42, 80, 3.4, '#d9d0ff')}</g>`;
const crystalYoung = () => `<g style="filter:drop-shadow(0 0 5px #9d7bff)">${ground(60, 112, 20)}
  <polygon points="50,112 53,98 60,94 62,112" fill="#71dff5" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
  <polygon points="62,112 64,92 72,96 72,112" fill="#9f8cf8" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/></g>`;

/* ============================ HYBRID CROPS ============================== */

const glowcarrot = () => carrotRipe({ body: '#ffb347', shade: '#e8802e', light: '#ffe2a6', leaf: '#5cf2cf', leafDark: '#1a9e98', glow: '#5cf2cf' });

const suntomato = () => `${ground(60, 112, 36)}
  <path d="M60 111 C58 94 54 82 46 72 M60 111 C62 94 68 82 78 74 M60 111 C60 96 60 82 60 64" stroke="#2f7d47" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  ${leafSvg(40, 90, 18, 8, -32, '#4fae5c')}
  ${leafSvg(84, 92, 18, 8, 30, '#439e55')}
  ${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a} 60 46)"><ellipse cx="60" cy="20" rx="8" ry="16" fill="#ffd23f" stroke="${OUT}" stroke-width="2.6"/></g>`).join('')}
  ${tomatoFruit(42, 72, 13, '#ffb627', '#e06c12', '#fff0b8', true, '#ffb627')}
  ${tomatoFruit(77, 80, 12, '#ff9a1f', '#d65c0c', '#ffe2a1', true, '#ff9a1f')}
  ${tomatoFruit(61, 56, 15, '#ffc93d', '#e07812', '#fff4c4', true, '#ffd23f')}
  ${spark(26, 56, 4, '#fff0b8')}${spark(96, 62, 3.2, '#ffffff')}`;

const rubypumpkin = () => `${ground(60, 112, 44)}
  ${leafSvg(26, 98, 22, 11, -22, '#3f9c5c')}
  ${leafSvg(96, 100, 22, 11, 24, '#358c52')}
  <g style="filter:drop-shadow(0 0 7px rgba(255,70,110,.45))">
    <ellipse cx="60" cy="84" rx="37" ry="26" fill="#f2386a" stroke="${OUT}" stroke-width="3.6"/>
    <path d="M40 62 C26 68 23 92 36 106 C30 94 32 76 44 66Z" fill="#a51245" opacity=".85"/>
    <path d="M60 58 C48 66 46 96 58 110 C52 96 52 72 60 58Z" fill="#b8174e" opacity=".6"/>
    <path d="M60 58 C72 66 74 96 62 110 C68 96 68 72 60 58Z" fill="#b8174e" opacity=".6"/>
    <path d="M80 64 C94 70 97 92 84 106 C90 94 88 76 76 66Z" fill="#a51245" opacity=".85"/>
    <polygon points="44,72 54,66 58,82 48,90 40,84" fill="#ff9bb8" opacity=".75"/>
    <path d="M70 68 L75 86 L68 102" stroke="#ff9bb8" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M55 60 C55 52 59 48 64 45 L71 47 C66 52 66 56 67 60 Z" fill="#4f9a54" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
    ${spark(28, 56, 4.4, '#ffd0de')}${spark(94, 60, 3.6, '#ffffff')}
  </g>`;

const crystalmushroom = () => `<g style="filter:drop-shadow(0 0 8px #b58cff)">
  <ellipse cx="60" cy="76" rx="42" ry="30" fill="#b58cff" opacity=".14"/>
  ${ground(60, 112, 34)}
  <path d="M24 106 C24 96 28 88 34 86 L42 92 C46 98 46 104 46 108 Z" fill="#e6e0ff" stroke="${OUT}" stroke-width="3"/>
  <path d="M76 108 C76 98 78 92 84 88 C90 90 94 98 94 108 Z" fill="#e6e0ff" stroke="${OUT}" stroke-width="3"/>
  <path d="M52 112 C48 98 48 84 52 76 L68 76 C72 86 72 100 68 112 Z" fill="#efeaff" stroke="${OUT}" stroke-width="3.4"/>
  <path d="M60 80 C66 84 68 98 64 109 L68 109 C72 98 72 86 68 78 Z" fill="#c3b3ea" opacity=".8"/>
  <polygon points="60,22 80,40 88,64 74,74 46,74 30,64 40,40" fill="#a78bfa" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
  <polygon points="60,22 60,74 46,74 30,64 40,40" fill="#c7b5ff" opacity=".8"/>
  <polygon points="60,22 88,64 74,74 60,74" fill="#6ed9f2" opacity=".75"/>
  <path d="M60 22 L80 40 L88 64 M60 22 L60 74 M60 22 L40 40 L30 64" stroke="#ffffff" stroke-opacity=".45" stroke-width="2.2" fill="none"/>
  <polygon points="22,82 34,74 38,92 28,100" fill="#6ed9f2" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
  <polygon points="86,76 98,84 94,98 82,94" fill="#a78bfa" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
  ${spark(24, 42, 4.4, '#e6dcff')}${spark(98, 46, 3.6, '#ffffff')}
</g>`;

const sunstrawberry = () => strawberryRipe('#ff5a5f', '#c2183f', true, '#ffd23f');

const cosmicpumpkin = () => `<g style="filter:drop-shadow(0 0 8px #7c7bff)">
  ${ground(60, 112, 44)}
  ${leafSvg(26, 98, 22, 11, -22, '#3b4a94')}
  ${leafSvg(96, 100, 22, 11, 24, '#33418a')}
  <ellipse cx="60" cy="84" rx="40" ry="17" fill="none" stroke="#ffd76a" stroke-width="5" transform="rotate(-16 60 84)" opacity=".9"/>
  <ellipse cx="60" cy="84" rx="37" ry="26" fill="#3d3f9c" stroke="${OUT}" stroke-width="3.6"/>
  <path d="M40 62 C26 68 23 92 36 106 C30 94 32 76 44 66Z" fill="#1d1b5e" opacity=".9"/>
  <path d="M60 58 C48 66 46 96 58 110 C52 96 52 72 60 58Z" fill="#262470" opacity=".65"/>
  <path d="M60 58 C72 66 74 96 62 110 C68 96 68 72 60 58Z" fill="#262470" opacity=".65"/>
  <path d="M80 64 C94 70 97 92 84 106 C90 94 88 76 76 66Z" fill="#1d1b5e" opacity=".9"/>
  <ellipse cx="48" cy="72" rx="10" ry="5.5" fill="#8b8cf5" opacity=".7" transform="rotate(-24 48 72)"/>
  ${[[45, 90], [58, 76], [72, 92], [82, 78], [54, 100], [68, 66]].map(([x, y]) => spark(x, y, 3, '#ffe9a6')).join('')}
  <path d="M55 60 C55 52 59 48 64 45 L71 47 C66 52 66 56 67 60 Z" fill="#62c7a5" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <ellipse cx="60" cy="84" rx="40" ry="17" fill="none" stroke="#ffd76a" stroke-width="5" transform="rotate(-16 60 84)" opacity=".9" stroke-dasharray="118 134"/>
</g>`;

const mooncrystal = () => crystalCluster({ a: '#ffe7a3', b: '#b8e8ff', c: '#fff3cf', light: '#fffbe8', glow: '#ffe6a0' }, 1, true);

const spacecarrot = () => carrotRipe({ body: '#6d63e8', shade: '#3b2f9e', light: '#c4bdff', leaf: '#67e8f9', leafDark: '#2b7fb8', glow: '#8f8cff' })
  .replace('</g>', `${spark(58, 98, 3.4, '#ffe9a6')}${spark(66, 104, 2.6, '#ffffff')}<ellipse cx="60" cy="98" rx="34" ry="10" fill="none" stroke="#ffd76a" stroke-width="4" transform="rotate(-14 60 98)" opacity=".9"/></g>`);

/* ============================ THEMED MASCOTS ============================ */

const luffyMascot = () => `<g style="filter:drop-shadow(0 0 7px rgba(255,210,90,.4))">
  ${ground(60, 113, 30)}
  <path d="M84 94 C104 90 112 74 102 64 C94 57 86 65 93 72" stroke="${OUT}" stroke-width="11" fill="none" stroke-linecap="round"/>
  <path d="M84 94 C104 90 112 74 102 64 C94 57 86 65 93 72" stroke="#4fd9b0" stroke-width="6.4" fill="none" stroke-linecap="round"/>
  <path d="M60 113 C38 113 30 94 35 74 C40 56 60 48 60 48 C60 48 80 56 85 74 C90 94 82 113 60 113Z" fill="#4fd9b0" stroke="${OUT}" stroke-width="3.6"/>
  <path d="M40 82 C38 68 48 56 58 52" stroke="#bdffe9" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
  ${eyeOpen(51, 83, 7.4, '#e2a23e', '#1b2145', -0.6, 0.4)}${eyeOpen(72, 81, 7.4, '#e2a23e', '#1b2145', -0.6, 0.4)}
  <path d="M43 74 Q50 70 56 73 M67 72 Q73 69 80 72" stroke="${OUT}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${blush(44, 92, 7.5, 4)}${blush(80, 90, 7.5, 4)}
  <path d="M48 93 Q61 108 78 91 Q63 98 48 93Z" fill="#7c2438" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M51 94 Q63 99 75 93 L74 96 Q62 101 52 97Z" fill="#fff7ee"/>
  <ellipse cx="60" cy="47" rx="42" ry="10" fill="#f6c453" stroke="${OUT}" stroke-width="3.4"/>
  <path d="M36 45 C36 21 48 12 60 12 C72 12 84 21 84 45 Q60 52 36 45Z" fill="#ffd76a" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M37 41 Q60 48 83 41 L83 46 Q60 53 37 46Z" fill="#e14b4b" stroke="${OUT}" stroke-width="2.6"/>
  <path d="M44 38 C45 26 52 20 58 18 M50 38 C51 29 55 24 60 21 M62 40 C64 30 68 26 72 24" stroke="#d9a53a" stroke-width="2" fill="none" opacity=".65" stroke-linecap="round"/>
  ${spark(24, 60, 4.4, '#ffe9a6')}${spark(102, 48, 3.6, '#ffffff')}
</g>`;

const spacepumpkinMascot = () => `<g style="filter:drop-shadow(0 0 8px rgba(130,200,255,.45))">
  ${ground(60, 113, 38)}
  <ellipse cx="60" cy="86" rx="37" ry="25" fill="#ff8f2e" stroke="${OUT}" stroke-width="3.5"/>
  <path d="M40 64 C26 70 23 94 36 108 C30 96 32 78 44 68Z" fill="#d8621e" opacity=".8"/>
  <path d="M80 66 C94 72 97 94 84 108 C90 96 88 78 76 68Z" fill="#d8621e" opacity=".8"/>
  <path d="M56 62 C56 54 60 50 65 48 L71 50 C67 54 66 58 67 62Z" fill="#9fb4d8" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="66" cy="44" r="4.8" fill="#ff6b6b" stroke="${OUT}" stroke-width="2.6"/>
  <ellipse cx="60" cy="80" rx="47" ry="42" fill="#bfe9ff" opacity=".2" stroke="#d7f2ff" stroke-width="3.4"/>
  <path d="M24 66 C28 48 42 38 58 36" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
  ${eyeOpen(49, 86, 6.6, '#4a3bd6', '#1b2145', 0, 0)}${eyeOpen(72, 86, 6.6, '#4a3bd6', '#1b2145', 0, 0)}
  ${blush(42, 95, 6.5, 3.6)}${blush(80, 95, 6.5, 3.6)}
  ${catSmile(60, 94, 6)}
  ${spark(22, 48, 4, '#d7f2ff')}${spark(98, 44, 3.4, '#ffe9a6')}
</g>`;

const swordtomatoMascot = () => `<g>
  ${ground(60, 113, 34)}
  <path d="M88 102 L106 44" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/>
  <path d="M88 102 L106 44" stroke="#8fd06a" stroke-width="5" stroke-linecap="round"/>
  <path d="M92 88 L98 90 M98 68 L104 70" stroke="#3c7a43" stroke-width="3" stroke-linecap="round"/>
  <path d="M82 104 L92 98" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>
  <path d="M82 104 L92 98" stroke="#9a6238" stroke-width="5" stroke-linecap="round"/>
  <circle cx="59" cy="80" r="33" fill="#ff5a5f" stroke="${OUT}" stroke-width="3.6"/>
  <path d="M32 96 C42 108 72 112 86 94 C76 104 46 106 32 96Z" fill="#c2183f" opacity=".7"/>
  <ellipse cx="42" cy="64" rx="9" ry="5.5" fill="#ffb3b8" opacity=".8" transform="rotate(-32 42 64)"/>
  ${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="59" cy="44" rx="5" ry="12" fill="#48b060" stroke="#1e6b3c" stroke-width="2.4" transform="rotate(${a} 59 50)"/>`).join('')}
  <path d="M30 68 Q59 58 88 68 L88 75 Q59 66 30 75Z" fill="#e14b4b" stroke="${OUT}" stroke-width="2.8"/>
  <path d="M86 68 C98 64 102 72 108 68 C102 76 98 78 90 76Z" fill="#e14b4b" stroke="${OUT}" stroke-width="2.6"/>
  ${eyeOpen(48, 84, 6.4, '#5b2c1f', '#1b2145', 1, 0)}${eyeOpen(70, 84, 6.4, '#5b2c1f', '#1b2145', 1, 0)}
  <path d="M40 75 L55 79 M78 75 L63 79" stroke="${OUT}" stroke-width="3.2" stroke-linecap="round"/>
  ${blush(40, 94, 6, 3.4)}${blush(78, 94, 6, 3.4)}
  <path d="M54 96 Q62 101 70 94" stroke="${OUT}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  ${spark(22, 56, 4, '#ffe9a6')}
</g>`;

const chefmushroomMascot = () => `<g style="filter:drop-shadow(0 0 7px rgba(73,242,223,.45))">
  ${ground(60, 113, 32)}
  <path d="M92 98 L104 80" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
  <path d="M92 98 L104 80" stroke="#7a5a44" stroke-width="3.6" stroke-linecap="round"/>
  <ellipse cx="104" cy="70" rx="17" ry="11" fill="#3a3f5c" stroke="${OUT}" stroke-width="3.4" transform="rotate(-24 104 70)"/>
  <path d="M90 76 C90 62 98 54 108 54 C116 58 118 68 114 76Z" fill="#46e6d2" stroke="${OUT}" stroke-width="3.2"/>
  <path d="M46 113 C42 102 42 90 48 84 L72 84 C78 92 76 104 72 113Z" fill="#eef9f2" stroke="${OUT}" stroke-width="3.5"/>
  <path d="M60 86 C66 90 68 102 64 111 L72 111 C76 100 74 90 68 85Z" fill="#bfe2da" opacity=".8"/>
  <path d="M26 74 C26 50 42 38 60 38 C78 38 94 50 94 74 C86 82 74 84 60 84 C46 84 34 82 26 74Z" fill="#46e6d2" stroke="${OUT}" stroke-width="3.6"/>
  <path d="M60 39 C78 39 93 51 93 73 C87 79 76 82 62 83 C74 70 74 52 60 39Z" fill="#1b9cb8" opacity=".7"/>
  <ellipse cx="46" cy="58" rx="5" ry="3.6" fill="#eafff9" transform="rotate(-20 46 58)"/>
  <ellipse cx="76" cy="62" rx="5.2" ry="3.8" fill="#eafff9" transform="rotate(20 76 62)"/>
  <path d="M34 42 C34 30 42 26 48 28 C50 18 62 16 66 26 C76 22 84 30 80 40 L84 46 Q60 54 34 46Z" fill="#fffaf2" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M36 42 Q60 50 82 42 L82 50 Q60 57 36 50Z" fill="#f0e4d2" stroke="${OUT}" stroke-width="3"/>
  ${eyeOpen(48, 68, 5.8, '#2f7d8f', '#1b2145', 0, 0)}${eyeOpen(70, 68, 5.8, '#2f7d8f', '#1b2145', 0, 0)}
  ${blush(42, 76, 6, 3.4)}${blush(78, 76, 6, 3.4)}
  ${smile(59, 76, 5.4)}
  <path d="M100 44 C104 38 100 34 104 28 M108 46 C112 42 110 36 112 32" stroke="#d7f2ff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
</g>`;

const angelstrawberryMascot = () => `<g style="filter:drop-shadow(0 0 8px rgba(255,225,150,.5))">
  ${ground(60, 113, 30)}
  <ellipse cx="60" cy="18" rx="21" ry="6" fill="none" stroke="#ffe27a" stroke-width="4.4"/>
  <ellipse cx="60" cy="18" rx="21" ry="6" fill="none" stroke="#fff6c9" stroke-width="1.8"/>
  <path d="M34 84 C12 70 8 48 22 42 C28 40 32 46 28 52 C24 58 30 66 40 72Z" fill="#eaf6ff" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M86 84 C108 70 112 48 98 42 C92 40 88 46 92 52 C96 58 90 66 80 72Z" fill="#eaf6ff" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M22 54 Q14 60 18 68 M26 62 Q20 70 28 76 M98 54 Q106 60 102 68 M94 62 Q100 70 92 76" stroke="#a8c9f5" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M44 56 C44 46 50 40 60 40 C70 40 76 46 76 56 C64 62 56 62 44 56Z" fill="#ff5a6d" stroke="${OUT}" stroke-width="3.4"/>
  <path d="M60 42 C76 46 86 62 82 82 C78 100 68 109 60 113 C52 109 42 100 38 82 C34 62 44 46 60 42Z" fill="#ff4d6d" stroke="${OUT}" stroke-width="3.6"/>
  <path d="M64 44 C78 52 84 68 80 86 C76 102 66 109 60 113 C70 104 74 86 72 70 C70 58 66 50 64 44Z" fill="#c2183f" opacity=".65"/>
  <ellipse cx="47" cy="66" rx="4.5" ry="7" fill="#ffb3c1" opacity=".85" transform="rotate(18 47 66)"/>
  ${[[50, 84], [58, 78], [68, 82], [54, 96], [66, 94], [62, 104], [46, 76], [72, 72]].map(([x, y]) => dot(x, y, 1.3, '#ffe08a')).join('')}
  ${eyeHappy(49, 78, 6.4)}${eyeHappy(71, 78, 6.4)}
  ${blush(42, 87, 6.5, 3.6)}${blush(78, 87, 6.5, 3.6)}
  ${smile(60, 88, 5.6)}
  ${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="60" cy="42" rx="4.6" ry="9" fill="#48b060" stroke="#1e6b3c" stroke-width="2.2" transform="rotate(${a} 60 48)"/>`).join('')}
  ${spark(20, 32, 4, '#fff4c9')}${spark(102, 34, 3.4, '#ffffff')}${spark(90, 60, 2.8, '#fff4c9')}
</g>`;

const witchcarrotMascot = () => `<g style="filter:drop-shadow(0 0 7px rgba(190,140,255,.45))">
  ${ground(60, 113, 28)}
  <path d="M96 104 L102 50" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
  <path d="M96 104 L102 50" stroke="#8a5a3c" stroke-width="3.8" stroke-linecap="round"/>
  ${spark(102, 40, 10, '#ffe27a')}${spark(102, 40, 5.5, '#ffffff')}
  <path d="M42 56 C44 40 52 32 60 32 C70 32 76 44 78 58 C74 84 66 106 60 114 C52 104 46 82 42 56Z" fill="#ff9a3d" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M60 34 C70 36 76 46 78 58 C74 84 66 106 60 114 C68 98 72 76 70 58 C68 46 64 40 60 34Z" fill="#d8621e" opacity=".75"/>
  <path d="M47 64 Q50 84 56 102" stroke="#ffd28c" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M48 94 Q60 100 70 94 M51 84 Q60 89 69 84" stroke="#d8621e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  ${eyeOpen(52, 70, 6.4, '#7c3aed', '#1b2145', 0, 0)}${eyeOpen(69, 70, 6.4, '#7c3aed', '#1b2145', 0, 0)}
  ${blush(45, 79, 6, 3.4)}${blush(75, 79, 6, 3.4)}
  ${catSmile(60, 82, 5.4)}
  <path d="M60 34 C52 20 70 8 88 12 C78 16 74 24 76 34Z" fill="#5b3fa8" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
  <ellipse cx="59" cy="36" rx="34" ry="10" fill="#6d4fc4" stroke="${OUT}" stroke-width="3.4"/>
  <path d="M40 31 C44 14 56 4 68 2 C66 12 72 24 80 32 Q60 38 40 31Z" fill="#6d4fc4" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M42 28 Q60 34 79 28 L79 34 Q60 40 41 34Z" fill="#ffd76a" stroke="${OUT}" stroke-width="2.6"/>
  ${spark(34, 46, 4, '#ffe27a')}${spark(28, 30, 2.8, '#ffffff')}${spark(86, 62, 3, '#e9d5ff')}
</g>`;

const catcrystalMascot = () => `<g style="filter:drop-shadow(0 0 8px rgba(140,220,255,.55))">
  ${ground(60, 113, 32)}
  <path d="M78 104 C96 102 104 90 96 82" stroke="${OUT}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M78 104 C96 102 104 90 96 82" stroke="#7fdcf5" stroke-width="5" fill="none" stroke-linecap="round"/>
  <polygon points="30,62 32,22 56,42" fill="#8f7cf6" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="34,52 35,30 49,42" fill="#f0a8ff" opacity=".8"/>
  <polygon points="90,62 88,22 64,42" fill="#8f7cf6" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
  <polygon points="86,52 85,30 71,42" fill="#f0a8ff" opacity=".8"/>
  <polygon points="60,30 90,54 94,86 78,108 42,108 26,86 30,54" fill="#7fd8f2" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
  <polygon points="60,30 60,108 42,108 26,86 30,54" fill="#b6efff" opacity=".6"/>
  <polygon points="60,30 90,54 94,86 78,108 60,108" fill="#8f7cf6" opacity=".45"/>
  <path d="M60 30 L60 108 M30 54 L60 72 L90 54" stroke="#ffffff" stroke-opacity=".4" stroke-width="2.2" fill="none"/>
  ${eyeOpen(48, 72, 6.8, '#ffb13d', '#1b2145', 0, 0)}${eyeOpen(72, 72, 6.8, '#ffb13d', '#1b2145', 0, 0)}
  <path d="M34 80 L22 76 M34 86 L22 88 M86 80 L98 76 M86 86 L98 88" stroke="${OUT}" stroke-width="2.8" stroke-linecap="round"/>
  ${blush(41, 82, 6, 3.4, '#ff8fd1')}${blush(79, 82, 6, 3.4, '#ff8fd1')}
  ${catSmile(60, 82, 5.6)}
  ${spark(22, 44, 4, '#e6dcff')}${spark(100, 40, 3.4, '#ffffff')}${spark(96, 72, 2.8, '#ffe9a6')}
</g>`;

const heroflowerMascot = () => `<g style="filter:drop-shadow(0 0 7px rgba(255,210,70,.4))">
  ${ground(60, 113, 26)}
  <path d="M40 70 C12 76 8 100 26 108 C24 96 34 88 48 86Z" fill="#e14b4b" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M52 112 C54 98 56 86 60 76" stroke="#3f9a58" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${leafSvg(44, 102, 17, 8, -32, '#4fb164')}
  ${leafSvg(76, 102, 17, 8, 26, '#42a25a')}
  ${Array.from({ length: 11 }, (_, i) => { const a = i * (360 / 11); return `<g transform="rotate(${a} 60 52)"><ellipse cx="60" cy="23" rx="8" ry="16" fill="#ffd23f" stroke="${OUT}" stroke-width="3"/></g>`; }).join('')}
  <circle cx="60" cy="52" r="21" fill="#8a5322" stroke="${OUT}" stroke-width="3.4"/>
  <path d="M40 46 Q60 32 80 46 L76 52 Q60 42 44 52Z" fill="#e14b4b" stroke="${OUT}" stroke-width="2.8"/>
  <ellipse cx="52" cy="48" rx="6.5" ry="4.2" fill="#fff7ee" stroke="${OUT}" stroke-width="2.2"/>
  <ellipse cx="68" cy="48" rx="6.5" ry="4.2" fill="#fff7ee" stroke="${OUT}" stroke-width="2.2"/>
  <circle cx="52" cy="49" r="2" fill="${OUT}"/><circle cx="68" cy="49" r="2" fill="${OUT}"/>
  ${smile(60, 57, 6, '#fff3d6', OUT)}
  <circle cx="44" cy="74" r="7" fill="#ffe27a" stroke="${OUT}" stroke-width="3"/>
  <circle cx="76" cy="76" r="7" fill="#ffe27a" stroke="${OUT}" stroke-width="3"/>
  ${spark(22, 46, 4, '#ffe9a6')}${spark(100, 58, 3.4, '#ffffff')}
</g>`;

/* ============================== REGISTRY ================================ */

const REG: Record<string, (stage: Stage) => string> = {
  carrot: (s) => s === 3 ? carrotRipe({ body: '#ff8f3f', shade: '#df6a28', light: '#ffd08a', leaf: '#58c46a', leafDark: '#2f8b54' }) : s === 2 ? carrotBud() : s === 1 ? carrotYoung() : sprout(),
  tomato: (s) => s === 3 ? `${ground(60, 112, 36)}
      <path d="M60 111 C58 94 54 82 46 72 M60 111 C62 94 68 82 78 74 M60 111 C60 96 60 82 60 64" stroke="#2f7d47" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      ${leafSvg(40, 90, 18, 8, -32, '#4fae5c')}${leafSvg(82, 92, 18, 8, 30, '#439e55')}${leafSvg(44, 102, 15, 7, 18, '#398f52')}${leafSvg(78, 102, 15, 7, -16, '#4fae5c')}${leafSvg(60, 60, 13, 6.5, -6, '#5cbc66')}
      ${tomatoFruit(42, 72, 13, '#ff5a5f', '#c2183f', '#ffc2c4')}${tomatoFruit(77, 80, 12, '#ff5a5f', '#c2183f', '#ffc2c4')}${tomatoFruit(61, 54, 15, '#ff666a', '#c2183f', '#ffc9cb')}`
    : s === 2 ? tomatoBush(true) : s === 1 ? tomatoBush(false) : sprout(),
  mushroom: (s) => s === 3 ? mushroomRipe() : s === 2 ? mushroomBud() : s === 1 ? mushroomYoung() : sprout('#8fe8dc'),
  strawberry: (s) => s === 3 ? strawberryRipe() : s === 2 ? strawberryBud() : s === 1 ? strawberryYoung() : sprout(),
  sunflower: (s) => s === 3 ? sunflowerRipe() : s === 2 ? sunflowerBud() : s === 1 ? sunflowerYoung() : sprout(),
  pumpkin: (s) => s === 3 ? pumpkinBody() : s === 2 ? `${ground(60, 112, 34)}
      <path d="M60 110 C58 96 58 86 62 76" stroke="#3f9a58" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${leafSvg(42, 102, 20, 10, -26, '#3f9c5c')}${leafSvg(80, 102, 20, 10, 24, '#358c52')}
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="62" cy="64" rx="6" ry="12" fill="#ffd23f" stroke="${OUT}" stroke-width="2.6" transform="rotate(${a} 62 72)"/>`).join('')}
      <circle cx="62" cy="74" r="8" fill="#7ccf6a" stroke="${OUT}" stroke-width="2.8"/>`
    : s === 1 ? `${ground(60, 112, 28)}${leafSvg(48, 104, 17, 8, -24, '#3f9c5c')}${leafSvg(73, 104, 17, 8, 24, '#358c52')}<path d="M60 110 C62 100 68 94 76 92" stroke="#5cb56b" stroke-width="3.6" fill="none" stroke-linecap="round"/>` : sprout('#8bd46a', '#3d8f52'),
  rubber: (s) => s === 3 ? rubberRipe() : s === 2 ? rubberBud() : s === 1 ? rubberYoung() : sprout('#7ff0d0', '#1fa08f'),
  crystal: (s) => s === 3 ? crystalRipe() : s === 2 ? crystalBud() : s === 1 ? crystalYoung() : sprout('#b3e9ff', '#5b8fd6'),

  glowcarrot: (s) => s === 3 ? glowcarrot() : s === 2 ? carrotBud('#5cf2cf', '#1a9e98') : s === 1 ? carrotYoung('#5cf2cf', '#1a9e98') : sprout('#a8fbe9'),
  suntomato: (s) => s === 3 ? suntomato() : s === 2 ? tomatoBush(true) : s === 1 ? tomatoBush(false) : sprout('#8bd46a'),
  rubypumpkin: (s) => s === 3 ? rubypumpkin() : s === 2 ? `${ground(60, 112, 34)}<path d="M60 110 C58 96 58 86 62 76" stroke="#c21f4d" stroke-width="5" fill="none" stroke-linecap="round"/>${leafSvg(42, 102, 20, 10, -26, '#e0517c')}${leafSvg(80, 102, 20, 10, 24, '#c93a68')}<circle cx="62" cy="74" r="9" fill="#ff7a9c" stroke="${OUT}" stroke-width="2.8"/>` : s === 1 ? `${ground(60, 112, 28)}${leafSvg(48, 104, 17, 8, -24, '#e0517c')}${leafSvg(73, 104, 17, 8, 24, '#c93a68')}` : sprout('#ff9bb8', '#b53f68'),
  crystalmushroom: (s) => s === 3 ? crystalmushroom() : s === 2 ? mushroomBud('#a78bfa') : s === 1 ? mushroomYoung() : sprout('#d5c8ff', '#6f5bd0'),
  sunstrawberry: (s) => s === 3 ? sunstrawberry() : s === 2 ? strawberryBud() : s === 1 ? strawberryYoung() : sprout('#ffd76a', '#b8892f'),
  cosmicpumpkin: (s) => s === 3 ? cosmicpumpkin() : s === 2 ? `${ground(60, 112, 34)}<path d="M60 110 C58 96 58 86 62 76" stroke="#5b5bd6" stroke-width="5" fill="none" stroke-linecap="round"/>${leafSvg(42, 102, 20, 10, -26, '#4a55b8')}${leafSvg(80, 102, 20, 10, 24, '#3b4599')}<circle cx="62" cy="74" r="9" fill="#6b6be0" stroke="${OUT}" stroke-width="2.8"/>${spark(62, 66, 3, '#ffe9a6')}` : s === 1 ? `${ground(60, 112, 28)}${leafSvg(48, 104, 17, 8, -24, '#4a55b8')}${leafSvg(73, 104, 17, 8, 24, '#3b4599')}` : sprout('#9da6ff', '#4a55b8'),
  mooncrystal: (s) => s === 3 ? mooncrystal() : s === 2 ? crystalBud() : s === 1 ? crystalYoung() : sprout('#fff0c2', '#c7a258'),
  spacecarrot: (s) => s === 3 ? spacecarrot() : s === 2 ? carrotBud('#67e8f9', '#2b7fb8') : s === 1 ? carrotYoung('#67e8f9', '#2b7fb8') : sprout('#b9c4ff', '#5b5bd6'),

  luffy: () => luffyMascot(),
  spacepumpkin: () => spacepumpkinMascot(),
  swordtomato: () => swordtomatoMascot(),
  chefmushroom: () => chefmushroomMascot(),
  angelstrawberry: () => angelstrawberryMascot(),
  witchcarrot: () => witchcarrotMascot(),
  catcrystal: () => catcrystalMascot(),
  heroflower: () => heroflowerMascot(),
};

export function cropArt(id: string, stage: Stage = 3): string {
  const fn = REG[id];
  if (!fn) return sprout();
  return wrap(fn(stage), stage === 3 ? 'ripe' : 'growing');
}

export function cropIcon(id: string, size = 72, cls = ''): string {
  return `<svg class="crop-icon ${cls}" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${cropArt(id, 3)}</svg>`;
}
