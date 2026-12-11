import { useState } from "react";
import QRCode from "qrcode";
import { Copy, QrCode, Send, X } from "lucide-react";
import { useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { decodeMemoryShare, encodeMemoryShare } from "../lib/memoryShare";
import type { Memory } from "../lib/types";

export function MemoryShareModal({
  memory,
  onClose,
  onToast,
}: {
  memory?: Memory;
  onClose: () => void;
  onToast: (m: string) => void;
}) {
  const t = useT();
  const userId = useStore((s) => s.userId);
  const nickname = useStore((s) => s.nickname);
  const redeemMemoryShare = useStore((s) => s.redeemMemoryShare);
  const friends = useStore((s) => s.friends);
  const [code, setCode] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [toId, setToId] = useState<string | null>(null);

  const create = async () => {
    if (!memory) return;
    const payload = encodeMemoryShare({
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      fromId: userId,
      fromName: nickname || "Ege’li",
      note: memory.note?.trim() || t("memory"),
      toId: toId ?? undefined,
      poiId: memory.poiId,
      createdAt: Date.now(),
    });
    setCode(payload);
    setQr(await QRCode.toDataURL(payload, { margin: 1, width: 520, errorCorrectionLevel: "L" }));
  };

  const redeem = () => {
    setError(null);
    const share = decodeMemoryShare(input);
    if (!share) {
      setError(t("invalidCode"));
      return;
    }
    if (!redeemMemoryShare(share)) {
      setError(t("invalidCode"));
      return;
    }
    onToast(t("memoryReceived"));
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close dark" onClick={onClose} aria-label={t("close")}>
          <X size={18} />
        </button>
        <div className="modal__body" style={{ paddingTop: 30 }}>
          <h2 style={{ margin: "0 0 4px", fontSize: 23 }}>
            <Send size={17} style={{ verticalAlign: -3, marginRight: 6 }} />
            {memory ? t("shareMemory") : t("redeemMemory")}
          </h2>
          <p className="small muted" style={{ margin: "0 0 14px" }}>{t("shareMemoryBody")}</p>

          {memory ? (
            <>
              {friends.length > 0 && (
                <div className="memory-share-targets">
                  <div className="memory-share-targets__label">{t("shareTo")}</div>
                  <div className="chip-row">
                    <button
                      className={`chip ${toId === null ? "is-active" : ""}`}
                      onClick={() => {
                        setToId(null);
                        setCode(null);
                        setQr(null);
                      }}
                    >
                      {t("shareEveryone")}
                    </button>
                    {friends.map((f) => (
                      <button
                        key={f.id}
                        className={`chip ${toId === f.id ? "is-active" : ""}`}
                        onClick={() => {
                          setToId(f.id);
                          setCode(null);
                          setQr(null);
                        }}
                      >
                        {f.nickname}
                      </button>
                    ))}
                  </div>
                  {toId && <p className="memory-share-targets__hint">{t("shareOnlyFriend")}</p>}
                </div>
              )}
              <div className="memory-share-preview">
                <p>“{memory.note?.trim() || t("memory")}”</p>
              </div>
              {!code ? (
                <button className="btn btn--wide mt-12" onClick={() => void create()}>
                  <QrCode size={15} /> {t("createMemoryCode")}
                </button>
              ) : (
                <>
                  {qr && (
                    <div className="qr-wrap" style={{ marginTop: 12 }}>
                      <img src={qr} alt={t("memoryCode")} />
                    </div>
                  )}
                  <textarea
                    className="gift-code"
                    readOnly
                    value={code}
                    onFocus={(e) => e.currentTarget.select()}
                  />
                  <div className="row mt-8">
                    <button
                      className="btn btn--ghost"
                      onClick={async () => {
                        await navigator.clipboard.writeText(code).catch(() => {});
                        onToast(t("copied"));
                      }}
                    >
                      <Copy size={15} /> {t("copyCode")}
                    </button>
                  </div>
                  <p className="small muted center mt-8">{t("memoryShared")}</p>
                </>
              )}
            </>
          ) : (
            <>
              <textarea
                className="gift-code"
                placeholder={t("memoryCodePlaceholder")}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              {error && <p className="small" style={{ color: "#c62828" }}>{error}</p>}
              <button className="btn btn--wide mt-12" onClick={redeem} disabled={!input.trim()}>
                {t("redeemMemory")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
