import { useState } from "react";
import { QrCode, UserPlus, X } from "lucide-react";
import { useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { hash32 } from "../lib/game";
import { QRScanner } from "./QRScanner";

const CODE_RE = /^EGE-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

export function AddFriendModal({ onClose, onToast }: { onClose: () => void; onToast: (m: string) => void }) {
  const t = useT();
  const ownId = useStore((s) => s.userId);
  const addFriend = useStore((s) => s.addFriend);
  const [tab, setTab] = useState<"code" | "qr">("code");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const add = (id: string, nickname: string, avatarSeed?: number, xp = 0, badges = 0) => {
    if (id === ownId) {
      setError(t("ownCode"));
      return;
    }
    const ok = addFriend({
      id,
      nickname: nickname.trim() || "Ege’li",
      avatarSeed: avatarSeed ?? hash32(id) % 360,
      xp,
      badges,
      addedAt: Date.now(),
    });
    if (!ok) {
      setError(t("invalidCode"));
      return;
    }
    onToast(t("friendAdded"));
    onClose();
  };

  const submitCode = () => {
    setError(null);
    const id = code.trim().toUpperCase();
    if (!CODE_RE.test(id)) {
      setError(t("invalidCode"));
      return;
    }
    if (!name.trim()) {
      setError(t("friendName"));
      return;
    }
    add(id, name);
  };

  const handlePayload = (data: unknown) => {
    setError(null);
    const d = data as { t?: string; id?: string; nick?: string; av?: number; xp?: number; badges?: number };
    if (d?.t === "friend" && d.id && CODE_RE.test(d.id.toUpperCase())) {
      add(d.id.toUpperCase(), d.nick ?? "", d.av, d.xp ?? 0, d.badges ?? 0);
    } else {
      setError(t("invalidCode"));
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close dark" onClick={onClose} aria-label={t("close")}>
          <X size={18} />
        </button>
        <div className="modal__body" style={{ paddingTop: 30 }}>
          <h2 style={{ margin: "0 0 4px", fontSize: 23 }}>{t("addFriend")}</h2>
          <p className="small muted" style={{ margin: "0 0 14px" }}>
            {t("qrBody")}
          </p>

          <div className="segmented" style={{ width: "100%", marginBottom: 16 }}>
            <button className={tab === "code" ? "is-active" : ""} onClick={() => setTab("code")} style={{ flex: 1 }}>
              <UserPlus size={14} style={{ verticalAlign: -2, marginRight: 5 }} />
              {t("codeTab")}
            </button>
            <button className={tab === "qr" ? "is-active" : ""} onClick={() => setTab("qr")} style={{ flex: 1 }}>
              <QrCode size={14} style={{ verticalAlign: -2, marginRight: 5 }} />
              {t("scanQr")}
            </button>
          </div>

          {tab === "code" ? (
            <div>
              <div className="note-field">
                <label htmlFor="friend-code">{t("friendCode")}</label>
                <input
                  id="friend-code"
                  className="ege-input"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder={t("friendCodePlaceholder")}
                  autoCapitalize="characters"
                  spellCheck={false}
                />
              </div>
              <div className="note-field">
                <label htmlFor="friend-name">{t("friendName")}</label>
                <input
                  id="friend-name"
                  className="ege-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("nickPlaceholder")}
                  maxLength={24}
                />
              </div>
              {error && <p className="small" style={{ color: "#c62828", marginTop: 0 }}>{error}</p>}
              <button className="btn btn--wide" onClick={submitCode} disabled={!code.trim() || !name.trim()}>
                {t("add")}
              </button>
            </div>
          ) : (
            <div>
              <QRScanner onPayload={handlePayload} />
              {error && <p className="small" style={{ color: "#c62828" }}>{error}</p>}
              <p className="small muted center" style={{ margin: "10px 0 0" }}>
                {t("qrBody")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
