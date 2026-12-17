/* Grow Everything — Art v2 ("Ink & Glow") crop art facade (24 species x 4 stages). */
import { REG_GARDEN_HYBRID } from './crops-garden-hybrid';
import { REG_MASCOTS } from './crops-mascots';
import type { Stage } from './crops-kit';

export type { Stage };

const REG: Record<string, (stage: Stage) => string> = { ...REG_GARDEN_HYBRID, ...REG_MASCOTS };

const FALLBACK = `<g class="crop-art growing"><ellipse cx="60" cy="115" rx="24" ry="6" fill="#150f2e" opacity=".6"/><path d="M60 113 C60 104 60 98 60 90" stroke="#1b1435" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 113 C60 104 60 98 60 90" stroke="#3f9a58" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M60 98 C48 96 39 88 38 76 C50 76 58 84 60 96 Z" fill="#6fd46e" stroke="#1b1435" stroke-width="3" stroke-linejoin="round"/><path d="M60 98 C72 96 81 88 82 76 C70 76 62 84 60 96 Z" fill="#4fbc66" stroke="#1b1435" stroke-width="3" stroke-linejoin="round"/></g>`;

export function cropArtV2(id: string, stage: Stage = 3): string {
  const fn = REG[id];
  const inner = fn ? fn(stage) : FALLBACK;
  return `<g class="crop-art v2 ${stage === 3 ? 'ripe' : 'growing'}">${inner}</g>`;
}

export function cropIconV2(id: string, size = 72, cls = ''): string {
  return `<svg class="crop-icon v2 ${cls}" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${cropArtV2(id, 3)}</svg>`;
}

export function hasCropArtV2(id: string): boolean {
  return Boolean(REG[id]);
}
