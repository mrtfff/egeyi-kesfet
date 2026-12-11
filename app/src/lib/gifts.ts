import type { Gift, GiftItem } from "./types";
import type { TranslationKey } from "./i18n";

export const GIFT_ITEMS: { id: GiftItem; label: TranslationKey; icon: "coffee" | "flower" | "star" | "book" }[] = [
  { id: "kahve", label: "giftKahve", icon: "coffee" },
  { id: "cicek", label: "giftCicek", icon: "flower" },
  { id: "yildiz", label: "giftYildiz", icon: "star" },
  { id: "kitap", label: "giftKitap", icon: "book" },
];

function toBase64Url(text: string): string {
  return btoa(unescape(encodeURIComponent(text)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(text: string): string {
  const padded = text.replace(/-/g, "+").replace(/_/g, "/");
  return decodeURIComponent(escape(atob(padded + "=".repeat((4 - (padded.length % 4)) % 4))));
}

export function encodeGift(gift: Gift): string {
  return toBase64Url(JSON.stringify({ v: 1, t: "gift", ...gift }));
}

export function decodeGift(code: string): Gift | null {
  try {
    const raw = fromBase64Url(code.trim());
    const data = JSON.parse(raw) as Gift & { v?: number; t?: string };
    if (data.v !== 1 || data.t !== "gift") return null;
    if (!data.id || !data.fromId || !data.fromName || !data.item || !data.createdAt) return null;
    if (!GIFT_ITEMS.some((g) => g.id === data.item)) return null;
    return {
      id: data.id,
      fromId: data.fromId,
      fromName: data.fromName,
      toId: data.toId,
      toName: data.toName,
      item: data.item,
      createdAt: data.createdAt,
    };
  } catch {
    return null;
  }
}
