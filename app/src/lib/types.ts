export type Lang = "tr" | "en";

export type Category =
  | "faculty"
  | "library"
  | "food"
  | "green"
  | "art"
  | "sport"
  | "health"
  | "admin"
  | "myo"
  | "institute"
  | "dorm"
  | "gate";

export interface Quiz {
  question: Record<Lang, string>;
  options: Record<Lang, string>[];
  answer: number;
  explain: Record<Lang, string>;
}

export interface Poi {
  id: string;
  lat: number;
  lng: number;
  category: Category;
  radius: number;
  indoor: boolean;
  name: Record<Lang, string>;
  story: Record<Lang, string>;
  fact: Record<Lang, string>;
  sources: string[];
  quiz?: Quiz;
}

export interface Content {
  pois: Poi[];
}

export type Theme = "auto" | "light" | "dark";
export type Mode = "demo" | "real";

export interface Discovery {
  firstAt: number;
  count: number;
}

export interface Friend {
  id: string;
  nickname: string;
  avatarSeed: number;
  xp: number;
  badges: number;
  addedAt: number;
}

export interface DailyQuests {
  date: string;
  questIds: string[];
}

export interface Gift {
  id: string;
  fromId: string;
  fromName: string;
  toId?: string;
  toName?: string;
  item: GiftItem;
  createdAt: number;
}

export type GiftItem = "kahve" | "cicek" | "yildiz" | "kitap";

export interface Memory {
  id: string;
  poiId?: string;
  kind: "discovery" | "note" | "coop" | "gift" | "shared";
  note?: string;
  photo?: string;
  fromName?: string;
  createdAt: number;
}

export interface MemoryShare {
  id: string;
  fromId: string;
  fromName: string;
  toId?: string;
  note: string;
  poiId?: string;
  createdAt: number;
}

export interface Settings {
  theme: Theme;
  sound: boolean;
  reducedMotion: boolean;
}

export interface PersistedState {
  lang: Lang;
  onboarded: boolean;
  mode: Mode;
  nickname: string;
  userId: string;
  avatarSeed: number;
  xp: number;
  discoveries: Record<string, Discovery>;
  memories: Memory[];
  achievements: Record<string, number>;
  daily: DailyQuests;
  friends: Friend[];
  gifts: Gift[];
  settings: Settings;
  createdAt: number;
}
