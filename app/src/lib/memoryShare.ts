import type { MemoryShare } from "./types";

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

interface Packed {
  v: number;
  t: "m";
  i: string;
  f: string;
  fn: string;
  to?: string;
  n: string;
  p?: string;
  c: number;
}

/** Compact payload keeps the QR small enough to scan from a phone screen. */
export function encodeMemoryShare(share: MemoryShare): string {
  const packed: Packed = {
    v: 1,
    t: "m",
    i: share.id,
    f: share.fromId,
    fn: share.fromName.slice(0, 24),
    to: share.toId,
    n: share.note.slice(0, 200),
    p: share.poiId,
    c: share.createdAt,
  };
  return toBase64Url(JSON.stringify(packed));
}

export function decodeMemoryShare(code: string): MemoryShare | null {
  try {
    const raw = fromBase64Url(code.trim());
    const d = JSON.parse(raw) as Partial<Packed>;
    if (d.v !== 1 || d.t !== "m") return null;
    if (!d.i || !d.f || !d.fn || !d.c) return null;
    if (typeof d.n !== "string" || !d.n.trim()) return null;
    return {
      id: d.i,
      fromId: d.f,
      fromName: d.fn,
      toId: d.to,
      note: d.n,
      poiId: d.p,
      createdAt: d.c,
    };
  } catch {
    return null;
  }
}
