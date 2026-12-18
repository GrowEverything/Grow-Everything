/* Grow Everything — Art v2 ("Ink & Glow") camper avatar.
   Original chibi camper: oversized head, big glossy anime eyes, thick ink line, layered rim light.
   Space: 220 x 270. Keeps the public API of the original module. */
import { HAIR_COLORS, OUTFIT_MAP, SHIRT_COLORS, SKIN_TONES } from '../../game/data';
import { INK, spark, starPts } from './core';

export interface AvatarLook {
  outfit: string;
  themeItem: string | null;
  skin: number;
  hair: number;
  hairstyle: number;
  shirt: number;
}

interface Iris { hi: string; mid: string; lo: string; }

const IRIS: Record<string, Iris> = {
  sprout: { hi: '#d4ffe8', mid: '#35cba2', lo: '#0c6a6c' },
  frog: { hi: '#fff4b8', mid: '#ffb42e', lo: '#9a4c10' },
  fox: { hi: '#ffeab0', mid: '#ffa236', lo: '#a83c14' },
  star: { hi: '#ece2ff', mid: '#8c7cf6', lo: '#392c9c' },
};
const BELLY: Record<string, string> = { sprout: '#fff1d6', frog: '#fbf2b8', fox: '#fff6e6', star: '#3a3f9a' };

const star = (cx: number, cy: number, outer: number, fill = '#ffe27a', sw = 2.4, stroke = INK, rot = 0): string =>
  `<polygon points="${starPts(cx, cy, outer, outer * 0.46)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;

function bigEye(cx: number, cy: number, iris: Iris, uid: string, flip = 1): string {
  const rx = 15.4;
  const ry = 18.4;
  return `<g>
    <!-- sclera -->
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fffaf4" stroke="${INK}" stroke-width="4.4"/>
    <path d="M${cx - rx + 2.4} ${cy - 5} Q${cx} ${cy - ry - 2} ${cx + rx - 2.4} ${cy - 5} L${cx + rx - 3} ${cy - 9} Q${cx} ${cy - ry + 1} ${cx - rx + 3} ${cy - 9} Z" fill="#c9c2e6" opacity=".55"/>
    <!-- iris -->
    <ellipse cx="${cx}" cy="${cy + 1.2}" rx="11.6" ry="14.4" fill="url(#${uid}-iris)"/>
    <ellipse cx="${cx}" cy="${cy - 4.4}" rx="9.6" ry="7.6" fill="${iris.lo}" opacity=".55"/>
    <ellipse cx="${cx}" cy="${cy + 1.6}" rx="5.6" ry="7.6" fill="#120c2c"/>
    <path d="M${cx - 8.6} ${cy + 5.6} Q${cx} ${cy + 12.4} ${cx + 8.6} ${cy + 5.6}" stroke="${iris.hi}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".88"/>
    <ellipse cx="${cx}" cy="${cy + 9.4}" rx="5.4" ry="2.8" fill="${iris.hi}" opacity=".72"/>
    <!-- highlights -->
    <ellipse cx="${cx - 5.4}" cy="${cy - 6.6}" rx="4.8" ry="5.6" fill="#ffffff" transform="rotate(-18 ${cx - 5.4} ${cy - 6.6})"/>
    <circle cx="${cx + 5.2}" cy="${cy + 3.4}" r="2.3" fill="#ffffff" opacity=".95"/>
    <circle cx="${cx + 1.2}" cy="${cy - 10.4}" r="1.5" fill="${iris.hi}"/>
    <!-- lashes -->
    <path d="M${cx - rx - 1.6} ${cy - 4.6} Q${cx - rx + 0.6} ${cy - ry - 4.6} ${cx} ${cy - ry - 1.4} Q${cx + rx - 0.8} ${cy - ry - 4.2} ${cx + rx + 1.8} ${cy - 4.2}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${cx - flip * (rx + 0.6)} ${cy - 6} L${cx - flip * (rx + 6.6)} ${cy - 11.6}" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M${cx - flip * (rx - 2.4)} ${cy - 11.4} L${cx - flip * (rx + 2.6)} ${cy - 16.6}" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <path d="M${cx - 7.6} ${cy + ry + 0.6} Q${cx} ${cy + ry + 3.4} ${cx + 7.6} ${cy + ry + 0.2}" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
  </g>`;
}

export function avatarSvg(look: AvatarLook, size = 220, uid = 'av', cls = ''): string {
  const outfit = OUTFIT_MAP[look.outfit] ?? OUTFIT_MAP.sprout;
  const skin = SKIN_TONES[look.skin] ?? SKIN_TONES[0];
  const hair = HAIR_COLORS[look.hair] ?? HAIR_COLORS[0];
  const shirt = SHIRT_COLORS[look.shirt] ?? SHIRT_COLORS[0];
  const iris = IRIS[outfit.id] ?? IRIS.sprout;
  const belly = BELLY[outfit.id] ?? BELLY.sprout;
  const theme = look.themeItem;
  const oid = outfit.id;
  const main = outfit.main;
  const dark = outfit.dark;
  const accent = outfit.accent;

  /* ------------------------------- local defs ------------------------------ */
  const defs = `<defs>
    <linearGradient id="${uid}-skin" x1="0.18" y1="0" x2="0.86" y2="1">
      <stop offset="0" stop-color="${skin.base}"/><stop offset=".58" stop-color="${skin.base}"/><stop offset="1" stop-color="${skin.shade}"/>
    </linearGradient>
    <radialGradient id="${uid}-iris" cx="0.5" cy="0.62" r="0.62">
      <stop offset="0" stop-color="${iris.hi}"/><stop offset=".42" stop-color="${iris.mid}"/><stop offset="1" stop-color="${iris.lo}"/>
    </radialGradient>
    <linearGradient id="${uid}-suit" x1="0.12" y1="0" x2="0.86" y2="1">
      <stop offset="0" stop-color="${main}"/><stop offset=".5" stop-color="${main}"/><stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <linearGradient id="${uid}-hood-in" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="${dark}"/><stop offset=".55" stop-color="${dark}"/><stop offset="1" stop-color="#140d2e"/>
    </linearGradient>
    <linearGradient id="${uid}-hair" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="${hair.base}"/><stop offset=".55" stop-color="${hair.base}"/><stop offset="1" stop-color="${hair.dark}"/>
    </linearGradient>
    <linearGradient id="${uid}-belly" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="${belly}"/><stop offset="1" stop-color="${belly}"/>
    </linearGradient>
    <linearGradient id="${uid}-gold" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#fff5bd"/><stop offset=".45" stop-color="#ffd055"/><stop offset="1" stop-color="#d98a2a"/>
    </linearGradient>
    <linearGradient id="${uid}-red" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#ff8f8f"/><stop offset=".45" stop-color="#e13a4a"/><stop offset="1" stop-color="#8f162e"/>
    </linearGradient>
    <linearGradient id="${uid}-violet" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#c4a8fb"/><stop offset=".45" stop-color="#6d4ec6"/><stop offset="1" stop-color="#39218a"/>
    </linearGradient>
    <linearGradient id="${uid}-white" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fbf3e6"/><stop offset="1" stop-color="#d8c8b4"/>
    </linearGradient>
    <linearGradient id="${uid}-wing" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eaf4ff"/><stop offset="1" stop-color="#a9c6f2"/>
    </linearGradient>
    <linearGradient id="${uid}-glass" x1="0.15" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#e8fbff" stop-opacity=".5"/><stop offset=".4" stop-color="#a8e2ff" stop-opacity=".12"/><stop offset="1" stop-color="#7fc8ff" stop-opacity=".24"/>
    </linearGradient>
    <linearGradient id="${uid}-steel" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#dbe6fa"/><stop offset="1" stop-color="#93a5d0"/>
    </linearGradient>
    <linearGradient id="${uid}-flower" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#e2ffa8"/><stop offset=".5" stop-color="#7fdc6c"/><stop offset="1" stop-color="#2c9154"/>
    </linearGradient>
    <radialGradient id="${uid}-blush" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${skin.blush}" stop-opacity=".78"/><stop offset="1" stop-color="${skin.blush}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

  /* ------------------------------- back layer ------------------------------ */
  let back = '';

  if (theme === 'redscarf') {
    back += `<g>
      <path d="M86 180 C56 170 28 148 15 114 C13 107 22 103 28 110 C46 126 68 134 96 138 Z" fill="url(#${uid}-red)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M84 182 C56 192 36 210 28 238 C24 248 38 254 48 246 C54 240 58 244 64 251 C74 235 84 218 98 206 Z" fill="url(#${uid}-red)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M30 126 C44 138 60 146 80 150" stroke="#ffb0b0" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".72"/>
      <path d="M48 230 C56 222 68 212 84 202" stroke="#ffb0b0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".65"/>
      <path d="M24 240 C26 232 32 224 38 220" stroke="#ffb0b0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".6"/>
    </g>`;
  }
  if (theme === 'bamboosword') {
    back += `<g>
      <path d="M188 252 L204 28" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
      <path d="M188 252 L204 28" stroke="#7ecf6b" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M185 250 L198 62" stroke="#c6f7b0" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
      <path d="M188 214 L206 218 M192 172 L210 176 M196 130 L212 134 M199 90 L214 94 M202 52 L215 55" stroke="#2c8a54" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M204 28 L208 10" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
      <path d="M204 28 L208 10" stroke="#8fe07a" stroke-width="5.4" stroke-linecap="round"/>
      <path d="M204 28 C194 30 190 22 198 22 C196 18 204 18 206 24 Z" fill="#e14b4b" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" transform="translate(2 4)"/>
      <path d="M192 240 C180 246 176 258 188 262 C196 258 200 250 198 242 Z" fill="url(#${uid}-red)" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
    </g>`;
  }
  if (oid === 'fox') {
    back += `<g>
      <path d="M150 228 C186 238 214 214 208 180 C204 156 182 154 174 172 C188 174 192 194 172 208 C164 214 152 218 142 222 Z" fill="url(#${uid}-suit)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M208 180 C204 156 182 154 174 172 C186 174 194 184 192 196 C200 192 206 188 208 180 Z" fill="#fff6e6" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M196 178 C188 168 182 166 176 168 M196 186 C190 190 184 192 178 190" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>
    </g>`;
  }
  if (look.hairstyle === 1) {
    back += `<g>
      <path d="M160 92 C186 92 208 112 210 142 C212 170 198 196 178 206 C184 186 182 162 168 142 C160 130 156 110 160 92 Z" fill="url(#${uid}-hair)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M190 116 C200 134 202 158 190 180 M180 112 C192 130 194 154 184 180" stroke="${hair.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".62"/>
      <path d="M172 100 C176 104 180 108 184 114" stroke="${hair.light}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".7"/>
      <circle cx="164" cy="96" r="9" fill="${accent}" stroke="${INK}" stroke-width="4"/>
      <circle cx="161" cy="93" r="2.4" fill="#fff" opacity=".7"/>
    </g>`;
  }
  // Wings sit above the tail / long ponytail in the back layer so both sides stay visible on every outfit.
  if (theme === 'angelswings') {
    const wing = (flip: 1 | -1) => `<g transform="${flip === -1 ? 'translate(220 0) scale(-1 1)' : ''}">
      <path d="M72 174 C54 138 24 112 4 110 C11 122 9 134 2 146 C19 147 30 157 36 174 Z" fill="url(#${uid}-wing)" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M68 186 C48 168 25 163 8 172 C18 180 20 192 12 205 C29 201 42 209 48 224 Z" fill="url(#${uid}-wing)" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M70 198 C57 206 48 218 44 234 C57 230 68 222 76 210 Z" fill="url(#${uid}-wing)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
      <path d="M18 124 C28 132 38 144 46 160 M24 170 C34 174 42 182 48 192 M46 202 C52 204 58 208 62 214" stroke="#9dbfe8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M14 122 C20 120 26 120 32 124 M18 174 C24 172 30 172 36 176" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
    </g>`;
    back += wing(1) + wing(-1);
  }

  /* ------------------------------ body layer ------------------------------- */
  const bodyGrad = `url(#${uid}-suit)`;
  let body = `
    <ellipse cx="110" cy="256" rx="68" ry="11" fill="#060820" opacity=".5"/>
    <!-- feet -->
    <ellipse cx="84" cy="242" rx="22" ry="13" fill="${dark}" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="136" cy="242" rx="22" ry="13" fill="${dark}" stroke="${INK}" stroke-width="5"/>
    <path d="M69 239 H95 M121 239 H147" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity=".4"/>
    <path d="M71 247 H95 M123 247 H147" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>
    <!-- torso -->
    <path d="M60 244 C52 206 66 168 110 162 C154 168 168 206 160 244 C142 254 78 254 60 244 Z" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
    <path d="M140 172 C154 188 158 218 152 242 C143 247 134 249 126 250 C138 228 142 196 132 176 Z" fill="#0d0726" opacity=".28"/>
    <path d="M72 182 C64 196 62 214 64 230" stroke="#ffffff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".34"/>
    <ellipse cx="110" cy="216" rx="28" ry="31" fill="url(#${uid}-belly)" stroke="${INK}" stroke-width="4.2"/>
    <ellipse cx="101" cy="200" rx="9" ry="5" fill="#ffffff" opacity=".45" transform="rotate(-24 101 200)"/>
  `;

  if (oid === 'sprout') {
    body += `
      <circle cx="110" cy="190" r="13.5" fill="${shirt.base}" stroke="${INK}" stroke-width="4"/>
      <path d="M110 196 C110 190 109 184 111 178" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M110 190 C101 190 96 185 95 179 C103 178 108 182 110 188 Z" fill="#7fdc6c" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M110 188 C119 187 124 182 125 175 C117 175 112 179 110 186 Z" fill="#c2f29a" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="105" cy="186" r="2.2" fill="#fff" opacity=".55"/>
    `;
  } else if (oid === 'frog') {
    body += `
      <ellipse cx="110" cy="190" rx="17" ry="8" fill="#fff6cf" stroke="${INK}" stroke-width="3.4" opacity=".92"/>
      <path d="M74 196 C84 206 96 208 110 208 C124 208 136 206 146 196" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>
      <circle cx="88" cy="180" r="5" fill="${accent}" stroke="${INK}" stroke-width="3"/><circle cx="132" cy="180" r="5" fill="${accent}" stroke="${INK}" stroke-width="3"/>
      <circle cx="86.6" cy="178.4" r="1.5" fill="#fff" opacity=".8"/><circle cx="130.6" cy="178.4" r="1.5" fill="#fff" opacity=".8"/>
      <path d="M96 232 C102 237 118 237 124 232" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".55"/>
    `;
  } else if (oid === 'fox') {
    body += `
      <path d="M94 196 L102 206 L110 198 L118 206 L126 196 L122 190 H98 Z" fill="#fff6e6" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="84" cy="190" r="5.2" fill="#ffb27a" stroke="${INK}" stroke-width="3"/><circle cx="136" cy="190" r="5.2" fill="#ffb27a" stroke="${INK}" stroke-width="3"/>
      <circle cx="82.6" cy="188.4" r="1.5" fill="#fff" opacity=".8"/><circle cx="134.6" cy="188.4" r="1.5" fill="#fff" opacity=".8"/>
      <path d="M98 232 Q104 236 110 232 Q116 236 122 232" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".55"/>
    `;
  } else {
    body += `
      ${star(88, 190, 8, accent, 3, INK, -12)}${star(133, 196, 6.6, accent, 2.8, INK, 14)}${star(110, 226, 9.5, accent, 3, INK, -6)}
      ${star(86, 226, 4.2, '#fff3c4', 1.8, INK)}${star(134, 220, 4.6, '#fff3c4', 1.8, INK)}
      <path d="M124 180 C130 186 132 194 130 200 C126 192 122 188 118 186 Z" fill="#ffe27a" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    `;
  }

  body += `
    <!-- arms -->
    <g transform="rotate(18 62 198)"><ellipse cx="62" cy="198" rx="15.5" ry="25" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.2"/><path d="M53 184 C51 190 51 198 53 206" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".35"/></g>
    <g transform="rotate(-18 158 198)"><ellipse cx="158" cy="198" rx="15.5" ry="25" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.2"/><path d="M167 184 C169 190 169 198 167 206" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".25"/></g>
    <circle cx="56" cy="223" r="12" fill="${skin.base}" stroke="${INK}" stroke-width="4.6"/>
    <circle cx="164" cy="223" r="12" fill="${skin.base}" stroke="${INK}" stroke-width="4.6"/>
    <ellipse cx="52.5" cy="219.5" rx="3.4" ry="2.2" fill="#fff" opacity=".45" transform="rotate(-24 52.5 219.5)"/>
    <ellipse cx="160.5" cy="219.5" rx="3.4" ry="2.2" fill="#fff" opacity=".4" transform="rotate(-24 160.5 219.5)"/>
  `;

  /* ------------------------------- head layer ------------------------------ */
  let preHood = '';
  if (oid === 'frog') {
    preHood += `
      <circle cx="66" cy="50" r="24" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.4"/>
      <circle cx="154" cy="50" r="24" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.4"/>
      <circle cx="66" cy="46" r="14.5" fill="#fffdf0" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="154" cy="46" r="14.5" fill="#fffdf0" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="68.5" cy="47.5" r="7.2" fill="${INK}"/><circle cx="156.5" cy="47.5" r="7.2" fill="${INK}"/>
      <circle cx="65.4" cy="44.8" r="2.8" fill="#fff"/><circle cx="153.4" cy="44.8" r="2.8" fill="#fff"/>
      <circle cx="71.4" cy="50.4" r="1.4" fill="#fff" opacity=".8"/><circle cx="159.4" cy="50.4" r="1.4" fill="#fff" opacity=".8"/>
      <path d="M46 32 C50 26 56 23 62 22" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".4"/>
      <path d="M134 22 C140 23 146 26 150 32" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".3"/>
    `;
  }
  if (oid === 'fox') {
    preHood += `
      <polygon points="42,94 46,8 96,52" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
      <polygon points="55,70 58,30 84,54" fill="#fff1dc" stroke="${INK}" stroke-width="3" stroke-linejoin="round" opacity=".95"/>
      <polygon points="178,94 174,8 124,52" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
      <polygon points="165,70 162,30 136,54" fill="#fff1dc" stroke="${INK}" stroke-width="3" stroke-linejoin="round" opacity=".95"/>
      <path d="M53 42 C56 32 62 24 72 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>
    `;
  }

  let hood = `
    <ellipse cx="110" cy="108" rx="77" ry="69" fill="${bodyGrad}" stroke="${INK}" stroke-width="5.6"/>
    <path d="M150 44 C174 56 186 84 182 118 C176 92 164 68 142 54 Z" fill="#0d0726" opacity=".3"/>
    <path d="M50 84 C45 102 47 122 56 138" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".34"/>
    <ellipse cx="110" cy="113" rx="62" ry="56.5" fill="url(#${uid}-hood-in)" stroke="${INK}" stroke-width="5"/>
  `;

  if (oid === 'sprout') {
    hood += `
      <path d="M110 42 C109 30 108 22 110 12" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M110 42 C109 30 108 22 110 12" stroke="#4fae72" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M110 28 C95 30 82 22 78 5 C95 2 108 12 110 26 Z" fill="url(#${uid}-flower)" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>
      <path d="M110 20 C126 22 140 14 143 0 C126 -3 112 6 110 18 Z" fill="#b8f29a" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round" transform="translate(0 6)"/>
      <path d="M89 15 C95 16 102 20 106 25 M126 19 C132 18 136 15 139 11" stroke="#eaffd8" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="66" cy="72" r="3.4" fill="${accent}" stroke="${INK}" stroke-width="2.2"/><circle cx="154" cy="72" r="3.4" fill="${accent}" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="65" cy="70.8" r="1" fill="#fff" opacity=".8"/><circle cx="153" cy="70.8" r="1" fill="#fff" opacity=".8"/>
    `;
  } else if (oid === 'frog') {
    hood += `
      <ellipse cx="61" cy="112" rx="7.6" ry="10.6" fill="${accent}" opacity=".85" transform="rotate(-16 61 112)"/>
      <ellipse cx="159" cy="112" rx="7.6" ry="10.6" fill="${accent}" opacity=".85" transform="rotate(16 159 112)"/>
      <path d="M84 54 Q110 42 136 54" stroke="${accent}" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".85"/>
    `;
  } else if (oid === 'fox') {
    hood += `
      <path d="M84 56 L92 68 L100 58 L110 70 L120 58 L128 68 L136 56" stroke="#fff6e6" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
      <ellipse cx="57" cy="126" rx="6.4" ry="8.4" fill="#ffb27a" opacity=".85" transform="rotate(-14 57 126)"/>
      <ellipse cx="163" cy="126" rx="6.4" ry="8.4" fill="#ffb27a" opacity=".85" transform="rotate(14 163 126)"/>
    `;
  } else {
    hood += `
      <path d="M110 42 V22" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M110 42 V22" stroke="${dark}" stroke-width="3.4" stroke-linecap="round"/>
      ${star(110, 14, 14, accent, 4.2)}
      <circle cx="106" cy="10" r="2.2" fill="#fff" opacity=".65"/>
      ${star(56, 84, 6, accent, 2.8)}${star(165, 86, 6, accent, 2.8)}${star(64, 142, 4.4, accent, 2.4, INK, 12)}
      <path d="M60 64 C66 56 74 52 82 50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".3"/>
    `;
  }

  /* --------------------------------- face ---------------------------------- */
  let face = `
    <path d="M110 61 C142 61 165 80 165 112 C165 142 143 164 110 166 C77 164 55 142 55 112 C55 80 78 61 110 61 Z" fill="url(#${uid}-skin)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
    <!-- soft top shade from hair + right cheek shade -->
    <path d="M66 88 C84 72 136 72 154 88 C148 76 132 68 110 68 C88 68 72 76 66 88 Z" fill="${skin.shade}" opacity=".4"/>
    <path d="M148 86 C162 102 164 130 148 150 C154 134 154 106 142 90 Z" fill="${skin.shade}" opacity=".45"/>
    <ellipse cx="80" cy="100" rx="16" ry="9" fill="#ffffff" opacity=".2" transform="rotate(-14 80 100)"/>
    <!-- blush -->
    <ellipse cx="67" cy="137" rx="12.5" ry="7.4" fill="url(#${uid}-blush)"/>
    <ellipse cx="153" cy="137" rx="12.5" ry="7.4" fill="url(#${uid}-blush)"/>
    <path d="M62 138 l2.4 -3.4 M67 139.4 l2.4 -3.8 M72 138.4 l2.2 -3.2 M147 138.4 l2.2 -3.2 M152 139.4 l2.4 -3.8 M157 138 l2.4 -3.4" stroke="#ff5f7e" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>
    <!-- freckles -->
    <circle cx="75" cy="131" r="1.4" fill="${skin.shade}" opacity=".85"/><circle cx="81.5" cy="133.6" r="1.2" fill="${skin.shade}" opacity=".8"/><circle cx="69" cy="129" r="1.1" fill="${skin.shade}" opacity=".7"/>
    <circle cx="145" cy="131" r="1.4" fill="${skin.shade}" opacity=".85"/><circle cx="138.5" cy="133.6" r="1.2" fill="${skin.shade}" opacity=".8"/><circle cx="151" cy="129" r="1.1" fill="${skin.shade}" opacity=".7"/>
  `;

  // tiny fox muzzle hints on cheeks (kept subtle so it works over skin)
  if (oid === 'fox') {
    face += `<path d="M60 124 C64 128 68 130 74 131 M160 124 C156 128 152 130 146 131" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>`;
  }

  /* hair: back-sides, bangs, side locks */
  const bang = `
    <path d="M54 112 C50 80 74 54 110 54 C146 54 170 80 166 112 C160 98 152 90 144 88 C140 78 132 76 126 88 C122 76 116 72 110 84 C104 72 96 72 92 86 C84 78 76 82 72 92 C66 92 60 100 54 112 Z" fill="url(#${uid}-hair)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M78 72 C92 62 128 62 142 72" stroke="${hair.light}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".72"/>
    <path d="M88 68 C94 64 102 62 110 62" stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M100 80 C102 84 102 88 100 92 M122 78 C120 82 120 86 122 90" stroke="${hair.light}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
    <!-- side locks -->
    <path d="M55 104 C46 124 47 146 57 162 C63 148 65 130 66 110 Z" fill="url(#${uid}-hair)" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
    <path d="M165 104 C174 124 173 146 163 162 C157 148 155 130 154 110 Z" fill="url(#${uid}-hair)" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
    <path d="M55 124 C53 136 55 148 59 155" stroke="${hair.light}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M165 124 C167 136 165 148 161 155" stroke="${hair.light}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>
  `;
  face += bang;

  /* brows peek over the fringe */
  face += `
    <path d="M70 99 Q82 93 94 98 M126 98 Q138 93 150 99" stroke="${hair.dark}" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
  `;

  face += `
    <g class="avatar-eyes">
      ${bigEye(83, 120, iris, uid, 1)}
      ${bigEye(137, 120, iris, uid, -1)}
    </g>
    <!-- nose -->
    <path d="M110 132.4 Q112 134.8 109.6 135.2" stroke="${skin.shade}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
    <!-- mouth -->
    ${oid === 'fox'
      ? `<path d="M97 142 Q103 149.6 110 143.4 Q117 149.6 123 142" stroke="${INK}" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M104.6 146.4 L106.8 151 L109 145.6 Z" fill="#fffaf2" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
      : `<path d="M96 142 Q103 149.6 110 143.2 Q117 149.6 124 142" stroke="${INK}" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
    <path d="M103 150.6 Q110 152.4 117 150.6" stroke="${skin.shade}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
  `;

  /* ------------------------- theme accessories ------------------------- */
  let front = '';
  switch (theme) {
    case 'strawhat':
      front += `<g>
        <ellipse cx="110" cy="62" rx="97" ry="26" fill="url(#${uid}-gold)" stroke="${INK}" stroke-width="5.8"/>
        <path d="M20 66 Q110 86 200 66" stroke="#c98a2e" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
        <path d="M34 56 Q110 38 186 56" stroke="#fff6cf" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
        <path d="M64 60 C64 24 82 6 110 6 C138 6 156 24 156 60 Q110 74 64 60 Z" fill="url(#${uid}-gold)" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
        <path d="M68 48 Q110 60 152 48 L153 60 Q110 74 67 60 Z" fill="url(#${uid}-red)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M82 36 C84 24 90 16 98 12 M96 40 C97 28 102 20 108 14 M112 40 C114 29 118 22 124 18" stroke="#b87a1e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
        <path d="M74 30 C82 16 94 10 108 9" stroke="#fff8d0" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".72"/>
        ${spark(28, 46, 5, '#fff3c4')}${spark(194, 48, 4, '#ffffff', 0.9)}${spark(166, 22, 3.2, '#ffe9a6', 0.9)}
      </g>`;
      break;
    case 'spacehelmet':
      front += `<g>
        <circle cx="110" cy="106" r="88" fill="url(#${uid}-glass)" stroke="${INK}" stroke-width="8.6"/>
        <circle cx="110" cy="106" r="83.5" fill="none" stroke="#e2f7ff" stroke-width="3.6" opacity=".9"/>
        <path d="M44 92 C50 64 72 42 100 36" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".82"/>
        <path d="M58 70 C63 60 70 52 78 46" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".6"/>
        <path d="M172 128 C170 140 164 152 154 162" stroke="#ffffff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".6"/>
        <path d="M168 30 L182 12" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="184" cy="9" r="7.6" fill="url(#${uid}-red)" stroke="${INK}" stroke-width="4"/>
        <circle cx="181.6" cy="6.6" r="2.2" fill="#fff" opacity=".75"/>
        <rect x="58" y="180" width="104" height="22" rx="11" fill="url(#${uid}-steel)" stroke="${INK}" stroke-width="5"/>
        <circle cx="78" cy="191" r="4.2" fill="#ff5f6d" stroke="${INK}" stroke-width="2"/><circle cx="92" cy="191" r="4.2" fill="#ffd055" stroke="${INK}" stroke-width="2"/><circle cx="106" cy="191" r="4.2" fill="#5ce6c0" stroke="${INK}" stroke-width="2"/>
        <path d="M120 191 H150" stroke="#7f93c8" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 6"/>
        <path d="M68 185 C80 182 96 181 112 181" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".75"/>
        ${spark(28, 40, 5.4, '#bfeaff')}${spark(200, 64, 4.2, '#ffffff', 0.95)}${spark(24, 160, 3.4, '#e2f7ff', 0.85)}
      </g>`;
      break;
    case 'chefhat':
      front += `<g>
        <path d="M68 50 C42 46 40 18 70 18 C74 2 104 0 114 16 C130 2 158 10 152 30 C180 28 178 54 152 54 Z" fill="url(#${uid}-white)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M86 26 C90 20 98 18 104 22 M128 24 C134 20 142 24 144 32 M62 34 C66 28 72 26 78 28" stroke="#c9b8a4" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M74 22 C82 12 94 8 104 10" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>
        <rect x="70" y="48" width="80" height="28" rx="11" fill="url(#${uid}-white)" stroke="${INK}" stroke-width="5.2"/>
        <path d="M88 56 V68 M103 56 V68 M119 56 V68 M134 56 V68" stroke="#c9b8a4" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M84 54 C98 51 122 51 138 54" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
        ${spark(192, 28, 5.6, '#ffe9a6')}${spark(28, 60, 4.2, '#ffffff', 0.95)}
      </g>`;
      break;
    case 'witchhat':
      front += `<g>
        <ellipse cx="110" cy="62" rx="95" ry="24" fill="url(#${uid}-violet)" stroke="${INK}" stroke-width="5.8"/>
        <path d="M52 58 C70 38 98 12 150 2 C132 20 138 44 168 58 Q110 74 52 58 Z" fill="url(#${uid}-violet)" stroke="${INK}" stroke-width="5.4" stroke-linejoin="round"/>
        <path d="M54 52 Q110 66 166 52 L168 60 Q110 76 52 60 Z" fill="url(#${uid}-gold)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        ${star(110, 61, 10.5, '#fff0a8', 3.2)}
        <path d="M88 46 C96 32 108 18 124 10" stroke="#e2d4ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M138 22 C148 14 160 10 170 6" stroke="${INK}" stroke-width="4.6" fill="none" stroke-linecap="round"/>
        <circle cx="170" cy="6" r="4.6" fill="url(#${uid}-gold)" stroke="${INK}" stroke-width="3"/>
        ${spark(24, 56, 4.2, '#e9d5ff', 0.9)}${spark(194, 34, 6, '#ffe9a6')}${spark(180, 52, 3.4, '#ffffff', 0.9)}${spark(38, 24, 3.4, '#e9d5ff', 0.8)}
      </g>`;
      break;
    case 'catmask':
      front += `<g>
        <path d="M40 84 C44 42 62 22 110 22 C158 22 176 42 180 84" stroke="${INK}" stroke-width="17" fill="none" stroke-linecap="round"/>
        <path d="M40 84 C44 42 62 22 110 22 C158 22 176 42 180 84" stroke="#b8a6ff" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <path d="M52 64 C58 42 72 30 92 26" stroke="#e4dcff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
        <polygon points="36,66 44,6 92,42" fill="#7fd8f2" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
        <polygon points="48,54 52,24 76,43" fill="#f4b8ff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" opacity=".9"/>
        <path d="M46 52 L48 20 M48 20 L74 42" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>
        <polygon points="184,66 176,6 128,42" fill="#7fd8f2" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
        <polygon points="172,54 168,24 144,43" fill="#f4b8ff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" opacity=".9"/>
        <path d="M174 52 L172 20 M172 20 L146 42" stroke="#ffffff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>
        <polygon points="110,34 122,48 110,64 98,48" fill="url(#${uid}-gold)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="110,41 114.4,48 110,56 105.6,48" fill="#fff7d6"/>
        <path d="M64 142 L42 138 M64 149 L42 151 M66 156 L46 162 M156 142 L178 138 M156 149 L178 151 M154 156 L174 162" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" opacity=".85"/>
        ${spark(198, 38, 5.4, '#ffe9a6')}${spark(22, 52, 4.2, '#ffffff', 0.95)}
      </g>`;
      break;
    case 'angelswings':
      front += `<g>
        <ellipse cx="110" cy="16" rx="44" ry="9.6" fill="none" stroke="${INK}" stroke-width="15"/>
        <ellipse cx="110" cy="16" rx="44" ry="9.6" fill="none" stroke="#ffd257" stroke-width="7.6"/>
        <path d="M78 14 C90 7 108 5.4 122 8" stroke="#fff8d4" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        ${spark(204, 32, 5.4, '#fff3c9')}${spark(16, 42, 4.4, '#bfeaff')}${spark(190, 204, 4, '#ffe9a6')}${spark(28, 176, 3.4, '#fff', 0.9)}
      </g>`;
      break;
    case 'redscarf':
      front += `<g>
        <path d="M56 172 C72 157 148 157 164 172 C172 185 156 200 140 190 C124 180 96 180 80 190 C64 200 48 185 56 172 Z" fill="url(#${uid}-red)" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M74 170 C92 162 128 162 146 170" stroke="#ffb4b4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M64 184 C74 178 86 182 94 186 M156 184 C146 178 134 182 126 186" stroke="#8f162e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
        ${star(148, 177, 9.8, '#ffe27a', 3)}
        <circle cx="145" cy="173.6" r="1.6" fill="#fff" opacity=".7"/>
      </g>`;
      break;
    case 'bamboosword':
      front += `<g>
        <path d="M56 100 Q110 88 164 100" stroke="${INK}" stroke-width="15" fill="none" stroke-linecap="round"/>
        <path d="M56 100 Q110 88 164 100" stroke="#e13a4a" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M62 96 Q108 86 150 94" stroke="#ff9b9b" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
        <path d="M156 98 L174 90 M158 100 L170 114" stroke="${INK}" stroke-width="6.6" stroke-linecap="round"/>
        <path d="M156 98 L174 90 M158 100 L170 114" stroke="#e13a4a" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M110 95 L115.6 99.4 L110 104 L104.4 99.4 Z" fill="#ffd257" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        ${spark(202, 62, 5.2, '#ffe9a6')}${spark(18, 72, 4.2, '#ffffff', 0.95)}
      </g>`;
      break;
    default:
      break;
  }

  return `<svg class="avatar-svg ${cls}" width="${size}" height="${Math.round((size * 270) / 220)}" viewBox="0 0 220 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละครของฉัน">
    ${defs}
    ${back}
    ${body}
    ${preHood}
    ${hood}
    ${face}
    ${front}
  </svg>`;
}
