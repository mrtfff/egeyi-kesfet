import { useState } from "react";
import { Copy, Gift as GiftIcon, QrCode, Settings2, Sparkles, Trash2, UserPlus } from "lucide-react";
import { POIS, useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { achievementDefs, levelFromXp, levelProgress, levelTitle } from "../lib/game";
import { GIFT_ITEMS } from "../lib/gifts";
import { AchievementIcon } from "./Icon";
import { AddFriendModal } from "./AddFriendModal";
import { GiftModal } from "./GiftModal";
import type { Friend } from "../lib/types";

export function Profile({
  onOpenQR,
  onOpenSettings,
  onToast,
}: {
  onOpenQR: () => void;
  onOpenSettings: () => void;
  onToast: (msg: string) => void;
}) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const nickname = useStore((s) => s.nickname);
  const userId = useStore((s) => s.userId);
  const xp = useStore((s) => s.xp);
  const avatarSeed = useStore((s) => s.avatarSeed);
  const discoveries = useStore((s) => s.discoveries);
  const memories = useStore((s) => s.memories);
  const achievements = useStore((s) => s.achievements);
  const friends = useStore((s) => s.friends);
  const gifts = useStore((s) => s.gifts);
  const removeFriend = useStore((s) => s.removeFriend);
  const [addOpen, setAddOpen] = useState(false);
  const [giftFriend, setGiftFriend] = useState<Friend | null>(null);
  const [redeemOpen, setRedeemOpen] = useState(false);

  const state = useStore();
  const level = levelFromXp(xp);
  const prog = levelProgress(xp);
  const defs = achievementDefs(POIS);
  const unlocked = Object.keys(achievements).length;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(userId);
      onToast(t("copied"));
    } catch {
      onToast(userId);
    }
  };

  const initial = (nickname || "E").trim().charAt(0).toUpperCase();
  const c1 = `hsl(${avatarSeed}, 62%, 42%)`;
  const c2 = `hsl(${(avatarSeed + 48) % 360}, 55%, 30%)`;

  return (
    <div className="screen">
      <div className="screen-head" style={{ display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <h1>{t("profileTitle")}</h1>
        </div>
        <button className="icon-btn" onClick={onOpenSettings} aria-label={t("settings")}>
          <Settings2 size={19} />
        </button>
      </div>

      <div className="profile-hero">
        <div className="profile-hero__top">
          <span className="avatar" style={{ background: `linear-gradient(150deg, ${c1}, ${c2})` }}>
            {initial}
          </span>
          <div>
            <div className="profile-hero__name">{nickname || t("you")}</div>
            <div className="profile-hero__level">
              {t("level")} {level} · {levelTitle(xp, lang)}
            </div>
          </div>
        </div>
        <div className="profile-hero__xp">
          <span>{xp} XP</span>
          <span>
            {prog.pct >= 100 ? "MAX" : `${prog.next} XP`}
          </span>
        </div>
        <div className="bar">
          <i style={{ width: `${prog.pct}%` }} />
        </div>
      </div>

      <div className="stats-row" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <div className="stat">
          <b>{Object.keys(discoveries).length}</b>
          <span>{t("statDiscoveries")}</span>
        </div>
        <div className="stat">
          <b>{memories.length}</b>
          <span>{t("statMemories")}</span>
        </div>
        <div className="stat">
          <b>{unlocked}</b>
          <span>{t("statBadges")}</span>
        </div>
        <div className="stat">
          <b>{friends.length}</b>
          <span>{t("statFriends")}</span>
        </div>
      </div>

      <div className="id-card">
        <div style={{ flex: 1 }}>
          <div className="id-card__label">{t("idLabel")}</div>
          <div className="id-card__value">{userId}</div>
        </div>
        <button className="icon-btn" onClick={copy} aria-label={t("copyId")}>
          <Copy size={16} />
        </button>
        <button className="id-card__qr" onClick={onOpenQR} aria-label={t("qrTitle")}>
          <QrCode size={20} />
        </button>
      </div>

      <div className="section-title">
        <h2>
          <Sparkles size={14} style={{ verticalAlign: -2, marginRight: 4 }} />
          {t("badges")}
        </h2>
        <span>
          {unlocked}/{defs.length}
        </span>
      </div>
      <div className="badge-grid">
        {defs.map((b) => {
          const got = Boolean(achievements[b.id]);
          const cur = Math.min(b.progress(state), b.target);
          return (
            <div className={`badge ${got ? "" : "is-locked"}`} key={b.id} title={`${b.desc[lang]} (${cur}/${b.target})`}>
              <span className="badge__icon">
                <AchievementIcon icon={b.icon} size={16} />
              </span>
              <b>{b.name[lang]}</b>
              {!got && (
                <span style={{ fontSize: 9, color: "var(--color-text-subtle)" }}>
                  {cur}/{b.target}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="section-title">
        <h2>{t("friendsTitle")}</h2>
        <button className="btn btn--ghost btn--sm" onClick={() => setAddOpen(true)}>
          <UserPlus size={14} /> {t("addFriend")}
        </button>
      </div>
      <div className="card" style={{ padding: "4px 14px" }}>
        {friends.length === 0 ? (
          <p className="small muted" style={{ margin: "10px 0 12px" }}>
            {t("noFriends")}
          </p>
        ) : (
          friends.map((f) => (
            <div className="friend-row" key={f.id}>
              <span
                className="friend-avatar"
                style={{ background: `linear-gradient(150deg, hsl(${f.avatarSeed},62%,42%), hsl(${(f.avatarSeed + 48) % 360},55%,30%))` }}
              >
                {f.nickname.charAt(0).toUpperCase()}
              </span>
              <div className="friend-meta">
                <b>{f.nickname}</b>
                <span>{f.xp > 0 ? `${f.xp} XP` : "—"}</span>
              </div>
              <button className="icon-btn" onClick={() => setGiftFriend(f)} aria-label={t("sendGift")}>
                <GiftIcon size={16} />
              </button>
              <button className="icon-btn" onClick={() => removeFriend(f.id)} aria-label={t("removeFriend")}>
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="section-title">
        <h2>{t("leaderboard")}</h2>
      </div>
      <div className="card" style={{ padding: "4px 14px" }}>
        <div className="leaderboard">
          {[{ id: userId, nickname: nickname || t("you"), xp, you: true }, ...friends.map((f) => ({ ...f, you: false }))]
            .sort((a, b) => b.xp - a.xp)
            .map((row, i) => (
              <div className="leader-row" key={row.id}>
                <span className="leader-row__rank">{i + 1}</span>
                <span className="leader-row__name">
                  {row.nickname} {row.you && <span className="muted small">({t("you")})</span>}
                </span>
                <span className="leader-row__xp">{row.xp > 0 ? `${row.xp} XP` : "—"}</span>
              </div>
            ))}
        </div>
      </div>

      <div className="section-title">
        <h2>{t("receivedGifts")}</h2>
        <button className="btn btn--ghost btn--sm" onClick={() => setRedeemOpen(true)}>
          <GiftIcon size={14} /> {t("redeemGift")}
        </button>
      </div>
      <div className="card" style={{ padding: "4px 14px" }}>
        {gifts.length === 0 ? (
          <p className="small muted" style={{ margin: "10px 0 12px" }}>
            {t("noGifts")}
          </p>
        ) : (
          gifts.map((g) => {
            const item = GIFT_ITEMS.find((x) => x.id === g.item);
            return (
              <div className="friend-row" key={g.id}>
                <span className="friend-avatar" style={{ background: "var(--ege-turkuaz-100)", color: "var(--ege-navy-600)" }}>
                  <GiftIcon size={16} />
                </span>
                <div className="friend-meta">
                  <b>{item ? t(item.label) : g.item}</b>
                  <span>{g.fromName}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      <button className="btn btn--ghost btn--wide mt-16" onClick={onOpenSettings}>
        <Settings2 size={15} /> {t("settings")}
      </button>

      {addOpen && <AddFriendModal onClose={() => setAddOpen(false)} onToast={onToast} />}
      {giftFriend && (
        <GiftModal mode="send" friend={giftFriend} onClose={() => setGiftFriend(null)} onToast={onToast} />
      )}
      {redeemOpen && <GiftModal mode="redeem" onClose={() => setRedeemOpen(false)} onToast={onToast} />}
    </div>
  );
}
