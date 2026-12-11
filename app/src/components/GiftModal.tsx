import { useState } from "react";
import QRCode from "qrcode";
import { BookOpen, Coffee, Copy, Flower2, Gift, Star, X } from "lucide-react";
import { useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { decodeGift, encodeGift, GIFT_ITEMS } from "../lib/gifts";
import type { Friend, GiftItem } from "../lib/types";

const ICONS = { coffee: Coffee, flower: Flower2, star: Star, book: BookOpen };

export function GiftModal({
  mode,
  friend,
  onClose,
  onToast,
}: {
  mode: "send" | "redeem";
  friend?: Friend;
  onClose: () => void;
  onToast: (m: string) => void;
}) {
  const t = useT();
  const userId = useStore((s) => s.userId);
  const nickname = useStore((s) => s.nickname);
  const redeemGift = useStore((s) => s.redeemGift);
  const [item, setItem] = useState<GiftItem>("kahve");
  const [code, setCode] = useState("");
  const [qr, setQr] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const makeGift = async () => {
    if (!friend) return;
    const gift = {
      id: `gift-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fromId: userId,
      fromName: nickname,
      toId: friend.id,
      toName: friend.nickname,
      item,
      createdAt: Date.now(),
    };
    const c = encodeGift(gift);
    setCode(c);
    setQr(await QRCode.toDataURL(c, { margin: 1, width: 420, errorCorrectionLevel: "M" }));
  };

  const redeem = () => {
    setError(null);
    const gift = decodeGift(input);
    if (!gift) {
      setError(t("invalidCode"));
      return;
    }
    const ok = redeemGift(gift);
    if (!ok) {
      setError(t("invalidCode"));
      return;
    }
    onToast(t("giftReceived"));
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
            <Gift size={18} style={{ verticalAlign: -3, marginRight: 6 }} />
            {mode === "send" ? t("sendGift") : t("redeemGift")}
          </h2>
          <p className="small muted" style={{ margin: "0 0 14px" }}>
            {mode === "send" && friend ? `${friend.nickname} · ${t("giftCode")}` : t("giftCode")}
          </p>

          {mode === "send" ? (
            <>
              <div className="gift-grid">
                {GIFT_ITEMS.map((g) => {
                  const Icon = ICONS[g.icon];
                  return (
                    <button
                      key={g.id}
                      className={`gift-item ${item === g.id ? "is-active" : ""}`}
                      onClick={() => setItem(g.id)}
                    >
                      <Icon size={20} />
                      <span>{t(g.label)}</span>
                    </button>
                  );
                })}
              </div>
              {!code ? (
                <button className="btn btn--wide mt-12" onClick={() => void makeGift()}>
                  {t("createGiftCode")}
                </button>
              ) : (
                <>
                  {qr && <div className="qr-wrap" style={{ marginTop: 12 }}><img src={qr} alt={t("giftCode")} /></div>}
                  <textarea className="gift-code" readOnly value={code} onFocus={(e) => e.currentTarget.select()} />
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
                  <p className="small muted center mt-8">{t("giftSent")}</p>
                </>
              )}
            </>
          ) : (
            <>
              <textarea
                className="gift-code"
                placeholder={t("giftCodePlaceholder")}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              {error && <p className="small" style={{ color: "#c62828" }}>{error}</p>}
              <button className="btn btn--wide mt-12" onClick={redeem} disabled={!input.trim()}>
                {t("redeemGift")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
