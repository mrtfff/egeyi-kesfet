import { useRef, useState } from "react";
import { CalendarDays, Camera, Inbox, MapPin, Plus, Send, Share2, Trash2, X } from "lucide-react";
import { POI_MAP, useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { formatDate, formatDistance } from "../lib/game";
import type { Memory, Poi } from "../lib/types";
import { CategoryIcon } from "./Icon";
import { MemoryShareModal } from "./MemoryShareModal";

async function readPhoto(file: File): Promise<string | undefined> {
  if (!file.type.startsWith("image/")) return undefined;
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = dataUrl;
  });
  const max = 900;
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function Memories({
  onShare,
  onToast,
}: {
  onShare: (poi: Poi, note?: string) => void;
  onToast: (m: string) => void;
}) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const memories = useStore((s) => s.memories);
  const discoveries = useStore((s) => s.discoveries);
  const xp = useStore((s) => s.xp);
  const deleteMemory = useStore((s) => s.deleteMemory);
  const addMemory = useStore((s) => s.addMemory);
  const [composer, setComposer] = useState(false);
  const [shareTarget, setShareTarget] = useState<Memory | null>(null);
  const [redeemOpen, setRedeemOpen] = useState(false);
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState<string | undefined>();
  const fileRef = useRef<HTMLInputElement>(null);

  const save = () => {
    if (!note.trim() && !photo) return;
    addMemory({ note, photo });
    setNote("");
    setPhoto(undefined);
    setComposer(false);
  };

  return (
    <div className="screen">
      <div className="screen-head" style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <h1>{t("memoriesTitle")}</h1>
          <p>{t("memoriesBody")}</p>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <button className="btn btn--sm" onClick={() => setComposer(true)}>
            <Plus size={15} /> {t("addMemory")}
          </button>
          <button className="btn btn--ghost btn--sm" onClick={() => setRedeemOpen(true)}>
            <Inbox size={14} /> {t("redeemMemory")}
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat">
          <b>{memories.length}</b>
          <span>{t("statMemories")}</span>
        </div>
        <div className="stat">
          <b>{Object.keys(discoveries).length}</b>
          <span>{t("statDiscoveries")}</span>
        </div>
        <div className="stat">
          <b>{xp}</b>
          <span>XP</span>
        </div>
      </div>

      {memories.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">
            <CalendarDays size={26} />
          </div>
          <h3>{t("memoriesEmpty")}</h3>
          <p>{t("memoriesEmptyBody")}</p>
        </div>
      ) : (
        <div className="timeline">
          {memories.map((m) => {
            const poi = m.poiId ? POI_MAP.get(m.poiId) : undefined;
            return (
              <div className="memory" key={m.id}>
                <span className="memory__icon" style={poi ? { color: "#fff", background: colorFor(poi) } : undefined}>
                  {poi ? <CategoryIcon category={poi.category} size={18} /> : <CalendarDays size={18} />}
                </span>
                <div className="memory__body">
                  <p className="memory__title">{poi ? poi.name[lang] : t("memory")}</p>
                  {m.note && <p className="memory__note">“{m.note}”</p>}
                  {m.photo && <img className="memory__photo" src={m.photo} alt="" />}
                  <div className="memory__date">
                    {formatDate(m.createdAt, lang)}
                    {poi ? ` · ${t("discovered")}` : ""}
                    {m.fromName ? ` · ${t("fromFriend")} ${m.fromName}` : ""}
                  </div>
                </div>
                <div className="memory__actions">
                  <button
                    className="icon-btn"
                    onClick={() => setShareTarget(m)}
                    aria-label={t("shareMemory")}
                  >
                    <Send size={15} />
                  </button>
                  {poi && (
                    <button className="icon-btn" onClick={() => onShare(poi, m.note)} aria-label={t("share")}>
                      <Share2 size={15} />
                    </button>
                  )}
                  <button
                    className="icon-btn"
                    onClick={() => {
                      if (window.confirm(t("deleteConfirm"))) deleteMemory(m.id);
                    }}
                    aria-label={t("deleteMemory")}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {shareTarget && (
        <MemoryShareModal memory={shareTarget} onClose={() => setShareTarget(null)} onToast={onToast} />
      )}
      {redeemOpen && (
        <MemoryShareModal onClose={() => setRedeemOpen(false)} onToast={onToast} />
      )}

      {composer && (
        <div className="modal-backdrop" onClick={() => setComposer(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close dark" onClick={() => setComposer(false)} aria-label={t("close")}>
              <X size={18} />
            </button>
            <div className="modal__body" style={{ paddingTop: 28 }}>
              <h2 style={{ margin: "0 0 12px", fontSize: 22 }}>{t("addMemory")}</h2>
              <div className="note-field">
                <label htmlFor="free-note">{t("note")}</label>
                <textarea
                  id="free-note"
                  value={note}
                  maxLength={280}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t("notePlaceholder")}
                  autoFocus
                />
                <div className="photo-row">
                  {photo && <img className="photo-thumb" src={photo} alt="" />}
                  <button className="file-btn" onClick={() => fileRef.current?.click()} type="button">
                    <Camera size={13} /> {t("addPhoto")}
                  </button>
                  {photo && (
                    <button className="file-btn" onClick={() => setPhoto(undefined)} type="button">
                      <X size={13} />
                    </button>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) setPhoto(await readPhoto(f));
                    }}
                  />
                </div>
              </div>
              <button className="btn btn--wide" onClick={save}>
                {t("save")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function colorFor(poi: Poi): string {
  const map = {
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
  } as const;
  return map[poi.category];
}
