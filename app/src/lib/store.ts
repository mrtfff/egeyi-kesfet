import { create } from "zustand";
import content from "../data/content.json";
import type { Content, Friend, Gift, Lang, Memory, MemoryShare, Mode, PersistedState, Poi, Settings, Theme } from "./types";
import { clearPersisted, loadPersisted, savePersisted } from "./db";
import { achievementDefs, levelFromXp, pickDailyQuestIds, todayKey } from "./game";

export const POIS: Poi[] = (content as Content).pois;
export const POI_MAP = new Map(POIS.map((p) => [p.id, p]));

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

function randomId(): string {
  let s = "";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < 8; i++) s += ALPHABET[bytes[i] % ALPHABET.length];
  return `EGE-${s.slice(0, 4)}-${s.slice(4, 8)}`;
}

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function defaultState(): PersistedState {
  return {
    lang: "tr",
    onboarded: false,
    mode: "demo",
    nickname: "",
    userId: randomId(),
    avatarSeed: Math.floor(Math.random() * 360),
    xp: 0,
    discoveries: {},
    memories: [],
    achievements: {},
    daily: { date: "", questIds: [] },
    friends: [],
    gifts: [],
    settings: { theme: "auto", sound: true, reducedMotion: false },
    createdAt: Date.now(),
  };
}

export function pickPersisted(s: Store): PersistedState {
  return {
    lang: s.lang,
    onboarded: s.onboarded,
    mode: s.mode,
    nickname: s.nickname,
    userId: s.userId,
    avatarSeed: s.avatarSeed,
    xp: s.xp,
    discoveries: s.discoveries,
    memories: s.memories,
    achievements: s.achievements,
    daily: s.daily,
    friends: s.friends,
    gifts: s.gifts,
    settings: s.settings,
    createdAt: s.createdAt,
  };
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
function scheduleSave(get: () => Store) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    void savePersisted(pickPersisted(get()));
  }, 180);
}

export interface DiscoverResult {
  repeat: boolean;
  xp: number;
  quizCorrect: boolean;
  newBadges: string[];
  levelUp: boolean;
}

interface Store extends PersistedState {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  finishOnboarding: (opts: { lang: Lang; mode: Mode; nickname: string }) => void;
  setLang: (lang: Lang) => void;
  setMode: (mode: Mode) => void;
  setTheme: (theme: Theme) => void;
  setSettings: (patch: Partial<Settings>) => void;
  setNickname: (name: string) => void;
  discover: (poiId: string, opts?: { note?: string; photo?: string; quizCorrect?: boolean }) => DiscoverResult;
  addMemory: (opts: { note: string; photo?: string }) => void;
  deleteMemory: (id: string) => void;
  evaluateAchievements: () => string[];
  ensureDailyQuests: () => void;
  addFriend: (friend: Friend) => boolean;
  removeFriend: (id: string) => void;
  redeemGift: (gift: Gift) => boolean;
  redeemMemoryShare: (share: MemoryShare) => boolean;
  resetAll: () => Promise<void>;
  importState: (raw: unknown) => boolean;
  exportState: () => PersistedState;
}

export const useStore = create<Store>()((set, get) => ({
  ...defaultState(),
  hydrated: false,

  hydrate: async () => {
    const saved = await loadPersisted();
    if (saved && saved.userId) {
      set({
        ...defaultState(),
        ...saved,
        daily: saved.daily ?? defaultState().daily,
        friends: saved.friends ?? [],
        gifts: saved.gifts ?? [],
        settings: { ...defaultState().settings, ...saved.settings },
        hydrated: true,
      });
    } else {
      set({ hydrated: true });
    }
  },

  finishOnboarding: ({ lang, mode, nickname }) => {
    set({
      lang,
      mode,
      nickname: nickname.trim() || (lang === "tr" ? "Ege’li" : "Ege local"),
      onboarded: true,
    });
    get().ensureDailyQuests();
    scheduleSave(get);
  },

  setLang: (lang) => {
    set({ lang });
    scheduleSave(get);
  },

  setMode: (mode) => {
    set({ mode });
    scheduleSave(get);
  },

  setTheme: (theme) => {
    set({ settings: { ...get().settings, theme } });
    scheduleSave(get);
  },

  setSettings: (patch) => {
    set({ settings: { ...get().settings, ...patch } });
    scheduleSave(get);
  },

  setNickname: (name) => {
    set({ nickname: name });
    scheduleSave(get);
  },

  discover: (poiId, opts = {}) => {
    const state = get();
    const poi = POI_MAP.get(poiId);
    if (!poi) return { repeat: true, xp: 0, quizCorrect: false, newBadges: [], levelUp: false };

    const prevLevel = levelFromXp(state.xp);
    const existing = state.discoveries[poiId];
    const repeat = Boolean(existing);
    const quizCorrect = Boolean(opts.quizCorrect);
    const xp = repeat ? 10 : 50 + (quizCorrect ? 20 : 0);

    const discoveries = {
      ...state.discoveries,
      [poiId]: existing
        ? { ...existing, count: existing.count + 1 }
        : { firstAt: Date.now(), count: 1 },
    };

    let memories = state.memories;
    if (opts.note || opts.photo) {
      const mem: Memory = {
        id: uid(),
        poiId,
        kind: "discovery",
        note: opts.note?.trim() || undefined,
        photo: opts.photo,
        createdAt: Date.now(),
      };
      memories = [mem, ...memories];
    } else if (!repeat) {
      const mem: Memory = {
        id: uid(),
        poiId,
        kind: "discovery",
        createdAt: Date.now(),
      };
      memories = [mem, ...memories];
    }

    set({ discoveries, memories, xp: state.xp + xp });

    const before = { ...get().achievements };
    const newBadges = get().evaluateAchievements();
    const afterLevel = levelFromXp(get().xp);
    scheduleSave(get);

    return {
      repeat,
      xp,
      quizCorrect,
      newBadges: newBadges.filter((id) => !before[id]),
      levelUp: afterLevel > prevLevel,
    };
  },

  addMemory: ({ note, photo }) => {
    if (!note.trim() && !photo) return;
    const mem: Memory = {
      id: uid(),
      kind: "note",
      note: note.trim() || undefined,
      photo,
      createdAt: Date.now(),
    };
    set({ memories: [mem, ...get().memories], xp: get().xp + 30 });
    get().evaluateAchievements();
    scheduleSave(get);
  },

  deleteMemory: (id) => {
    set({ memories: get().memories.filter((m) => m.id !== id) });
    scheduleSave(get);
  },

  ensureDailyQuests: () => {
    const s = get();
    const date = todayKey();
    if (s.daily.date === date && s.daily.questIds.length === 3) return;
    set({ daily: { date, questIds: pickDailyQuestIds(s, POIS) } });
    scheduleSave(get);
  },

  addFriend: (friend) => {
    const s = get();
    if (!friend.id || friend.id === s.userId) return false;
    if (s.friends.some((f) => f.id === friend.id)) return false;
    set({ friends: [...s.friends, friend] });
    scheduleSave(get);
    return true;
  },

  removeFriend: (id) => {
    set({ friends: get().friends.filter((f) => f.id !== id) });
    scheduleSave(get);
  },

  redeemMemoryShare: (share) => {
    const s = get();
    if (share.fromId === s.userId) return false;
    if (share.toId && share.toId !== s.userId) return false;
    const id = `shared-${share.id}`;
    if (s.memories.some((m) => m.id === id)) return false;
    const mem: Memory = {
      id,
      kind: "shared",
      poiId: share.poiId,
      note: share.note,
      fromName: share.fromName,
      createdAt: Date.now(),
    };
    set({ memories: [mem, ...s.memories], xp: s.xp + 15 });
    get().evaluateAchievements();
    scheduleSave(get);
    return true;
  },

  redeemGift: (gift) => {
    const s = get();
    if (gift.toId && gift.toId !== s.userId) return false;
    if (s.gifts.some((g) => g.id === gift.id)) return false;
    const mem: Memory = {
      id: `gift-${gift.id}`,
      kind: "gift",
      note: `${gift.fromName} · ${gift.item}`,
      createdAt: Date.now(),
    };
    set({ gifts: [gift, ...s.gifts], memories: [mem, ...s.memories], xp: s.xp + 10 });
    scheduleSave(get);
    return true;
  },

  evaluateAchievements: () => {
    const state = get();
    const unlocked = { ...state.achievements };
    const newly: string[] = [];
    for (const def of achievementDefs(POIS)) {
      if (unlocked[def.id]) continue;
      if (def.progress(state) >= def.target) {
        unlocked[def.id] = Date.now();
        newly.push(def.id);
      }
    }
    if (newly.length) {
      set({ achievements: unlocked });
      scheduleSave(get);
    }
    return newly;
  },

  resetAll: async () => {
    await clearPersisted();
    set({ ...defaultState(), hydrated: true });
    scheduleSave(get);
  },

  importState: (raw) => {
    if (!raw || typeof raw !== "object") return false;
    const r = raw as Partial<PersistedState>;
    if (!r.userId || !r.discoveries || !r.memories) return false;
    set({
      ...defaultState(),
      ...r,
      daily: r.daily ?? defaultState().daily,
      friends: r.friends ?? [],
      gifts: r.gifts ?? [],
      settings: { ...defaultState().settings, ...(r.settings ?? {}) },
      onboarded: true,
      hydrated: true,
    });
    scheduleSave(get);
    return true;
  },

  exportState: () => pickPersisted(get()),
}));
