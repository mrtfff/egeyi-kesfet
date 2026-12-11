import { useRef } from "react";
import { ArrowLeft, Download, Trash2, Upload } from "lucide-react";
import { useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import type { Lang, Mode, Theme } from "../lib/types";
import { downloadBlob } from "../lib/share";
import { setSoundEnabled, unlockAudio } from "../lib/audio";

export function Settings({ onBack, onToast }: { onBack: () => void; onToast: (m: string) => void }) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const settings = useStore((s) => s.settings);
  const mode = useStore((s) => s.mode);
  const setLang = useStore((s) => s.setLang);
  const setMode = useStore((s) => s.setMode);
  const setSettings = useStore((s) => s.setSettings);
  const exportState = useStore((s) => s.exportState);
  const importState = useStore((s) => s.importState);
  const resetAll = useStore((s) => s.resetAll);
  const fileRef = useRef<HTMLInputElement>(null);

  const exportData = () => {
    const data = exportState();
    const blob = new Blob([JSON.stringify({ app: "egeyi-kesfet", version: 1, state: data }, null, 2)], {
      type: "application/json",
    });
    downloadBlob(blob, `egeyi-kesfet-yedek-${new Date().toISOString().slice(0, 10)}.json`);
    onToast(t("exportData"));
  };

  const importFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const ok = importState(parsed.state ?? parsed);
      onToast(ok ? t("imported") : t("importError"));
    } catch {
      onToast(t("importError"));
    }
  };

  return (
    <div className="screen">
      <div className="screen-head" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button className="icon-btn" onClick={onBack} aria-label={t("back")}>
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontSize: 24 }}>{t("settingsTitle")}</h1>
      </div>

      <div className="settings-group">
        <h2>{t("language")}</h2>
        <div className="settings-row">
          <span className="settings-row__label">{t("language")}</span>
          <div className="segmented">
            {([
              ["tr", "Türkçe"],
              ["en", "English"],
            ] as [Lang, string][]).map(([code, label]) => (
              <button key={code} className={lang === code ? "is-active" : ""} onClick={() => setLang(code)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="settings-group">
        <h2>{t("theme")}</h2>
        <div className="settings-row">
          <span className="settings-row__label">{t("theme")}</span>
          <div className="segmented">
            {([
              ["auto", t("auto")],
              ["light", t("light")],
              ["dark", t("dark")],
            ] as [Theme, string][]).map(([code, label]) => (
              <button
                key={code}
                className={settings.theme === code ? "is-active" : ""}
                onClick={() => setSettings({ theme: code })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="settings-row">
          <span className="settings-row__label">{t("sound")}</span>
          <button
            className={`switch ${settings.sound ? "is-on" : ""}`}
            aria-pressed={settings.sound}
            onClick={() => {
              const next = !settings.sound;
              setSettings({ sound: next });
              if (next) {
                unlockAudio();
                setSoundEnabled(true);
              } else {
                setSoundEnabled(false);
              }
            }}
          />
        </div>
        <div className="settings-row">
          <span className="settings-row__label">
            {t("reducedMotion")}
          </span>
          <button
            className={`switch ${settings.reducedMotion ? "is-on" : ""}`}
            aria-pressed={settings.reducedMotion}
            onClick={() => setSettings({ reducedMotion: !settings.reducedMotion })}
          />
        </div>
      </div>

      <div className="settings-group">
        <h2>{t("mode")}</h2>
        <div className="settings-row">
          <span className="settings-row__label">
            {mode === "demo" ? t("demoMode") : t("realMode")}
            <span className="settings-row__sub">{mode === "demo" ? t("demoDesc") : t("realDesc")}</span>
          </span>
          <div className="segmented">
            {([
              ["demo", t("demo")],
              ["real", t("real")],
            ] as [Mode, string][]).map(([code, label]) => (
              <button key={code} className={mode === code ? "is-active" : ""} onClick={() => setMode(code)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="settings-group">
        <h2>{t("data")}</h2>
        <div className="settings-row">
          <span className="settings-row__label">{t("exportData")}</span>
          <button className="icon-btn" onClick={exportData} aria-label={t("exportData")}>
            <Download size={17} />
          </button>
        </div>
        <div className="settings-row">
          <span className="settings-row__label">{t("importData")}</span>
          <button className="icon-btn" onClick={() => fileRef.current?.click()} aria-label={t("importData")}>
            <Upload size={17} />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importFile(f);
            }}
          />
        </div>
        <div className="settings-row danger-row">
          <span className="settings-row__label">{t("resetData")}</span>
          <button
            className="icon-btn"
            style={{ color: "#c62828" }}
            aria-label={t("resetData")}
            onClick={() => {
              if (window.confirm(t("resetConfirm"))) {
                void resetAll();
                onToast(t("resetDone"));
              }
            }}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="settings-group">
        <h2>{t("about")}</h2>
        <div className="card" style={{ padding: 14 }}>
          <p className="small" style={{ margin: 0, color: "var(--color-text-muted)", lineHeight: 1.55 }}>
            {t("aboutBody")}
          </p>
          <p className="small" style={{ margin: "10px 0 0", color: "var(--color-text-muted)", lineHeight: 1.55 }}>
            <b style={{ color: "var(--color-heading)" }}>{t("privacy")}:</b> {t("privacyBody")}
          </p>
          <p className="small" style={{ margin: "10px 0 0", color: "var(--color-text-muted)", lineHeight: 1.55 }}>
            <b style={{ color: "var(--color-heading)" }}>{t("sources")}:</b>{" "}
            <a href="https://www.ege.edu.tr/" target="_blank" rel="noreferrer">
              ege.edu.tr
            </a>{" "}
            ·{" "}
            <a href="https://www.openstreetmap.org/" target="_blank" rel="noreferrer">
              OpenStreetMap
            </a>{" "}
            ·{" "}
            <a href="https://www.ege.edu.tr/tr-4197/kurumsal_kimlik.html" target="_blank" rel="noreferrer">
              Kurumsal Kimlik
            </a>
          </p>
          <p className="small muted" style={{ margin: "10px 0 0" }}>
            v0.1 · {t("installHint")}
          </p>
        </div>
      </div>
    </div>
  );
}
