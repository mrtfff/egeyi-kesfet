import { useEffect, useState } from "react";
import { BookHeart, LayoutGrid, Map as MapIcon, Settings2, UserRound, X } from "lucide-react";
import logo from "../../brand/logo/ege-logo-1200.png";
import { POIS, useStore } from "./lib/store";
import { useEffectiveTheme, useT } from "./lib/hooks";
import { levelFromXp } from "./lib/game";
import { setSoundEnabled, unlockAudio } from "./lib/audio";
import { Onboarding } from "./components/Onboarding";
import { MapScreen } from "./components/MapScreen";
import { Collection } from "./components/Collection";
import { Memories } from "./components/Memories";
import { Profile } from "./components/Profile";
import { Settings } from "./components/Settings";
import { DiscoveryModal } from "./components/DiscoveryModal";
import { ShareModal } from "./components/ShareModal";
import { QRModal } from "./components/QRModal";
import type { Poi } from "./lib/types";

type Tab = "map" | "collection" | "memories" | "profile";

export default function App() {
  const t = useT();
  const hydrate = useStore((s) => s.hydrate);
  const hydrated = useStore((s) => s.hydrated);
  const onboarded = useStore((s) => s.onboarded);
  const lang = useStore((s) => s.lang);
  const xp = useStore((s) => s.xp);
  const mode = useStore((s) => s.mode);
  const settings = useStore((s) => s.settings);
  const discoveries = useStore((s) => s.discoveries);
  const memories = useStore((s) => s.memories);
  const theme = useEffectiveTheme();

  const [tab, setTab] = useState<Tab>("map");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [discoverId, setDiscoverId] = useState<string | null>(null);
  const [share, setShare] = useState<{ poi: Poi; note?: string } | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(settings.reducedMotion);
  }, [settings.reducedMotion]);

  useEffect(() => {
    if (!onboarded) {
      setSettingsOpen(false);
      setTab("map");
    }
  }, [onboarded]);

  useEffect(() => {
    const onFirst = () => {
      if (settings.sound) {
        unlockAudio();
      }
    };
    document.addEventListener("click", onFirst, { once: true });
    return () => document.removeEventListener("click", onFirst);
  }, [settings.sound]);

  useEffect(() => {
    setSoundEnabled(settings.sound);
  }, [settings.sound]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  if (!hydrated) {
    return (
      <div className="app">
        <div className="onboard" style={{ alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
            <img src={logo} alt="" style={{ width: 96, height: 96, animation: "pop .6s ease" }} />
            <p style={{ color: "#b9e4f5", fontSize: 13, marginTop: 14 }}>Ege’yi Keşfet</p>
          </div>
        </div>
      </div>
    );
  }

  if (!onboarded) {
    return (
      <div className="app">
        <Onboarding />
      </div>
    );
  }

  const level = levelFromXp(xp);
  const undiscovered = POIS.length - Object.keys(discoveries).length;

  const header = (
    <header className="app-header">
      <img className="app-header__logo" src={logo} alt="" />
      <div className="app-header__title">
        <b>{t("appName")}</b>
        <span>{t("tagline")}</span>
      </div>
      <div className="app-header__spacer" />
      <span className="mode-dot">{mode === "demo" ? t("demoBadge") : t("realBadge")}</span>
      <span className="level-pill">Lv {level} · {xp} XP</span>
      <button className="icon-btn" onClick={() => setSettingsOpen(true)} aria-label={t("settings")}>
        <Settings2 size={18} />
      </button>
    </header>
  );

  const tabbar = (
    <nav className="tabbar">
      {(
        [
          ["map", MapIcon, t("explore"), 0],
          ["collection", LayoutGrid, t("collection"), undiscovered],
          ["memories", BookHeart, t("memories"), memories.length],
          ["profile", UserRound, t("profile"), 0],
        ] as [Tab, typeof MapIcon, string, number][]
      ).map(([id, Icon, label, badge]) => (
        <button
          key={id}
          className={`tab ${tab === id ? "is-active" : ""}`}
          onClick={() => setTab(id)}
          aria-current={tab === id ? "page" : undefined}
        >
          <Icon size={20} strokeWidth={tab === id ? 2.4 : 2} />
          <span>{label}</span>
          {badge > 0 && id !== "memories" && <span className="tab__badge">{badge}</span>}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="app">
      {!settingsOpen && header}

      {settingsOpen ? (
        <Settings
          onBack={() => setSettingsOpen(false)}
          onToast={showToast}
        />
      ) : tab === "map" ? (
        <MapScreen theme={theme} onDiscover={(id) => setDiscoverId(id)} />
      ) : tab === "collection" ? (
        <Collection onOpenPoi={(id) => setDiscoverId(id)} />
      ) : tab === "memories" ? (
        <Memories onShare={(poi, note) => setShare({ poi, note })} onToast={showToast} />
      ) : (
        <Profile
          onOpenQR={() => setQrOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          onToast={showToast}
        />
      )}

      {!settingsOpen && tabbar}

      {discoverId && (
        <DiscoveryModal
          poiId={discoverId}
          onClose={() => setDiscoverId(null)}
          onShare={(poi, note) => {
            setDiscoverId(null);
            setShare({ poi, note });
          }}
        />
      )}

      {share && <ShareModal poi={share.poi} note={share.note} onClose={() => setShare(null)} />}

      {qrOpen && <QRModal onClose={() => setQrOpen(false)} onToast={showToast} />}

      {toast && (
        <div className="toast">
          <span>{toast}</span>
          <button
            style={{ background: "none", border: 0, color: "#a7a7c3", cursor: "pointer" }}
            onClick={() => setToast(null)}
            aria-label={t("close")}
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
