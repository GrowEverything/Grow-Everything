/* Grow Everything — night camp garden background (original SVG scene) */

const OUT = '#1a1c3a';

function seeded(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pine(x: number, baseY: number, h: number, fill: string, op = 1): string {
  const w = h * 0.4;
  return `<g opacity="${op}">
    <rect x="${x - h * 0.035}" y="${baseY - h * 0.14}" width="${h * 0.07}" height="${h * 0.18}" fill="${fill}"/>
    <polygon points="${x},${baseY - h} ${x + w * 0.48},${baseY - h * 0.62} ${x + w * 0.26},${baseY - h * 0.62} ${x + w * 0.7},${baseY - h * 0.3} ${x + w * 0.38},${baseY - h * 0.3} ${x + w},${baseY} ${x - w},${baseY} ${x - w * 0.38},${baseY - h * 0.3} ${x - w * 0.7},${baseY - h * 0.3} ${x - w * 0.26},${baseY - h * 0.62} ${x - w * 0.48},${baseY - h * 0.62}" fill="${fill}"/>
  </g>`;
}

function starSpark(x: number, y: number, s: number, fill: string, op: number): string {
  return `<path d="M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z" fill="${fill}" opacity="${op}"/>`;
}

function flower(x: number, y: number, color: string, s = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 C-2 -8 -1 -14 1 -19" stroke="#3a8a66" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="-5" cy="-4" rx="5" ry="2.6" fill="#3f9a70" transform="rotate(-28 -5 -4)"/>
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5.6" rx="3" ry="4.8" fill="${color}" transform="rotate(${a} 0 -20)"/>`).join('')}
    <circle cx="0" cy="-20" r="3" fill="#ffe27a"/>
  </g>`;
}

function grassTuft(x: number, y: number, s = 1, color = '#1d4a4a'): string {
  return `<path d="M${x} ${y} C${x - 4 * s} ${y - 12 * s} ${x - 9 * s} ${y - 16 * s} ${x - 12 * s} ${y - 22 * s} C${x - 5 * s} ${y - 18 * s} ${x - 2 * s} ${y - 10 * s} ${x} ${y} C${x + 1 * s} ${y - 12 * s} ${x + 4 * s} ${y - 20 * s} ${x + 8 * s} ${y - 26 * s} C${x + 5 * s} ${y - 14 * s} ${x + 3 * s} ${y - 6 * s} ${x} ${y} C${x + 5 * s} ${y - 10 * s} ${x + 10 * s} ${y - 12 * s} ${x + 15 * s} ${y - 14 * s} C${x + 9 * s} ${y - 8 * s} ${x + 4 * s} ${y - 3 * s} ${x} ${y}Z" fill="${color}" opacity=".9"/>`;
}

function firefliesStatic(): string {
  const pts = [[355, 640], [470, 590], [640, 690], [905, 620], [1015, 700], [1120, 590], [300, 760], [840, 720], [730, 650], [1240, 740]];
  return pts.map(([x, y], i) => `<g class="ff-dot" style="animation-delay:${(-i * 0.7).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="8" fill="#ffe27a" opacity=".16"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff3b0"/></g>`).join('');
}

const SCENE = /* html */ `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#070b2a"/><stop offset=".32" stop-color="#141646"/>
      <stop offset=".58" stop-color="#2f2468"/><stop offset=".8" stop-color="#5b3a7a"/><stop offset="1" stop-color="#8f517e"/>
    </linearGradient>
    <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffe9a6" stop-opacity=".42"/><stop offset=".4" stop-color="#ffd88a" stop-opacity=".16"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="moonGrad" cx="38%" cy="34%" r="75%">
      <stop offset="0" stop-color="#fff8dd"/><stop offset=".55" stop-color="#ffe8a6"/><stop offset="1" stop-color="#f4c96f"/>
    </radialGradient>
    <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b3a4a"/><stop offset=".35" stop-color="#132d3c"/><stop offset="1" stop-color="#091524"/>
    </linearGradient>
    <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffcf6b" stop-opacity=".55"/><stop offset=".55" stop-color="#ff9c4d" stop-opacity=".18"/><stop offset="1" stop-color="#ff9c4d" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tentInside" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe7a8"/><stop offset=".6" stop-color="#ffb45e"/><stop offset="1" stop-color="#c0643e"/>
    </linearGradient>
    <linearGradient id="auroraA" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5ce6c0" stop-opacity="0"/><stop offset=".3" stop-color="#5ce6c0" stop-opacity=".55"/><stop offset=".65" stop-color="#8f8cff" stop-opacity=".55"/><stop offset="1" stop-color="#ff8fd1" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="auroraB" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b28dff" stop-opacity="0"/><stop offset=".45" stop-color="#b28dff" stop-opacity=".45"/><stop offset="1" stop-color="#6be0c2" stop-opacity="0"/>
    </linearGradient>
    <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
    <filter id="tinyBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
    <radialGradient id="soilGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5ce6c0" stop-opacity=".16"/><stop offset="1" stop-color="#5ce6c0" stop-opacity="0"/></radialGradient>
  </defs>

  <!-- sky -->
  <rect width="1440" height="900" fill="url(#sky)"/>

  <!-- aurora / milky way wisps -->
  <g filter="url(#softBlur)">
    <path d="M-80 250 C220 120 430 290 720 190 C980 100 1210 220 1520 120" stroke="url(#auroraA)" stroke-width="86" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M-60 380 C280 290 430 400 760 310 C1040 235 1240 320 1500 250" stroke="url(#auroraB)" stroke-width="58" fill="none" stroke-linecap="round" opacity=".42"/>
  </g>

  <!-- stars -->
  <g class="scene-stars">
    ${Array.from({ length: 130 }, (_, i) => {
      const r = seeded(1337 + i * 17);
      const x = Math.round(r() * 1440);
      const y = Math.round(r() * 520);
      const rad = +(0.7 + r() * 1.7).toFixed(2);
      const colors = ['#ffffff', '#fff3c9', '#cfe8ff', '#ffe3c2'];
      const col = colors[Math.floor(r() * colors.length)];
      const op = +(0.35 + r() * 0.6).toFixed(2);
      const twinkle = i % 5 === 0 ? ` class="tw" style="animation-delay:${(-r() * 5).toFixed(1)}s"` : '';
      return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" opacity="${op}"${twinkle}/>`;
    }).join('')}
    ${starSpark(180, 96, 8, '#fff3c9', 0.9)}${starSpark(420, 168, 6, '#cfe8ff', 0.8)}${starSpark(760, 84, 9, '#fff3c9', 0.85)}${starSpark(980, 210, 5, '#ffffff', 0.8)}${starSpark(1320, 72, 7, '#ffe3c2', 0.9)}${starSpark(590, 260, 4, '#ffffff', 0.7)}${starSpark(130, 300, 5, '#cfe8ff', 0.7)}
  </g>

  <!-- moon -->
  <g>
    <circle cx="1130" cy="168" r="220" fill="url(#moonHalo)"/>
    <circle cx="1130" cy="168" r="96" fill="#ffe9a6" opacity=".1"/>
    <circle cx="1130" cy="168" r="66" fill="url(#moonGrad)"/>
    <ellipse cx="1108" cy="146" rx="14" ry="10" fill="#edc57d" opacity=".55" transform="rotate(-24 1108 146)"/>
    <ellipse cx="1152" cy="182" rx="18" ry="12" fill="#edc57d" opacity=".45" transform="rotate(18 1152 182)"/>
    <ellipse cx="1116" cy="196" rx="9" ry="6" fill="#edc57d" opacity=".5"/>
    <circle cx="1152" cy="146" r="5" fill="#edc57d" opacity=".45"/>
    <path d="M1090 128 C1106 110 1138 104 1160 116" stroke="#fffbe9" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
  </g>

  <!-- clouds near moon & horizon -->
  <g filter="url(#softBlur)" opacity=".55">
    <ellipse cx="1010" cy="214" rx="150" ry="22" fill="#5b4699"/>
    <ellipse cx="1240" cy="242" rx="170" ry="20" fill="#6b4c9e"/>
    <ellipse cx="820" cy="330" rx="210" ry="26" fill="#4d3a91" opacity=".8"/>
    <ellipse cx="190" cy="360" rx="190" ry="24" fill="#4d3a91" opacity=".65"/>
  </g>

  <!-- far mountains -->
  <path d="M0 520 L90 462 L190 500 L300 424 L410 492 L520 448 L640 506 L760 430 L880 492 L990 452 L1110 504 L1230 438 L1340 492 L1440 456 L1440 640 L0 640 Z" fill="#2c2869" opacity=".85"/>
  <path d="M0 560 L120 500 L250 536 L380 470 L520 538 L660 486 L800 544 L950 494 L1100 544 L1260 486 L1440 532 L1440 660 L0 660 Z" fill="#242460"/>

  <!-- pine ridge (back) -->
  <g>
    ${Array.from({ length: 26 }, (_, i) => {
      const r = seeded(555 + i * 31);
      const x = Math.round(i * 58 + r() * 26 - 10);
      const edge = i < 4 || i > 21;
      const h = edge ? 88 + r() * 46 : 44 + r() * 34;
      const base = edge ? 610 + r() * 14 : 566 + r() * 16;
      return pine(x, base, h, i % 2 ? '#182354' : '#1c2a5c', 0.95);
    }).join('')}
  </g>

  <!-- big framing pines left / right -->
  ${pine(42, 720, 250, '#0c1740')}
  ${pine(112, 700, 190, '#0f1d4a', 0.95)}
  ${pine(1408, 730, 270, '#0b153c')}
  ${pine(1332, 696, 190, '#0f1d4a', 0.95)}

  <!-- ground / clearing -->
  <path d="M0 606 C210 566 430 598 710 582 C985 566 1210 596 1440 604 L1440 900 L0 900 Z" fill="url(#groundGrad)"/>
  <path d="M0 606 C210 566 430 598 710 582 C985 566 1210 596 1440 604" stroke="#2a5560" stroke-width="5" fill="none" opacity=".55"/>
  <!-- soft glow patches on meadow -->
  <ellipse cx="720" cy="760" rx="520" ry="160" fill="url(#soilGlow)"/>
  <path d="M470 900 C560 800 640 742 730 704 C790 680 840 664 900 664 C850 690 800 716 760 756 C690 820 660 868 640 900 Z" fill="#234455" opacity=".55"/>
  <path d="M520 900 C600 812 680 764 760 730" stroke="#3a6a6e" stroke-width="3" stroke-dasharray="3 16" fill="none" opacity=".5" stroke-linecap="round"/>

  <!-- little meadow grass and flowers -->
  ${Array.from({ length: 26 }, (_, i) => {
    const r = seeded(900 + i * 13);
    const x = Math.round(r() * 1440);
    const y = Math.round(640 + r() * 240);
    return grassTuft(x, y, 0.7 + r() * 0.5, i % 3 === 0 ? '#215453' : '#1a4648');
  }).join('')}
  ${flower(338, 838, '#ff9ec2', 1)}${flower(386, 862, '#ffe27a', 0.85)}${flower(584, 842, '#bfe6ff', 0.95)}${flower(1046, 850, '#ffb38a', 1)}${flower(1122, 828, '#c8b6ff', 0.9)}${flower(1254, 846, '#ffe27a', 0.9)}${flower(230, 800, '#ffd0dc', 0.8)}

  <!-- mushrooms near left -->
  <g transform="translate(300 780)">
    <ellipse cx="0" cy="24" rx="34" ry="7" fill="#091524" opacity=".5"/>
    <rect x="-8" y="2" width="15" height="22" rx="6" fill="#f6ead8" stroke="${OUT}" stroke-width="2.6"/>
    <path d="M-26 6 C-26 -12 -14 -22 0 -22 C14 -22 26 -12 26 6 C18 12 8 13 0 13 C-8 13 -18 12 -26 6Z" fill="#ff8fa8" stroke="${OUT}" stroke-width="2.8"/>
    <ellipse cx="-9" cy="-8" rx="5" ry="3.4" fill="#fff3e6"/><ellipse cx="9" cy="-4" rx="4" ry="3" fill="#fff3e6"/>
    <g transform="translate(42 16) scale(.72)">
      <rect x="-8" y="2" width="15" height="22" rx="6" fill="#f6ead8" stroke="${OUT}" stroke-width="2.6"/>
      <path d="M-26 6 C-26 -12 -14 -22 0 -22 C14 -22 26 -12 26 6 C18 12 8 13 0 13 C-8 13 -18 12 -26 6Z" fill="#8f8cff" stroke="${OUT}" stroke-width="2.8"/>
      <ellipse cx="-8" cy="-7" rx="5" ry="3.4" fill="#f2efff"/>
    </g>
  </g>

  <!-- ======================= TENT (left bottom) ======================= -->
  <g transform="translate(402 628)">
    <ellipse cx="120" cy="170" rx="165" ry="34" fill="url(#warmGlow)"/>
    <ellipse cx="118" cy="176" rx="126" ry="16" fill="#071221" opacity=".55"/>
    <!-- back ropes -->
    <path d="M110 26 L-4 168 M128 26 L244 166" stroke="#e4c68f" stroke-width="2.4" opacity=".55"/>
    <!-- main canvas -->
    <path d="M118 10 L4 170 Q118 188 236 170 Z" fill="#ef8c6b" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M118 10 L36 176 Q70 180 104 178 Z" fill="#ffb18b" opacity=".7"/>
    <path d="M118 10 L210 172 Q170 180 132 178 Z" fill="#c96750" opacity=".55"/>
    <!-- inner glowing opening -->
    <path d="M118 38 L82 174 Q118 180 154 174 Z" fill="url(#tentInside)"/>
    <path d="M118 38 L82 174 Q100 177 118 177 Z" fill="#ffe9b0" opacity=".6"/>
    <!-- flaps tied back -->
    <path d="M118 34 C96 76 82 128 70 174 L86 176 C94 128 104 76 118 34Z" fill="#ffd6a3" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M118 34 C140 76 154 128 166 174 L150 176 C142 128 132 76 118 34Z" fill="#ffc485" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <!-- lantern inside -->
    <path d="M118 60 V84" stroke="${OUT}" stroke-width="2.4"/>
    <rect x="108" y="84" width="20" height="26" rx="7" fill="#ffe27a" stroke="${OUT}" stroke-width="2.8"/>
    <path d="M108 92 H128 M108 102 H128" stroke="#c98a2e" stroke-width="2"/>
    <circle cx="118" cy="98" r="22" fill="#ffe27a" opacity=".2"/>
    <!-- pole + pennant -->
    <path d="M118 10 V-30" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 -30 L154 -20 L118 -10 Z" fill="#5ce6c0" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="118" cy="10" r="5" fill="#ffd76a" stroke="${OUT}" stroke-width="2.6"/>
    <!-- string lights -->
    <path d="M8 158 Q64 122 118 120 Q174 122 232 158" stroke="${OUT}" stroke-width="2" fill="none" opacity=".7"/>
    ${[22, 48, 76, 104, 132, 160, 188, 216].map((x, i) => {
      const t = (x - 8) / 224;
      const y = 158 - 76 * t * (1 - t) + 20;
      const col = ['#ffd76a', '#ff8fa8', '#6be0c2', '#bfe6ff'][i % 4];
      return `<g><circle cx="${x + 4}" cy="${y}" r="9" fill="${col}" opacity=".22"/><circle cx="${x + 4}" cy="${y}" r="4.2" fill="${col}" stroke="${OUT}" stroke-width="1.8"/></g>`;
    }).join('')}
    <!-- little mat & crate -->
    <ellipse cx="118" cy="180" rx="66" ry="9" fill="#2b5860" opacity=".8"/>
    <rect x="212" y="146" width="46" height="32" rx="6" fill="#b9824f" stroke="${OUT}" stroke-width="3"/>
    <path d="M212 156 H258 M212 166 H258" stroke="#8a5a35" stroke-width="2.4"/>
    <circle cx="128" cy="145" r="15" fill="#ffb347" stroke="${OUT}" stroke-width="3"/><ellipse cx="140" cy="150" rx="17" ry="12" fill="#ff8f3d" stroke="${OUT}" stroke-width="3"/>
  </g>

  <!-- ======================= CAMPFIRE (center bottom) ======================= -->
  <g transform="translate(742 772)">
    <ellipse cx="0" cy="6" rx="140" ry="54" fill="url(#warmGlow)"/>
    <ellipse cx="0" cy="38" rx="76" ry="16" fill="#06101e" opacity=".6"/>
    <!-- stones -->
    ${[[-55, 30, 13], [-34, 42, 12], [-8, 46, 13], [20, 45, 12], [46, 36, 13], [62, 24, 10], [-68, 16, 10]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.72}" fill="#56637d" stroke="${OUT}" stroke-width="2.8"/><ellipse cx="${x - r * 0.25}" cy="${y - r * 0.22}" rx="${r * 0.42}" ry="${r * 0.22}" fill="#7c8ba5" opacity=".7"/>`).join('')}
    <!-- logs -->
    <g stroke="${OUT}" stroke-width="3.4" stroke-linecap="round">
      <path d="M-42 26 L34 44" stroke="${OUT}" stroke-width="19"/><path d="M-42 26 L34 44" stroke="#8a5a3c" stroke-width="12"/>
      <path d="M42 26 L-34 44" stroke="${OUT}" stroke-width="19"/><path d="M42 26 L-34 44" stroke="#6f4630" stroke-width="12"/>
      <path d="M-14 40 L16 18" stroke="${OUT}" stroke-width="17"/><path d="M-14 40 L16 18" stroke="#9a6842" stroke-width="10"/>
    </g>
    <!-- flames -->
    <g class="campfire-flame">
      <path d="M0 -48 C14 -30 28 -22 22 2 C18 18 8 24 0 24 C-10 24 -22 16 -24 -2 C-26 -18 -12 -26 0 -48Z" fill="#ff8f3d" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M0 -26 C8 -14 14 -6 10 10 C8 18 2 22 -2 22 C-8 22 -14 16 -12 6 C-11 -6 -4 -12 0 -26Z" fill="#ffd24d" stroke="#d8791c" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-1 -2 C4 4 5 10 2 16 C0 19 -4 18 -6 13 C-8 8 -4 4 -1 -2Z" fill="#fff6c9"/>
    </g>
    <!-- sparks -->
    <g class="campfire-sparks">
      <circle cx="-18" cy="-58" r="3" fill="#ffe27a"/><circle cx="14" cy="-66" r="2.4" fill="#ffb454"/><circle cx="26" cy="-44" r="2" fill="#ffe27a"/>
    </g>
  </g>

  <!-- ======================= MERCHANT CART (right bottom) ======================= -->
  <g transform="translate(1002 646)">
    <ellipse cx="120" cy="140" rx="170" ry="38" fill="url(#warmGlow)"/>
    <ellipse cx="118" cy="158" rx="120" ry="15" fill="#06101e" opacity=".55"/>
    <!-- posts -->
    <path d="M26 96 V24 M210 96 V24" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>
    <path d="M26 96 V24 M210 96 V24" stroke="#b9824f" stroke-width="4" stroke-linecap="round"/>
    <!-- canopy stripes -->
    <path d="M8 30 Q118 -8 228 30 L212 56 Q118 22 24 56 Z" fill="#fff3da" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${22 + i * 35} ${28 - i * 4} L${2 + i * 38} ${30 - i * 4} L${20 + i * 38} ${56 - i * 4} L${38 + i * 33} ${52 - i * 4} Z" fill="${i % 2 === 0 ? '#ff8fa8' : '#ffd76a'}" opacity=".95"/>`).join('')}
    <path d="M8 30 Q118 -8 228 30" stroke="${OUT}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- scalloped edge -->
    ${Array.from({ length: 6 }, (_, i) => `<circle cx="${30 + i * 35}" cy="${54 - (i === 0 || i === 5 ? 8 : i === 1 || i === 4 ? 4 : 0)}" r="10" fill="${i % 2 === 0 ? '#ff8fa8' : '#ffd76a'}" stroke="${OUT}" stroke-width="3"/>`).join('')}
    <!-- cart body -->
    <rect x="22" y="92" width="192" height="54" rx="14" fill="#c28c5a" stroke="${OUT}" stroke-width="4"/>
    <path d="M36 104 H200 M36 118 H200 M36 132 H200" stroke="#9a6b40" stroke-width="2.6" opacity=".8"/>
    <path d="M36 98 H200" stroke="#f0c58f" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
    <!-- counter goods -->
    <circle cx="60" cy="86" r="14" fill="#ff9a4a" stroke="${OUT}" stroke-width="3"/><path d="M52 82 Q60 74 68 82" stroke="#5cb56b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="94" cy="88" r="11" fill="#7fd8f2" stroke="${OUT}" stroke-width="3"/><circle cx="94" cy="88" r="5" fill="#c9b8ff"/>
    <rect x="118" y="76" width="34" height="24" rx="6" fill="#fff3da" stroke="${OUT}" stroke-width="3"/><path d="M126 82 H144 M126 90 H140" stroke="#c98a2e" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="176" cy="86" r="13" fill="#ffd76a" stroke="${OUT}" stroke-width="3"/><circle cx="176" cy="86" r="5" fill="#ff8f3d"/>
    <!-- wheels -->
    <circle cx="68" cy="148" r="24" fill="#6b4b8a" stroke="${OUT}" stroke-width="4"/><circle cx="68" cy="148" r="9" fill="#ffd76a" stroke="${OUT}" stroke-width="3"/>
    <path d="M68 126 V136 M68 160 V170 M46 148 H56 M80 148 H90" stroke="${OUT}" stroke-width="2.6"/>
    <circle cx="176" cy="148" r="24" fill="#6b4b8a" stroke="${OUT}" stroke-width="4"/><circle cx="176" cy="148" r="9" fill="#ffd76a" stroke="${OUT}" stroke-width="3"/>
    <path d="M176 126 V136 M176 160 V170 M154 148 H164 M188 148 H198" stroke="${OUT}" stroke-width="2.6"/>
    <!-- hanging lantern -->
    <path d="M20 56 V76" stroke="${OUT}" stroke-width="2.6"/>
    <rect x="8" y="76" width="24" height="30" rx="8" fill="#ffe27a" stroke="${OUT}" stroke-width="3"/>
    <path d="M8 86 H32 M8 96 H32" stroke="#c98a2e" stroke-width="2.2"/>
    <circle cx="20" cy="92" r="30" fill="#ffd76a" opacity=".2"/>
    <!-- crates & pumpkins under cart -->
    <rect x="234" y="116" width="42" height="34" rx="6" fill="#a8754a" stroke="${OUT}" stroke-width="3"/>
    <ellipse cx="252" cy="108" rx="18" ry="14" fill="#ff8f3d" stroke="${OUT}" stroke-width="3"/>
    <ellipse cx="268" cy="120" rx="13" ry="10" fill="#ffb347" stroke="${OUT}" stroke-width="3"/>
  </g>

  <!-- foreground foliage silhouette -->
  <path d="M0 900 V846 C28 850 46 830 60 806 C64 832 80 856 108 868 C130 850 156 848 176 860 C190 874 200 888 204 900 Z" fill="#081222" opacity=".92"/>
  <path d="M1440 900 V838 C1408 842 1386 818 1372 794 C1364 826 1344 852 1312 862 C1288 850 1262 850 1244 866 C1232 878 1224 890 1220 900 Z" fill="#081222" opacity=".92"/>

  <!-- static firefly glows -->
  <g class="scene-fireflies">${firefliesStatic()}</g>
</svg>
`;

export function sceneBackgroundHtml(): string {
  return `<div class="scene" aria-hidden="true">${SCENE}
    <div class="fireflies-layer">
      ${Array.from({ length: 16 }, (_, i) => {
        const r = seeded(4242 + i * 97);
        const left = (8 + r() * 84).toFixed(1);
        const top = (28 + r() * 62).toFixed(1);
        const dur = (6 + r() * 7).toFixed(1);
        const delay = (-r() * 8).toFixed(1);
        const drift = Math.round((r() - 0.5) * 90);
        return `<span class="firefly" style="left:${left}%;top:${top}%;--dur:${dur}s;--delay:${delay}s;--dx:${drift}px"></span>`;
      }).join('')}
    </div>
    <div class="scene-vignette"></div>
  </div>`;
}
