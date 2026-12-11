import type { Category, Lang, PersistedState, Poi } from "./types";

export const CATEGORY_LABELS: Record<Category, Record<Lang, string>> = {
  faculty: { tr: "Fakülte", en: "Faculty" },
  library: { tr: "Kütüphane", en: "Library" },
  food: { tr: "Yeme–içme", en: "Food" },
  green: { tr: "Yeşil alan", en: "Green" },
  art: { tr: "Sanat", en: "Art" },
  sport: { tr: "Spor", en: "Sport" },
  health: { tr: "Sağlık", en: "Health" },
  admin: { tr: "İdari", en: "Admin" },
  myo: { tr: "Yüksekokul", en: "School" },
  institute: { tr: "Enstitü", en: "Institute" },
  dorm: { tr: "Yurt", en: "Dorm" },
  gate: { tr: "Ulaşım", en: "Transit" },
};

export const CATEGORY_ORDER: Category[] = [
  "faculty",
  "myo",
  "institute",
  "library",
  "food",
  "green",
  "sport",
  "art",
  "health",
  "dorm",
  "gate",
  "admin",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  faculty: "#242368",
  library: "#0D71D1",
  food: "#B26A00",
  green: "#147A4F",
  art: "#545389",
  sport: "#00B0F0",
  health: "#C62828",
  admin: "#5C6B8A",
  myo: "#0D71D1",
  institute: "#545389",
  dorm: "#7C7BA4",
  gate: "#5C6B8A",
};

export const LEVELS = [
  { xp: 0, tr: "Çaylak", en: "Rookie" },
  { xp: 300, tr: "Kâşif", en: "Explorer" },
  { xp: 800, tr: "Ege’li", en: "Ege local" },
  { xp: 1500, tr: "Kampüs Rehberi", en: "Campus guide" },
  { xp: 2500, tr: "Efsane", en: "Legend" },
];

export function levelFromXp(xp: number): number {
  let lvl = 1;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].xp) lvl = i + 1;
  return lvl;
}

export function levelTitle(xp: number, lang: Lang): string {
  return LEVELS[levelFromXp(xp) - 1][lang];
}

export function levelProgress(xp: number): { current: number; next: number; pct: number } {
  const lvl = levelFromXp(xp);
  const current = LEVELS[lvl - 1].xp;
  const next = LEVELS[lvl]?.xp ?? current;
  if (!LEVELS[lvl]) return { current, next: current, pct: 100 };
  return { current, next, pct: Math.max(0, Math.min(100, ((xp - current) / (next - current)) * 100)) };
}

const R = 6371000;
export function distanceMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatDistance(m: number, lang: Lang): string {
  if (m < 1000) return `${Math.round(m)} m`;
  return `${(m / 1000).toFixed(1)} ${lang === "tr" ? "km" : "km"}`;
}

export function formatDate(ts: number, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(ts));
}

export function hash32(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Quest {
  poiId: string;
  done: boolean;
}

export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export function startOfToday(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function pickDailyQuestIds(state: PersistedState, pois: Poi[]): string[] {
  const rand = mulberry32(hash32(`${state.userId}:${todayKey()}`));
  const pool = [...pois];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const fresh = pool.filter((p) => !state.discoveries[p.id]);
  return (fresh.length >= 3 ? fresh : pool).slice(0, 3).map((p) => p.id);
}

export function dailyQuests(state: PersistedState, pois: Poi[]): Quest[] {
  // Günün üç görevi gün içinde sabit kalır; tamamlanan görevin yerine yenisi gelmez.
  const ids =
    state.daily?.date === todayKey() && state.daily.questIds.length === 3
      ? state.daily.questIds
      : pickDailyQuestIds(state, pois);
  const start = startOfToday();
  return ids.map((id) => ({
    poiId: id,
    done: (state.discoveries[id]?.firstAt ?? 0) >= start,
  }));
}

export interface AchievementDef {
  id: string;
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
  icon: string;
  target: number;
  progress: (s: PersistedState) => number;
}

const countCategory = (s: PersistedState, pois: Poi[], cat: Category) =>
  pois.filter((p) => p.category === cat && s.discoveries[p.id]).length;

export function achievementDefs(pois: Poi[]): AchievementDef[] {
  return [
    {
      id: "first",
      name: { tr: "İlk Adım", en: "First Step" },
      desc: { tr: "İlk durağını keşfet", en: "Discover your first stop" },
      icon: "compass",
      target: 1,
      progress: (s) => Object.keys(s.discoveries).length,
    },
    {
      id: "five",
      name: { tr: "Beş Durak", en: "Five Stops" },
      desc: { tr: "5 durağı keşfet", en: "Discover 5 stops" },
      icon: "map",
      target: 5,
      progress: (s) => Object.keys(s.discoveries).length,
    },
    {
      id: "ten",
      name: { tr: "Kâşif", en: "Explorer" },
      desc: { tr: "10 durağı keşfet", en: "Discover 10 stops" },
      icon: "flag",
      target: 10,
      progress: (s) => Object.keys(s.discoveries).length,
    },
    {
      id: "twenty",
      name: { tr: "Kampüs Gezgini", en: "Campus Wanderer" },
      desc: { tr: "20 durağı keşfet", en: "Discover 20 stops" },
      icon: "trophy",
      target: 20,
      progress: (s) => Object.keys(s.discoveries).length,
    },
    {
      id: "all",
      name: { tr: "Ege’yi Bilen", en: "Ege Knower" },
      desc: { tr: `Tüm ${pois.length} durağı keşfet`, en: `Discover all ${pois.length} stops` },
      icon: "star",
      target: pois.length,
      progress: (s) => Object.keys(s.discoveries).length,
    },
    {
      id: "night",
      name: { tr: "Gece Kuşu", en: "Night Owl" },
      desc: { tr: "Gece bir durak keşfet", en: "Discover a stop at night" },
      icon: "moon",
      target: 1,
      progress: (s) =>
        Object.values(s.discoveries).some((d) => {
          const h = new Date(d.firstAt).getHours();
          return h >= 20 || h < 6;
        })
          ? 1
          : 0,
    },
    {
      id: "faculty5",
      name: { tr: "Fakülte Turu", en: "Faculty Tour" },
      desc: { tr: "5 fakülte keşfet", en: "Discover 5 faculties" },
      icon: "building",
      target: 5,
      progress: (s) => countCategory(s, pois, "faculty"),
    },
    {
      id: "food3",
      name: { tr: "Kampüs Lezzeti", en: "Campus Taste" },
      desc: { tr: "3 yeme–içme noktası keşfet", en: "Discover 3 food spots" },
      icon: "coffee",
      target: 3,
      progress: (s) => countCategory(s, pois, "food"),
    },
    {
      id: "green2",
      name: { tr: "Yeşil Nefes", en: "Green Breath" },
      desc: { tr: "2 yeşil alan keşfet", en: "Discover 2 green spaces" },
      icon: "leaf",
      target: 2,
      progress: (s) => countCategory(s, pois, "green"),
    },
    {
      id: "sport2",
      name: { tr: "Hareket", en: "On the Move" },
      desc: { tr: "2 spor noktası keşfet", en: "Discover 2 sport spots" },
      icon: "activity",
      target: 2,
      progress: (s) => countCategory(s, pois, "sport"),
    },
    {
      id: "memory5",
      name: { tr: "Anı Biriktirici", en: "Memory Keeper" },
      desc: { tr: "5 anı oluştur", en: "Create 5 memories" },
      icon: "book",
      target: 5,
      progress: (s) => s.memories.length,
    },
    {
      id: "level3",
      name: { tr: "Ege’li", en: "Ege Local" },
      desc: { tr: "3. seviyeye ulaş", en: "Reach level 3" },
      icon: "sparkles",
      target: 3,
      progress: (s) => levelFromXp(s.xp),
    },
  ];
}
