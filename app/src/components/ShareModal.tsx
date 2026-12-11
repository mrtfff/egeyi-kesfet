import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Download, Share2, X } from "lucide-react";
import { useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { downloadBlob, renderShareCard, shareBlob } from "../lib/share";
import type { Poi } from "../lib/types";

export function ShareModal({ poi, note, onClose }: { poi: Poi; note?: string; onClose: () => void }) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const nickname = useStore((s) => s.nickname);
  const [url, setUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);

  useEffect(() => {
    let alive = true;
    let objectUrl: string | null = null;
    setUrl(null);
    void renderShareCard({ poi, lang, date: Date.now(), nickname, note })
      .then((b) => {
        if (!alive) return;
        objectUrl = URL.createObjectURL(b);
        setBlob(b);
        setUrl(objectUrl);
      })
      .catch(() => setUrl(null));
    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [poi, lang, nickname, note]);

  const filename = `egeyi-kesfet-${poi.id}.png`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close dark" onClick={onClose} aria-label={t("close")}>
          <X size={18} />
        </button>
        <div className="modal__body" style={{ paddingTop: 30 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 22 }}>{t("shareTitle")}</h2>
          {url ? (
            <img className="share-preview" src={url} alt={t("shareTitle")} />
          ) : (
            <div className="share-preview" style={{ height: 320, display: "grid", placeItems: "center" }}>
              <span className="muted small">…</span>
            </div>
          )}
          <div className="row">
            {!Capacitor.isNativePlatform() && (
              <button
                className="btn btn--ghost"
                disabled={!blob}
                onClick={() => blob && downloadBlob(blob, filename)}
              >
                <Download size={15} /> {t("download")}
              </button>
            )}
            <button
              className="btn"
              disabled={!blob}
              onClick={() => blob && void shareBlob(blob, filename, poi.name[lang])}
            >
              <Share2 size={15} /> {t("share")}
            </button>
          </div>
          <p className="center small muted mt-8">{t("privacyBody")}</p>
        </div>
      </div>
    </div>
  );
}
