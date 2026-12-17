/* Grow Everything — game state & rules (pure-ish logic, DOM-free so it can be unit-tested) */
import {
  ADJACENT_MAP, CROP_MAP, GACHA_COST, GACHA_POOLS, GACHA_TEN_COST, GARDEN_IDS, HAIR_COLORS, HAIRSTYLES,
  ITEM_MAP, ITEMS, MACHINE_MAP, MERCHANT_CHARM_OFFERS, MERCHANT_SEED_BUNDLES, MERCHANT_THEME_OFFERS, OUTFITS,
  OUTFIT_MAP, PITY_LIMIT, ROTATE_MS, SHIRT_COLORS, SKIN_TONES, specialCombo, THEME_ITEMS,
  type GachaEntry, type Rarity,
} from './data.ts';

export const SAVE_KEY = 'grow-everything-save-v1';
export const PLOT_COUNT = 8;
export const GRID_COLS = 4;
export const OFFLINE_CAP_MS = 8 * 60 * 60 * 1000;
export const MUTATION_RATE = 0.15;

export interface PlotState {
  cropId: string | null;
  grownMs: number;
  lastTick: number;
  waterCount: number; // 0..2
  needsWater: boolean;
}

export interface GuideState {
  planted: boolean;
  watered: boolean;
  harvested: boolean;
  sold: boolean;
  gacha: boolean;
  collection: boolean;
  hidden: boolean;
}

export interface OutfitState {
  outfit: string;
  ownedOutfits: string[];
  themeItem: string | null;
  unlockedThemes: string[];
  skin: number;
  hair: number;
  hairstyle: number;
  shirt: number;
}

export interface GameState {
  version: 1;
  coins: number;
  seeds: Record<string, number>;
  produce: Record<string, number>;
  items: Record<string, number>;
  discovered: string[];
  plots: PlotState[];
  outfit: OutfitState;
  gacha: { pity: number; pulls: number };
  merchantBought: Record<string, number>;
  guide: GuideState;
  stats: { planted: number; watered: number; harvested: number; sold: number; coinsEarned: number; crafted: number };
  musicOn: boolean;
  lastSeen: number;
}

export const GUIDE_STEPS: { key: keyof Omit<GuideState, 'hidden'>; title: string; desc: string }[] = [
  { key: 'planted', title: 'ปลูกพืชแรก', desc: 'คลิกแปลงว่างแล้วเลือกเมล็ด' },
  { key: 'watered', title: 'รดน้ำให้ชุ่ม', desc: 'คลิกต้นไม้ที่อยากดื่มน้ำ' },
  { key: 'harvested', title: 'เก็บเกี่ยวผลผลิต', desc: 'คลิกต้นไม้ที่สุกแล้ว' },
  { key: 'sold', title: 'ขายที่ร้านรับซื้อ', desc: 'เปลี่ยนผลผลิตเป็นเหรียญ' },
  { key: 'gacha', title: 'สุ่มตู้แคปซูลเมล็ด', desc: 'ลุ้นเมล็ดและไอเทมธีม' },
  { key: 'collection', title: 'เปิดสมุดสะสม', desc: 'ดูความคืบหน้า 24 ชนิด' },
];

const emptyPlot = (now: number): PlotState => ({
  cropId: null, grownMs: 0, lastTick: now, waterCount: 0, needsWater: false,
});

export function createInitialState(now = Date.now()): GameState {
  return {
    version: 1,
    coins: 150,
    seeds: { carrot: 2, tomato: 2, mushroom: 2, strawberry: 1, sunflower: 1, pumpkin: 1, rubber: 1 },
    produce: {},
    items: {},
    discovered: [],
    plots: Array.from({ length: PLOT_COUNT }, () => emptyPlot(now)),
    outfit: {
      outfit: 'sprout',
      ownedOutfits: ['sprout'],
      themeItem: null,
      unlockedThemes: [],
      skin: 0, hair: 0, hairstyle: 0, shirt: 0,
    },
    gacha: { pity: 0, pulls: 0 },
    merchantBought: {},
    guide: { planted: false, watered: false, harvested: false, sold: false, gacha: false, collection: false, hidden: false },
    stats: { planted: 0, watered: 0, harvested: 0, sold: 0, coinsEarned: 0, crafted: 0 },
    musicOn: true,
    lastSeen: now,
  };
}

/* ------------------------------ persistence ------------------------------ */

const int = (v: unknown, fallback: number, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
};

function cleanRecord(raw: unknown, valid: Set<string>, max = 999999): Record<string, number> {
  const out: Record<string, number> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!valid.has(k)) continue;
    const n = int(v, 0, 0, max);
    if (n > 0) out[k] = n;
  }
  return out;
}

export function normalizeState(raw: unknown, now = Date.now()): GameState {
  const base = createInitialState(now);
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<GameState> & Record<string, unknown>;
  if (r.version !== 1) return base;

  const cropIds = new Set(Object.keys(CROP_MAP));
  const itemIds = new Set(Object.keys(ITEM_MAP));
  const gardenIds = new Set(GARDEN_IDS);

  base.coins = int(r.coins, base.coins, 0, 9_999_999);
  base.seeds = cleanRecord(r.seeds, cropIds, 9999);
  base.produce = cleanRecord(r.produce, cropIds, 9999);
  base.items = cleanRecord(r.items, itemIds, 9999);
  base.discovered = Array.isArray(r.discovered) ? [...new Set(r.discovered.filter((x): x is string => typeof x === 'string' && cropIds.has(x)))] : [];

  if (Array.isArray(r.plots)) {
    base.plots = Array.from({ length: PLOT_COUNT }, (_, i) => {
      const src = (r.plots as unknown[])[i] as Partial<PlotState> | undefined;
      if (!src || typeof src.cropId !== 'string' || !cropIds.has(src.cropId)) return emptyPlot(now);
      return {
        cropId: src.cropId,
        grownMs: int(src.grownMs, 0, 0, 86_400_000),
        lastTick: Number.isFinite(Number(src.lastTick)) ? Number(src.lastTick) : now,
        waterCount: int(src.waterCount, 0, 0, 2),
        needsWater: Boolean(src.needsWater),
      };
    });
  }

  const o = (r.outfit && typeof r.outfit === 'object' ? r.outfit : {}) as Partial<OutfitState>;
  const outfitIds = new Set<string>(OUTFITS.map((x) => x.id));
  const themeIds = new Set<string>(THEME_ITEMS.map((x) => x.id));
  const owned = new Set<string>(['sprout', ...(Array.isArray(o.ownedOutfits) ? o.ownedOutfits.filter((x): x is string => typeof x === 'string' && outfitIds.has(x)) : [])]);
  base.outfit = {
    outfit: typeof o.outfit === 'string' && owned.has(o.outfit) ? o.outfit : 'sprout',
    ownedOutfits: [...owned],
    themeItem: typeof o.themeItem === 'string' && themeIds.has(o.themeItem) ? o.themeItem : null,
    unlockedThemes: Array.isArray(o.unlockedThemes) ? [...new Set(o.unlockedThemes.filter((x): x is string => typeof x === 'string' && themeIds.has(x)))] : [],
    skin: int(o.skin, 0, 0, SKIN_TONES.length - 1),
    hair: int(o.hair, 0, 0, HAIR_COLORS.length - 1),
    hairstyle: int(o.hairstyle, 0, 0, HAIRSTYLES.length - 1),
    shirt: int(o.shirt, 0, 0, SHIRT_COLORS.length - 1),
  };
  if (base.outfit.themeItem && !base.outfit.unlockedThemes.includes(base.outfit.themeItem)) base.outfit.themeItem = null;

  const g = (r.gacha && typeof r.gacha === 'object' ? r.gacha : {}) as Partial<GameState['gacha']>;
  base.gacha = { pity: int(g.pity, 0, 0, PITY_LIMIT - 1), pulls: int(g.pulls, 0, 0) };

  const bought: Record<string, number> = {};
  if (r.merchantBought && typeof r.merchantBought === 'object') {
    for (const [k, v] of Object.entries(r.merchantBought)) {
      if (/^\d+:[0-2]$/.test(k)) {
        const n = int(v, 0, 0, 99);
        if (n > 0) bought[k] = n;
      }
    }
  }
  base.merchantBought = bought;

  const gd = (r.guide && typeof r.guide === 'object' ? r.guide : {}) as Partial<GuideState>;
  base.guide = {
    planted: Boolean(gd.planted), watered: Boolean(gd.watered), harvested: Boolean(gd.harvested),
    sold: Boolean(gd.sold), gacha: Boolean(gd.gacha), collection: Boolean(gd.collection), hidden: Boolean(gd.hidden),
  };

  const st = (r.stats && typeof r.stats === 'object' ? r.stats : {}) as Partial<GameState['stats']>;
  base.stats = {
    planted: int(st.planted, 0), watered: int(st.watered, 0), harvested: int(st.harvested, 0),
    sold: int(st.sold, 0), coinsEarned: int(st.coinsEarned, 0), crafted: int(st.crafted, 0),
  };
  base.musicOn = r.musicOn !== false;
  base.lastSeen = Number.isFinite(Number(r.lastSeen)) ? Number(r.lastSeen) : now;
  void gardenIds;
  return base;
}

export function loadState(now = Date.now()): GameState {
  let raw: unknown = null;
  try {
    const text = localStorage.getItem(SAVE_KEY);
    if (text) raw = JSON.parse(text);
  } catch {
    raw = null;
  }
  const state = normalizeState(raw, now);
  tick(state, now);
  return state;
}

export function saveState(state: GameState): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    /* storage may be unavailable (private mode) — the game still works in memory */
  }
}

/* ---------------------------------- time --------------------------------- */

export function growMsOf(cropId: string): number {
  return (CROP_MAP[cropId]?.growSec ?? 1) * 1000;
}

export function progressOf(plot: PlotState): number {
  if (!plot.cropId) return 0;
  return Math.max(0, Math.min(1, plot.grownMs / growMsOf(plot.cropId)));
}

export function isRipe(plot: PlotState): boolean {
  if (!plot.cropId) return false;
  return plot.grownMs >= growMsOf(plot.cropId);
}

export function stageOf(plot: PlotState): 0 | 1 | 2 | 3 {
  if (!plot.cropId) return 0;
  if (isRipe(plot)) return 3;
  const p = progressOf(plot);
  return Math.min(2, Math.floor(p * 4)) as 0 | 1 | 2;
}

export function isThirsty(plot: PlotState): boolean {
  return Boolean(plot.cropId) && plot.needsWater && !isRipe(plot);
}

/** Advance all crops. Returns indexes that just became thirsty during this tick. */
export function tick(state: GameState, now = Date.now()): { thirst: number[] } {
  const thirst: number[] = [];
  for (let i = 0; i < state.plots.length; i++) {
    const p = state.plots[i];
    if (!p.cropId) { p.lastTick = now; continue; }
    const crop = CROP_MAP[p.cropId];
    if (!crop) { Object.assign(p, emptyPlot(now)); continue; }
    const growMs = crop.growSec * 1000;
    if (!p.needsWater && p.grownMs < growMs) {
      const dt = Math.max(0, Math.min(now - p.lastTick, OFFLINE_CAP_MS));
      p.grownMs += dt;
      if (p.waterCount === 1 && p.grownMs >= growMs / 2) {
        p.grownMs = Math.min(p.grownMs, growMs / 2);
        if (!p.needsWater) { p.needsWater = true; thirst.push(i); }
      }
      if (p.grownMs >= growMs) p.grownMs = growMs;
    }
    p.lastTick = now;
  }
  state.lastSeen = now;
  return { thirst };
}

/* --------------------------------- actions -------------------------------- */

export type ActionResult = { ok: true } | { ok: false; reason: string };

export function waterPlot(state: GameState, index: number, now = Date.now()): { ok: true; waterCount: number; cropId: string } | { ok: false; reason: string } {
  const p = state.plots[index];
  if (!p || !p.cropId) return { ok: false, reason: 'ช่องนี้ยังไม่มีต้นไม้' };
  if (isRipe(p)) return { ok: false, reason: 'ต้นนี้สุกแล้ว เก็บเกี่ยวได้เลย!' };
  if (!p.needsWater) return { ok: false, reason: 'ต้นนี้กำลังโตชุ่มฉ่ำ ไม่ต้องรดน้ำเพิ่ม' };
  p.waterCount = Math.min(2, p.waterCount + 1);
  p.needsWater = false;
  p.lastTick = now;
  state.guide.watered = true;
  state.stats.watered += 1;
  return { ok: true, waterCount: p.waterCount, cropId: p.cropId };
}

export function waterAll(state: GameState, now = Date.now()): number {
  let count = 0;
  for (let i = 0; i < state.plots.length; i++) {
    if (isThirsty(state.plots[i])) {
      const res = waterPlot(state, i, now);
      if (res.ok) count += 1;
    }
  }
  return count;
}

export interface PlantOk { ok: true; finalId: string; usedItem: string | null }
export type PlantResult = PlantOk | { ok: false; reason: string };

export function plantSeed(state: GameState, index: number, seedId: string, itemId: string | null = null, now = Date.now()): PlantResult {
  const p = state.plots[index];
  if (!p) return { ok: false, reason: 'ไม่พบแปลงนี้' };
  if (p.cropId) return { ok: false, reason: 'แปลงนี้มีต้นไม้อยู่แล้ว' };
  const seedCrop = CROP_MAP[seedId];
  if (!seedCrop || seedCrop.category === 'mascot') return { ok: false, reason: 'เมล็ดนี้ปลูกตรง ๆ ไม่ได้' };
  if ((state.seeds[seedId] ?? 0) < 1) return { ok: false, reason: 'ไม่มีเมล็ดนี้ในกระเป๋า' };

  let finalId = seedId;
  let usedItem: string | null = null;
  if (itemId) {
    const combo = specialCombo(seedId, itemId);
    if (!combo) return { ok: false, reason: 'ของประกอบชิ้นนี้เข้ากับเมล็ดนี้ไม่ได้' };
    if ((state.items[itemId] ?? 0) < 1) return { ok: false, reason: 'ของประกอบชิ้นนี้หมดแล้ว' };
    finalId = combo.resultId;
    usedItem = itemId;
  }

  state.seeds[seedId] -= 1;
  if (state.seeds[seedId] <= 0) delete state.seeds[seedId];
  if (usedItem) {
    state.items[usedItem] -= 1;
    if (state.items[usedItem] <= 0) delete state.items[usedItem];
  }
  p.cropId = finalId;
  p.grownMs = 0;
  p.lastTick = now;
  p.waterCount = 0;
  p.needsWater = true;
  state.stats.planted += 1;
  state.guide.planted = true;
  return { ok: true, finalId, usedItem };
}

/* --------------------------------- harvest -------------------------------- */

export interface HarvestOutcome {
  index: number;
  cropId: string;
  cropName: string;
  count: number;
  seedRefund: string | null;
  mutations: string[];
  firstDiscovery: boolean;
  unlockedTheme: string | null;
}

export interface HarvestReport {
  outcomes: HarvestOutcome[];
  discoveries: string[];
}

export function neighborsOf(index: number): number[] {
  const row = Math.floor(index / GRID_COLS);
  const col = index % GRID_COLS;
  const rows = Math.ceil(PLOT_COUNT / GRID_COLS);
  const out: number[] = [];
  if (row > 0) out.push(index - GRID_COLS);
  if (row < rows - 1) out.push(index + GRID_COLS);
  if (col > 0) out.push(index - 1);
  if (col < GRID_COLS - 1) out.push(index + 1);
  return out;
}

function pairKey(a: string, b: string): string {
  return [a, b].sort().join('|');
}

export function adjacentPreview(state: GameState, index: number): string | null {
  const p = state.plots[index];
  if (!p?.cropId || !isRipe(p)) return null;
  for (const nb of neighborsOf(index)) {
    const q = state.plots[nb];
    if (!q?.cropId || !isRipe(q)) continue;
    const res = ADJACENT_MAP[pairKey(p.cropId, q.cropId)];
    if (res) return res;
  }
  return null;
}

function takeRipeSnapshot(state: GameState): Map<number, string> {
  const map = new Map<number, string>();
  state.plots.forEach((p, i) => { if (p.cropId && isRipe(p)) map.set(i, p.cropId); });
  return map;
}

function harvestWithSnapshot(state: GameState, index: number, now: number, rng: () => number, snapshot: Map<number, string>): HarvestOutcome | null {
  const p = state.plots[index];
  if (!p?.cropId) return null;
  const crop = CROP_MAP[p.cropId];
  if (!crop || !snapshot.has(index) || !isRipe(p)) return null;

  const mutations: string[] = [];
  for (const nb of neighborsOf(index)) {
    const nbCrop = snapshot.get(nb);
    if (!nbCrop) continue;
    const res = ADJACENT_MAP[pairKey(crop.id, nbCrop)];
    if (res && rng() < MUTATION_RATE && !mutations.includes(res)) mutations.push(res);
  }

  state.produce[crop.id] = (state.produce[crop.id] ?? 0) + crop.yield;
  let seedRefund: string | null = null;
  if (crop.seedBack > 0 && rng() < crop.seedBack) {
    state.seeds[crop.id] = (state.seeds[crop.id] ?? 0) + 1;
    seedRefund = crop.id;
  }
  for (const m of mutations) state.seeds[m] = (state.seeds[m] ?? 0) + 1;

  const firstDiscovery = !state.discovered.includes(crop.id);
  let unlockedTheme: string | null = null;
  if (firstDiscovery) {
    state.discovered.push(crop.id);
    if (crop.category === 'mascot' && crop.recipe?.method === 'theme') {
      const itemId = crop.recipe.b;
      if (!state.outfit.unlockedThemes.includes(itemId)) {
        state.outfit.unlockedThemes.push(itemId);
        unlockedTheme = itemId;
      }
    }
  }

  p.cropId = null;
  p.grownMs = 0;
  p.lastTick = now;
  p.waterCount = 0;
  p.needsWater = false;
  state.stats.harvested += 1;
  state.guide.harvested = true;
  snapshot.delete(index);

  return {
    index, cropId: crop.id, cropName: crop.name, count: crop.yield, seedRefund, mutations,
    firstDiscovery, unlockedTheme,
  };
}

export function harvestPlot(state: GameState, index: number, now = Date.now(), rng: () => number = Math.random): HarvestReport {
  const snapshot = takeRipeSnapshot(state);
  const outcome = harvestWithSnapshot(state, index, now, rng, snapshot);
  if (!outcome) return { outcomes: [], discoveries: [] };
  return { outcomes: [outcome], discoveries: outcome.firstDiscovery ? [outcome.cropId] : [] };
}

export function harvestAll(state: GameState, now = Date.now(), rng: () => number = Math.random): HarvestReport {
  const snapshot = takeRipeSnapshot(state);
  const outcomes: HarvestOutcome[] = [];
  for (let i = 0; i < state.plots.length; i++) {
    if (!snapshot.has(i)) continue;
    const out = harvestWithSnapshot(state, i, now, rng, snapshot);
    if (out) outcomes.push(out);
  }
  return { outcomes, discoveries: outcomes.filter((o) => o.firstDiscovery).map((o) => o.cropId) };
}

export function ripeIndexes(state: GameState): number[] {
  const out: number[] = [];
  state.plots.forEach((p, i) => { if (isRipe(p)) out.push(i); });
  return out;
}

export function thirstyIndexes(state: GameState): number[] {
  const out: number[] = [];
  state.plots.forEach((p, i) => { if (isThirsty(p)) out.push(i); });
  return out;
}

/* --------------------------------- selling -------------------------------- */

export function sellProduce(state: GameState, cropId: string, count: number): { ok: true; total: number; sold: number } | { ok: false; reason: string } {
  const crop = CROP_MAP[cropId];
  if (!crop) return { ok: false, reason: 'ไม่พบผลผลิตนี้' };
  const have = state.produce[cropId] ?? 0;
  const n = Math.min(have, Math.max(0, Math.floor(count)));
  if (n <= 0) return { ok: false, reason: 'ไม่มีผลผลิตนี้ให้ขาย' };
  const total = n * crop.sell;
  state.produce[cropId] = have - n;
  if (state.produce[cropId] <= 0) delete state.produce[cropId];
  state.coins += total;
  state.stats.sold += n;
  state.stats.coinsEarned += total;
  state.guide.sold = true;
  return { ok: true, total, sold: n };
}

export function totalProduce(state: GameState): { count: number; value: number } {
  let count = 0;
  let value = 0;
  for (const [id, n] of Object.entries(state.produce)) {
    count += n;
    value += (CROP_MAP[id]?.sell ?? 0) * n;
  }
  return { count, value };
}

/* ---------------------------------- gacha --------------------------------- */

export interface GachaResult {
  tier: Rarity;
  kind: 'seed' | 'item';
  id: string;
  qty: number;
  guaranteed: boolean;
}

function pickWeighted<T extends { weight: number }>(entries: T[], rng: () => number): T {
  const total = entries.reduce((s, e) => s + e.weight, 0);
  let r = rng() * total;
  for (const e of entries) {
    r -= e.weight;
    if (r < 0) return e;
  }
  return entries[entries.length - 1];
}

export function gachaEntryChance(tier: Rarity, entry: GachaEntry): number {
  const total = GACHA_POOLS[tier].reduce((s, e) => s + e.weight, 0);
  const tierRate = [0.5, 0.32, 0.14, 0.04][tier];
  return tierRate * (entry.weight / total);
}

export function pullGacha(state: GameState, count: 1 | 10, rng: () => number = Math.random): { ok: true; results: GachaResult[]; cost: number } | { ok: false; reason: string } {
  const cost = count === 1 ? GACHA_COST : GACHA_TEN_COST;
  if (state.coins < cost) return { ok: false, reason: `เหรียญไม่พอ ต้องใช้ ${cost} เหรียญ (มีอยู่ ${state.coins})` };
  state.coins -= cost;
  const results: GachaResult[] = [];
  for (let i = 0; i < count; i++) {
    const guaranteed = state.gacha.pity >= PITY_LIMIT - 1;
    let tier: Rarity;
    if (guaranteed) {
      tier = rng() < 0.22 ? 3 : 2;
    } else {
      const r = rng();
      tier = (r < 0.5 ? 0 : r < 0.82 ? 1 : r < 0.96 ? 2 : 3) as Rarity;
    }
    const entry = pickWeighted(GACHA_POOLS[tier], rng);
    if (entry.kind === 'seed') state.seeds[entry.id] = (state.seeds[entry.id] ?? 0) + entry.qty;
    else state.items[entry.id] = (state.items[entry.id] ?? 0) + entry.qty;
    state.gacha.pity = tier >= 2 ? 0 : state.gacha.pity + 1;
    state.gacha.pulls += 1;
    results.push({ tier, kind: entry.kind, id: entry.id, qty: entry.qty, guaranteed });
  }
  state.guide.gacha = true;
  return { ok: true, results, cost };
}

export function gachaPityLeft(state: GameState): number {
  return PITY_LIMIT - state.gacha.pity;
}

/* --------------------------------- merchant -------------------------------- */

export interface MerchantOffer {
  slot: number;
  kind: 'seed' | 'item';
  id: string;
  qty: number;
  price: number;
  stock: number;
  rarity: Rarity;
}

function seededRng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function merchantCycle(now = Date.now()): number {
  return Math.floor(now / ROTATE_MS);
}

export function msToNextRotation(now = Date.now()): number {
  return ROTATE_MS - (now % ROTATE_MS);
}

export function getMerchantOffers(cycle: number): MerchantOffer[] {
  const pick = <T,>(list: T[], salt: number): T => list[Math.floor(seededRng(cycle * salt + salt * 13 + 7)() * list.length)];
  const seed = pick(MERCHANT_SEED_BUNDLES, 7919);
  const theme = pick(MERCHANT_THEME_OFFERS, 104729);
  const charm = pick(MERCHANT_CHARM_OFFERS, 1299709);
  return [
    { slot: 0, kind: 'seed', id: seed.id, qty: seed.qty, price: seed.price, stock: seed.stock, rarity: CROP_MAP[seed.id].rarity },
    { slot: 1, kind: 'item', id: theme.id, qty: 1, price: theme.price, stock: theme.stock, rarity: ITEM_MAP[theme.id].rarity },
    { slot: 2, kind: 'item', id: charm.id, qty: 1, price: charm.price, stock: charm.stock, rarity: ITEM_MAP[charm.id].rarity },
  ];
}

export function merchantBoughtKey(cycle: number, slot: number): string {
  return `${cycle}:${slot}`;
}

export function merchantRemaining(state: GameState, cycle: number, offer: MerchantOffer): number {
  const bought = state.merchantBought[merchantBoughtKey(cycle, offer.slot)] ?? 0;
  return Math.max(0, offer.stock - bought);
}

export function merchantStockLeft(state: GameState, cycle: number): number {
  return getMerchantOffers(cycle).reduce((sum, offer) => sum + merchantRemaining(state, cycle, offer), 0);
}

export function buyMerchantOffer(state: GameState, cycle: number, slot: number, now = Date.now()): { ok: true; offer: MerchantOffer } | { ok: false; reason: string } {
  if (cycle !== merchantCycle(now)) return { ok: false, reason: 'พ่อค้าเปลี่ยนของรอบใหม่แล้ว ลองเลือกใหม่อีกครั้ง' };
  const offer = getMerchantOffers(cycle).find((o) => o.slot === slot);
  if (!offer) return { ok: false, reason: 'ไม่พบสินค้านี้' };
  const remaining = merchantRemaining(state, cycle, offer);
  if (remaining <= 0) return { ok: false, reason: 'ของชิ้นนี้หมดแล้ว รอรอบถัดไปนะ' };
  if (state.coins < offer.price) return { ok: false, reason: `เหรียญไม่พอ ต้องใช้ ${offer.price} เหรียญ` };
  state.coins -= offer.price;
  if (offer.kind === 'seed') state.seeds[offer.id] = (state.seeds[offer.id] ?? 0) + offer.qty;
  else state.items[offer.id] = (state.items[offer.id] ?? 0) + offer.qty;
  state.merchantBought[merchantBoughtKey(cycle, slot)] = (state.merchantBought[merchantBoughtKey(cycle, slot)] ?? 0) + 1;
  // tidy old rotation keys
  for (const key of Object.keys(state.merchantBought)) {
    if (!key.startsWith(`${cycle}:`)) delete state.merchantBought[key];
  }
  return { ok: true, offer };
}

/* --------------------------------- machine -------------------------------- */

export function machineCombine(state: GameState, a: string | null, b: string | null): { ok: true; resultId: string } | { ok: false; reason: string } {
  if (!a || !b) return { ok: false, reason: 'เลือกเมล็ดให้ครบทั้ง 2 ช่องก่อนนะ' };
  if (!CROP_MAP[a] || !CROP_MAP[b]) return { ok: false, reason: 'ไม่พบเมล็ดนี้' };
  const haveA = state.seeds[a] ?? 0;
  const haveB = state.seeds[b] ?? 0;
  if (a === b ? haveA < 2 : haveA < 1 || haveB < 1) return { ok: false, reason: 'เมล็ดในกระเป๋าไม่พอสำหรับคู่นี้' };
  const result = MACHINE_MAP[pairKey(a, b)];
  if (!result) return { ok: false, reason: 'สองอย่างนี้ยังผสมกันไม่ออก ลองคู่อื่นดูนะ (ไม่เสียเมล็ด)' };
  state.seeds[a] -= 1;
  if (state.seeds[a] <= 0) delete state.seeds[a];
  state.seeds[b] -= 1;
  if (state.seeds[b] <= 0) delete state.seeds[b];
  state.seeds[result] = (state.seeds[result] ?? 0) + 1;
  state.stats.crafted += 1;
  return { ok: true, resultId: result };
}

/* --------------------------------- wardrobe ------------------------------- */

export function buyOutfit(state: GameState, outfitId: string): ActionResult {
  const def = OUTFIT_MAP[outfitId];
  if (!def) return { ok: false, reason: 'ไม่พบชุดนี้' };
  if (state.outfit.ownedOutfits.includes(outfitId)) return { ok: false, reason: 'มีชุดนี้อยู่แล้ว' };
  if (state.coins < def.price) return { ok: false, reason: `เหรียญไม่พอ ต้องใช้ ${def.price} เหรียญ` };
  state.coins -= def.price;
  state.outfit.ownedOutfits.push(outfitId);
  state.outfit.outfit = outfitId;
  return { ok: true };
}

export function equipOutfit(state: GameState, outfitId: string): ActionResult {
  if (!state.outfit.ownedOutfits.includes(outfitId)) return { ok: false, reason: 'ยังไม่ได้ซื้อชุดนี้' };
  state.outfit.outfit = outfitId;
  return { ok: true };
}

export function equipTheme(state: GameState, itemId: string | null): ActionResult {
  if (itemId === null) { state.outfit.themeItem = null; return { ok: true }; }
  if (!state.outfit.unlockedThemes.includes(itemId)) return { ok: false, reason: 'ยังไม่ได้ปลดล็อกไอเทมชิ้นนี้' };
  state.outfit.themeItem = itemId;
  return { ok: true };
}

export function setLook(state: GameState, field: 'skin' | 'hair' | 'hairstyle' | 'shirt', value: number): void {
  const limits = { skin: SKIN_TONES.length, hair: HAIR_COLORS.length, hairstyle: HAIRSTYLES.length, shirt: SHIRT_COLORS.length };
  state.outfit[field] = Math.max(0, Math.min(limits[field] - 1, Math.floor(value)));
}

/* ---------------------------------- guide --------------------------------- */

export function guideProgress(state: GameState): { done: number; total: number } {
  const done = GUIDE_STEPS.filter((s) => state.guide[s.key]).length;
  return { done, total: GUIDE_STEPS.length };
}

export function themeSourceCrop(itemId: string): string | null {
  for (const c of Object.values(CROP_MAP)) {
    if (c.category === 'mascot' && c.recipe?.method === 'theme' && c.recipe.b === itemId) return c.id;
  }
  return null;
}

export function specialUseText(itemId: string): string | null {
  for (const c of Object.values(CROP_MAP)) {
    if (c.recipe?.method === 'charm' && c.recipe.b === itemId) return `ใส่กับ ${CROP_MAP[c.recipe.a].name} → ${c.name}`;
    if (c.recipe?.method === 'theme' && c.recipe.b === itemId) return `ใส่กับ ${CROP_MAP[c.recipe.a].name} → ${c.name}`;
  }
  return null;
}

export const ALL_ITEM_IDS = new Set(ITEMS.map((i) => i.id));
