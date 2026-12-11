import { useEffect, useState } from "react";
import { useStore } from "./store";
import { translate, type TranslationKey } from "./i18n";
import type { Lang, Theme } from "./types";

export function useT() {
  const lang = useStore((s) => s.lang);
  return (key: TranslationKey) => translate(lang, key);
}

export function effectiveTheme(theme: Theme, date = new Date()): "light" | "dark" {
  if (theme === "light" || theme === "dark") return theme;
  const h = date.getHours();
  return h >= 20 || h < 7 ? "dark" : "light";
}

export function useEffectiveTheme(): "light" | "dark" {
  const theme = useStore((s) => s.settings.theme);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 60_000);
    return () => clearInterval(id);
  }, []);
  void tick;
  return effectiveTheme(theme);
}

export function useLang(): Lang {
  return useStore((s) => s.lang);
}
