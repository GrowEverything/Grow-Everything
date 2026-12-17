import './style.css';
import { cropArt, cropIcon } from './art/crops';
import { itemIcon } from './art/items';
import { avatarSvg } from './art/avatar';
import { capsuleMachineSvg, dockIcon, mixerMachineSvg, uiIcon } from './art/sprites';
import { sceneBackgroundHtml } from './art/scene';
import { artDefsHtml } from './art/v2/defs';
import {
  CATEGORY_META, CROPS, CROPS_BY_CATEGORY, CROP_MAP, GACHA_COST, GACHA_POOLS, GACHA_TEN_COST, GACHA_TIER_RATES,
  HAIR_COLORS, HAIRSTYLES, ITEM_MAP, ITEMS, MACHINE_RECIPES, OUTFITS, OUTFIT_MAP, PITY_LIMIT, RARITY, SHIRT_COLORS,
  SKIN_TONES, THEME_ITEMS, combosForSeed, type Category, type CropDef, type GachaEntry, type Rarity,
} from './game/data';
import {
  GUIDE_STEPS, adjacentPreview, buyMerchantOffer, buyOutfit, createInitialState, equipOutfit, equipTheme,
  gachaEntryChance, gachaPityLeft, getMerchantOffers, growMsOf, guideProgress, harvestAll, harvestPlot, isRipe,
  isThirsty, loadState, machineCombine, merchantCycle, merchantRemaining, msToNextRotation, plantSeed, progressOf,
  pullGacha, ripeIndexes, saveState, sellProduce, setLook, specialUseText, stageOf, themeSourceCrop, thirstyIndexes,
  tick, totalProduce, waterAll, waterPlot, type GameState, type GachaResult, type HarvestReport, type MerchantOffer,
} from './game/state';
import { audio } from './game/audio';

/* ================================== state ================================= */

let state: GameState = loadState();
audio.musicOn = state.musicOn;

type ModalName = 'plant' | 'gacha' | 'machine' | 'merchant' | 'sell' | 'collection' | 'wardrobe' | 'help' | 'bag';
type CollTab = 'all' | Category;
type GuideKey = (typeof GUIDE_STEPS)[number]['key'];
interface DiscoveryInfo { cropId: string; unlockedTheme: string | null }

const ui = {
  activeModal: null as ModalName | null,
  plant: { plotIndex: 0, seedId: null as string | null, itemId: null as string | null },
  gacha: { results: null as GachaResult[] | null, cost: 0, rolling: false, mode: 1 as 1 | 10 },
  machine: { a: null as string | null, b: null as string | null, active: 'a' as 'a' | 'b', result: null as string | null },
  collection: { tab: 'all' as CollTab, selectedId: 'carrot' },
  wardrobe: { tab: 'outfits' as 'outfits' | 'look' | 'themes' },
  helpResetArmed: false,
  merchantCycle: merchantCycle(),
  discoveryQueue: [] as DiscoveryInfo[],
  lastRipeToastAt: 0,
};

let gachaRevealTimer: number | null = null;
let tickSaveCounter = 0;

/* ================================= helpers ================================ */

const $ = <T extends HTMLElement = HTMLElement>(sel: string): T => document.querySelector(sel) as T;
const abs = (url: string) => (url ? new URL(url, document.baseURI).href : url);

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] ?? c));
}

function starsHtml(rarity: Rarity, size = 12): string {
  const meta = RARITY[rarity];
  return `<span class="stars" style="color:${meta.color}" aria-label="${meta.name}">${Array.from({ length: meta.stars }, () => uiIcon('star', size)).join('')}</span>`;
}

function rarityChip(rarity: Rarity): string {
  const meta = RARITY[rarity];
  return `<span class="rarity-chip" style="--rc:${meta.color};--rbg:${meta.bg};--redge:${meta.edge}">${meta.name}</span>`;
}

function fmtCountdown(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function plantableSeeds(): { id: string; count: number }[] {
  return CROPS.filter((c) => c.category !== 'mascot' && (state.seeds[c.id] ?? 0) > 0).map((c) => ({ id: c.id, count: state.seeds[c.id] ?? 0 }));
}

function totalSeeds(): number {
  return Object.values(state.seeds).reduce((a, b) => a + b, 0);
}

function recipeText(crop: CropDef): string {
  const r = crop.recipe;
  if (!r) return 'สุ่มได้จากตู้แคปซูลหรือพ่อค้าเร่';
  const a = CROP_MAP[r.a]?.name ?? r.a;
  const b = CROP_MAP[r.b]?.name ?? ITEM_MAP[r.b]?.name ?? r.b;
  switch (r.method) {
    case 'machine': return `สูตรเครื่องผสม: ${a} + ${b}`;
    case 'adjacent': return `ปลูก ${a} ชิดกับ ${b} แล้วเก็บเกี่ยว (ลุ้นกลายพันธุ์ 15%)`;
    case 'charm': return `ปลูกเมล็ด ${a} + ใส่ ${b} (ของวิเศษ) ตอนปลูก`;
    case 'theme': return `ปลูกเมล็ด ${a} + ใส่ ${b} (ไอเทมธีม) ตอนปลูก`;
    default: return '';
  }
}

function recipeShort(crop: CropDef): string {
  const r = crop.recipe;
  if (!r) return 'ตู้แคปซูล / พ่อค้าเร่';
  const a = CROP_MAP[r.a]?.name ?? r.a;
  const b = CROP_MAP[r.b]?.name ?? ITEM_MAP[r.b]?.name ?? r.b;
  if (r.method === 'machine') return `${a} + ${b}`;
  if (r.method === 'adjacent') return `ปลูก ${a} ชิด ${b}`;
  if (r.method === 'charm') return `${a} + ${b}`;
  return `${a} + ${b}`;
}

function timeLeftSec(plot: GameState['plots'][number]): number {
  if (!plot.cropId) return 0;
  return Math.max(0, Math.ceil((growMsOf(plot.cropId) - plot.grownMs) / 1000));
}

function gardenerTitle(): string {
  const n = state.discovered.length;
  if (n >= 24) return 'เจ้าสวนตำนาน';
  if (n >= 18) return 'ปรมาจารย์นักผสม';
  if (n >= 11) return 'นักปลูกตัวยง';
  if (n >= 5) return 'ชาวสวนขี้สงสัย';
  return 'ชาวสวนมือใหม่';
}

/* ------------------------------- toast / fx ------------------------------- */

type ToastKind = 'info' | 'success' | 'error' | 'reward';
function toast(message: string, opts: { kind?: ToastKind; icon?: string; ms?: number } = {}): void {
  const root = $('#toastRoot');
  if (!root) return;
  const kind = opts.kind ?? 'info';
  const icon = opts.icon ?? (kind === 'success' ? 'check' : kind === 'error' ? 'info' : kind === 'reward' ? 'sparkle' : 'info');
  const el = document.createElement('div');
  el.className = `toast toast-${kind}`;
  el.innerHTML = `${uiIcon(icon, 19)}<span>${message}</span>`;
  root.appendChild(el);
  while (root.children.length > 3) root.firstElementChild?.remove();
  window.setTimeout(() => {
    el.classList.add('is-out');
    window.setTimeout(() => el.remove(), 300);
  }, opts.ms ?? 3000);
}

function floatAt(x: number, y: number, text: string, cls = ''): void {
  const root = $('#floatRoot');
  if (!root) return;
  const el = document.createElement('span');
  el.className = `float-text ${cls}`;
  el.textContent = text;
  el.style.left = `${Math.round(x)}px`;
  el.style.top = `${Math.round(y)}px`;
  root.appendChild(el);
  window.setTimeout(() => el.remove(), 1250);
}

function floatFromElement(el: Element | null, text: string, cls = ''): void {
  if (!el) return;
  const r = el.getBoundingClientRect();
  floatAt(r.left + r.width / 2, r.top + r.height / 2, text, cls);
}

function coinFloat(amount: number): void {
  const r = $('#coinPill')?.getBoundingClientRect();
  if (!r) return;
  floatAt(r.left + r.width / 2, r.bottom + 16, `${amount > 0 ? '+' : ''}${amount}`, 'float-coin');
  const pill = $('#coinPill');
  if (pill) {
    pill.classList.remove('bump');
    void pill.offsetWidth;
    pill.classList.add('bump');
  }
}

function confetti(count = 34): void {
  const root = $('#floatRoot');
  if (!root) return;
  const colors = ['#ffd24d', '#ff7e9a', '#5ce6c0', '#8f8cff', '#7fd8ff', '#ffa35c', '#fff3c9'];
  for (let i = 0; i < count; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti-bit';
    bit.style.left = `${5 + Math.random() * 90}%`;
    bit.style.background = colors[i % colors.length];
    bit.style.animationDelay = `${(Math.random() * 0.35).toFixed(2)}s`;
    bit.style.animationDuration = `${(1.25 + Math.random() * 0.9).toFixed(2)}s`;
    bit.style.setProperty('--rot', `${Math.round(Math.random() * 720 - 360)}deg`);
    if (i % 3 === 0) bit.style.borderRadius = '50%';
    root.appendChild(bit);
    window.setTimeout(() => bit.remove(), 2700);
  }
}

/* ================================== shell ================================= */

const app = $('#app');

app.innerHTML = `
  <div class="app-shell">
    ${artDefsHtml()}
    ${sceneBackgroundHtml()}
    <header class="topbar" id="topbar"></header>
    <main class="layout">
      <aside class="col-left">
        <section class="panel character-card" id="characterCard" aria-label="ตัวละครของฉัน"></section>
        <section class="panel guide-card" id="guideCard" aria-label="ไกด์มือใหม่"></section>
      </aside>
      <section class="col-center">
        <section class="panel field-panel" id="fieldPanel" aria-label="ทุ่งปลูก"></section>
      </section>
      <aside class="col-right">
        <section class="panel menu-card" id="menuPanel" aria-label="เมนูลัด"></section>
        <section class="panel music-card" id="musicCard" aria-label="เสียงเพลง"></section>
      </aside>
    </main>
    <div id="overlayRoot"></div>
    <div id="modalRoot"></div>
    <div id="toastRoot" class="toast-root" aria-live="polite"></div>
    <div id="floatRoot" class="float-root" aria-hidden="true"></div>
  </div>`;

/* ================================ HUD render =============================== */

function renderTopbar(): void {
  const topbar = $('#topbar');
  topbar.innerHTML = `
    <div class="brand">
      <div class="brand-mark">${uiIcon('sprout', 28)}</div>
      <div class="brand-text">
        <h1>Grow Everything</h1>
        <p>สวนค่ายกลางคืน · ต้นแบบเฟส 1</p>
      </div>
    </div>
    <div class="topbar-stats">
      <div class="pill pill-coin" id="coinPill" title="เหรียญในเกม (ยังไม่ใช้เงินจริง)">
        ${uiIcon('coin', 23)}<span class="coin-value" id="coinValue">${state.coins}</span><span class="coin-label">เหรียญ</span>
      </div>
      <button class="pill pill-book" data-action="open" data-modal="collection" title="เปิดสมุดสะสม">
        ${uiIcon('book', 21)}<span class="pill-book-label">สมุดสะสม</span><b>${state.discovered.length}/24</b>
      </button>
      <button class="icon-btn" data-action="toggle-music" aria-label="${state.musicOn ? 'ปิดเสียง' : 'เปิดเสียง'}" title="${state.musicOn ? 'ปิดเสียง' : 'เปิดเสียง'}">
        ${uiIcon(state.musicOn ? 'soundOn' : 'soundOff', 22)}
      </button>
      <button class="icon-btn" data-action="open" data-modal="help" aria-label="วิธีเล่นและข้อมูลเกม" title="วิธีเล่น">
        ${uiIcon('help', 22)}
      </button>
    </div>`;
}

function renderCharacter(): void {
  const el = $('#characterCard');
  if (!el) return;
  const outfit = OUTFIT_MAP[state.outfit.outfit] ?? OUTFIT_MAP.sprout;
  const themeDef = state.outfit.themeItem ? ITEM_MAP[state.outfit.themeItem] : null;
  el.innerHTML = `
    <div class="char-head">
      <span class="eyebrow">${uiIcon('heart', 14)} ชาวสวนของฉัน</span>
      <span class="level-chip">${gardenerTitle()}</span>
    </div>
    <div class="char-stage">
      ${avatarSvg(state.outfit, 178, 'char-avatar')}
    </div>
    <div class="char-name">น้องต้นกล้า <span>· ${esc(outfit.name)}${themeDef ? ` + ${esc(themeDef.name)}` : ''}</span></div>
    <div class="char-actions">
      <button class="btn btn-primary btn-sm" data-action="open" data-modal="wardrobe">${uiIcon('hanger', 18)} แต่งตัว</button>
      <button class="btn btn-glass btn-sm" data-action="open" data-modal="bag">${uiIcon('bag', 18)} กระเป๋า</button>
    </div>`;
}

function renderGuide(): void {
  const el = $('#guideCard');
  if (!el) return;
  if (state.guide.hidden) {
    el.innerHTML = `
      <div class="guide-mini">
        <span class="eyebrow">${uiIcon('star', 14)} ไกด์มือใหม่</span>
        <span class="guide-mini-text">ซ่อนไกด์ไว้แล้ว</span>
        <button class="btn btn-glass btn-xs" data-action="guide-show">แสดงไกด์</button>
      </div>`;
    return;
  }
  const { done, total } = guideProgress(state);
  const current = GUIDE_STEPS.find((s) => !state.guide[s.key]);
  el.innerHTML = `
    <div class="guide-head">
      <div>
        <span class="eyebrow">${uiIcon('star', 14)} ไกด์มือใหม่</span>
        <div class="guide-count">ทำสำเร็จ <b>${done}</b> / ${total} ขั้น</div>
      </div>
      <button class="guide-hide" data-action="guide-hide" title="ซ่อนไกด์">ซ่อน</button>
    </div>
    <div class="guide-bar"><span style="width:${(done / total) * 100}%"></span></div>
    <div class="guide-steps">
      ${GUIDE_STEPS.map((s, i) => {
        const isDone = state.guide[s.key];
        const isCurrent = current?.key === s.key;
        return `<button class="guide-step ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}" data-action="guide-step" data-step="${s.key}">
          <span class="step-num">${isDone ? uiIcon('check', 13) : i + 1}</span>
          <span class="step-text">
            <span class="step-title">${s.title}${isCurrent ? '<span class="step-go">ทำเลย!</span>' : ''}</span>
            <span class="step-desc">${s.desc}</span>
          </span>
        </button>`;
      }).join('')}
    </div>`;
}

function plotCropSvg(cropId: string, stage: 0 | 1 | 2 | 3): string {
  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${cropArt(cropId, stage)}</svg>`;
}

function plotHtml(index: number): string {
  const p = state.plots[index];
  if (!p.cropId) {
    const hint = !state.guide.planted && index === 0 && !state.plots.some((x) => x.cropId);
    return `<button class="plot plot-empty ${hint ? 'is-hint' : ''}" data-action="plot" data-index="${index}" aria-label="แปลงที่ ${index + 1} ว่าง คลิกเพื่อปลูก">
      <span class="plot-num">${index + 1}</span>
      <span class="plot-turf"></span>
      <span class="empty-plus">${uiIcon('sprout', 38)}</span>
      <span class="empty-label">${hint ? 'เริ่มปลูกตรงนี้!' : 'คลิกเพื่อปลูก'}</span>
    </button>`;
  }
  const crop = CROP_MAP[p.cropId];
  const stage = stageOf(p);
  const prog = Math.round(progressOf(p) * 100);
  const ripe = isRipe(p);
  const thirsty = isThirsty(p);
  const mutation = ripe ? adjacentPreview(state, index) : null;
  const cls = ['plot', 'planted', ripe ? 'is-ripe' : '', thirsty ? 'is-thirsty' : '', mutation ? 'has-mutation' : ''].filter(Boolean).join(' ');
  let badge = '';
  if (ripe) badge = `<span class="plot-badge badge-ripe">${uiIcon('sparkle', 14)} เก็บเกี่ยว!</span>`;
  else if (thirsty) badge = `<span class="plot-badge badge-thirsty">${uiIcon('drop', 14)} รดน้ำ</span>`;
  else badge = `<span class="plot-badge badge-growing">${uiIcon('clock', 12)} <span data-time="${index}">${timeLeftSec(p)} วิ</span></span>`;

  let status = '';
  if (ripe) {
    status = mutation
      ? `<span class="mutation-chip">${uiIcon('sparkle', 12)} ชิดเพื่อน → ลุ้นกลายพันธุ์!</span>`
      : `<span class="ripe-label">${crop.category === 'mascot' ? 'ตัวละครพืชพร้อมเก็บ!' : 'สุกแล้ว พร้อมเก็บ!'}</span>`;
  } else if (thirsty) {
    status = `<span class="thirsty-label">${p.waterCount === 0 ? 'รดน้ำครั้งแรกก่อนนะ' : 'รดน้ำครั้งที่ 2 ต่อเลย!'}</span>`;
  } else {
    status = `<span class="grow-label">${crop.category === 'garden' ? `คืนเมล็ด ${Math.round(crop.seedBack * 100)}%` : 'กำลังโต...'}</span>`;
  }
  return `<button class="${cls}" data-action="plot" data-index="${index}" data-stage="${stage}" aria-label="แปลงที่ ${index + 1} ${esc(crop.name)} ${ripe ? 'สุกแล้ว คลิกเพื่อเก็บ' : thirsty ? 'ต้องการน้ำ คลิกเพื่อรดน้ำ' : 'กำลังโต'}">
    <span class="plot-num">${index + 1}</span>
    <span class="plot-turf"></span>
    <span class="plot-plant">${plotCropSvg(p.cropId, stage)}</span>
    ${badge}
    <span class="plot-foot">
      <span class="plot-status">${status}<span class="plot-drops" aria-hidden="true"><i class="${p.waterCount >= 1 ? 'on' : ''}"></i><i class="${p.waterCount >= 2 ? 'on' : ''}"></i></span></span>
      <span class="plot-progress"><span class="plot-progress-fill" data-progress="${index}" style="width:${prog}%"></span></span>
    </span>
  </button>`;
}

function renderField(): void {
  const el = $('#fieldPanel');
  if (!el) return;
  const thirsty = thirstyIndexes(state).length;
  const ripe = ripeIndexes(state).length;
  const seeds = totalSeeds();
  el.innerHTML = `
    <div class="field-head">
      <div class="field-title-wrap">
        <span class="eyebrow">${uiIcon('sparkle', 14)} ทุ่งปลูกกลางคืน</span>
        <div class="field-title-row">
          <h2>แปลงผัก 8 ช่อง</h2>
          <span class="seed-chip">${uiIcon('bag', 14)} เมล็ดในกระเป๋า <b>${seeds}</b></span>
        </div>
      </div>
      <div class="field-actions">
        <button class="btn btn-water btn-sm" data-action="water-all" title="รดน้ำทุกต้นที่หิวน้ำ">${uiIcon('drop', 17)} รดน้ำทั้งหมด${thirsty ? `<span class="btn-badge">${thirsty}</span>` : ''}</button>
        <button class="btn btn-harvest btn-sm ${ripe ? 'has-glow' : ''}" data-action="harvest-all" title="เก็บเกี่ยวทุกต้นที่สุกแล้ว">${uiIcon('basket', 17)} เก็บทั้งหมด${ripe ? `<span class="btn-badge">${ripe}</span>` : ''}</button>
      </div>
    </div>
    <div class="field-grid">${Array.from({ length: state.plots.length }, (_, i) => plotHtml(i)).join('')}</div>
    <div class="field-foot">
      <span>${uiIcon('info', 14)} คลิกแปลงว่างเพื่อปลูก · คลิกต้นที่อยากดื่มน้ำ · คลิกต้นสุกเพื่อเก็บ</span>
      <span class="field-foot-tip">${uiIcon('sparkle', 13)} ปลูกพืชบางชนิดชิดกันแล้วลุ้นกลายพันธุ์!</span>
    </div>`;
}

function renderMenu(): void {
  const el = $('#menuPanel');
  if (!el) return;
  const cycle = merchantCycle();
  const stockLeft = getMerchantOffers(cycle).reduce((sum, o) => sum + merchantRemaining(state, cycle, o), 0);
  const produce = totalProduce(state);
  const remain = msToNextRotation();
  el.innerHTML = `
    <div class="menu-head">
      <span class="eyebrow">${uiIcon('sparkle', 14)} เมนูลัด</span>
      <span class="menu-head-note">คลิกเดียวก็ไปต่อ</span>
    </div>
    <div class="quick-list">
      <button class="quick-btn quick-gacha" data-action="open" data-modal="gacha">
        <span class="quick-icon">${dockIcon('capsule', 46)}</span>
        <span class="quick-text"><span class="quick-name">ตู้แคปซูลสุ่มเมล็ด</span><span class="quick-sub">ลุ้นเมล็ดและไอเทมธีม</span></span>
        <span class="quick-meta">${GACHA_COST} เหรียญ</span>
      </button>
      <button class="quick-btn quick-machine" data-action="open" data-modal="machine">
        <span class="quick-icon">${dockIcon('mixer', 46)}</span>
        <span class="quick-text"><span class="quick-name">เครื่องผสมเมล็ด</span><span class="quick-sub">เอา 2 อย่างมาผสมพันธุ์ใหม่</span></span>
        <span class="quick-meta">มี ${state.stats.crafted} ครั้ง</span>
      </button>
      <button class="quick-btn quick-merchant" data-action="open" data-modal="merchant">
        <span class="quick-icon">${dockIcon('merchant', 46)}</span>
        <span class="quick-text"><span class="quick-name">พ่อค้าเร่</span><span class="quick-sub">${stockLeft > 0 ? `เหลือของอีก ${stockLeft} ชิ้น` : 'วันนี้ของหมดแล้ว'} · เปลี่ยนทุก 5 นาที</span></span>
        <span class="quick-meta timer-chip" id="menuMerchantTimer">${fmtCountdown(remain)}</span>
      </button>
      <button class="quick-btn quick-sell" data-action="open" data-modal="sell">
        <span class="quick-icon">${dockIcon('sell', 46)}</span>
        <span class="quick-text"><span class="quick-name">ร้านรับซื้อ</span><span class="quick-sub">ขายผลผลิตเป็นเหรียญ</span></span>
        <span class="quick-meta">${produce.count} ชิ้น</span>
      </button>
      <button class="quick-btn quick-book" data-action="open" data-modal="collection">
        <span class="quick-icon">${dockIcon('book', 46)}</span>
        <span class="quick-text"><span class="quick-name">สมุดสะสม</span><span class="quick-sub">สะสมพืชให้ครบ 24 ชนิด</span></span>
        <span class="quick-meta">${state.discovered.length}/24</span>
      </button>
    </div>`;
  renderMusicCard();
}

function renderMusicCard(): void {
  const el = $('#musicCard');
  if (!el) return;
  el.classList.toggle('is-off', !state.musicOn);
  el.innerHTML = `
    <div class="music-disc ${state.musicOn ? 'is-spinning' : ''}" aria-hidden="true"><span></span></div>
    <div class="music-info">
      <span class="music-name">เพลงค่ายกลางคืน</span>
      <span class="music-sub">คาเฟ่ชิล ๆ · 74 BPM</span>
      <span class="eq" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i style="animation-delay:${(-i * 0.13).toFixed(2)}s"></i>`).join('')}</span>
    </div>
    <button class="music-toggle" data-action="toggle-music" aria-label="${state.musicOn ? 'ปิดเพลง' : 'เปิดเพลง'}" title="${state.musicOn ? 'ปิดเพลง' : 'เปิดเพลง'}">
      ${uiIcon(state.musicOn ? 'note' : 'soundOff', 20)}
    </button>`;
}

function renderHud(): void {
  renderTopbar();
  renderCharacter();
  renderGuide();
  renderField();
  renderMenu();
}

/* ================================ modal core =============================== */

function modalHeadHtml(eyebrow: string, icon: string, title: string, desc: string, extra = ''): string {
  return `<div class="modal-head">
    <div class="modal-title-group">
      <span class="modal-eyebrow">${uiIcon(icon, 15)} ${eyebrow}</span>
      <h2 class="modal-title" id="modalTitle">${title}</h2>
      <p class="modal-desc">${desc}</p>
    </div>
    <div class="modal-head-side">
      ${extra}
      <button class="modal-close" data-action="close-modal" aria-label="ปิดหน้าต่าง">${uiIcon('close', 22)}</button>
    </div>
  </div>`;
}

function clearGachaTimer(): void {
  if (gachaRevealTimer !== null) {
    window.clearTimeout(gachaRevealTimer);
    gachaRevealTimer = null;
  }
}

function prepareMachineState(): void {
  const owned = (id: string | null): id is string => Boolean(id && CROP_MAP[id] && CROP_MAP[id].category !== 'mascot' && (state.seeds[id] ?? 0) > 0);
  if (!owned(ui.machine.a)) ui.machine.a = null;
  if (!owned(ui.machine.b)) ui.machine.b = null;
  if (ui.machine.a === ui.machine.b && ui.machine.a !== null && (state.seeds[ui.machine.a] ?? 0) < 2) ui.machine.b = null;
  if (ui.machine.active !== 'a' && ui.machine.active !== 'b') ui.machine.active = 'a';
}

function openModal(name: ModalName, plotIndex?: number): void {
  audio.unlock();
  if (name === 'plant') {
    const idx = plotIndex ?? state.plots.findIndex((p) => !p.cropId);
    if (idx < 0 || !state.plots[idx] || state.plots[idx].cropId) {
      toast('ไม่มีแปลงว่างให้ปลูกแล้วนะ เก็บเกี่ยวก่อนหรือรอต้นเดิมโตก่อน', { kind: 'info' });
      audio.sfx('error');
      return;
    }
    ui.plant = { plotIndex: idx, seedId: null, itemId: null };
  }
  if (name === 'gacha') {
    clearGachaTimer();
    ui.gacha = { results: null, cost: 0, rolling: false, mode: 1 };
  }
  if (name === 'machine') {
    prepareMachineState();
    ui.machine.result = null;
  }
  if (name === 'merchant') ui.merchantCycle = merchantCycle();
  if (name === 'help') ui.helpResetArmed = false;
  if (name === 'collection') {
    state.guide.collection = true;
    const disc = CROPS.find((c) => state.discovered.includes(c.id));
    if (!state.discovered.includes(ui.collection.selectedId)) ui.collection.selectedId = disc?.id ?? 'carrot';
    saveState(state);
  }
  ui.activeModal = name;
  audio.sfx('open');
  if (name === 'collection') renderHud();
  renderModal();
}

function closeModal(): void {
  if (!ui.activeModal) return;
  if (ui.activeModal === 'gacha') {
    clearGachaTimer();
    ui.gacha.rolling = false;
    ui.gacha.results = null;
  }
  ui.activeModal = null;
  ui.helpResetArmed = false;
  $('#modalRoot').innerHTML = '';
  audio.sfx('close');
  renderHud();
}

function buildModal(name: ModalName): string {
  switch (name) {
    case 'plant': return modalPlantHtml();
    case 'gacha': return modalGachaHtml();
    case 'machine': return modalMachineHtml();
    case 'merchant': return modalMerchantHtml();
    case 'sell': return modalSellHtml();
    case 'collection': return modalCollectionHtml();
    case 'wardrobe': return modalWardrobeHtml();
    case 'help': return modalHelpHtml();
    case 'bag': return modalBagHtml();
  }
}

function renderModal(): void {
  const root = $('#modalRoot');
  if (!root) return;
  if (!ui.activeModal) {
    root.innerHTML = '';
    return;
  }
  let card = root.querySelector<HTMLElement>('.modal-card');
  if (!card || card.dataset.modal !== ui.activeModal) {
    root.innerHTML = `<div class="modal-backdrop">
      <div class="modal-card modal-${ui.activeModal}" data-modal="${ui.activeModal}" id="modalCard" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">
        <div class="modal-inner" id="modalInner"></div>
      </div>
    </div>`;
    card = root.querySelector<HTMLElement>('.modal-card');
    requestAnimationFrame(() => card?.focus({ preventScroll: true }));
  }
  const inner = $('#modalInner');
  if (inner) inner.innerHTML = buildModal(ui.activeModal);
}

/** Save + refresh everything after a successful action. */
function commit(): void {
  saveState(state);
  renderHud();
  if (ui.activeModal) renderModal();
}

/* ================================ plant modal ============================== */

function modalPlantHtml(): string {
  const idx = ui.plant.plotIndex;
  const seeds = plantableSeeds();
  if (ui.plant.seedId && (!state.seeds[ui.plant.seedId] || CROP_MAP[ui.plant.seedId]?.category === 'mascot')) {
    ui.plant.seedId = null;
    ui.plant.itemId = null;
  }
  const seedId = ui.plant.seedId;
  const seed = seedId ? CROP_MAP[seedId] : null;
  const combos = seedId ? combosForSeed(seedId) : [];
  if (ui.plant.itemId && !combos.some((c) => c.itemId === ui.plant.itemId && (state.items[c.itemId] ?? 0) > 0)) ui.plant.itemId = null;
  const chosen = ui.plant.itemId ? combos.find((c) => c.itemId === ui.plant.itemId) ?? null : null;
  const finalCrop = chosen ? CROP_MAP[chosen.resultId] : seed;
  const head = modalHeadHtml('แปลงที่ยังว่างอยู่', 'sprout', `เลือกเมล็ดลงแปลงที่ ${idx + 1}`, 'เลือกเมล็ดที่จะปลูก แล้วจะใส่ของวิเศษหรือไอเทมธีมร่วมด้วยก็ได้', `<span class="head-chip">${uiIcon('sprout', 15)} แปลงที่ ${idx + 1}</span>`);

  if (!seeds.length) {
    return `${head}
      <div class="modal-body">
        <div class="empty-state">
          <div class="empty-ic">${dockIcon('capsule', 90)}</div>
          <h3>ไม่มีเมล็ดในกระเป๋าเลย</h3>
          <p>ไปสุ่มตู้แคปซูลหรือแวะร้านพ่อค้าเร่ก่อนนะ เดี๋ยวได้เมล็ดใหม่มาปลูกแน่นอน</p>
          <div class="empty-actions">
            <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${uiIcon('capsule', 18)} ไปตู้แคปซูล</button>
            <button class="btn btn-ghost btn-md" data-action="close-modal">ปิดก่อน</button>
          </div>
        </div>
      </div>`;
  }

  const seedCards = seeds.map((s) => {
    const c = CROP_MAP[s.id];
    const selected = ui.plant.seedId === s.id;
    const tag = c.category === 'hybrid' ? 'พืชผสม' : c.rarity >= 2 ? 'พืชสวนหายาก' : 'พืชสวน';
    return `<button class="seed-card ${selected ? 'is-selected' : ''}" data-action="plant-pick-seed" data-seed="${s.id}" aria-pressed="${selected}">
      <span class="seed-art">${cropIcon(s.id, 58)}</span>
      <span class="seed-info">
        <b class="seed-name">${c.name}</b>
        <span class="seed-meta">${tag} · โต ${c.growSec} วิ · ขาย ${c.sell}</span>
      </span>
      <span class="seed-count">×${s.count}</span>
    </button>`;
  }).join('');

  let detail = `<div class="plant-placeholder">
    <div class="placeholder-art">${uiIcon('sprout', 54)}</div>
    <div><b>เลือกเมล็ดทางซ้ายก่อนนะ</b><span>พอเลือกแล้วจะมีตัวอย่างผลลัพธ์กับสูตรของประกอบพิเศษโชว์ตรงนี้</span></div>
  </div>`;

  if (seed && finalCrop) {
    const isSpecial = Boolean(chosen);
    const comboHtml = combos.length ? `
      <div class="combo-section">
        <div class="combo-head">${uiIcon('sparkle', 15)} ของประกอบพิเศษ <span>เลือกได้ 1 อย่าง (ไม่บังคับ)</span></div>
        <div class="combo-list">
          ${combos.map((c) => {
            const it = ITEM_MAP[c.itemId];
            const res = CROP_MAP[c.resultId];
            const have = state.items[c.itemId] ?? 0;
            const sel = ui.plant.itemId === c.itemId;
            const locked = have <= 0;
            return `<button class="combo-chip ${sel ? 'is-selected' : ''} ${locked ? 'is-locked' : ''}" data-action="plant-pick-item" data-item="${c.itemId}" ${locked ? 'disabled' : ''} aria-pressed="${sel}">
              <span class="combo-item-art">${itemIcon(c.itemId, 42)}</span>
              <span class="combo-text"><b>${it.name} <i>มี ${have}</i></b><span>${c.method === 'theme' ? 'ไอเทมธีม' : 'ของวิเศษ'} → ${res.name}</span></span>
              <span class="combo-arrow">${uiIcon('arrowRight', 16)}</span>
              <span class="combo-result-art">${cropIcon(res.id, 42)}</span>
            </button>`;
          }).join('')}
        </div>
        <p class="combo-note">${combos.some((c) => c.method === 'theme')
          ? `${uiIcon('info', 14)} ปลูกพืชสมมุติสำเร็จครั้งแรก จะปลดล็อกไอเทมธีมชิ้นนั้นให้ตัวละครใส่นะ`
          : `${uiIcon('info', 14)} ของวิเศษจะถูกใช้ 1 ชิ้นตอนปลูก และได้พืชผสมที่ขายได้ราคาสูงกว่า`}</p>
      </div>` : `
      <div class="combo-section combo-section-empty">
        <p class="combo-none">${uiIcon('info', 14)} เมล็ดนี้ไม่มีของประกอบพิเศษ ปลูกตรง ๆ ได้เลย</p>
      </div>`;

    detail = `<div class="plant-detail">
      <div class="plant-detail-top ${isSpecial ? 'is-special' : ''}">
        <div class="preview-box cat-${finalCrop.category}">
          ${cropIcon(finalCrop.id, 108)}
          ${isSpecial ? `<span class="preview-spark">${uiIcon('sparkle', 16)}</span>` : ''}
        </div>
        <div class="preview-info">
          <span class="preview-eyebrow">${isSpecial ? 'ของประกอบเข้ากัน! จะได้เป็น' : 'จะปลูก'}</span>
          <div class="preview-name-row"><h3>${finalCrop.name}</h3>${rarityChip(finalCrop.rarity)}</div>
          <p class="preview-flavor">${finalCrop.flavor}</p>
          <div class="preview-stats">
            <span>${uiIcon('clock', 14)} โต ${finalCrop.growSec} วิ</span>
            <span>${uiIcon('coin', 14)} ขาย ${finalCrop.sell}</span>
            <span>${uiIcon('basket', 14)} เก็บได้ ${finalCrop.yield}</span>
          </div>
          ${isSpecial && chosen ? `<div class="preview-recipe-chip">${cropIcon(seed.id, 26)}<span>${seed.name} ×1</span><b>+</b>${itemIcon(chosen.itemId, 26)}<span>${ITEM_MAP[chosen.itemId].name} ×1</span><b>=</b>${cropIcon(finalCrop.id, 26)}<span>${finalCrop.name}</span></div>` : ''}
        </div>
      </div>
      ${comboHtml}
    </div>`;
  }

  const foot = `<div class="modal-foot plant-foot">
    ${seed && finalCrop
      ? `<div class="plant-foot-summary">${cropIcon(finalCrop.id, 42)}<div><b>${chosen ? `จะปลูกเป็น ${finalCrop.name}` : `ปลูก ${seed.name}`}</b><span>${chosen ? `ใช้ ${seed.name} 1 เมล็ด + ${ITEM_MAP[chosen.itemId].name} 1 ชิ้น · รดน้ำ 2 ครั้งแล้วรอเก็บ` : 'ใช้ 1 เมล็ด · รดน้ำ 2 ครั้งแล้วรอเก็บเกี่ยว'}</span></div></div>`
      : `<div class="plant-foot-summary is-muted">${uiIcon('info', 19)}<span>เลือกเมล็ดที่จะปลูกก่อนนะ</span></div>`}
    <div class="foot-actions">
      <button class="btn btn-ghost btn-md" data-action="close-modal">ยกเลิก</button>
      <button class="btn btn-primary btn-lg" data-action="plant-confirm" ${seed ? '' : 'disabled'}>${uiIcon('sprout', 20)} ปลูกเลย!</button>
    </div>
  </div>`;

  return `${head}
    <div class="modal-body plant-body">
      <div class="plant-pick-head"><h3>เมล็ดในกระเป๋า</h3><span class="mini-note">${seeds.length} ชนิด · คลิกเพื่อเลือก</span></div>
      <div class="plant-seed-grid">${seedCards}</div>
      ${detail}
    </div>
    ${foot}`;
}

/* ================================ gacha modal ============================== */

function gachaEntryName(entry: GachaEntry): string {
  return entry.kind === 'seed' ? `เมล็ด${CROP_MAP[entry.id]?.name ?? entry.id}` : ITEM_MAP[entry.id]?.name ?? entry.id;
}

function gachaResultCardHtml(r: GachaResult, index: number, single: boolean): string {
  const meta = RARITY[r.tier];
  const isSeed = r.kind === 'seed';
  const name = isSeed ? CROP_MAP[r.id]?.name ?? r.id : ITEM_MAP[r.id]?.name ?? r.id;
  const sub = isSeed ? 'เมล็ด' : ITEM_MAP[r.id]?.short ?? 'ไอเทม';
  const art = isSeed ? cropIcon(r.id, single ? 136 : 74) : itemIcon(r.id, single ? 136 : 74);
  return `<div class="result-card tier-${r.tier} ${single ? 'is-single' : ''}" style="--rc:${meta.color};--rbg:${meta.bg};--redge:${meta.edge};animation-delay:${single ? 0 : Math.min(index * 70, 560)}ms">
    ${r.guaranteed ? `<span class="result-guarantee">${uiIcon('star', 11)} การันตี</span>` : `<span class="result-tier">${meta.name}</span>`}
    <div class="result-art">${art}</div>
    <div class="result-name">${isSeed ? 'เมล็ด' : ''}${name}</div>
    <div class="result-sub">${sub} ×${r.qty}</div>
    <div class="result-stars">${starsHtml(r.tier, single ? 17 : 11)}</div>
  </div>`;
}

function gachaResultsHtml(results: GachaResult[], cost: number): string {
  const single = results.length === 1;
  const guaranteedCount = results.filter((r) => r.guaranteed).length;
  return `<div class="gacha-results ${single ? 'is-single' : ''}">
    <div class="gacha-result-head">
      <b>${uiIcon('sparkle', 18)} ผลการสุ่ม!</b>
      <span>ใช้ ${cost} เหรียญ · ได้ ${results.length} รายการ${guaranteedCount ? ` · การันตี ${guaranteedCount} รายการ` : ''} · ของเข้าตะกร้าแล้ว</span>
    </div>
    <div class="result-grid ${single ? 'single' : ''}">${results.map((r, i) => gachaResultCardHtml(r, i, single)).join('')}</div>
  </div>`;
}

function modalGachaHtml(): string {
  const rolling = ui.gacha.rolling;
  const can1 = state.coins >= GACHA_COST;
  const can10 = state.coins >= GACHA_TEN_COST;
  const pityLeft = gachaPityLeft(state);
  const segs = Array.from({ length: PITY_LIMIT }, (_, i) => {
    const filled = i < state.gacha.pity;
    const guaranteeSlot = i === PITY_LIMIT - 1;
    return `<span class="pity-seg ${filled ? 'is-filled' : ''} ${guaranteeSlot ? 'is-guarantee' : ''}" title="${guaranteeSlot ? 'ช่องการันตี' : `ครั้งที่ ${i + 1}`}">${guaranteeSlot ? uiIcon('star', 11) : filled ? uiIcon('check', 11) : ''}</span>`;
  }).join('');
  const rateChips = GACHA_TIER_RATES.map((rate, tier) => {
    const meta = RARITY[tier];
    return `<span class="rate-chip" style="--rc:${meta.color};--rbg:${meta.bg};--redge:${meta.edge}"><b>${Math.round(rate * 100)}%</b> ${meta.name}</span>`;
  }).join('');

  const poolBody = GACHA_POOLS.map((pool, tier) => {
    const meta = RARITY[tier];
    return `<div class="pool-row">
      <div class="pool-tier" style="--rc:${meta.color};--rbg:${meta.bg};--redge:${meta.edge}"><b>${meta.name}</b><span>${Math.round(GACHA_TIER_RATES[tier] * 100)}%</span></div>
      <div class="pool-items">
        ${pool.map((entry) => `<span class="pool-item">${entry.kind === 'seed' ? cropIcon(entry.id, 26) : itemIcon(entry.id, 26)}<span>${gachaEntryName(entry)}${entry.qty > 1 ? ` ×${entry.qty}` : ''}</span><em>${(gachaEntryChance(tier as Rarity, entry) * 100).toFixed(2)}%</em></span>`).join('')}
      </div>
    </div>`;
  }).join('');

  let zone = '';
  if (rolling) {
    zone = `<div class="gacha-rolling">
      <div class="rolling-machine">${capsuleMachineSvg(170, 'caproll')}</div>
      <div class="rolling-copy"><b>${ui.gacha.mode === 10 ? 'กำลังหมุนตู้ 10 ครั้ง...' : 'กำลังหมุนตู้...'}</b><span>ลุ้นให้ได้ของดี ๆ อยู่นะ!</span></div>
    </div>`;
  } else if (ui.gacha.results) {
    zone = gachaResultsHtml(ui.gacha.results, ui.gacha.cost);
  } else {
    zone = `<div class="gacha-welcome">
      <span class="gacha-welcome-art">${dockIcon('capsule', 42)}</span>
      <div><b>พร้อมหมุนแล้วหรือยัง?</b><span>ทุกครั้งที่สุ่มจะได้อย่างน้อย 1 อย่าง · สุ่ม 10 ครั้งประหยัด ${GACHA_COST * 10 - GACHA_TEN_COST} เหรียญ</span></div>
    </div>`;
  }

  const head = modalHeadHtml('ตู้แคปซูลสุ่มเมล็ด', 'capsule', 'ตู้แคปซูลนำโชค', 'เอาเหรียญในเกมมาลุ้นเมล็ดพันธุ์และไอเทมธีม ไม่มีเงินจริงเกี่ยวข้อง', `<span class="head-coin">${uiIcon('coin', 19)} ${state.coins} เหรียญ</span>`);

  return `${head}
    <div class="modal-body gacha-body">
      <div class="gacha-hero ${rolling ? 'is-rolling' : ''}">
        <div class="gacha-stage">
          <span class="gacha-star s1">${uiIcon('sparkle', 18)}</span>
          <span class="gacha-star s2">${uiIcon('sparkle', 13)}</span>
          <span class="gacha-star s3">${uiIcon('sparkle', 15)}</span>
          ${capsuleMachineSvg(196, 'capmain')}
        </div>
        <div class="gacha-info">
          <div class="rate-chips">${rateChips}</div>
          <div class="pity-box">
            <div class="pity-top">
              <span class="pity-title">${uiIcon('star', 15)} ประกันโชคร้าย</span>
              <b>${state.gacha.pity > 0 ? `อีก ${pityLeft} ครั้ง` : `ครบ ${PITY_LIMIT} ครั้ง`} การันตี “หายาก” ขึ้นไป</b>
            </div>
            <div class="pity-segs">${segs}</div>
            <p>${state.gacha.pity > 0 ? `สุ่มพลาดมาด้วยกัน ${state.gacha.pity} ครั้งแล้ว อีกนิดเดียว!` : `ถ้าสุ่ม ${PITY_LIMIT} ครั้งแรกยังไม่ได้หายากขึ้นไป ครั้งสุดท้ายจะการันตีให้ทันที`} · สุ่มไปแล้วทั้งหมด ${state.gacha.pulls} ครั้ง</p>
          </div>
          <div class="gacha-actions">
            <button class="btn btn-coral btn-gacha ${can1 ? '' : 'is-poor'}" data-action="gacha-pull" data-mode="1" ${rolling ? 'disabled' : ''}>
              <span class="gacha-btn-main">สุ่ม 1 ครั้ง</span>
              <span class="price-tag">${uiIcon('coin', 16)} ${GACHA_COST}</span>
            </button>
            <button class="btn btn-primary btn-gacha ${can10 ? '' : 'is-poor'}" data-action="gacha-pull" data-mode="10" ${rolling ? 'disabled' : ''}>
              <span class="gacha-btn-main">${uiIcon('sparkle', 17)} สุ่ม 10 ครั้ง <em>ประหยัด ${GACHA_COST * 10 - GACHA_TEN_COST}!</em></span>
              <span class="price-tag">${uiIcon('coin', 16)} ${GACHA_TEN_COST}</span>
            </button>
          </div>
          ${!can1 ? `<p class="gacha-poor-note">${uiIcon('info', 14)} เหรียญยังไม่พอ ลองขายผลผลิตที่ร้านรับซื้อหรือทำตามไกด์ก่อนนะ</p>` : ''}
        </div>
      </div>
      <div class="gacha-result-zone">${zone}</div>
      <details class="pool-details">
        <summary>${uiIcon('info', 16)} ดูเรทและของทั้งหมดในตู้ <span>คลิกเพื่อกางดู</span></summary>
        <div class="pool-body">${poolBody}</div>
      </details>
    </div>`;
}

/* =============================== machine modal ============================= */

function modalMachineHtml(): string {
  prepareMachineState();
  const { a, b, active, result } = ui.machine;
  const seeds = plantableSeeds();
  const slotHtml = (slot: 'a' | 'b'): string => {
    const id = slot === 'a' ? a : b;
    const c = id ? CROP_MAP[id] : null;
    const isActive = active === slot;
    return `<button class="machine-slot ${isActive ? 'is-active' : ''} ${c ? 'has-seed' : ''}" data-action="machine-slot" data-slot="${slot}" aria-pressed="${isActive}">
      <span class="slot-label">${slot === 'a' ? 'ช่องซ้าย' : 'ช่องขวา'}${isActive ? ' · กำลังเลือก' : ''}</span>
      ${c ? `<span class="slot-seed">${cropIcon(c.id, 60)}</span><span class="slot-name">${c.name}</span>` : `<span class="slot-empty">${uiIcon('capsule', 32)}<span>คลิกเลือกเมล็ด</span></span>`}
    </button>`;
  };
  const resultCrop = result ? CROP_MAP[result] : null;
  const resultHtml = resultCrop ? `<div class="machine-result">
    <div class="machine-result-art">${cropIcon(resultCrop.id, 82)}</div>
    <div class="machine-result-text">
      <span class="eyebrow">${uiIcon('sparkle', 14)} ผสมสำเร็จ!</span>
      <b>ได้เมล็ด${resultCrop.name} ×1</b>
      <span>${resultCrop.flavor} · <em>${resultCrop.category === 'hybrid' ? `ขายได้ ${resultCrop.sell} เหรียญ` : `โต ${resultCrop.growSec} วิ`}</em></span>
    </div>
    <span class="machine-result-check">${uiIcon('check', 22)}</span>
  </div>` : '';

  const pickerHtml = seeds.length
    ? `<div class="seed-picker-grid">${seeds.map((s) => {
        const c = CROP_MAP[s.id];
        const inA = a === s.id;
        const inB = b === s.id;
        return `<button class="pick-seed ${inA || inB ? 'is-picked' : ''}" data-action="machine-pick-seed" data-seed="${s.id}">
          <span class="pick-art">${cropIcon(s.id, 46)}</span>
          <span class="pick-name">${c.name}</span>
          <span class="pick-count">มี ${s.count}</span>
          <span class="pick-tags">${inA ? '<i>ซ้าย</i>' : ''}${inB ? '<i>ขวา</i>' : ''}</span>
        </button>`;
      }).join('')}</div>`
    : `<div class="empty-state empty-state-sm">
        <div class="empty-ic">${dockIcon('capsule', 74)}</div>
        <h3>ยังไม่มีเมล็ดให้ผสม</h3>
        <p>ไปสุ่มเมล็ดจากตู้แคปซูลหรือซื้อจากพ่อค้าเร่ก่อนนะ</p>
        <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${uiIcon('capsule', 18)} ไปตู้แคปซูล</button>
      </div>`;

  const recipeHints = MACHINE_RECIPES.map((r) => {
    const ra = CROP_MAP[r.a];
    const rb = CROP_MAP[r.b];
    const rr = CROP_MAP[r.result];
    const done = state.discovered.includes(rr.id);
    return `<div class="recipe-hint ${done ? 'is-found' : ''}">
      <span class="rh-pair">${cropIcon(ra.id, 36)}<span>${ra.name}</span><b>+</b>${cropIcon(rb.id, 36)}<span>${rb.name}</span></span>
      <span class="rh-arrow">${uiIcon('arrowRight', 16)}</span>
      <span class="rh-result">${cropIcon(rr.id, 40)}<span><b>${rr.name}</b><em>${done ? 'ค้นพบแล้ว' : 'ยังไม่ค้นพบ'}</em></span></span>
    </div>`;
  }).join('');

  return `${modalHeadHtml('เครื่องผสมเมล็ด', 'mixer', 'เครื่องผสมพันธุ์พืช', 'เลือกเมล็ด 2 อย่างมาใส่เครื่อง ถ้าคู่ถูกสูตรจะได้เมล็ดพันธุ์ใหม่ · ถ้าผสมไม่ออกจะไม่เสียเมล็ด', `<span class="head-chip">${uiIcon('mixer', 15)} ผสมแล้ว ${state.stats.crafted} ครั้ง</span>`)}
    <div class="modal-body machine-body">
      <div class="machine-layout">
        <div class="machine-stage">
          <span class="gacha-star s1">${uiIcon('sparkle', 16)}</span>
          <span class="gacha-star s2">${uiIcon('sparkle', 12)}</span>
          ${mixerMachineSvg(214, 'mixmain')}
          <div class="machine-slots">
            ${slotHtml('a')}
            <span class="slot-plus">${uiIcon('close', 15)}</span>
            ${slotHtml('b')}
          </div>
        </div>
        <div class="machine-picker">
          <div class="picker-head">
            <h3>${uiIcon('capsule', 16)} เลือกเมล็ดใส่${active === 'a' ? 'ช่องซ้าย' : 'ช่องขวา'}</h3>
            <button class="btn btn-ghost btn-xs" data-action="machine-reset">${uiIcon('refresh', 14)} ล้างช่อง</button>
          </div>
          ${pickerHtml}
        </div>
      </div>
      ${resultHtml}
      <div class="recipe-hints-wrap">
        <div class="recipe-hints-head">${uiIcon('book', 15)} สูตรในเครื่องผสม <span>ลองให้ครบทั้ง 3 สูตรเลย!</span></div>
        <div class="recipe-hints">${recipeHints}</div>
      </div>
      <p class="merchant-note">${uiIcon('sparkle', 14)} อยากได้พันธุ์อื่น? ลองปลูกเมล็ดบางชนิดชิดกันแล้วลุ้นกลายพันธุ์ตอนเก็บเกี่ยว หรือใส่ของวิเศษ/ไอเทมธีมตอนปลูกดูสิ</p>
    </div>
    <div class="modal-foot machine-foot">
      <div class="machine-foot-hint">${uiIcon('info', 16)} <span>ไม่เจอสูตร? ลองคู่อื่นได้เลย <b>ไม่เสียเมล็ด</b> ถ้าผสมไม่ออก</span></div>
      <button class="btn btn-violet btn-lg" data-action="machine-combine" ${a && b ? '' : 'disabled'}>${uiIcon('mixer', 20)} ผสมเลย!</button>
    </div>`;
}

/* =============================== merchant modal ============================ */

function offerCardHtml(offer: MerchantOffer, cycle: number, index: number): string {
  const remaining = merchantRemaining(state, cycle, offer);
  const isSeed = offer.kind === 'seed';
  const seedDef = isSeed ? CROP_MAP[offer.id] : null;
  const itemDef = !isSeed ? ITEM_MAP[offer.id] : null;
  const name = seedDef ? seedDef.name : itemDef?.name ?? offer.id;
  const art = seedDef ? cropIcon(offer.id, 88) : itemIcon(offer.id, 88);
  const roleLabel = index === 0 ? 'เมล็ดรวม' : index === 1 ? 'ไอเทมธีม' : 'ของวิเศษ';
  const roleIcon = index === 0 ? 'bag' : index === 1 ? 'sparkle' : 'star';
  const kindLine = seedDef
    ? `${seedDef.category === 'garden' ? 'พืชสวน' : 'พืชผสม'} · โต ${seedDef.growSec} วิ · ขาย ${seedDef.sell} เหรียญ/ชิ้น`
    : `${itemDef?.kind === 'theme' ? 'ไอเทมธีม' : 'ของวิเศษ'} · ใช้ตอนปลูก`;
  const desc = seedDef ? seedDef.flavor : itemDef?.desc ?? '';
  const use = !isSeed ? specialUseText(offer.id) : null;
  const soldOut = remaining <= 0;
  const poor = state.coins < offer.price;
  const artClass = seedDef ? `cat-${seedDef.category}` : `cat-item item-${itemDef?.kind}`;
  return `<article class="offer-card role-${index} ${soldOut ? 'is-soldout' : ''}">
    <div class="offer-ribbon role-${index}">${uiIcon(roleIcon, 13)} ${roleLabel}</div>
    <div class="offer-art ${artClass}">
      ${art}
      ${seedDef ? `<span class="offer-qty">×${offer.qty}</span>` : ''}
    </div>
    <div class="offer-info">
      <div class="offer-name-row"><h3>${name}</h3>${rarityChip(offer.rarity)}</div>
      <span class="offer-kind">${kindLine}</span>
      <p class="offer-desc">${desc}</p>
      ${use ? `<p class="offer-use">${uiIcon('sparkle', 13)} ${use}</p>` : ''}
    </div>
    <div class="offer-foot">
      <span class="offer-stock ${remaining > 0 ? '' : 'is-out'}">${remaining > 0 ? `เหลือ ${remaining} ${seedDef ? 'ชุด' : 'ชิ้น'}` : 'หมดแล้ว!'}</span>
      ${soldOut
        ? `<span class="offer-sold">${uiIcon('check', 16)} ซื้อครบแล้ว</span>`
        : `<button class="btn btn-primary btn-md offer-buy ${poor ? 'is-poor' : ''}" data-action="merchant-buy" data-slot="${offer.slot}">
            <span>${uiIcon('cart', 16)} ซื้อ</span><span class="offer-price">${uiIcon('coin', 15)} ${offer.price}</span>
          </button>`}
    </div>
  </article>`;
}

function modalMerchantHtml(): string {
  const cycle = merchantCycle();
  ui.merchantCycle = cycle;
  const offers = getMerchantOffers(cycle);
  const stockLeft = offers.reduce((sum, o) => sum + merchantRemaining(state, cycle, o), 0);
  const remain = msToNextRotation();
  const timer = fmtCountdown(remain);
  return `${modalHeadHtml('พ่อค้าเร่', 'cart', 'รถพ่อค้าเร่ประจำค่าย', 'ของสดใหม่หมุนเวียนทุก 5 นาที ของมีจำกัดต่อรอบ รีบก่อนของหมด!', `<span class="head-chip">${uiIcon('clock', 15)} เปลี่ยนใน <b id="merchantCountdown">${timer}</b></span>`)}
    <div class="modal-body merchant-body">
      <div class="merchant-banner">
        <div class="merchant-avatar">${dockIcon('merchant', 62)}</div>
        <div class="merchant-banner-text">
          <b>สวัสดีชาวสวน! วันนี้พ่อค้ามีของดีมาฝาก 3 อย่าง</b>
          <span>เหลือของในรถอีก ${stockLeft} ชิ้น · รอบถัดไปใน <b id="merchantCountdownInline">${timer}</b></span>
        </div>
        <div class="merchant-coin">${uiIcon('coin', 19)} <span>${state.coins}</span></div>
      </div>
      <div class="merchant-grid">${offers.map((o, i) => offerCardHtml(o, cycle, i)).join('')}</div>
      <p class="merchant-note">${uiIcon('info', 14)} สินค้าจะเปลี่ยนทุก 5 นาทีตามเวลาจริง ถ้าออกไปแล้วกลับมาใหม่ ของอาจเปลี่ยนรอบแล้วนะ</p>
    </div>`;
}

/* ================================= sell modal ============================== */

function modalSellHtml(): string {
  const entries = CROPS.filter((c) => (state.produce[c.id] ?? 0) > 0).map((c) => ({ c, n: state.produce[c.id] }));
  const total = totalProduce(state);
  const head = modalHeadHtml('ร้านรับซื้อผลผลิต', 'coin', 'ร้านรับซื้อหน้าค่าย', 'เอาผลผลิตที่เก็บได้มาขายเป็นเหรียญในเกม ราคาต่อชิ้นคิดตามชนิดพืชเลย', `<span class="head-coin">${uiIcon('coin', 19)} ${state.coins} เหรียญ</span>`);
  if (!entries.length) {
    return `${head}
      <div class="modal-body">
        <div class="empty-state">
          <div class="empty-ic">${dockIcon('sell', 92)}</div>
          <h3>ยังไม่มีผลผลิตให้ขาย</h3>
          <p>ปลูก รดน้ำ แล้วรอต้นไม้สุก จากนั้นค่อยกลับมาแปลงเป็นเหรียญกันที่นี่</p>
          <div class="empty-actions"><button class="btn btn-primary btn-md" data-action="close-modal">${uiIcon('sprout', 18)} กลับไปสวน</button></div>
        </div>
      </div>`;
  }
  const rows = entries.map(({ c, n }) => `<div class="sell-row">
    <div class="sell-art cat-${c.category}">${cropIcon(c.id, 56)}</div>
    <div class="sell-info">
      <div class="sell-name-row"><b>${c.name}</b>${rarityChip(c.rarity)}</div>
      <span class="sell-sub">มี ${n} ชิ้น · ชิ้นละ ${c.sell} เหรียญ</span>
    </div>
    <div class="sell-price-col"><span class="sell-line-total">${n * c.sell}</span><span class="sell-unit">${uiIcon('coin', 13)} รวม</span></div>
    <div class="sell-btns">
      <button class="btn btn-mint btn-sm" data-action="sell-one" data-crop="${c.id}">ขาย 1 <em>+${c.sell}</em></button>
      <button class="btn btn-primary btn-sm" data-action="sell-all-one" data-crop="${c.id}">ขายหมด <em>+${n * c.sell}</em></button>
    </div>
  </div>`).join('');

  return `${head}
    <div class="modal-body sell-body">
      <div class="sell-summary">
        <div class="sell-summary-ic">${dockIcon('sell', 58)}</div>
        <div class="sell-summary-text"><span>ในตะกร้าตอนนี้</span><b>${total.count} ชิ้น · มูลค่ารวม ${total.value} เหรียญ</b></div>
        <button class="btn btn-primary btn-lg" data-action="sell-all">${uiIcon('coin', 19)} ขายทั้งหมด +${total.value}</button>
      </div>
      <div class="sell-list">${rows}</div>
      <p class="merchant-note">${uiIcon('info', 14)} พืชผสมกับพืชสมมุติขายได้ราคางาม จะขายทั้งหมดหรือเก็บไว้สะสมก่อนก็ได้</p>
    </div>`;
}

/* ============================== collection modal =========================== */

function collectionCellHtml(c: CropDef): string {
  const found = state.discovered.includes(c.id);
  const selected = ui.collection.selectedId === c.id;
  const hint = c.category === 'garden' ? 'ยังไม่พบ' : c.category === 'hybrid' ? 'ลองผสมดู' : 'ลองใส่ไอเทมธีม';
  return `<button class="coll-cell ${found ? 'is-found' : 'is-locked'} ${selected ? 'is-selected' : ''}" data-action="collection-select" data-crop="${c.id}" aria-pressed="${selected}" title="${found ? esc(c.name) : 'ยังไม่ค้นพบ'}">
    <span class="coll-cell-art">
      ${cropIcon(c.id, 56, found ? '' : 'silhouette')}
      ${found ? '' : `<span class="cell-lock">${uiIcon('lock', 13)}</span>`}
    </span>
    <span class="coll-cell-name">${found ? c.name : '???'}</span>
    ${found ? `<span class="coll-cell-stars">${starsHtml(c.rarity, 10)}</span>` : `<span class="coll-cell-hint">${hint}</span>`}
  </button>`;
}

function collectionFeatureHtml(c: CropDef): string {
  const found = state.discovered.includes(c.id);
  const cat = CATEGORY_META[c.category];
  if (!found) {
    return `<div class="coll-feature is-locked">
      <div class="coll-art cat-${c.category} locked-art">
        ${cropIcon(c.id, 100, 'silhouette')}
        <span class="coll-art-lock">${uiIcon('lock', 22)}</span>
      </div>
      <div class="coll-info">
        <div class="coll-name-row"><h3>???</h3><span class="coll-cat-badge">${cat.name}</span>${rarityChip(c.rarity)}</div>
        <p class="coll-flavor">ยังไม่ค้นพบชนิดนี้ — ปลูกแล้วเก็บเกี่ยวให้ได้ครั้งแรกเพื่อบันทึกลงสมุดเล่มนี้!</p>
        <div class="coll-hint-box">${uiIcon('sparkle', 15)} <span><b>วิธีได้มา:</b> ${recipeText(c)}</span></div>
        <div class="coll-meta-grid">
          <span>${uiIcon('clock', 14)} โต ${c.growSec} วิ</span>
          <span>${uiIcon('coin', 14)} ขาย ${c.sell} เหรียญ</span>
          <span>${uiIcon('basket', 14)} เก็บได้ ${c.yield} ชิ้น</span>
        </div>
      </div>
    </div>`;
  }
  return `<div class="coll-feature is-found cat-border-${c.category}">
    <div class="coll-art cat-${c.category}">
      ${cropIcon(c.id, 104)}
      <span class="found-stamp">${uiIcon('check', 12)} ค้นพบแล้ว</span>
    </div>
    <div class="coll-info">
      <div class="coll-name-row"><h3>${c.name}</h3><span class="coll-cat-badge">${cat.name}</span>${rarityChip(c.rarity)}</div>
      <p class="coll-flavor">“${c.flavor}”</p>
      ${c.note ? `<p class="coll-note">${uiIcon('info', 13)} ${c.note}</p>` : ''}
      <div class="coll-hint-box">${uiIcon('sparkle', 15)} <span><b>วิธีได้มา:</b> ${recipeText(c)}${c.category === 'mascot' && c.recipe?.method === 'theme' ? ' · ปลดล็อกไอเทมธีมใส่ตัวแล้ว!' : ''}</span></div>
      <div class="coll-meta-grid">
        <span>${uiIcon('clock', 14)} โต ${c.growSec} วิ</span>
        <span>${uiIcon('coin', 14)} ขาย ${c.sell} เหรียญ</span>
        <span>${uiIcon('basket', 14)} เก็บได้ ${c.yield} ชิ้น</span>
      </div>
    </div>
  </div>`;
}

function modalCollectionHtml(): string {
  if (!CROP_MAP[ui.collection.selectedId]) ui.collection.selectedId = 'carrot';
  const tab = ui.collection.tab;
  const selectedCrop = CROP_MAP[ui.collection.selectedId];
  const cats: Category[] = ['garden', 'hybrid', 'mascot'];
  const tabDefs: { id: CollTab; label: string; count: number; total: number }[] = [
    { id: 'all', label: 'ทั้งหมด', count: state.discovered.length, total: CROPS.length },
    ...cats.map((c) => ({ id: c as CollTab, label: CATEGORY_META[c].plural, count: CROPS_BY_CATEGORY[c].filter((x) => state.discovered.includes(x.id)).length, total: 8 })),
  ];
  const tabs = tabDefs.map((t) => `<button class="coll-tab ${tab === t.id ? 'is-active' : ''}" data-action="collection-tab" data-tab="${t.id}" role="tab" aria-selected="${tab === t.id}">
    <span>${t.label}</span><em>${t.count}/${t.total}</em>
  </button>`).join('');
  const shownCats = tab === 'all' ? cats : [tab];
  const sections = shownCats.map((cat) => {
    const list = CROPS_BY_CATEGORY[cat];
    const found = list.filter((c) => state.discovered.includes(c.id)).length;
    return `<div class="coll-section">
      <div class="coll-section-head">
        <div><b>${CATEGORY_META[cat].plural}</b><span>${CATEGORY_META[cat].hint}</span></div>
        <em>${found}/${list.length}</em>
      </div>
      <div class="coll-grid">${list.map((c) => collectionCellHtml(c)).join('')}</div>
    </div>`;
  }).join('');

  return `${modalHeadHtml('สมุดสะสม', 'book', 'สมุดสะสมพืช 24 ชนิด', 'พืชสวน 8 · พืชผสม 8 · พืชสมมุติ 8 — ปลูกและเก็บเกี่ยวครั้งแรกเพื่อปลดล็อกช่องในสมุด', `<span class="head-chip head-chip-gold">${uiIcon('star', 15)} ค้นพบแล้ว ${state.discovered.length}/24</span>`)}
    <div class="modal-body collection-body">
      ${collectionFeatureHtml(selectedCrop)}
      <div class="coll-tabs" role="tablist" aria-label="หมวดพืช">${tabs}</div>
      <div class="coll-sections">${sections}</div>
    </div>`;
}

/* =============================== wardrobe modal ============================ */

function modalWardrobeHtml(): string {
  const tab = ui.wardrobe.tab;
  const look = state.outfit;
  const outfit = OUTFIT_MAP[look.outfit] ?? OUTFIT_MAP.sprout;
  const themeDef = look.themeItem ? ITEM_MAP[look.themeItem] : null;
  const head = modalHeadHtml('ห้องแต่งตัว', 'hanger', 'แต่งตัวชาวสวน', 'เปลี่ยนชุด ทรงผม สีผิว และไอเทมธีมที่ปลดล็อกแล้ว · ของตกแต่งไม่มีผลกับความแข็งแรงของพืช แค่หล่ออย่างเดียว', `<span class="head-chip">${uiIcon('heart', 15)} น้องต้นกล้า</span>`);
  const preview = `<div class="ward-preview">
    <div class="ward-preview-stage">
      <span class="ward-spark s1">${uiIcon('sparkle', 17)}</span>
      <span class="ward-spark s2">${uiIcon('sparkle', 13)}</span>
      <span class="ward-spark s3">${uiIcon('sparkle', 11)}</span>
      ${avatarSvg(look, 240, 'ward', 'ward-avatar')}
    </div>
    <div class="ward-preview-name">น้องต้นกล้า</div>
    <div class="ward-preview-tags">
      <span>${outfit.name}</span>
      ${themeDef ? `<span>+ ${themeDef.name}</span>` : '<span class="is-muted">ไม่มีไอเทมธีม</span>'}
    </div>
    <p class="ward-tip">${uiIcon('sparkle', 14)} ปลดล็อกไอเทมธีมได้โดยปลูก “พืชสมมุติ” ที่ใช้ไอเทมนั้นครั้งแรก</p>
  </div>`;

  const tabs = `<div class="ward-tabs" role="tablist" aria-label="หมวดแต่งตัว">
    ${([['outfits', 'ชุด'], ['look', 'ลุค'], ['themes', `ไอเทมธีม ${state.outfit.unlockedThemes.length}/${THEME_ITEMS.length}`]] as const)
      .map(([id, label]) => `<button class="ward-tab ${tab === id ? 'is-active' : ''}" data-action="wardrobe-tab" data-tab="${id}" role="tab" aria-selected="${tab === id}">${label}</button>`).join('')}
  </div>`;

  let panel = '';
  if (tab === 'outfits') {
    panel = `<div class="outfit-grid">${OUTFITS.map((o) => {
      const owned = look.ownedOutfits.includes(o.id);
      const equipped = look.outfit === o.id;
      const poor = state.coins < o.price;
      return `<div class="outfit-card ${equipped ? 'is-equipped' : ''} ${owned ? '' : 'is-unowned'}">
        <div class="outfit-art">${avatarSvg({ ...look, outfit: o.id }, 92, `outfit-${o.id}`)}</div>
        <div class="outfit-info">
          <div class="outfit-name-row"><b class="outfit-name">${o.name}</b>${equipped ? '<span class="equipped-tag">ใส่อยู่</span>' : owned ? '<span class="owned-tag">มีแล้ว</span>' : ''}</div>
          <p class="outfit-desc">${o.desc}</p>
        </div>
        <div class="outfit-foot">
          ${equipped
            ? `<button class="btn btn-mint btn-sm" disabled>${uiIcon('check', 15)} ใส่อยู่</button>`
            : owned
              ? `<button class="btn btn-primary btn-sm" data-action="outfit-equip" data-outfit="${o.id}">${uiIcon('hanger', 15)} สวมใส่</button>`
              : `<button class="btn btn-primary btn-sm ${poor ? 'is-poor' : ''}" data-action="outfit-buy" data-outfit="${o.id}">${uiIcon('coin', 15)} ซื้อ ${o.price} เหรียญ</button>`}
          <span class="outfit-foot-note">${owned ? (equipped ? 'ชุดปัจจุบัน' : 'พร้อมใส่ได้เลย') : 'ซื้อแล้วใส่ได้ทันที'}</span>
        </div>
      </div>`;
    }).join('')}</div>`;
  } else if (tab === 'look') {
    const swatchRow = (field: 'skin' | 'hair' | 'shirt', colors: { name: string; base: string; dark?: string; shade?: string }[], current: number, cls: string) =>
      `<div class="swatch-row">${colors.map((c, i) => `<button class="swatch ${cls} ${current === i ? 'is-active' : ''}" style="--c:${c.base};--c2:${c.dark ?? c.shade ?? c.base}" data-action="look-set" data-field="${field}" data-value="${i}" title="${c.name}" aria-label="${c.name}" aria-pressed="${current === i}"><span></span></button>`).join('')}</div>`;
    panel = `<div class="look-panel">
      <div class="look-section">
        <div class="look-title">${uiIcon('heart', 15)} สีผิว <span>${SKIN_TONES[look.skin]?.name ?? ''}</span></div>
        ${swatchRow('skin', SKIN_TONES, look.skin, 'swatch-skin')}
      </div>
      <div class="look-section">
        <div class="look-title">${uiIcon('sparkle', 15)} สีผม <span>${HAIR_COLORS[look.hair]?.name ?? ''}</span></div>
        ${swatchRow('hair', HAIR_COLORS, look.hair, 'swatch-hair')}
      </div>
      <div class="look-section">
        <div class="look-title">${uiIcon('sparkle', 15)} ทรงผม <span>${HAIRSTYLES[look.hairstyle]?.name ?? ''}</span></div>
        <div class="style-row">${HAIRSTYLES.map((h) => `<button class="style-btn ${look.hairstyle === h.id ? 'is-active' : ''}" data-action="look-set" data-field="hairstyle" data-value="${h.id}" aria-pressed="${look.hairstyle === h.id}">
          <span class="style-ic">${h.id === 0 ? 'บ๊อบ' : 'หางม้า'}</span><b>${h.name}</b>${look.hairstyle === h.id ? uiIcon('check', 15) : ''}
        </button>`).join('')}</div>
      </div>
      <div class="look-section">
        <div class="look-title">${uiIcon('sparkle', 15)} สีเสื้อ <span>${SHIRT_COLORS[look.shirt]?.name ?? ''}</span></div>
        ${swatchRow('shirt', SHIRT_COLORS, look.shirt, 'swatch-shirt')}
        <p class="look-foot-note">${uiIcon('info', 14)} สีเสื้อจะโชว์เป็นเข็มกลัดบนชุดชาวสวนน้อย</p>
      </div>
    </div>`;
  } else {
    panel = `<div class="theme-panel">
      <div class="theme-grid">${THEME_ITEMS.map((it) => {
        const unlocked = look.unlockedThemes.includes(it.id);
        const equipped = look.themeItem === it.id;
        const sourceId = themeSourceCrop(it.id);
        const sourceName = sourceId ? CROP_MAP[sourceId].name : '';
        return `<div class="theme-card ${unlocked ? '' : 'is-locked'} ${equipped ? 'is-equipped' : ''}">
          <div class="theme-art">${itemIcon(it.id, 62)}${unlocked ? '' : `<span class="theme-lock">${uiIcon('lock', 16)}</span>`}</div>
          <b class="theme-name">${it.name}</b>
          ${unlocked
            ? `<span class="theme-state">${equipped ? 'กำลังใส่อยู่' : 'ปลดล็อกแล้ว'}</span>
               <button class="btn ${equipped ? 'btn-ghost' : 'btn-primary'} btn-sm" data-action="${equipped ? 'theme-unequip' : 'theme-equip'}" data-item="${it.id}">${equipped ? `${uiIcon('close', 14)} ถอดออก` : `${uiIcon('hanger', 14)} สวมใส่`}</button>`
            : `<span class="theme-hint">ปลูก “${sourceName}” ครั้งแรกเพื่อปลดล็อก</span>
               <button class="btn btn-ghost btn-sm" disabled>${uiIcon('lock', 14)} ยังไม่ปลดล็อก</button>`}
        </div>`;
      }).join('')}</div>
      <div class="theme-unequip-row">
        ${look.themeItem
          ? `<button class="btn btn-ghost btn-sm" data-action="theme-unequip">${uiIcon('close', 14)} ถอดไอเทมธีมออก</button><span>ใส่ได้ทีละ 1 ชิ้นนะ</span>`
          : `<span>${uiIcon('info', 14)} ยังไม่ได้สวมไอเทมธีม — ปลูกพืชสมมุติเพื่อปลดล็อกได้เลย</span>`}
      </div>
    </div>`;
  }

  return `${head}
    <div class="modal-body wardrobe-body">
      <div class="ward-layout">
        ${preview}
        <div class="ward-control">
          ${tabs}
          <div class="ward-panel">${panel}</div>
        </div>
      </div>
    </div>`;
}

/* ================================ help modal =============================== */

function helpStepDetail(key: GuideKey): string {
  switch (key) {
    case 'planted': return 'คลิกแปลงว่าง เลือกเมล็ดในกระเป๋า แล้วกด “ปลูกเลย!” ถ้ามีของวิเศษหรือไอเทมธีมจะเลือกใส่ร่วมตอนนี้ก็ได้';
    case 'watered': return 'ต้นไม้ต้องรดน้ำ 2 ครั้ง: ครั้งแรกหลังปลูก แล้วพอโตได้ครึ่งทางจะหิวน้ำอีกครั้ง ค่อยรดครั้งที่ 2 จากนั้นรอสุกได้เลย';
    case 'harvested': return 'คลิกต้นที่สุกหรือกด “เก็บทั้งหมด” จะได้ผลผลิต เมล็ดคืน (พืชสวน 35% / พืชผสม 25%) และลุ้นเมล็ดกลายพันธุ์ถ้าปลูกชิดกัน';
    case 'sold': return 'เปิดร้านรับซื้อ ขายผลผลิตเป็นเหรียญ เอาเหรียญไปสุ่มตู้หรือซื้อของจากพ่อค้าเร่ต่อได้เลย';
    case 'gacha': return 'สุ่มครั้งละ 50 เหรียญ หรือ 10 ครั้ง 450 เหรียญ (ประหยัด 50) ถ้าสุ่ม 10 ครั้งแล้วยังไม่ได้ “หายาก” ขึ้นไป ครั้งสุดท้ายจะการันตีให้';
    case 'collection': return 'เปิดสมุดสะสม ดูได้ครบ 24 ช่อง แบ่งเป็นพืชสวน 8 / พืชผสม 8 / พืชสมมุติ 8 พร้อมสูตรว่าได้มาอย่างไร';
  }
}

function modalHelpHtml(): string {
  const stepIcons: Record<GuideKey, string> = { planted: 'sprout', watered: 'drop', harvested: 'basket', sold: 'coin', gacha: 'capsule', collection: 'book' };
  const { done, total } = guideProgress(state);
  const steps = GUIDE_STEPS.map((s, i) => `<div class="help-step ${state.guide[s.key] ? 'is-done' : ''}">
    <span class="help-step-num">${state.guide[s.key] ? uiIcon('check', 14) : i + 1}</span>
    <div class="help-step-text"><b>${s.title}</b><span>${helpStepDetail(s.key)}</span></div>
    <span class="help-step-ic">${uiIcon(stepIcons[s.key], 22)}</span>
  </div>`).join('');

  return `${modalHeadHtml('ช่วยเหลือ & ข้อมูลเกม', 'help', 'เล่นยังไงให้สนุก', 'สรุปวิธีเล่น สูตรผสม และข้อมูลต้นแบบเฟส 1 แบบอ่านจบในหน้าเดียว', `<span class="head-chip">${uiIcon('star', 15)} ไกด์ ${done}/${total}</span>`)}
    <div class="modal-body help-body">
      <h3 class="help-h3">${uiIcon('sprout', 18)} เริ่มต้นใน 6 ขั้น</h3>
      <div class="help-step-list">${steps}</div>

      <h3 class="help-h3">${uiIcon('sparkle', 18)} ผสมพันธุ์พืชได้ 3 วิธี</h3>
      <div class="help-methods">
        <div class="help-method">
          <span class="hm-ic hm-mixer">${uiIcon('mixer', 28)}</span>
          <b>1. เครื่องผสมเมล็ด</b>
          <p>เอาเมล็ด 2 อย่างมาใส่เครื่อง ถูกสูตรปุ๊บได้เมล็ดพันธุ์ใหม่ปั๊บ! มี 3 สูตรให้ลอง (เช่น แครอท + เห็ดเรืองแสง)</p>
        </div>
        <div class="help-method">
          <span class="hm-ic hm-adj">${uiIcon('sparkle', 28)}</span>
          <b>2. ปลูกชิดกันแล้วลุ้น</b>
          <p>ปลูกเมล็ด 2 ชนิดไว้ติดกัน พอสุกทั้งคู่แล้วเก็บเกี่ยว มีโอกาส 15% ต่อคู่ที่จะได้เมล็ดกลายพันธุ์ (มี 2 สูตร)</p>
        </div>
        <div class="help-method">
          <span class="hm-ic hm-theme">${uiIcon('star', 28)}</span>
          <b>3. ของวิเศษ & ไอเทมธีม</b>
          <p>ตอนปลูกเลือกใส่ของประกอบได้: ของวิเศษได้พืชผสมสุดเท่ ส่วนไอเทมธีมได้ “พืชสมมุติ” ขำ ๆ และปลดล็อกไอเทมนั้นให้ตัวละครใส่นะ</p>
        </div>
      </div>

      <div class="help-card help-proto">
        <b>${uiIcon('info', 17)} เกี่ยวกับต้นแบบเฟส 1</b>
        <ul>
          <li>ยังไม่มีเงินจริง บัญชีผู้เล่น ตลาดซื้อขาย หรือตู้ชุดกาชา — ทุกอย่างใช้เหรียญในเกมล้วน ๆ</li>
          <li>เกมเซฟอัตโนมัติในเบราว์เซอร์เครื่องนี้ (localStorage) ปิดแล้วเปิดใหม่ต้นไม้ยังโตต่อ โดยคิดเวลา offline ได้สูงสุด 8 ชั่วโมง</li>
          <li>ภาพวาดทั้งหมดเป็น SVG ออริจินัลของเกมนี้ และเพลงคาเฟ่เบา ๆ สังเคราะห์สดด้วย Web Audio ไม่มีไฟล์ภาพหรือเสียงจากที่อื่น</li>
          <li>ธีมหลักตอนนี้คือสวนค่ายกลางคืน ส่วนธีมอวกาศจะค่อย ๆ ตามมาในระยะถัดไป</li>
          <li>ชื่อ “ต้นลูฟี่” เป็นชื่อเล่นช่วงต้นแบบ ถ้าเปิดเกมจริงจะใช้ชื่อออริจินัลว่า “หน่อหมวกฟาง”</li>
        </ul>
      </div>

      <div class="reset-box">
        <div class="reset-text">
          <b>อยากเริ่มใหม่ตั้งแต่ต้น?</b>
          <span>ล้างเซฟในเครื่องนี้ แล้วกลับไปเริ่มด้วยเหรียญ 150 กับเมล็ดชุดแรก</span>
        </div>
        <button class="btn ${ui.helpResetArmed ? 'btn-danger' : 'btn-ghost'} btn-md reset-btn" data-action="help-reset">
          ${ui.helpResetArmed ? `${uiIcon('trash', 16)} กดอีกครั้งเพื่อล้างเซฟจริง ๆ` : `${uiIcon('refresh', 16)} เริ่มเกมใหม่`}
        </button>
      </div>
    </div>`;
}

/* ================================= bag modal =============================== */

function modalBagHtml(): string {
  const seedEntries = CROPS.filter((c) => (state.seeds[c.id] ?? 0) > 0);
  const produceEntries = CROPS.filter((c) => (state.produce[c.id] ?? 0) > 0);
  const itemEntries = ITEMS.filter((it) => (state.items[it.id] ?? 0) > 0);
  const section = (title: string, icon: string, count: string, inner: string) =>
    `<section class="bag-section">
      <div class="bag-title"><b>${uiIcon(icon, 17)} ${title}</b><span>${count}</span></div>
      ${inner}
    </section>`;

  const seedsHtml = seedEntries.length
    ? `<div class="bag-grid">${seedEntries.map((c) => {
        const n = state.seeds[c.id] ?? 0;
        return `<div class="bag-item"><span class="bag-art cat-${c.category}">${cropIcon(c.id, 44)}</span><div class="bag-text"><b>${c.name}</b><span>${c.category === 'garden' ? 'พืชสวน' : 'พืชผสม'} · โต ${c.growSec} วิ</span></div><span class="bag-qty">×${n}</span></div>`;
      }).join('')}</div>`
    : `<p class="bag-empty">${uiIcon('info', 14)} ไม่มีเมล็ดในกระเป๋าเลย</p>`;

  const produceHtml = produceEntries.length
    ? `<div class="bag-grid">${produceEntries.map((c) => {
        const n = state.produce[c.id] ?? 0;
        return `<div class="bag-item"><span class="bag-art cat-${c.category}">${cropIcon(c.id, 44)}</span><div class="bag-text"><b>${c.name}</b><span>ขายได้ ${c.sell} เหรียญ/ชิ้น</span></div><span class="bag-qty">×${n}</span></div>`;
      }).join('')}</div>`
    : `<p class="bag-empty">${uiIcon('info', 14)} ยังไม่มีผลผลิต — เก็บเกี่ยวก่อนแล้วค่อยมาดูใหม่นะ</p>`;

  const itemsHtml = itemEntries.length
    ? `<div class="bag-grid">${itemEntries.map((it) => {
        const n = state.items[it.id] ?? 0;
        const unlocked = it.kind === 'theme' && state.outfit.unlockedThemes.includes(it.id);
        return `<div class="bag-item"><span class="bag-art cat-item">${itemIcon(it.id, 44)}</span><div class="bag-text"><b>${it.name}</b><span>${it.short}${unlocked ? ' · ใส่ตัวได้แล้ว' : ' · ใช้ตอนปลูก'}</span></div><span class="bag-qty">×${n}</span></div>`;
      }).join('')}</div>`
    : `<p class="bag-empty">${uiIcon('info', 14)} ยังไม่มีของวิเศษหรือไอเทมธีม — ลองสุ่มตู้หรือแวะร้านพ่อค้าเร่ดูสิ</p>`;

  return `${modalHeadHtml('กระเป๋าเดินทาง', 'bag', 'กระเป๋าของน้องต้นกล้า', 'ดูเมล็ด ผลผลิต และไอเทมประกอบที่มีอยู่ทั้งหมด · เมล็ดกับของจะถูกใช้ตอนปลูก', `<span class="head-chip">${uiIcon('bag', 15)} เมล็ด ${totalSeeds()} · ผลผลิต ${totalProduce(state).count}</span>`)}
    <div class="modal-body bag-body">
      ${section('เมล็ดพันธุ์', 'bag', `${seedEntries.reduce((s, c) => s + (state.seeds[c.id] ?? 0), 0)} เมล็ด`, seedsHtml)}
      ${section('ผลผลิตในตะกร้า', 'basket', `${totalProduce(state).count} ชิ้น · มูลค่า ${totalProduce(state).value} เหรียญ`, produceHtml)}
      ${section('ของวิเศษ & ไอเทมธีม', 'sparkle', `${itemEntries.reduce((s, it) => s + (state.items[it.id] ?? 0), 0)} ชิ้น`, itemsHtml)}
      <p class="merchant-note">${uiIcon('info', 14)} เมล็ดพืชสมมุติไม่ได้อยู่ในกระเป๋า เพราะได้จากการปลูกเมล็ดฐานพร้อมใส่ไอเทมธีมตอนปลูกแทน</p>
      <div class="bag-actions">
        <button class="btn btn-primary btn-md" data-action="open" data-modal="gacha">${uiIcon('capsule', 18)} ไปตู้แคปซูล</button>
        <button class="btn btn-ghost btn-md" data-action="close-modal">ปิดกระเป๋า</button>
      </div>
    </div>`;
}

/* ============================ discovery overlay ============================ */

function renderDiscoveryOverlay(): void {
  const root = $('#overlayRoot');
  if (!root) return;
  const cur = ui.discoveryQueue[0];
  if (!cur) {
    root.innerHTML = '';
    return;
  }
  const crop = CROP_MAP[cur.cropId];
  if (!crop) {
    ui.discoveryQueue.shift();
    renderDiscoveryOverlay();
    return;
  }
  const theme = cur.unlockedTheme ? ITEM_MAP[cur.unlockedTheme] : null;
  const remaining = ui.discoveryQueue.length - 1;
  root.innerHTML = `<div class="discovery-backdrop">
    <div class="discovery-card cat-${crop.category}" role="dialog" aria-modal="true" aria-label="ค้นพบ ${esc(crop.name)}">
      <div class="discovery-rays" aria-hidden="true"></div>
      <div class="discovery-inner">
        <div class="disc-eyebrow">${uiIcon('sparkle', 17)} ค้นพบพืชใหม่! ${uiIcon('sparkle', 17)}</div>
        <div class="disc-art-wrap">
          <div class="disc-art cat-${crop.category}">${cropIcon(crop.id, 170)}</div>
        </div>
        <h2>${crop.name}</h2>
        <div class="disc-rarity">${rarityChip(crop.rarity)}${starsHtml(crop.rarity, 17)}<span class="disc-cat">${CATEGORY_META[crop.category].name}</span></div>
        <p class="disc-flavor">“${crop.flavor}”</p>
        <div class="disc-recipe">${uiIcon('sparkle', 15)} <span>${recipeText(crop)}</span></div>
        ${theme ? `<div class="disc-unlock">
          <span class="disc-unlock-art">${itemIcon(theme.id, 56)}</span>
          <div><b>ปลดล็อกไอเทมธีม!</b><span>${theme.name} — ใส่ได้แล้วในห้องแต่งตัว</span></div>
          <span class="disc-unlock-check">${uiIcon('check', 18)}</span>
        </div>` : ''}
        ${crop.note ? `<p class="disc-note">${uiIcon('info', 14)} ${crop.note}</p>` : ''}
        <div class="disc-progress">${uiIcon('book', 15)} สมุดสะสม <b>${state.discovered.length}/24</b> ชนิดแล้ว</div>
        <button class="btn btn-primary btn-lg disc-btn" data-action="discovery-next">${remaining > 0 ? `ดูอันต่อไป (อีก ${remaining} ชนิด)` : 'เจ๋งเลย!'} ${uiIcon('arrowRight', 18)}</button>
      </div>
    </div>
  </div>`;
  requestAnimationFrame(() => root.querySelector<HTMLElement>('.disc-btn')?.focus({ preventScroll: true }));
}

/* ============================ gameplay actions ============================ */

function doWaterAll(): void {
  if (thirstyIndexes(state).length === 0) {
    audio.sfx('click');
    if (!state.plots.some((p) => p.cropId)) toast('ยังไม่มีต้นไม้ในแปลง เริ่มจากคลิกแปลงว่างแล้วปลูกก่อนนะ', { kind: 'info', icon: 'sprout' });
    else toast('ตอนนี้ต้นไม้กำลังโตชุ่มฉ่ำ ไม่มีต้นไหนหิวน้ำเลย', { kind: 'info', icon: 'drop' });
    return;
  }
  const count = waterAll(state, Date.now());
  if (count <= 0) return;
  saveState(state);
  audio.sfx('water');
  toast(`รดน้ำให้ ${count} ต้นแล้ว! ชุ่มฉ่ำกันถ้วนหน้า`, { kind: 'success', icon: 'drop', ms: 2200 });
  renderHud();
}

function afterHarvest(report: HarvestReport, origin?: DOMRect | null): void {
  const outcomes = report.outcomes;
  if (!outcomes.length) return;
  saveState(state);
  renderHud();
  const counts = new Map<string, number>();
  const muts = new Map<string, number>();
  let refunds = 0;
  for (const o of outcomes) {
    counts.set(o.cropName, (counts.get(o.cropName) ?? 0) + o.count);
    if (o.seedRefund) refunds += 1;
    for (const m of o.mutations) muts.set(m, (muts.get(m) ?? 0) + 1);
  }
  const names = [...counts.entries()].map(([n, c]) => `${n}×${c}`).join(', ');
  const prefix = outcomes.length > 1 ? `เก็บเกี่ยว ${outcomes.length} ชนิด: ` : '';
  audio.sfx('harvest');
  if (origin) {
    const cx = origin.left + origin.width / 2;
    const cy = origin.top + origin.height * 0.36;
    floatAt(cx, cy, `+${outcomes[0].count} ${outcomes[0].cropName}`, 'float-harvest');
    if (outcomes[0].seedRefund) floatAt(cx + 34, cy + 28, '+1 เมล็ด', 'float-seed');
  }
  toast(`${prefix}${names}${refunds ? ` · คืนเมล็ด +${refunds}` : ''}`, { kind: 'success', icon: 'basket', ms: 3300 });
  if (muts.size) {
    toast(`กลายพันธุ์สำเร็จ! ได้เมล็ด ${[...muts.entries()].map(([m, c]) => `${CROP_MAP[m]?.name ?? m}×${c}`).join(', ')}`, { kind: 'reward', icon: 'sparkle', ms: 4200 });
  }
  const hadQueue = ui.discoveryQueue.length > 0;
  for (const o of outcomes) {
    if (o.firstDiscovery) ui.discoveryQueue.push({ cropId: o.cropId, unlockedTheme: o.unlockedTheme });
  }
  if (ui.discoveryQueue.length) {
    renderDiscoveryOverlay();
    if (!hadQueue) {
      window.setTimeout(() => {
        if (ui.discoveryQueue.length) audio.sfx('discovery');
      }, 300);
    }
  }
}

function doHarvestAll(): void {
  const report = harvestAll(state, Date.now());
  if (!report.outcomes.length) {
    audio.sfx('click');
    if (!state.plots.some((p) => p.cropId)) toast('ยังไม่มีต้นไม้ให้เก็บ เริ่มจากปลูกก่อนเลย!', { kind: 'info', icon: 'sprout' });
    else toast('ยังไม่มีต้นไหนสุกเลย อีกนิดนึงนะ รดน้ำให้ครบ 2 ครั้งแล้วรอต่อได้เลย', { kind: 'info', icon: 'clock' });
    return;
  }
  afterHarvest(report);
}

function advanceDiscovery(): void {
  if (!ui.discoveryQueue.length) return;
  ui.discoveryQueue.shift();
  if (ui.discoveryQueue.length) {
    audio.sfx('discovery');
    renderDiscoveryOverlay();
  } else {
    renderDiscoveryOverlay();
    audio.sfx('success');
    renderHud();
  }
}

function handleGachaPull(mode: 1 | 10): void {
  if (ui.gacha.rolling) return;
  const cost = mode === 1 ? GACHA_COST : GACHA_TEN_COST;
  if (state.coins < cost) {
    audio.sfx('error');
    toast(`เหรียญไม่พอ ต้องใช้ ${cost} เหรียญ (มีอยู่ ${state.coins}) — ลองขายผลผลิตหรือทำตามไกด์ก่อนนะ`, { kind: 'error', ms: 3000 });
    return;
  }
  const res = pullGacha(state, mode, Math.random);
  if (!res.ok) {
    audio.sfx('error');
    toast(res.reason, { kind: 'error' });
    return;
  }
  saveState(state);
  ui.gacha.rolling = true;
  ui.gacha.results = null;
  ui.gacha.mode = mode;
  ui.gacha.cost = res.cost;
  clearGachaTimer();
  renderHud();
  renderModal();
  const captured = res.results;
  gachaRevealTimer = window.setTimeout(() => {
    gachaRevealTimer = null;
    if (ui.activeModal !== 'gacha' || !ui.gacha.rolling) return;
    ui.gacha.rolling = false;
    ui.gacha.results = captured;
    renderTopbar();
    renderModal();
    let best: Rarity = 0;
    for (const r of captured) if (r.tier > best) best = r.tier;
    const hasGuaranteed = captured.some((r) => r.guaranteed);
    if (best === 3) {
      audio.sfx('legend');
      confetti(48);
      toast('สุดยอด! ได้ของระดับตำนาน!', { kind: 'reward', icon: 'star', ms: 3400 });
    } else if (best >= 2) {
      audio.sfx('gacha');
      confetti(28);
    } else {
      audio.sfx('gacha');
      if (hasGuaranteed) confetti(20);
    }
  }, mode === 10 ? 1150 : 850);
}

function doSell(cropId: string | null, sellAllOfOne: boolean): void {
  let soldCount = 0;
  let total = 0;
  if (cropId === null) {
    for (const c of CROPS) {
      const have = state.produce[c.id] ?? 0;
      if (have <= 0) continue;
      const res = sellProduce(state, c.id, have);
      if (res.ok) {
        soldCount += res.sold;
        total += res.total;
      }
    }
    if (soldCount <= 0) {
      audio.sfx('error');
      toast('ยังไม่มีผลผลิตให้ขายเลย ปลูกแล้วรอเก็บเกี่ยวก่อนนะ', { kind: 'error' });
      return;
    }
  } else {
    const have = state.produce[cropId] ?? 0;
    const res = sellProduce(state, cropId, sellAllOfOne ? have : 1);
    if (!res.ok) {
      audio.sfx('error');
      toast(res.reason, { kind: 'error' });
      return;
    }
    soldCount = res.sold;
    total = res.total;
  }
  saveState(state);
  audio.sfx('coin');
  renderHud();
  if (ui.activeModal) renderModal();
  coinFloat(total);
  const cropName = cropId ? CROP_MAP[cropId]?.name ?? '' : '';
  const label = cropId ? `ขาย${cropName} ${soldCount} ชิ้น` : `ขายผลผลิต ${soldCount} ชิ้น`;
  toast(`${label} ได้ +${total} เหรียญ!`, { kind: 'success', icon: 'coin', ms: 2300 });
}

function handleOpenModal(name: string): void {
  const allowed: ModalName[] = ['plant', 'gacha', 'machine', 'merchant', 'sell', 'collection', 'wardrobe', 'help', 'bag'];
  if ((allowed as string[]).includes(name)) openModal(name as ModalName);
}

function handleAction(action: string, el: HTMLElement): void {
  switch (action) {
    case 'open':
      handleOpenModal(el.dataset.modal ?? '');
      return;
    case 'close-modal':
      closeModal();
      return;
    case 'toggle-music': {
      state.musicOn = !state.musicOn;
      audio.setMusic(state.musicOn);
      saveState(state);
      audio.sfx('click');
      renderTopbar();
      renderMusicCard();
      toast(state.musicOn ? 'เปิดเพลงค่ายกลางคืนแล้ว ♪' : 'ปิดเสียงแล้ว', { kind: 'info', icon: state.musicOn ? 'soundOn' : 'soundOff', ms: 1600 });
      return;
    }
    case 'guide-hide':
      state.guide.hidden = true;
      saveState(state);
      audio.sfx('click');
      renderGuide();
      toast('ซ่อนไกด์ไว้แล้ว กด “แสดงไกด์” ในการ์ดซ้ายมือได้ตลอดนะ', { kind: 'info', ms: 2200 });
      return;
    case 'guide-show':
      state.guide.hidden = false;
      saveState(state);
      audio.sfx('click');
      renderGuide();
      return;
    case 'guide-step': {
      const key = el.dataset.step as GuideKey;
      if (key === 'planted') {
        const empty = state.plots.findIndex((p) => !p.cropId);
        if (empty < 0) {
          audio.sfx('error');
          toast('แปลงเต็มทั้ง 8 ช่องแล้ว! เก็บเกี่ยวหรือรอต้นเดิมก่อนนะ', { kind: 'info', icon: 'sprout' });
          return;
        }
        if (!plantableSeeds().length) {
          audio.sfx('click');
          toast('ไม่มีเมล็ดในกระเป๋าแล้ว ไปสุ่มตู้แคปซูลหรือแวะร้านพ่อค้าเร่ก่อนนะ', { kind: 'info', icon: 'capsule' });
          openModal('gacha');
          return;
        }
        openModal('plant', empty);
      } else if (key === 'watered') doWaterAll();
      else if (key === 'harvested') doHarvestAll();
      else if (key === 'sold') openModal('sell');
      else if (key === 'gacha') openModal('gacha');
      else if (key === 'collection') openModal('collection');
      return;
    }
    case 'plot': {
      const index = Number(el.dataset.index);
      const p = state.plots[index];
      if (!p) return;
      const now = Date.now();
      const rect = el.getBoundingClientRect();
      if (!p.cropId) {
        openModal('plant', index);
        return;
      }
      if (isRipe(p)) {
        const report = harvestPlot(state, index, now);
        if (report.outcomes.length) afterHarvest(report, rect);
        return;
      }
      if (isThirsty(p)) {
        const res = waterPlot(state, index, now);
        if (!res.ok) {
          audio.sfx('error');
          toast(res.reason, { kind: 'error' });
          return;
        }
        saveState(state);
        audio.sfx('water');
        const cropName = CROP_MAP[res.cropId]?.name ?? 'ต้นไม้';
        toast(`${cropName} ได้ดื่มน้ำแล้ว! (${res.waterCount}/2)`, { kind: 'success', icon: 'drop', ms: 1800 });
        floatAt(rect.left + rect.width / 2, rect.top + 54, '+ น้ำ', 'float-water');
        renderHud();
        return;
      }
      audio.sfx('click');
      const c = CROP_MAP[p.cropId];
      toast(`${c?.name ?? 'ต้นไม้'} กำลังโต (${Math.round(progressOf(p) * 100)}%) — เหลืออีก ${timeLeftSec(p)} วิ`, { kind: 'info', icon: 'clock', ms: 1700 });
      return;
    }
    case 'water-all':
      doWaterAll();
      return;
    case 'harvest-all':
      doHarvestAll();
      return;
    case 'discovery-next':
      advanceDiscovery();
      return;
    case 'plant-pick-seed':
      ui.plant.seedId = el.dataset.seed ?? null;
      ui.plant.itemId = null;
      audio.sfx('click');
      renderModal();
      return;
    case 'plant-pick-item': {
      const item = el.dataset.item ?? null;
      ui.plant.itemId = ui.plant.itemId === item ? null : item;
      audio.sfx('click');
      renderModal();
      return;
    }
    case 'plant-confirm': {
      const { plotIndex, seedId, itemId } = ui.plant;
      if (!seedId) {
        audio.sfx('error');
        toast('เลือกเมล็ดที่จะปลูกก่อนนะ', { kind: 'error' });
        return;
      }
      const res = plantSeed(state, plotIndex, seedId, itemId, Date.now());
      if (!res.ok) {
        audio.sfx('error');
        toast(res.reason, { kind: 'error' });
        renderModal();
        return;
      }
      const finalCrop = CROP_MAP[res.finalId];
      saveState(state);
      ui.activeModal = null;
      ui.helpResetArmed = false;
      $('#modalRoot').innerHTML = '';
      audio.sfx('plant');
      renderHud();
      const plotEl = document.querySelector<HTMLElement>(`.plot[data-index="${plotIndex}"]`);
      if (plotEl) {
        const r = plotEl.getBoundingClientRect();
        floatAt(r.left + r.width / 2, r.top + 56, `${finalCrop.name} ลงดินแล้ว!`, 'float-plant');
      }
      toast(`ปลูกลงแปลงที่ ${plotIndex + 1} แล้ว! ${res.usedItem ? `ใช้ ${ITEM_MAP[res.usedItem]?.name} → จะได้ ${finalCrop.name}` : 'อย่าลืมคลิกต้นไม้เพื่อรดน้ำครั้งแรกด้วยนะ'}`, { kind: 'success', icon: 'sprout', ms: 2600 });
      return;
    }
    case 'gacha-pull': {
      const mode = el.dataset.mode === '10' ? 10 : 1;
      handleGachaPull(mode);
      return;
    }
    case 'machine-slot': {
      const slot = el.dataset.slot === 'b' ? 'b' : 'a';
      ui.machine.active = slot;
      audio.sfx('click');
      renderModal();
      return;
    }
    case 'machine-pick-seed': {
      const seedId = el.dataset.seed ?? '';
      const c = CROP_MAP[seedId];
      if (!c || c.category === 'mascot') return;
      if ((state.seeds[seedId] ?? 0) < 1) {
        audio.sfx('error');
        toast('เมล็ดนี้หมดแล้ว รอเก็บเกี่ยวหรือไปสุ่มเพิ่มนะ', { kind: 'error' });
        renderModal();
        return;
      }
      const m = ui.machine;
      m.result = null;
      if (m.active === 'a') {
        m.a = seedId;
        if (!m.b) m.active = 'b';
      } else {
        m.b = seedId;
        if (!m.a) m.active = 'a';
      }
      audio.sfx('click');
      renderModal();
      return;
    }
    case 'machine-reset':
      ui.machine.a = null;
      ui.machine.b = null;
      ui.machine.active = 'a';
      ui.machine.result = null;
      audio.sfx('click');
      renderModal();
      return;
    case 'machine-combine': {
      const m = ui.machine;
      const res = machineCombine(state, m.a, m.b);
      if (!res.ok) {
        audio.sfx('error');
        toast(res.reason, { kind: 'error', ms: 2400 });
        return;
      }
      const rc = CROP_MAP[res.resultId];
      m.a = null;
      m.b = null;
      m.active = 'a';
      m.result = res.resultId;
      saveState(state);
      audio.sfx('craft');
      confetti(16);
      renderHud();
      renderModal();
      toast(`ผสมสำเร็จ! ได้เมล็ด${rc.name} ×1 ใส่กระเป๋าแล้ว`, { kind: 'reward', icon: 'sparkle', ms: 3000 });
      return;
    }
    case 'merchant-buy': {
      const slot = Number(el.dataset.slot);
      const now = Date.now();
      const cycle = merchantCycle(now);
      if (cycle !== ui.merchantCycle) {
        ui.merchantCycle = cycle;
        audio.sfx('error');
        toast('พ่อค้าเปลี่ยนของรอบใหม่แล้ว! ลองเลือกของรอบใหม่อีกครั้งนะ', { kind: 'info', icon: 'refresh' });
        renderHud();
        renderModal();
        return;
      }
      const res = buyMerchantOffer(state, cycle, slot, now);
      if (!res.ok) {
        audio.sfx('error');
        toast(res.reason, { kind: 'error' });
        if (res.reason.includes('รอบใหม่')) {
          renderHud();
          renderModal();
        }
        return;
      }
      const o = res.offer;
      const name = o.kind === 'seed' ? `เมล็ด${CROP_MAP[o.id]?.name ?? o.id}` : ITEM_MAP[o.id]?.name ?? o.id;
      saveState(state);
      renderHud();
      renderModal();
      audio.sfx('buy');
      coinFloat(-o.price);
      toast(`ซื้อ${name} ×${o.qty} สำเร็จ! ของอยู่ในกระเป๋าแล้ว`, { kind: 'success', icon: 'cart', ms: 2400 });
      return;
    }
    case 'sell-one':
      doSell(el.dataset.crop ?? null, false);
      return;
    case 'sell-all-one':
      doSell(el.dataset.crop ?? null, true);
      return;
    case 'sell-all':
      doSell(null, true);
      return;
    case 'collection-tab': {
      const tab = el.dataset.tab as CollTab;
      if (tab !== 'all' && tab !== 'garden' && tab !== 'hybrid' && tab !== 'mascot') return;
      ui.collection.tab = tab;
      const pool = tab === 'all' ? CROPS : CROPS_BY_CATEGORY[tab];
      const current = CROP_MAP[ui.collection.selectedId];
      if (!current || (tab !== 'all' && current.category !== tab)) {
        const firstFound = pool.find((c) => state.discovered.includes(c.id));
        ui.collection.selectedId = (firstFound ?? pool[0]).id;
      }
      audio.sfx('click');
      renderModal();
      return;
    }
    case 'collection-select': {
      const id = el.dataset.crop ?? '';
      if (!CROP_MAP[id]) return;
      ui.collection.selectedId = id;
      audio.sfx('click');
      renderModal();
      return;
    }
    case 'wardrobe-tab': {
      const tab = el.dataset.tab;
      if (tab !== 'outfits' && tab !== 'look' && tab !== 'themes') return;
      ui.wardrobe.tab = tab;
      audio.sfx('click');
      renderModal();
      return;
    }
    case 'outfit-equip': {
      const id = el.dataset.outfit ?? '';
      const res = equipOutfit(state, id);
      if (!res.ok) {
        audio.sfx('error');
        toast(res.reason, { kind: 'error' });
        return;
      }
      saveState(state);
      audio.sfx('success');
      toast(`เปลี่ยนเป็น ${OUTFIT_MAP[id]?.name ?? 'ชุดใหม่'} แล้ว!`, { kind: 'success', icon: 'hanger', ms: 1800 });
      renderHud();
      renderModal();
      return;
    }
    case 'outfit-buy': {
      const id = el.dataset.outfit ?? '';
      const def = OUTFIT_MAP[id];
      const res = buyOutfit(state, id);
      if (!res.ok) {
        audio.sfx('error');
        toast(res.reason, { kind: 'error' });
        return;
      }
      saveState(state);
      renderHud();
      renderModal();
      audio.sfx('buy');
      coinFloat(-(def?.price ?? 0));
      toast(`ซื้อและสวม ${def?.name ?? 'ชุดใหม่'} เรียบร้อย! หล่อเลย`, { kind: 'success', icon: 'hanger', ms: 2400 });
      return;
    }
    case 'look-set': {
      const field = el.dataset.field;
      const value = Number(el.dataset.value);
      if ((field !== 'skin' && field !== 'hair' && field !== 'hairstyle' && field !== 'shirt') || !Number.isFinite(value)) return;
      setLook(state, field, value);
      saveState(state);
      audio.sfx('click');
      renderCharacter();
      renderModal();
      return;
    }
    case 'theme-equip': {
      const id = el.dataset.item ?? '';
      const res = equipTheme(state, id);
      if (!res.ok) {
        audio.sfx('error');
        toast(res.reason, { kind: 'error' });
        return;
      }
      saveState(state);
      audio.sfx('success');
      toast(`สวม ${ITEM_MAP[id]?.name ?? 'ไอเทมธีม'} แล้ว! เท่ไม่ไหว`, { kind: 'success', icon: 'hanger', ms: 2000 });
      renderHud();
      renderModal();
      return;
    }
    case 'theme-unequip': {
      equipTheme(state, null);
      saveState(state);
      audio.sfx('click');
      renderHud();
      renderModal();
      return;
    }
    case 'help-reset': {
      if (!ui.helpResetArmed) {
        ui.helpResetArmed = true;
        audio.sfx('click');
        renderModal();
        return;
      }
      clearGachaTimer();
      state = createInitialState(Date.now());
      ui.activeModal = null;
      ui.plant = { plotIndex: 0, seedId: null, itemId: null };
      ui.gacha = { results: null, cost: 0, rolling: false, mode: 1 };
      ui.machine = { a: null, b: null, active: 'a', result: null };
      ui.collection = { tab: 'all', selectedId: 'carrot' };
      ui.wardrobe = { tab: 'outfits' };
      ui.helpResetArmed = false;
      ui.discoveryQueue = [];
      ui.merchantCycle = merchantCycle();
      tickSaveCounter = 0;
      lastCycle = ui.merchantCycle;
      saveState(state);
      audio.musicOn = state.musicOn;
      audio.setMusic(state.musicOn);
      $('#modalRoot').innerHTML = '';
      $('#overlayRoot').innerHTML = '';
      audio.sfx('open');
      renderHud();
      toast('เริ่มเกมใหม่เรียบร้อย! ขอให้สนุกกับสวนรอบใหม่นะ', { kind: 'success', icon: 'sprout', ms: 3200 });
      return;
    }
    default:
      return;
  }
}

/* =============================== DOM events =============================== */

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement | null;
  if (!target) return;
  const backdrop = target.closest<HTMLElement>('.modal-backdrop');
  if (backdrop && target === backdrop) {
    audio.unlock();
    closeModal();
    return;
  }
  const el = target.closest<HTMLElement>('[data-action]');
  if (!el) return;
  if (el instanceof HTMLButtonElement && el.disabled) return;
  audio.unlock();
  handleAction(el.dataset.action ?? '', el);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (ui.discoveryQueue.length) {
    e.preventDefault();
    advanceDiscovery();
    return;
  }
  if (ui.activeModal) {
    e.preventDefault();
    closeModal();
  }
});

window.addEventListener('beforeunload', () => {
  saveState(state);
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveState(state);
});

/* ================================== loop ================================== */

let lastCycle = merchantCycle();

function liveTick(): void {
  const now = Date.now();
  const before = state.plots.map((p) => ({
    sig: p.cropId ? `${p.cropId}|${stageOf(p)}|${isRipe(p) ? 1 : 0}|${isThirsty(p) ? 1 : 0}` : 'empty',
    ripe: isRipe(p),
  }));
  const { thirst } = tick(state, now);
  let structural = false;
  const newlyRipe: number[] = [];
  state.plots.forEach((p, i) => {
    if (!p.cropId) return;
    const sig = `${p.cropId}|${stageOf(p)}|${isRipe(p) ? 1 : 0}|${isThirsty(p) ? 1 : 0}`;
    if (sig !== before[i].sig) structural = true;
    if (!before[i].ripe && isRipe(p)) newlyRipe.push(i);
  });
  if (structural) {
    renderField();
  } else {
    state.plots.forEach((p, i) => {
      if (!p.cropId) return;
      const fill = document.querySelector<HTMLElement>(`[data-progress="${i}"]`);
      if (fill) fill.style.width = `${Math.round(progressOf(p) * 100)}%`;
      const timeEl = document.querySelector<HTMLElement>(`[data-time="${i}"]`);
      if (timeEl) timeEl.textContent = `${timeLeftSec(p)} วิ`;
    });
  }

  if (thirst.length) {
    if (thirst.length === 1) {
      const c = state.plots[thirst[0]].cropId ? CROP_MAP[state.plots[thirst[0]].cropId!] : null;
      toast(`ต้น${c?.name ?? 'ไม้'}หิวน้ำแล้ว! คลิกที่ต้นไม้เพื่อรดน้ำได้เลย`, { kind: 'info', icon: 'drop', ms: 2400 });
    } else {
      toast(`มี ${thirst.length} ต้นหิวน้ำแล้ว! กด “รดน้ำทั้งหมด” ได้เลย`, { kind: 'info', icon: 'drop', ms: 2500 });
    }
  }
  if (newlyRipe.length) {
    audio.sfx('harvest');
    if (newlyRipe.length === 1) {
      const c = state.plots[newlyRipe[0]].cropId ? CROP_MAP[state.plots[newlyRipe[0]].cropId!] : null;
      toast(`ต้น${c?.name ?? 'ไม้'}สุกแล้ว! คลิกที่ต้นไม้หรือกด “เก็บทั้งหมด” ได้เลย`, { kind: 'reward', icon: 'basket', ms: 2800 });
    } else {
      toast(`${newlyRipe.length} ต้นสุกแล้ว! พร้อมเก็บเกี่ยวกันเลย`, { kind: 'reward', icon: 'basket', ms: 2800 });
    }
  }

  // merchant rotation + countdown
  const cycle = merchantCycle(now);
  if (cycle !== lastCycle) {
    lastCycle = cycle;
    ui.merchantCycle = cycle;
    renderMenu();
    if (ui.activeModal === 'merchant') renderModal();
    toast('พ่อค้าเร่เปลี่ยนของรอบใหม่แล้ว! แวะไปดูได้เลย', { kind: 'info', icon: 'cart', ms: 3000 });
  } else {
    const timer = fmtCountdown(msToNextRotation(now));
    const mt = $('#menuMerchantTimer');
    if (mt) mt.textContent = timer;
    if (ui.activeModal === 'merchant') {
      const a = $('#merchantCountdown');
      const b = $('#merchantCountdownInline');
      if (a) a.textContent = timer;
      if (b) b.textContent = timer;
    }
  }

  tickSaveCounter += 1;
  if (tickSaveCounter >= 20) {
    tickSaveCounter = 0;
    saveState(state);
  }
}

/* ================================== boot ================================== */

renderHud();
lastCycle = merchantCycle();
window.setInterval(liveTick, 250);

if (!state.guide.planted && state.stats.planted === 0) {
  window.setTimeout(() => {
    if (!ui.activeModal && !ui.discoveryQueue.length) {
      toast('ยินดีต้อนรับสู่ Grow Everything! เริ่มจากคลิกแปลงที่ 1 แล้วเลือกเมล็ดลงดินได้เลย', { kind: 'info', icon: 'sprout', ms: 4200 });
    }
  }, 450);
}
