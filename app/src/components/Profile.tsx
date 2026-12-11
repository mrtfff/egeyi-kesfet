import { Copy, QrCode, Settings2, Sparkles } from "lucide-react";
import { POIS, useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { achievementDefs, levelFromXp, levelProgress, levelTitle } from "../lib/game";
import { AchievementIcon } from "./Icon";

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
          <b>0</b>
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
        <h2>{t("leaderboard")}</h2>
        <span>{t("comingSoon")}</span>
      </div>
      <div className="card" style={{ padding: "4px 14px" }}>
        <div className="leaderboard">
          <div className="leader-row">
            <span className="leader-row__rank">1</span>
            <span className="leader-row__name">
              {nickname || t("you")} <span className="muted small">({t("you")})</span>
            </span>
            <span className="leader-row__xp">{xp} XP</span>
          </div>
        </div>
        <p className="small muted" style={{ margin: "0 0 12px", paddingLeft: 30 }}>
          {t("noFriends")}
        </p>
        <button className="btn btn--ghost btn--wide btn--sm" style={{ marginBottom: 10 }} onClick={onOpenQR}>
          <QrCode size={14} /> {t("addFriend")}
        </button>
      </div>

      <button className="btn btn--ghost btn--wide mt-16" onClick={onOpenSettings}>
        <Settings2 size={15} /> {t("settings")}
      </button>
    </div>
  );
}
