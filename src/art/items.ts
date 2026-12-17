/* Hand-drawn item icons (charms + theme items) */
import { OUT, spark } from './kit';

const ART: Record<string, () => string> = {
  meteor: () => `
    <polygon points="48,50 94,8 80,38 62,58" fill="#ff9a3d" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="52,48 86,16 76,36 62,52" fill="#ffe27a"/>
    <polygon points="20,66 32,48 52,50 60,68 46,84 26,82" fill="#8b7cf6" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="32,48 52,50 46,62 28,60" fill="#c3b7ff" opacity=".85"/>
    <circle cx="36" cy="68" r="4.6" fill="#5b4bc4"/><circle cx="48" cy="74" r="3" fill="#5b4bc4"/>
    <circle cx="53" cy="58" r="2.4" fill="#e9e2ff"/>
    ${spark(20, 28, 7, '#ffe27a')}${spark(84, 68, 5, '#c8f5ff')}${spark(30, 18, 3.6, '#ffffff')}
  `,
  stardust: () => `
    <path d="M40 32 L60 32 L60 42 C74 48 82 60 80 72 C78 86 64 94 50 94 C36 94 22 86 20 72 C18 60 26 48 40 42 Z" fill="#fff7da" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M22 70 C28 58 38 54 50 54 C62 54 72 58 78 70 C76 84 64 91 50 91 C36 91 24 84 22 70Z" fill="#ffc94d"/>
    <path d="M26 72 C32 66 40 70 46 66 C54 62 62 70 74 66" stroke="#ffe9a6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    <rect x="39" y="14" width="22" height="18" rx="5" fill="#c98a52" stroke="${OUT}" stroke-width="3.6"/>
    <path d="M44 18 L44 28 M50 17 L50 28 M56 18 L56 28" stroke="#8f5b34" stroke-width="2.2" stroke-linecap="round"/>
    ${spark(50, 76, 8, '#fffbe8')}${spark(36, 68, 3.6, '#ffffff')}
    ${spark(84, 30, 7, '#ffd76a')}${spark(16, 46, 5, '#ffe9a6')}${spark(74, 14, 3.6, '#ffffff')}
  `,
  moonlight: () => `
    <path d="M66 10 C38 14 16 34 16 58 C16 80 34 94 56 92 C42 82 36 68 40 52 C44 34 54 22 66 10Z" fill="#ffe08a" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M50 22 C34 34 26 50 30 68" stroke="#fff6d4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M62 22 C58 34 62 44 74 46" stroke="#9fd9f5" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="2 6" opacity=".8"/>
    ${spark(74, 30, 10, '#bfeaff')}${spark(74, 30, 5, '#ffffff')}
    ${spark(82, 62, 6, '#ffe9a6')}${spark(56, 78, 4, '#bfeaff')}${spark(70, 84, 3, '#ffffff')}
  `,
  strawhat: () => `
    <ellipse cx="50" cy="62" rx="43" ry="15" fill="#ffd76a" stroke="${OUT}" stroke-width="3.8"/>
    <path d="M26 60 C26 30 36 16 50 16 C64 16 74 30 74 60 Q50 68 26 60Z" fill="#ffd76a" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M27 54 Q50 62 73 54 L74 62 Q50 70 26 62Z" fill="#e14b4b" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M36 42 C38 30 43 24 48 21 M46 46 C47 35 50 28 53 23 M58 46 C60 36 63 30 67 27" stroke="#d9a53a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M18 68 Q50 78 82 66" stroke="#d9a53a" stroke-width="2.2" fill="none" opacity=".65" stroke-linecap="round"/>
    ${spark(84, 24, 7, '#ffe9a6')}${spark(16, 38, 5, '#ffffff')}
  `,
  spacehelmet: () => `
    <circle cx="50" cy="45" r="33" fill="#c9efff" fill-opacity=".5" stroke="${OUT}" stroke-width="3.8"/>
    <path d="M26 36 C30 24 40 18 52 17" stroke="#ffffff" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M70 62 C74 56 76 50 76 44" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".6"/>
    <rect x="20" y="72" width="60" height="15" rx="7.5" fill="#cdd7ee" stroke="${OUT}" stroke-width="3.8"/>
    <circle cx="32" cy="79.5" r="3.2" fill="#ff6b6b"/><circle cx="41" cy="79.5" r="3.2" fill="#ffd76a"/><circle cx="50" cy="79.5" r="3.2" fill="#5ce6c0"/>
    <path d="M68 74 L74 64" stroke="${OUT}" stroke-width="3.4" stroke-linecap="round"/><circle cx="75" cy="62" r="4" fill="#ff6b6b" stroke="${OUT}" stroke-width="2.4"/>
    ${spark(14, 22, 6, '#bfeaff')}${spark(86, 34, 4, '#ffffff')}
  `,
  bamboosword: () => `
    <path d="M24 80 L82 20" stroke="${OUT}" stroke-width="17" stroke-linecap="round"/>
    <path d="M24 80 L82 20" stroke="#7ecf6b" stroke-width="9.5" stroke-linecap="round"/>
    <path d="M24 80 L82 20" stroke="#b9f3a0" stroke-width="3" stroke-linecap="round" opacity=".8" transform="translate(-1.6 1.6)"/>
    <path d="M44 62 L52 70 M58 47 L66 55 M70 34 L78 42" stroke="#2f8b54" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M18 82 L30 70" stroke="${OUT}" stroke-width="12" stroke-linecap="round"/>
    <path d="M18 82 L30 70" stroke="#7a4a2e" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M29 73 L37 65" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>
    <path d="M29 73 L37 65" stroke="#ffd76a" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M16 82 C10 88 14 94 20 90" stroke="#e14b4b" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    ${spark(82, 62, 6, '#ffe9a6')}${spark(18, 36, 4.6, '#ffffff')}
  `,
  chefhat: () => `
    <path d="M24 60 C10 58 8 42 22 36 C22 18 44 14 52 26 C62 8 88 16 84 36 C98 42 94 62 76 60 Z" fill="#fffaf2" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M36 34 C38 26 44 22 50 24 M62 26 C68 20 76 24 76 32" stroke="#d9cbb8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <rect x="25" y="58" width="50" height="22" rx="6" fill="#fffaf2" stroke="${OUT}" stroke-width="3.8"/>
    <path d="M36 66 L36 74 M46 66 L46 74 M56 66 L56 74 M66 66 L66 74" stroke="#d9cbb8" stroke-width="2.6" stroke-linecap="round"/>
    ${spark(84, 22, 6, '#ffe9a6')}${spark(14, 70, 4, '#ffffff')}
  `,
  angelswings: () => `
    <ellipse cx="50" cy="16" rx="21" ry="6.5" fill="none" stroke="${OUT}" stroke-width="8"/>
    <ellipse cx="50" cy="16" rx="21" ry="6.5" fill="none" stroke="#ffd76a" stroke-width="4"/>
    <path d="M47 56 C31 34 12 32 8 44 C16 44 18 50 14 56 C24 56 26 62 24 68 C34 64 42 66 47 78 Z" fill="#f2faff" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M53 56 C69 34 88 32 92 44 C84 44 82 50 86 56 C76 56 74 62 76 68 C66 64 58 66 53 78 Z" fill="#f2faff" stroke="${OUT}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M20 48 C26 48 32 52 36 58 M18 58 C24 58 28 62 30 66 M80 48 C74 48 68 52 64 58 M82 58 C76 58 72 62 70 66" stroke="#a8c9f5" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${spark(50, 60, 7, '#ffe27a')}${spark(12, 78, 4.6, '#ffe9a6')}${spark(88, 78, 4.6, '#bfeaff')}
  `,
  witchhat: () => `
    <ellipse cx="50" cy="74" rx="43" ry="13" fill="#5b3fa8" stroke="${OUT}" stroke-width="3.8"/>
    <path d="M22 72 C34 52 46 28 68 10 C64 28 68 52 82 72 Q52 82 22 72Z" fill="#6d4fc4" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M23 64 Q52 74 81 64 L82 72 Q52 82 22 72Z" fill="#ffd76a" stroke="${OUT}" stroke-width="3"/>
    <circle cx="54" cy="70" r="6.5" fill="#6d4fc4" stroke="${OUT}" stroke-width="2.6"/>
    ${spark(54, 70, 4, '#ffe27a')}
    <path d="M42 52 C46 42 52 32 58 24" stroke="#a48bf0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    ${spark(84, 30, 7, '#ffe9a6')}${spark(16, 42, 5, '#e9d5ff')}${spark(74, 46, 3, '#ffffff')}
  `,
  catmask: () => `
    <path d="M14 62 C20 28 80 28 86 62" stroke="${OUT}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M14 62 C20 28 80 28 86 62" stroke="#b7a4ff" stroke-width="8.5" fill="none" stroke-linecap="round"/>
    <polygon points="12,60 18,12 48,42" fill="#7fd8f2" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="19,48 22,23 39,40" fill="#f4b8ff" opacity=".85"/>
    <polygon points="88,60 82,12 52,42" fill="#7fd8f2" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="81,48 78,23 61,40" fill="#f4b8ff" opacity=".85"/>
    <polygon points="50,36 60,48 50,62 40,48" fill="#ffe27a" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 41 L54 48 L50 55 L46 48Z" fill="#fff7d6"/>
    <path d="M26 78 L14 76 M26 86 L16 90 M74 78 L86 76 M74 86 L84 90" stroke="${OUT}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    ${spark(80, 62, 6, '#ffe9a6')}${spark(20, 66, 4, '#ffffff')}
  `,
  redscarf: () => `
    <path d="M12 34 C26 22 44 24 58 36 C72 48 84 44 92 30 L92 52 C82 66 66 68 52 56 C40 46 28 46 16 58 Z" fill="#e14b4b" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M40 46 C44 64 38 80 26 90 L48 90 C58 80 60 64 54 48 Z" fill="#c23038" stroke="${OUT}" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="54" cy="44" r="8" fill="#ff6b6b" stroke="${OUT}" stroke-width="3.4"/>
    <path d="M22 36 C34 30 44 34 52 40" stroke="#ff9b9b" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
    ${spark(54, 44, 5.5, '#ffe27a')}
    ${spark(84, 64, 6, '#ffe9a6')}${spark(16, 78, 4.6, '#ffd0de')}${spark(76, 18, 3.6, '#ffffff')}
  `,
};

export function itemIcon(id: string, size = 72, cls = ''): string {
  const art = ART[id];
  if (!art) return '';
  return `<svg class="item-icon ${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${art()}</svg>`;
}
