/* Grow Everything — Art v2 ("Ink & Glow") shared SVG paint servers.
   Injected once into the document so every inline SVG can reference `#ge2-*` without duplicating defs. */
import { lin, rad } from './core';

const L = (name: string, c0: string, c1: string, c2: string, m0 = 0.42) =>
  lin(`ge2-${name}`, 0.06, 0, 0.88, 1, [[0, c0], [m0, c1], [1, c2]]);

const PAINT: string[] = [
  /* blush (used by core.blush) */
  rad('ge2-blush', 0.5, 0.5, 0.5, [[0, '#ff7d95', 0.82], [1, '#ff7d95', 0]]),

  /* fruit + veg bodies */
  L('g-carrot', '#ffd98c', '#ff9a3c', '#d95f1a', 0.45),
  L('g-carrot-glow', '#fff6c4', '#ffbd4d', '#e2721c', 0.42),
  L('g-carrot-space', '#d4ccff', '#7768ea', '#34278f', 0.42),
  L('g-tomato', '#ff9ea6', '#ff4d5e', '#b81a3c', 0.4),
  L('g-tomato-sun', '#ffe98a', '#ff8f2c', '#cf4418', 0.42),
  L('g-straw', '#ffa8ba', '#ff4d6d', '#b2133d', 0.42),
  L('g-straw-sun', '#ffe9a0', '#ff7d68', '#cf2a58', 0.4),
  L('g-straw-angel', '#ffc2d2', '#ff6f92', '#cf2e63', 0.42),
  L('g-pump', '#ffd584', '#ff9a36', '#c25318', 0.45),
  L('g-pump-side', '#ffbf66', '#f0812a', '#ad4518', 0.45),
  L('g-pump-ruby', '#ffa8c8', '#ef2f6a', '#8f0d3c', 0.42),
  L('g-pump-ruby-side', '#f76a98', '#d61f5a', '#7c0a34', 0.45),
  L('g-pump-cosmic', '#8f90fa', '#3f409e', '#191458', 0.44),
  L('g-pump-cosmic-side', '#6a6ddc', '#2f308a', '#130f4a', 0.46),
  L('g-rubber', '#c8ffee', '#45d6b0', '#128c7c', 0.42),
  L('g-rubber-gold', '#fff2b0', '#58dcb8', '#158680', 0.4),

  /* mushroom */
  L('g-mush-teal', '#b4fff4', '#37d9c4', '#0f869c', 0.42),
  L('g-mush-stem', '#ffffff', '#dcf7f0', '#96d2cf', 0.45),
  L('g-mush-crystal', '#f6d4ff', '#b47cff', '#5636bc', 0.42),
  L('g-mush-stem-crystal', '#ffffff', '#ece4ff', '#b4a4de', 0.45),
  L('g-disc', '#e0a05a', '#9a5a26', '#4e2810', 0.5),

  /* crystals */
  L('g-crystal-violet', '#f0e8ff', '#9a82f6', '#5538c8'),
  L('g-crystal-violet-lt', '#ffffff', '#d6c8ff', '#b09aff'),
  L('g-crystal-cyan', '#ecfcff', '#5fd8f2', '#1f84c6'),
  L('g-crystal-cyan-lt', '#ffffff', '#c8f6ff', '#9ae8ff'),
  L('g-crystal-pink', '#fff0ff', '#ee9bff', '#9c48cc'),
  L('g-crystal-pink-lt', '#ffffff', '#ffd4ff', '#f6b4ff'),
  L('g-crystal-gold', '#fffdf0', '#ffe7a3', '#dfa244'),
  L('g-crystal-gold-lt', '#ffffff', '#fff6d4', '#ffe6a8'),
  L('g-crystal-cream', '#ffffff', '#fff3cf', '#f0cf8e', 0.5),
  L('g-crystal-sky', '#e0f6ff', '#6fccf5', '#5a54df'),
  L('g-crystal-sky-lt', '#ffffff', '#c8f2ff', '#9fe2ff'),

  /* sunflower */
  L('g-petal', '#fff3a0', '#ffd23f', '#ef8f1c', 0.48),
  L('g-petal-back', '#ffd35c', '#f0a02a', '#c2651a', 0.5),

  /* foliage */
  L('g-leaf-lime', '#e2ffa8', '#7fdc6c', '#2c9154'),
  L('g-leaf', '#a8f298', '#48ba66', '#1c7652'),
  L('g-leaf-deep', '#66c08a', '#2c8a5c', '#13564a'),
  L('g-leaf-teal', '#c4fff2', '#52e2c4', '#108f96'),
  L('g-leaf-mint', '#e2fff8', '#72f0d4', '#12a69a'),
  L('g-leaf-gold', '#fff6b0', '#ffc94a', '#d6841a'),
  L('g-leaf-violet', '#d8efff', '#6fd0f5', '#326fd0'),
  L('g-leaf-cosmic', '#b0c2ff', '#5c72e8', '#262c8c'),
  L('g-leaf-ruby', '#ff9fbc', '#d02660', '#701038'),
  L('g-leaf-night', '#7286e4', '#3c4aac', '#1c2468'),

  /* buds */
  L('g-bud-orange', '#fff0c8', '#ffb056', '#e07a2a'),
  L('g-bud-red', '#ffd8d0', '#ff8a8a', '#d8455a'),
  L('g-bud-pink', '#fff4f7', '#ffc2d2', '#ef7a9e'),
  L('g-bud-gold', '#fffcd8', '#ffe06a', '#efa52a'),
  L('g-bud-green', '#f4ffd0', '#c6f08c', '#6fbf5c'),
  L('g-bud-violet', '#f4ecff', '#c4a8ff', '#8a62e0'),
  L('g-bud-cyan', '#e8fcff', '#9fe8ff', '#4fb8e8'),
  L('g-bud-cream', '#ffffff', '#fff2d6', '#e2c496'),

  /* gear */
  L('g-hat', '#fff6bc', '#ffd257', '#d8962a', 0.46),
  L('g-hat-witch', '#c0a6f8', '#6b4cc4', '#3b2488', 0.44),
  L('g-ribbon-red', '#ff9b9b', '#e1394a', '#961a30', 0.44),
  L('g-suit', '#ffffff', '#e6eeff', '#a9bbe2', 0.46),
  L('g-pan', '#9aa4c8', '#4a5378', '#252b48', 0.48),
  L('g-steel', '#ffffff', '#d4e2f6', '#7d93c0', 0.48),
  L('g-wing', '#ffffff', '#e6f2ff', '#a8c9f5', 0.5),

  /* items (charms + theme gear) */
  L('i-rock', '#d0c4ff', '#8874f2', '#3c2f9e', 0.42),
  L('i-fire', '#fff6b0', '#ffb03c', '#e0482a', 0.4),
  L('i-gold', '#fff7c4', '#ffd257', '#d68a2a', 0.46),
  L('i-straw', '#fff6bc', '#ffd257', '#d18e28', 0.46),
  L('i-red', '#ffa2a2', '#e1394a', '#8c142c', 0.44),
  L('i-violet', '#ccb4ff', '#6d4ec6', '#38208a', 0.44),
  L('i-steel', '#ffffff', '#dbe6fa', '#8ea1cb', 0.48),
  L('i-white', '#ffffff', '#fbf3e6', '#d4c2ac', 0.5),
  L('i-cyan', '#ecfcff', '#7fe0f6', '#268fd0', 0.42),
  L('i-wood', '#e0a86a', '#a56a3c', '#5c3420', 0.46),
  L('i-bamboo', '#d4fbb8', '#6fd064', '#2a8650', 0.46),
  L('i-wing', '#ffffff', '#edf6ff', '#b4d2f7', 0.5),
  L('i-moon', '#fffbe0', '#ffe08a', '#dfa23a', 0.44),
  L('i-sky', '#e6ffff', '#7fe8ff', '#3d7ff0', 0.42),
  lin('ge2-i-tail', 1, 1, 0, 0, [[0, '#ff4d4d', 0], [0.35, '#ff8a3d', 0.75], [0.7, '#ffcf5a', 0.95], [1, '#fff6c0', 1]]),
  rad('ge2-i-glow', 0.5, 0.5, 0.5, [[0, '#ffe9a6', 0.9], [0.5, '#ffd257', 0.35], [1, '#ffd257', 0]]),
  rad('ge2-i-cyan-glow', 0.5, 0.5, 0.5, [[0, '#d7f8ff', 0.9], [0.55, '#8fdcff', 0.3], [1, '#8fdcff', 0]]),
];

export function artDefsHtml(): string {
  return `<svg class="ge-art-defs" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs>${PAINT.join('')}</defs></svg>`;
}
