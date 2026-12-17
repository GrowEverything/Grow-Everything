/* Grow Everything — original chibi camper avatar (layered SVG) */
import { HAIR_COLORS, OUTFIT_MAP, SHIRT_COLORS, SKIN_TONES } from '../game/data';
import { OUT, spark } from './kit';

export interface AvatarLook {
  outfit: string;
  themeItem: string | null;
  skin: number;
  hair: number;
  hairstyle: number;
  shirt: number;
}

const starPts = (cx: number, cy: number, outer: number, inner: number, points = 5) => {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
};

const IRIS: Record<string, string> = { sprout: '#2f9b7a', frog: '#c9782c', fox: '#d99a25', star: '#6d63e8' };
const BELLY: Record<string, string> = { sprout: '#fff0d2', frog: '#f8efb0', fox: '#fff4e0', star: '#3d4296' };

function eye(cx: number, cy: number, iris: string): string {
  return `<g>
    <ellipse cx="${cx}" cy="${cy}" rx="13.2" ry="15.2" fill="#1b2145"/>
    <ellipse cx="${cx}" cy="${cy + 1}" rx="9.6" ry="11.8" fill="${iris}"/>
    <ellipse cx="${cx}" cy="${cy + 3.5}" rx="6.2" ry="7.4" fill="#13152e"/>
    <path d="M${cx - 6} ${cy + 6} Q${cx} ${cy + 11.5} ${cx + 6} ${cy + 6}" stroke="${iris}" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/>
    <circle cx="${cx - 4.6}" cy="${cy - 5.6}" r="4.4" fill="#ffffff"/>
    <circle cx="${cx + 4.2}" cy="${cy + 2.8}" r="2" fill="#ffffff" opacity=".85"/>
    <path d="M${cx - 14} ${cy - 7} Q${cx - 9} ${cy - 17} ${cx + 1} ${cy - 16}" stroke="${OUT}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M${cx - 14} ${cy - 8} L${cx - 18.5} ${cy - 11.5}" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>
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
  const star = (cx: number, cy: number, outer: number, fill = '#ffe27a', stroke = OUT, sw = 2.2) =>
    `<polygon points="${starPts(cx, cy, outer, outer * 0.46)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

  /* ------------------------------ back layer ------------------------------ */
  let back = '';
  // ponytail peeking behind hood
  if (look.hairstyle === 1) {
    back += `<g>
      <ellipse cx="178" cy="118" rx="21" ry="38" fill="${hair.base}" stroke="${OUT}" stroke-width="4.2" transform="rotate(20 178 118)"/>
      <path d="M176 96 C188 112 190 132 180 148" stroke="${hair.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7" transform="rotate(20 178 118)"/>
      <circle cx="164" cy="92" r="8" fill="${outfit.accent}" stroke="${OUT}" stroke-width="3.4"/>
    </g>`;
  }
  if (outfit.id === 'fox') {
    back += `<g>
      <path d="M150 224 C186 232 206 202 200 172 C196 150 174 148 168 166 C182 168 184 190 166 204 C158 210 148 214 140 216Z" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M200 172 C196 150 174 148 168 166 C180 168 186 178 184 190 C192 186 198 180 200 172Z" fill="#fff4e0" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
    </g>`;
  }
  if (theme === 'angelswings') {
    back += `<g>
      <path d="M74 168 C40 138 8 138 4 160 C16 158 20 168 12 180 C28 178 32 190 26 202 C44 194 60 198 72 220 Z" fill="#f4fbff" stroke="${OUT}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M146 168 C180 138 212 138 216 160 C204 158 200 168 208 180 C192 178 188 190 194 202 C176 194 160 198 148 220 Z" fill="#f4fbff" stroke="${OUT}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M32 160 C44 160 56 168 64 180 M28 176 C40 176 48 184 52 194 M188 160 C176 160 164 168 156 180 M192 176 C180 176 172 184 168 194" stroke="#a8c9f5" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  if (theme === 'redscarf') {
    back += `<g>
      <path d="M76 158 C44 152 18 132 12 100 C30 112 50 118 68 114 C56 132 58 148 82 168 Z" fill="#c9313b" stroke="${OUT}" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M22 110 C36 118 48 122 62 122" stroke="#ff8b8b" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".75"/>
    </g>`;
  }
  if (theme === 'bamboosword') {
    back += `<g>
      <path d="M186 244 L206 42" stroke="${OUT}" stroke-width="18" stroke-linecap="round"/>
      <path d="M186 244 L206 42" stroke="#7ecf6b" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M188 240 L205 58" stroke="#c0f5a8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M191 202 L204 206 M195 160 L208 164 M199 116 L212 120 M202 78 L214 82" stroke="#2f8b54" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M176 232 L196 240" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/>
      <path d="M198 46 L212 38" stroke="#e14b4b" stroke-width="5" stroke-linecap="round"/>
      <path d="M178 244 C168 252 174 262 184 256" stroke="#e14b4b" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  if (theme === 'strawhat') {
    // faint back light of straw hat
    back += spark(26, 84, 5, '#ffe9a6', 0.9) + spark(198, 76, 4, '#ffffff', 0.85);
  }

  /* ------------------------------ body layer ------------------------------ */
  let body = `
    <ellipse cx="110" cy="250" rx="62" ry="11" fill="#0b0c26" opacity=".42"/>
    <!-- boots / feet -->
    <ellipse cx="86" cy="240" rx="19" ry="12" fill="${outfit.dark}" stroke="${OUT}" stroke-width="4"/>
    <ellipse cx="134" cy="240" rx="19" ry="12" fill="${outfit.dark}" stroke="${OUT}" stroke-width="4"/>
    <path d="M73 238 H95 M121 238 H143" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
    <!-- body / onesie -->
    <path d="M62 236 C55 198 68 162 110 156 C152 162 165 198 158 236 C140 245 80 245 62 236Z" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M138 164 C154 178 158 210 152 236 C142 241 132 242 124 243 C138 222 142 190 132 170Z" fill="${outfit.dark}" opacity=".55"/>
    <path d="M70 176 C64 190 62 206 64 220" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".28"/>
    <ellipse cx="110" cy="210" rx="27" ry="31" fill="${belly}" opacity=".97"/>
  `;

  if (outfit.id === 'sprout') {
    body += `
      <circle cx="110" cy="190" r="11" fill="${shirt.base}" stroke="${OUT}" stroke-width="3.4"/>
      <path d="M110 198 C109 190 108 185 110 180" stroke="${OUT}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M110 187 C103 187 99 183 98 178 C105 177 109 181 110 186Z" fill="#6fd07c" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M110 186 C117 185 121 181 122 175 C115 175 111 179 110 185Z" fill="#9de68f" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M90 228 H130" stroke="${OUT}" stroke-width="2.8" stroke-linecap="round" opacity=".35"/>
    `;
  } else if (outfit.id === 'frog') {
    body += `
      <ellipse cx="110" cy="220" rx="17" ry="12" fill="#fff6cf" stroke="${OUT}" stroke-width="3" opacity=".9"/>
      <path d="M78 196 C84 204 96 208 110 208 C124 208 136 204 142 196" stroke="${OUT}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".65"/>
      <circle cx="88" cy="180" r="4" fill="#f6e27a" stroke="${OUT}" stroke-width="2.4"/><circle cx="132" cy="180" r="4" fill="#f6e27a" stroke="${OUT}" stroke-width="2.4"/>
      <path d="M96 232 C102 236 118 236 124 232" stroke="${OUT}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".5"/>
    `;
  } else if (outfit.id === 'fox') {
    body += `
      <path d="M110 182 C102 188 100 200 108 208 C104 200 106 190 110 182Z" fill="#fff4e0" opacity=".9"/>
      <path d="M110 182 C118 188 120 200 112 208 C116 200 114 190 110 182Z" fill="#ffe3c4" opacity=".9"/>
      <circle cx="86" cy="190" r="4.5" fill="#ffb27a" stroke="${OUT}" stroke-width="2.4"/><circle cx="134" cy="190" r="4.5" fill="#ffb27a" stroke="${OUT}" stroke-width="2.4"/>
    `;
  } else {
    body += `
      ${star(88, 190, 7, '#ffe27a', OUT, 2)}${star(132, 196, 6, '#ffe27a', OUT, 2)}${star(110, 222, 8, '#ffe27a', OUT, 2.2)}
      <circle cx="88" cy="222" r="3.4" fill="#ffe27a"/><circle cx="132" cy="218" r="3.4" fill="#ffe27a"/>
    `;
  }

  body += `
    <!-- arms -->
    <g transform="rotate(14 66 196)"><ellipse cx="66" cy="196" rx="14" ry="21" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.2"/></g>
    <g transform="rotate(-14 154 196)"><ellipse cx="154" cy="196" rx="14" ry="21" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.2"/></g>
    <circle cx="60" cy="216" r="10.5" fill="${skin.base}" stroke="${OUT}" stroke-width="3.8"/>
    <circle cx="160" cy="216" r="10.5" fill="${skin.base}" stroke="${OUT}" stroke-width="3.8"/>
  `;

  /* ------------------------------ head layer ------------------------------ */
  let preHood = '';
  if (outfit.id === 'frog') {
    preHood += `
      <circle cx="74" cy="40" r="22" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.4"/>
      <circle cx="146" cy="40" r="22" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.4"/>
      <circle cx="74" cy="36" r="13" fill="#fffdf0" stroke="${OUT}" stroke-width="3.4"/>
      <circle cx="146" cy="36" r="13" fill="#fffdf0" stroke="${OUT}" stroke-width="3.4"/>
      <circle cx="76" cy="38" r="6.4" fill="${OUT}"/><circle cx="148" cy="38" r="6.4" fill="${OUT}"/>
      <circle cx="73.5" cy="35.5" r="2.4" fill="#fff"/><circle cx="145.5" cy="35.5" r="2.4" fill="#fff"/>
    `;
  }
  if (outfit.id === 'fox') {
    preHood += `
      <polygon points="42,82 52,14 96,50" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
      <polygon points="54,64 58,32 82,52" fill="#fff1dc"/>
      <polygon points="178,82 168,14 124,50" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
      <polygon points="166,64 162,32 138,52" fill="#fff1dc"/>
    `;
  }

  let hood = `
    <ellipse cx="110" cy="104" rx="71" ry="65" fill="${outfit.main}" stroke="${OUT}" stroke-width="4.6"/>
    <path d="M150 44 C172 56 182 82 176 112 C172 88 160 66 140 52Z" fill="${outfit.dark}" opacity=".5"/>
    <path d="M52 86 C48 104 50 122 58 136" stroke="#ffffff" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".24"/>
    <ellipse cx="110" cy="108" rx="57" ry="52" fill="${outfit.dark}" stroke="${OUT}" stroke-width="3.4"/>
  `;

  if (outfit.id === 'sprout') {
    hood += `
      <path d="M110 42 C109 30 108 22 110 14" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M110 42 C109 30 108 22 110 14" stroke="#4fae72" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M110 25 C94 26 82 17 80 2 C96 0 108 10 110 24Z" fill="#6fd07c" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M110 19 C126 20 138 11 140 -4 C124 -6 112 4 110 18Z" fill="#9de68f" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round" transform="translate(0 5)"/>
      <path d="M90 12 C96 13 102 17 106 22" stroke="#d7ffd2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="88" cy="60" r="3" fill="${outfit.accent}" opacity=".9"/><circle cx="132" cy="60" r="3" fill="${outfit.accent}" opacity=".9"/>
    `;
  } else if (outfit.id === 'frog') {
    hood += `
      <ellipse cx="66" cy="110" rx="7" ry="10" fill="#f6e27a" opacity=".8" transform="rotate(-18 66 110)"/>
      <ellipse cx="154" cy="110" rx="7" ry="10" fill="#f6e27a" opacity=".8" transform="rotate(18 154 110)"/>
      <path d="M86 52 Q110 42 134 52" stroke="${outfit.accent}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".85"/>
    `;
  } else if (outfit.id === 'fox') {
    hood += `
      <path d="M80 70 Q96 60 110 66 Q124 60 140 70 Q128 96 110 96 Q92 96 80 70Z" fill="#fff4e0" opacity=".22"/>
      <path d="M84 56 L92 68 L100 58 L110 70 L120 58 L128 68 L136 56" stroke="#fff1dc" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
      <circle cx="60" cy="126" r="4.5" fill="#ffb27a" opacity=".8"/><circle cx="160" cy="126" r="4.5" fill="#ffb27a" opacity=".8"/>
    `;
  } else {
    hood += `
      <path d="M110 43 V22" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>
      <path d="M110 43 V22" stroke="${outfit.dark}" stroke-width="2.6" stroke-linecap="round"/>
      ${star(110, 15, 12, '#ffe27a', OUT, 3)}
      ${star(60, 80, 5.5, outfit.accent, OUT, 2)}${star(160, 82, 5.5, outfit.accent, OUT, 2)}${star(68, 134, 4, outfit.accent, OUT, 1.8)}
    `;
  }

  /* face */
  let face = `
    <ellipse cx="110" cy="110" rx="51" ry="47" fill="${skin.base}" stroke="${OUT}" stroke-width="4.2"/>
    <path d="M134 68 C150 78 160 96 158 116 C156 136 142 150 124 154 C144 140 150 112 142 90Z" fill="${skin.shade}" opacity=".38"/>
    <!-- blush & freckles -->
    <ellipse cx="70" cy="132" rx="9" ry="5" fill="${skin.blush}" opacity=".55"/>
    <ellipse cx="150" cy="132" rx="9" ry="5" fill="${skin.blush}" opacity=".55"/>
    <circle cx="78" cy="127" r="1.3" fill="${skin.shade}" opacity=".85"/><circle cx="84" cy="129" r="1.3" fill="${skin.shade}" opacity=".85"/><circle cx="136" cy="129" r="1.3" fill="${skin.shade}" opacity=".85"/><circle cx="142" cy="127" r="1.3" fill="${skin.shade}" opacity=".85"/>
  `;

  if (outfit.id === 'fox') {
    face += `<path d="M80 68 L92 82 L102 70 L112 84 L122 70 L132 80 L140 68 Q112 52 80 68Z" fill="#fff4e0" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>`;
  }

  // hair bangs + side locks
  face += `
    <path d="M60 104 C58 74 80 56 110 56 C140 56 162 74 160 104 C154 90 146 84 138 84 C132 74 124 70 117 82 C110 72 100 72 94 84 C82 82 70 90 60 104Z" fill="${hair.base}" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M88 66 C98 62 112 62 122 66" stroke="${hair.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M60 98 C54 114 54 132 61 146 C66 132 68 116 68 102Z" fill="${hair.base}" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M160 98 C166 114 166 132 159 146 C154 132 152 116 152 102Z" fill="${hair.base}" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
    ${look.hairstyle === 1 ? `<path d="M140 62 C148 66 154 74 158 84" stroke="${hair.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>` : ''}
  `;

  face += `
    <g class="avatar-eyes">
      ${eye(86, 116, iris)}
      ${eye(134, 116, iris)}
    </g>
    <path d="M99 134 Q104.5 140.5 110 135 Q115.5 140.5 121 134" stroke="${OUT}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  /* ------------------------- theme accessories ------------------------- */
  let front = '';
  switch (theme) {
    case 'strawhat':
      front += `
        <ellipse cx="110" cy="60" rx="88" ry="21" fill="#ffd76a" stroke="${OUT}" stroke-width="4.6"/>
        <path d="M22 62 Q110 80 198 62" stroke="#d9a53a" stroke-width="2.6" fill="none" opacity=".55" stroke-linecap="round"/>
        <path d="M64 60 C64 26 82 8 110 8 C138 8 156 26 156 60 Q110 72 64 60Z" fill="#ffd76a" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M66 50 Q110 60 154 50 L154 60 Q110 72 66 60Z" fill="#e14b4b" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M82 40 C84 28 90 20 98 16 M96 44 C97 32 102 24 108 19 M112 44 C114 33 118 26 124 22" stroke="#d9a53a" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".68"/>
        ${spark(30, 46, 5, '#ffe9a6')}${spark(190, 48, 4, '#ffffff')}
      `;
      break;
    case 'spacehelmet':
      front += `
        <rect x="60" y="168" width="100" height="22" rx="11" fill="#cdd7ee" stroke="${OUT}" stroke-width="4.2"/>
        <circle cx="78" cy="179" r="3.6" fill="#ff6b6b"/><circle cx="90" cy="179" r="3.6" fill="#ffd76a"/><circle cx="102" cy="179" r="3.6" fill="#6be0c2"/>
        <circle cx="110" cy="102" r="83" fill="#bfe9ff" fill-opacity=".18" stroke="${OUT}" stroke-width="8"/>
        <circle cx="110" cy="102" r="80" fill="none" stroke="#dff6ff" stroke-width="4" opacity=".9"/>
        <path d="M48 88 C54 62 74 44 100 40" stroke="#ffffff" stroke-width="6.4" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M170 126 C168 138 162 148 154 156" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>
        <path d="M166 34 L178 18" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/><circle cx="180" cy="14" r="6" fill="#ff6b6b" stroke="${OUT}" stroke-width="3"/>
        ${spark(24, 46, 5, '#bfeaff')}${spark(198, 60, 4, '#ffffff')}
      `;
      break;
    case 'chefhat':
      front += `
        <path d="M70 46 C46 44 42 18 70 18 C74 4 102 2 112 16 C128 4 154 10 150 28 C176 26 176 50 152 50 Z" fill="#fffaf2" stroke="${OUT}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M86 26 C90 20 98 18 104 22 M128 24 C134 20 142 24 142 32" stroke="#d9cbb8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="72" y="44" width="76" height="26" rx="10" fill="#fffaf2" stroke="${OUT}" stroke-width="4.2"/>
        <path d="M88 52 V62 M102 52 V62 M118 52 V62 M132 52 V62" stroke="#d9cbb8" stroke-width="3" stroke-linecap="round"/>
        ${spark(188, 26, 5, '#ffe9a6')}${spark(32, 58, 4, '#ffffff')}
      `;
      break;
    case 'witchhat':
      front += `
        <ellipse cx="110" cy="58" rx="86" ry="20" fill="#5c3fb0" stroke="${OUT}" stroke-width="4.6"/>
        <path d="M56 56 C74 36 96 14 138 4 C126 22 140 42 164 56 Q110 70 56 56Z" fill="#6d4fc4" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M58 50 Q110 60 162 50 L164 57 Q110 70 56 57Z" fill="#ffd76a" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        ${star(110, 57, 9, '#ffe27a', OUT, 2.6)}
        <path d="M86 46 C92 34 102 22 114 14" stroke="#a48bf0" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".7"/>
        ${spark(190, 24, 6, '#ffe9a6')}${spark(30, 36, 4.6, '#e9d5ff')}${spark(174, 50, 3.2, '#ffffff')}
      `;
      break;
    case 'catmask':
      front += `
        <path d="M40 68 C48 26 172 26 180 68" stroke="${OUT}" stroke-width="18" fill="none" stroke-linecap="round"/>
        <path d="M40 68 C48 26 172 26 180 68" stroke="#b7a4ff" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <polygon points="38,64 46,12 88,44" fill="#7fd8f2" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
        <polygon points="49,52 53,28 74,45" fill="#f4b8ff" opacity=".85"/>
        <polygon points="182,64 174,12 132,44" fill="#7fd8f2" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
        <polygon points="171,52 167,28 146,45" fill="#f4b8ff" opacity=".85"/>
        <polygon points="110,38 121,51 110,66 99,51" fill="#ffe27a" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="110,44 114,51 110,59 106,51" fill="#fff7d6"/>
        <path d="M44 128 L24 124 M44 135 L24 136 M46 142 L28 147 M176 128 L196 124 M176 135 L196 136 M174 142 L192 147" stroke="${OUT}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        ${spark(196, 44, 5, '#ffe9a6')}${spark(24, 50, 4, '#ffffff')}
      `;
      break;
    case 'angelswings':
      front += `
        <ellipse cx="110" cy="14" rx="42" ry="9" fill="none" stroke="${OUT}" stroke-width="14"/>
        <ellipse cx="110" cy="14" rx="42" ry="9" fill="none" stroke="#ffd76a" stroke-width="7"/>
        <path d="M80 12 C92 6 108 5 120 7" stroke="#fff3c9" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        ${spark(200, 34, 5, '#fff3c9')}${spark(20, 44, 4, '#bfeaff')}${spark(188, 196, 3.6, '#ffe9a6')}
      `;
      break;
    case 'redscarf':
      front += `
        <path d="M60 158 C74 144 146 144 160 158 C166 170 154 182 140 174 C124 166 96 166 80 174 C66 182 54 170 60 158Z" fill="#e14b4b" stroke="${OUT}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M78 156 C92 150 128 150 142 156" stroke="#ff9b9b" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M140 172 C152 176 158 184 156 196 L132 196 C138 188 138 180 134 174Z" fill="#c9313b" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>
        ${star(142, 162, 8, '#ffe27a', OUT, 2.4)}
      `;
      break;
    case 'bamboosword':
      front += `
        <path d="M58 88 Q110 78 162 88" stroke="${OUT}" stroke-width="13" fill="none" stroke-linecap="round"/>
        <path d="M58 88 Q110 78 162 88" stroke="#e14b4b" stroke-width="7.5" fill="none" stroke-linecap="round"/>
        <path d="M154 88 L170 84 M156 86 L166 98" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>
        <path d="M154 88 L170 84 M156 86 L166 98" stroke="#e14b4b" stroke-width="2.8" stroke-linecap="round"/>
        ${spark(200, 62, 5, '#ffe9a6')}${spark(18, 70, 4, '#ffffff')}
      `;
      break;
    default:
      break;
  }

  return `<svg class="avatar-svg ${cls}" width="${size}" height="${Math.round(size * 270 / 220)}" viewBox="0 0 220 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตัวละครของฉัน">
    <defs>
      <radialGradient id="${uid}-cheek" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    ${back}
    ${body}
    ${preHood}
    ${hood}
    ${face}
    ${front}
  </svg>`;
}
