import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Copy, X } from "lucide-react";
import { useStore } from "../lib/store";
import { useT } from "../lib/hooks";

export function QRModal({ onClose, onToast }: { onClose: () => void; onToast: (m: string) => void }) {
  const t = useT();
  const userId = useStore((s) => s.userId);
  const nickname = useStore((s) => s.nickname);
  const avatarSeed = useStore((s) => s.avatarSeed);
  const xp = useStore((s) => s.xp);
  const badges = useStore((s) => Object.keys(s.achievements).length);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    void QRCode.toDataURL(
      JSON.stringify({ v: 1, t: "friend", id: userId, nick: nickname, av: avatarSeed, xp, badges, app: "egeyi-kesfet" }),
      { margin: 1, width: 512, color: { dark: "#242368", light: "#ffffff" }, errorCorrectionLevel: "M" }
    ).then(setSrc);
  }, [userId, nickname, avatarSeed, xp, badges]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close dark" onClick={onClose} aria-label={t("close")}>
          <X size={18} />
        </button>
        <div className="modal__body" style={{ paddingTop: 30 }}>
          <h2 style={{ margin: "0 0 4px", fontSize: 22 }}>{t("qrTitle")}</h2>
          <p className="small muted" style={{ margin: "0 0 14px" }}>
            {t("qrBody")}
          </p>
          <div className="qr-wrap">{src ? <img src={src} alt={t("qrTitle")} /> : null}</div>
          <div className="id-card" style={{ marginBottom: 14 }}>
            <div style={{ flex: 1 }}>
              <div className="id-card__label">{t("idLabel")}</div>
              <div className="id-card__value">{userId}</div>
            </div>
            <button
              className="icon-btn"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(userId);
                  onToast(t("copied"));
                } catch {
                  onToast(userId);
                }
              }}
              aria-label={t("copyId")}
            >
              <Copy size={16} />
            </button>
          </div>
          <button className="btn btn--wide" onClick={onClose}>
            {t("close")}
          </button>
          <p className="center small muted mt-8">{t("noFriends")}</p>
        </div>
      </div>
    </div>
  );
}
