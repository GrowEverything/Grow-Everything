/* Grow Everything — game data (crops, recipes, items, gacha, shop, outfits) */

export type Rarity = 0 | 1 | 2 | 3;
export type Category = 'garden' | 'hybrid' | 'mascot';
export type Method = 'garden' | 'machine' | 'adjacent' | 'charm' | 'theme';

export interface RarityMeta {
  name: string;
  stars: number;
  color: string;
  bg: string;
  edge: string;
}

export const RARITY: RarityMeta[] = [
  { name: 'ธรรมดา', stars: 1, color: '#2f8f6b', bg: '#e2f6ec', edge: '#8fd6b4' },
  { name: 'หายากขึ้น', stars: 2, color: '#2277c4', bg: '#e2f2ff', edge: '#7cc6f5' },
  { name: 'หายาก', stars: 3, color: '#7448d6', bg: '#efe6ff', edge: '#b899ff' },
  { name: 'ตำนาน', stars: 4, color: '#a8650a', bg: '#fff0cf', edge: '#ffc24d' },
];

export const CATEGORY_META: Record<Category, { name: string; plural: string; hint: string }> = {
  garden: { name: 'พืชสวน', plural: 'พืชสวน', hint: 'เมล็ดฐานจากตู้แคปซูลหรือพ่อค้าเร่' },
  hybrid: { name: 'พืชผสม', plural: 'พืชผสม', hint: 'ผสมในเครื่อง ปลูกชิดกัน หรือใส่ของวิเศษ' },
  mascot: { name: 'พืชสมมุติ', plural: 'พืชสมมุติ', hint: 'ใส่ไอเทมธีมตอนปลูก แล้วจะได้ตัวละครพืชขำ ๆ' },
};

export const METHOD_LABEL: Record<Method, string> = {
  garden: 'เมล็ดฐาน',
  machine: 'เครื่องผสมเมล็ด',
  adjacent: 'ปลูกชิดกันแล้วกลายพันธุ์',
  charm: 'ใส่ของวิเศษตอนปลูก',
  theme: 'ใส่ไอเทมธีมตอนปลูก',
};

export interface CropRecipe {
  method: Exclude<Method, 'garden'>;
  a: string; // base seed crop id
  b: string; // crop id (machine / adjacent) or item id (charm / theme)
}

export interface CropDef {
  id: string;
  name: string;
  category: Category;
  rarity: Rarity;
  growSec: number;
  sell: number;
  yield: number;
  seedBack: number; // chance to get 1 seed back when harvested
  flavor: string;
  note?: string;
  recipe?: CropRecipe;
}

export const CROPS: CropDef[] = [
  /* ------------------------------- พืชสวน 8 ------------------------------- */
  {
    id: 'carrot', name: 'แครอท', category: 'garden', rarity: 0, growSec: 16, sell: 14, yield: 2, seedBack: 0.35,
    flavor: 'หวานกรอบแบบไม่ต้องใส่เสียงเอฟเฟกต์',
  },
  {
    id: 'tomato', name: 'มะเขือเทศ', category: 'garden', rarity: 0, growSec: 24, sell: 22, yield: 2, seedBack: 0.35,
    flavor: 'ฉ่ำน้ำจนต้องเช็ดปากก่อนคุย',
  },
  {
    id: 'mushroom', name: 'เห็ดเรืองแสง', category: 'garden', rarity: 0, growSec: 32, sell: 32, yield: 2, seedBack: 0.35,
    flavor: 'เรืองแสงเบา ๆ พอให้อ่านหนังสือตอนดึกได้',
  },
  {
    id: 'strawberry', name: 'สตรอว์เบอร์รี', category: 'garden', rarity: 1, growSec: 40, sell: 36, yield: 2, seedBack: 0.35,
    flavor: 'หวานอมเปรี้ยว กินแล้วอยากกระโดดสองที',
  },
  {
    id: 'sunflower', name: 'ทานตะวัน', category: 'garden', rarity: 1, growSec: 50, sell: 46, yield: 2, seedBack: 0.35,
    flavor: 'หันตามแสงจันทร์แทนที่จะหันตามตะวัน',
  },
  {
    id: 'pumpkin', name: 'ฟักทอง', category: 'garden', rarity: 1, growSec: 62, sell: 60, yield: 2, seedBack: 0.35,
    flavor: 'กลมโต พร้อมกลายเป็นซุปหรือรถม้าก็ได้',
  },
  {
    id: 'rubber', name: 'ต้นยางยืดหยุ่น', category: 'garden', rarity: 2, growSec: 76, sell: 78, yield: 2, seedBack: 0.35,
    flavor: 'ยืดหยุ่นดีจนสงสัยว่าเป็นต้นไม้หรือลูกโป่ง',
  },
  {
    id: 'crystal', name: 'ต้นคริสตัล', category: 'garden', rarity: 2, growSec: 90, sell: 92, yield: 2, seedBack: 0.35,
    flavor: 'ผลึกใสกะพริบวิบวับ ชาวสวนชอบเอาไปตั้งโชว์',
  },

  /* ------------------------------- พืชผสม 8 ------------------------------- */
  {
    id: 'glowcarrot', name: 'แครอทเรืองแสง', category: 'hybrid', rarity: 2, growSec: 58, sell: 140, yield: 1, seedBack: 0.25,
    flavor: 'แครอทเรืองแสงนวล ปอกแล้วสว่างจนไม่ต้องเปิดไฟ',
    recipe: { method: 'machine', a: 'carrot', b: 'mushroom' },
  },
  {
    id: 'suntomato', name: 'มะเขือตะวัน', category: 'hybrid', rarity: 2, growSec: 68, sell: 170, yield: 1, seedBack: 0.25,
    flavor: 'มะเขือเทศสีทองกลิ่นดอกไม้ รสหวานซ่อนเปรี้ยว',
    recipe: { method: 'machine', a: 'tomato', b: 'sunflower' },
  },
  {
    id: 'rubypumpkin', name: 'ฟักทองทับทิม', category: 'hybrid', rarity: 3, growSec: 82, sell: 240, yield: 1, seedBack: 0.25,
    flavor: 'ผิวเป็นทับทิมแวววาว กรุบกรอบแม้จะเอาไปตุ๋นก็ตาม',
    recipe: { method: 'machine', a: 'pumpkin', b: 'strawberry' },
  },
  {
    id: 'sunstrawberry', name: 'สตรอว์สุริยัน', category: 'hybrid', rarity: 2, growSec: 60, sell: 160, yield: 1, seedBack: 0.25,
    flavor: 'สตรอว์เบอร์รีกลีบสุริยัน หวานแสบตาเวลาโดนแสง',
    recipe: { method: 'adjacent', a: 'strawberry', b: 'sunflower' },
  },
  {
    id: 'crystalmushroom', name: 'เห็ดคริสตัล', category: 'hybrid', rarity: 3, growSec: 84, sell: 250, yield: 1, seedBack: 0.25,
    flavor: 'เห็ดหัวผลึกเล่นแสง เอาไปผัดแล้วมีเสียงกรุ๊งกริ๊ง',
    recipe: { method: 'adjacent', a: 'mushroom', b: 'crystal' },
  },
  {
    id: 'cosmicpumpkin', name: 'ฟักทองจักรวาล', category: 'hybrid', rarity: 3, growSec: 78, sell: 260, yield: 1, seedBack: 0.25,
    flavor: 'ฟักทองที่มีวงแหวนดาวล้อมรอบ หนักกว่าที่เห็นเยอะ',
    recipe: { method: 'charm', a: 'pumpkin', b: 'stardust' },
  },
  {
    id: 'mooncrystal', name: 'คริสตัลจันทรา', category: 'hybrid', rarity: 3, growSec: 92, sell: 320, yield: 1, seedBack: 0.25,
    flavor: 'คริสตัลที่ดูดแสงจันทร์ไว้เต็มลูก เปล่งประกายตอนดึก',
    recipe: { method: 'charm', a: 'crystal', b: 'moonlight' },
  },
  {
    id: 'spacecarrot', name: 'แครอทอวกาศ', category: 'hybrid', rarity: 3, growSec: 66, sell: 210, yield: 1, seedBack: 0.25,
    flavor: 'แครอทสีจักรวาล ใครกินแล้วอิ่มเหมือนได้เดินทางไกล',
    recipe: { method: 'charm', a: 'carrot', b: 'meteor' },
  },

  /* ------------------------------ พืชสมมุติ 8 ------------------------------ */
  {
    id: 'luffy', name: 'ต้นลูฟี่', category: 'mascot', rarity: 3, growSec: 105, sell: 520, yield: 1, seedBack: 0,
    flavor: 'ยืดได้ไม่จำกัด แต่ไม่ยอมห่างหมวกฟาง',
    note: 'ชื่อเล่นช่วงต้นแบบ — ถ้าเปิดเกมจริงจะใช้ชื่อออริจินัลว่า “หน่อหมวกฟาง”',
    recipe: { method: 'theme', a: 'rubber', b: 'strawhat' },
  },
  {
    id: 'spacepumpkin', name: 'ฟักทองนักบินอวกาศ', category: 'mascot', rarity: 3, growSec: 88, sell: 300, yield: 1, seedBack: 0,
    flavor: 'ก้าวเล็ก ๆ ของฟักทอง ก้าวใหญ่ ๆ ของสวน',
    recipe: { method: 'theme', a: 'pumpkin', b: 'spacehelmet' },
  },
  {
    id: 'swordtomato', name: 'มะเขือนักดาบ', category: 'mascot', rarity: 2, growSec: 80, sell: 240, yield: 1, seedBack: 0,
    flavor: 'ไม่ยอมให้ใครมาเก็บก่อนสุก',
    recipe: { method: 'theme', a: 'tomato', b: 'bamboosword' },
  },
  {
    id: 'chefmushroom', name: 'เห็ดเชฟกระทะร้อน', category: 'mascot', rarity: 2, growSec: 74, sell: 220, yield: 1, seedBack: 0,
    flavor: 'ตำรับลับ: เห็ดผัดแสงจันทร์',
    recipe: { method: 'theme', a: 'mushroom', b: 'chefhat' },
  },
  {
    id: 'angelstrawberry', name: 'สตรอว์เทพธิดา', category: 'mascot', rarity: 2, growSec: 82, sell: 250, yield: 1, seedBack: 0,
    flavor: 'หวานจนมีปีกบินไปหาเอง',
    recipe: { method: 'theme', a: 'strawberry', b: 'angelswings' },
  },
  {
    id: 'witchcarrot', name: 'แครอทแม่มด', category: 'mascot', rarity: 2, growSec: 70, sell: 200, yield: 1, seedBack: 0,
    flavor: 'ร่ายเวทเรียกความอร่อย',
    recipe: { method: 'theme', a: 'carrot', b: 'witchhat' },
  },
  {
    id: 'catcrystal', name: 'คริสตัลหูแมว', category: 'mascot', rarity: 3, growSec: 108, sell: 500, yield: 1, seedBack: 0,
    flavor: 'ติ๊ก ๆ แต่อย่าลองตบ',
    recipe: { method: 'theme', a: 'crystal', b: 'catmask' },
  },
  {
    id: 'heroflower', name: 'ทานตะวันฮีโร่', category: 'mascot', rarity: 3, growSec: 94, sell: 360, yield: 1, seedBack: 0,
    flavor: 'มีประโยชน์ทุกมื้อ แต่วันนี้ขอเป็นฮีโร่',
    recipe: { method: 'theme', a: 'sunflower', b: 'redscarf' },
  },
];

export const CROP_MAP: Record<string, CropDef> = Object.fromEntries(CROPS.map((c) => [c.id, c]));
export const CROPS_BY_CATEGORY: Record<Category, CropDef[]> = {
  garden: CROPS.filter((c) => c.category === 'garden'),
  hybrid: CROPS.filter((c) => c.category === 'hybrid'),
  mascot: CROPS.filter((c) => c.category === 'mascot'),
};
export const BASE_CROPS: CropDef[] = CROPS_BY_CATEGORY.garden;
export const GARDEN_IDS = BASE_CROPS.map((c) => c.id);

/* --------------------------------- Items --------------------------------- */

export interface ItemDef {
  id: string;
  name: string;
  kind: 'charm' | 'theme';
  rarity: Rarity;
  desc: string;
  short: string;
}

export const ITEMS: ItemDef[] = [
  /* ของวิเศษ */
  {
    id: 'meteor', name: 'เศษอุกกาบาต', kind: 'charm', rarity: 2, short: 'ของวิเศษ',
    desc: 'หินจากฟากฟ้าที่ยังอุ่น ๆ เอาไปใส่ตอนปลูกกับ “แครอท” แล้วจะได้แครอทอวกาศ',
  },
  {
    id: 'stardust', name: 'ฝุ่นดาว', kind: 'charm', rarity: 2, short: 'ของวิเศษ',
    desc: 'ผงวิบวับจากทางช้างเผือก เอาไปใส่ตอนปลูกกับ “ฟักทอง” แล้วจะได้ฟักทองจักรวาล',
  },
  {
    id: 'moonlight', name: 'ประกายจันทร์', kind: 'charm', rarity: 2, short: 'ของวิเศษ',
    desc: 'เศษแสงจันทร์เย็น ๆ เอาไปใส่ตอนปลูกกับ “ต้นคริสตัล” แล้วจะได้คริสตัลจันทรา',
  },
  /* ไอเทมธีม */
  {
    id: 'witchhat', name: 'หมวกแม่มด', kind: 'theme', rarity: 2, short: 'ไอเทมธีม',
    desc: 'หมวกยอดแหลมสำหรับแม่มดมือใหม่ ใส่คู่กับ “แครอท” แล้วจะได้แครอทแม่มด',
  },
  {
    id: 'chefhat', name: 'หมวกเชฟ', kind: 'theme', rarity: 2, short: 'ไอเทมธีม',
    desc: 'หมวกฟูฟ่องของเชฟผู้จริงจัง ใส่คู่กับ “เห็ดเรืองแสง” แล้วจะได้เห็ดเชฟกระทะร้อน',
  },
  {
    id: 'angelswings', name: 'ปีกนางฟ้า', kind: 'theme', rarity: 2, short: 'ไอเทมธีม',
    desc: 'ปีกขนนุ่มสีขาวบริสุทธิ์ ใส่คู่กับ “สตรอว์เบอร์รี” แล้วจะได้สตรอว์เทพธิดา',
  },
  {
    id: 'bamboosword', name: 'ดาบไม้ไผ่', kind: 'theme', rarity: 2, short: 'ไอเทมธีม',
    desc: 'ดาบไม้ไผ่ที่เบาจนแทบไม่รู้สึกว่าถือ ใส่คู่กับ “มะเขือเทศ” แล้วจะได้มะเขือนักดาบ',
  },
  {
    id: 'spacehelmet', name: 'หมวกนักบินอวกาศ', kind: 'theme', rarity: 2, short: 'ไอเทมธีม',
    desc: 'หมวกแก้วใสมีเสาอากาศจิ๋ว ใส่คู่กับ “ฟักทอง” แล้วจะได้ฟักทองนักบินอวกาศ',
  },
  {
    id: 'redscarf', name: 'ผ้าคลุมฮีโร่', kind: 'theme', rarity: 3, short: 'ไอเทมธีม',
    desc: 'ผ้าคลุมสีแดงที่ปลิวสวยแม้ไม่มีลม ใส่คู่กับ “ทานตะวัน” แล้วจะได้ทานตะวันฮีโร่',
  },
  {
    id: 'catmask', name: 'หูแมวคริสตัล', kind: 'theme', rarity: 3, short: 'ไอเทมธีม',
    desc: 'ที่คาดหูแมวแวววาวแบบผลึก ใส่คู่กับ “ต้นคริสตัล” แล้วจะได้คริสตัลหูแมว',
  },
  {
    id: 'strawhat', name: 'หมวกฟาง', kind: 'theme', rarity: 3, short: 'ไอเทมธีม',
    desc: 'หมวกฟางยอดนิยมของชาวสวนนักผจญภัย ใส่คู่กับ “ต้นยางยืดหยุ่น” แล้วจะได้ต้นลูฟี่',
  },
];

export const ITEM_MAP: Record<string, ItemDef> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
export const THEME_ITEMS = ITEMS.filter((i) => i.kind === 'theme');
export const CHARM_ITEMS = ITEMS.filter((i) => i.kind === 'charm');

export interface SpecialCombo {
  seedId: string;
  itemId: string;
  resultId: string;
  method: 'charm' | 'theme';
}

export const SPECIAL_COMBOS: SpecialCombo[] = CROPS.filter((c) => c.recipe && (c.recipe.method === 'charm' || c.recipe.method === 'theme')).map(
  (c) => ({ seedId: c.recipe!.a, itemId: c.recipe!.b, resultId: c.id, method: c.recipe!.method as 'charm' | 'theme' }),
);

export function combosForSeed(seedId: string): SpecialCombo[] {
  return SPECIAL_COMBOS.filter((c) => c.seedId === seedId);
}

/* -------------------------- Machine & adjacency -------------------------- */

const pairKey = (a: string, b: string) => [a, b].sort().join('|');

export const MACHINE_RECIPES: { a: string; b: string; result: string }[] = CROPS.filter((c) => c.recipe?.method === 'machine').map(
  (c) => ({ a: c.recipe!.a, b: c.recipe!.b, result: c.id }),
);
export const ADJACENT_RECIPES: { a: string; b: string; result: string }[] = CROPS.filter((c) => c.recipe?.method === 'adjacent').map(
  (c) => ({ a: c.recipe!.a, b: c.recipe!.b, result: c.id }),
);

export const MACHINE_MAP: Record<string, string> = Object.fromEntries(
  MACHINE_RECIPES.map((r) => [pairKey(r.a, r.b), r.result]),
);
export const ADJACENT_MAP: Record<string, string> = Object.fromEntries(
  ADJACENT_RECIPES.map((r) => [pairKey(r.a, r.b), r.result]),
);

export function matchAdjacent(a: string, b: string): string | null {
  return ADJACENT_MAP[pairKey(a, b)] ?? null;
}

export function specialCombo(seedId: string, itemId: string): SpecialCombo | null {
  return SPECIAL_COMBOS.find((c) => c.seedId === seedId && c.itemId === itemId) ?? null;
}

/* --------------------------------- Gacha --------------------------------- */

export interface GachaEntry {
  kind: 'seed' | 'item';
  id: string;
  qty: number;
  weight: number;
}

export const GACHA_TIER_RATES = [0.5, 0.32, 0.14, 0.04] as const;

export const GACHA_POOLS: GachaEntry[][] = [
  /* 0 ธรรมดา 50% */
  [
    { kind: 'seed', id: 'carrot', qty: 1, weight: 40 },
    { kind: 'seed', id: 'tomato', qty: 1, weight: 35 },
    { kind: 'seed', id: 'mushroom', qty: 1, weight: 25 },
  ],
  /* 1 หายากขึ้น 32% */
  [
    { kind: 'seed', id: 'strawberry', qty: 1, weight: 30 },
    { kind: 'seed', id: 'sunflower', qty: 1, weight: 25 },
    { kind: 'seed', id: 'pumpkin', qty: 1, weight: 20 },
    { kind: 'seed', id: 'rubber', qty: 1, weight: 13 },
    { kind: 'seed', id: 'crystal', qty: 1, weight: 12 },
  ],
  /* 2 หายาก 14% */
  [
    { kind: 'item', id: 'witchhat', qty: 1, weight: 11 },
    { kind: 'item', id: 'chefhat', qty: 1, weight: 11 },
    { kind: 'item', id: 'angelswings', qty: 1, weight: 11 },
    { kind: 'item', id: 'bamboosword', qty: 1, weight: 11 },
    { kind: 'item', id: 'spacehelmet', qty: 1, weight: 11 },
    { kind: 'item', id: 'stardust', qty: 1, weight: 8 },
    { kind: 'item', id: 'moonlight', qty: 1, weight: 8 },
    { kind: 'item', id: 'meteor', qty: 1, weight: 8 },
    { kind: 'seed', id: 'glowcarrot', qty: 1, weight: 5 },
    { kind: 'seed', id: 'suntomato', qty: 1, weight: 5 },
    { kind: 'seed', id: 'rubypumpkin', qty: 1, weight: 4 },
    { kind: 'seed', id: 'sunstrawberry', qty: 1, weight: 3 },
    { kind: 'seed', id: 'crystalmushroom', qty: 1, weight: 4 },
  ],
  /* 3 ตำนาน 4% */
  [
    { kind: 'item', id: 'strawhat', qty: 1, weight: 22 },
    { kind: 'item', id: 'catmask', qty: 1, weight: 14 },
    { kind: 'item', id: 'redscarf', qty: 1, weight: 14 },
    { kind: 'item', id: 'stardust', qty: 2, weight: 8 },
    { kind: 'item', id: 'moonlight', qty: 2, weight: 7 },
    { kind: 'item', id: 'meteor', qty: 2, weight: 7 },
    { kind: 'seed', id: 'cosmicpumpkin', qty: 1, weight: 10 },
    { kind: 'seed', id: 'mooncrystal', qty: 1, weight: 9 },
    { kind: 'seed', id: 'spacecarrot', qty: 1, weight: 9 },
  ],
];

export const GACHA_COST = 50;
export const GACHA_TEN_COST = 450;
export const PITY_LIMIT = 10;

/* -------------------------------- Merchant ------------------------------- */

export const ROTATE_MS = 5 * 60 * 1000;
export const MERCHANT_SEED_BUNDLES = [
  { id: 'carrot', qty: 3, price: 24, stock: 1 },
  { id: 'tomato', qty: 3, price: 40, stock: 1 },
  { id: 'mushroom', qty: 2, price: 44, stock: 1 },
  { id: 'strawberry', qty: 2, price: 64, stock: 1 },
  { id: 'sunflower', qty: 2, price: 82, stock: 1 },
  { id: 'pumpkin', qty: 2, price: 104, stock: 1 },
  { id: 'rubber', qty: 1, price: 90, stock: 1 },
  { id: 'crystal', qty: 1, price: 108, stock: 1 },
];

export const MERCHANT_THEME_OFFERS = [
  { id: 'witchhat', price: 120, stock: 1 },
  { id: 'chefhat', price: 130, stock: 1 },
  { id: 'angelswings', price: 150, stock: 1 },
  { id: 'bamboosword', price: 140, stock: 1 },
  { id: 'spacehelmet', price: 170, stock: 1 },
  { id: 'redscarf', price: 250, stock: 1 },
  { id: 'catmask', price: 290, stock: 1 },
  { id: 'strawhat', price: 280, stock: 1 },
];

export const MERCHANT_CHARM_OFFERS = [
  { id: 'meteor', price: 58, stock: 2 },
  { id: 'stardust', price: 64, stock: 2 },
  { id: 'moonlight', price: 72, stock: 2 },
];

/* -------------------------------- Outfits -------------------------------- */

export interface OutfitDef {
  id: 'sprout' | 'frog' | 'fox' | 'star';
  name: string;
  price: number;
  desc: string;
  main: string;
  dark: string;
  accent: string;
}

export const OUTFITS: OutfitDef[] = [
  { id: 'sprout', name: 'ชุดชาวสวนน้อย', price: 0, desc: 'ชุดเริ่มต้นจากค่ายกลางคืน ใส่มาก็อบอุ่นเหมือนกลับบ้าน', main: '#3f9f78', dark: '#256a56', accent: '#ffe27a' },
  { id: 'frog', name: 'ชุดกบตาคม', price: 180, desc: 'ฮู้ดกบตาโตสำหรับคนชอบนั่งเงียบ ๆ ริมกองไฟ', main: '#58b85c', dark: '#2d7a45', accent: '#f6e27a' },
  { id: 'fox', name: 'ชุดจิ้งจอกจอมก้าว', price: 260, desc: 'หางฟู ๆ อบอุ่นเหมือนกองไฟ ใครเห็นก็อยากลูบ', main: '#e9783a', dark: '#a84a20', accent: '#fff0d2' },
  { id: 'star', name: 'ชุดดาวหลับปุ๋ย', price: 320, desc: 'ชุดนอนลายดาว ใส่แล้วง่วงทันทีแม้ยังไม่ได้รดน้ำ', main: '#4a4fae', dark: '#2c2f78', accent: '#ffe27a' },
];

export const OUTFIT_MAP: Record<string, OutfitDef> = Object.fromEntries(OUTFITS.map((o) => [o.id, o]));

export const HAIR_COLORS = [
  { name: 'น้ำตาลเกาลัด', base: '#5b3a2e', dark: '#3b251f', light: '#8a5c47' },
  { name: 'น้ำเงินราตรี', base: '#232a5c', dark: '#15193c', light: '#4a56a0' },
  { name: 'ชมพูซากุระ', base: '#f08fb4', dark: '#c25f88', light: '#ffc0d7' },
  { name: 'ทองแสงจันทร์', base: '#f2d48a', dark: '#c9a252', light: '#fff0be' },
];

export const SKIN_TONES = [
  { name: 'ผิวขาวอมชมพู', base: '#ffe0c2', shade: '#f2b995', blush: '#ff8e88' },
  { name: 'ผิวอุ่นแสงแดด', base: '#f6c9a0', shade: '#dfa27a', blush: '#ff8b7e' },
  { name: 'ผิวสีน้ำผึ้ง', base: '#d9a06c', shade: '#b97d4e', blush: '#ff8a7a' },
  { name: 'ผิวดาร์กละมุน', base: '#9a6a4a', shade: '#7a4e34', blush: '#f07a70' },
];

export const SHIRT_COLORS = [
  { name: 'ส้มกองไฟ', base: '#ffb454', dark: '#e08a2e' },
  { name: 'เขียวมิ้นต์', base: '#5cd6b4', dark: '#2a9e85' },
  { name: 'ชมพูอมเบอร์รี', base: '#ff8fa8', dark: '#d45c7a' },
  { name: 'ม่วงฝันดี', base: '#8f8cf5', dark: '#5a56c4' },
  { name: 'ครีมนมสด', base: '#f5efe0', dark: '#cfc5ad' },
];

export const HAIRSTYLES = [
  { id: 0, name: 'บ๊อบนุ่ม' },
  { id: 1, name: 'หางม้าเปียก' },
];
