import { useState } from "react";
import { BookHeart, Globe2, Map, MapPin, Navigation, Share2, Sparkles } from "lucide-react";
import logo from "../../../brand/logo/ege-logo-1200.png";
import { useStore } from "../lib/store";
import { translate, type TranslationKey } from "../lib/i18n";
import type { Lang, Mode } from "../lib/types";
import { unlockAudio, setSoundEnabled } from "../lib/audio";

export function Onboarding() {
  const finish = useStore((s) => s.finishOnboarding);
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState<Lang>("tr");
  const t = (key: TranslationKey) => translate(lang, key);
  const [mode, setMode] = useState<Mode>("demo");
  const [nick, setNick] = useState("");
  const canBegin = nick.trim().length >= 2;

  const begin = () => {
    if (!canBegin) return;
    unlockAudio();
    setSoundEnabled(true);
    finish({ lang, mode, nickname: nick });
  };

  return (
    <div className="onboard">
      <div className="onboard__inner">
        <div className="onboard__brand">
          <img src={logo} alt="" />
          <span>Ege Üniversitesi · 1955</span>
        </div>

        <div className="onboard__body">
          {step === 0 && (
            <>
              <span className="pill" style={{ background: "rgba(81,214,247,.16)", color: "#b9e4f5" }}>
                <Globe2 size={13} /> {t("languageTitle")}
              </span>
              <h1>{t("welcomeTitle")}</h1>
              <p>{t("welcomeBody")}</p>
              <div className="lang-grid">
                <button className={`lang-card ${lang === "tr" ? "is-active" : ""}`} onClick={() => setLang("tr")}>
                  <span style={{ fontSize: 22 }}>🇹🇷</span>
                  <span>
                    <b>Türkçe</b>
                    <span>Türkçe devam et</span>
                  </span>
                </button>
                <button className={`lang-card ${lang === "en" ? "is-active" : ""}`} onClick={() => setLang("en")}>
                  <span style={{ fontSize: 22 }}>🇬🇧</span>
                  <span>
                    <b>English</b>
                    <span>Continue in English</span>
                  </span>
                </button>
              </div>
              <p className="small" style={{ color: "#7c7ba4" }}>{t("languageBody")}</p>
            </>
          )}

          {step === 1 && (
            <>
              <span className="pill" style={{ background: "rgba(81,214,247,.16)", color: "#b9e4f5" }}>
                <Sparkles size={13} /> {t("tagline")}
              </span>
              <h1>{t("welcomeTitle")}</h1>
              <div style={{ display: "grid", gap: 12, marginTop: 6 }}>
                {[
                  { icon: <MapPin size={20} />, title: t("intro1Title"), body: t("intro1Body") },
                  { icon: <BookHeart size={20} />, title: t("intro2Title"), body: t("intro2Body") },
                  { icon: <Share2 size={20} />, title: t("intro3Title"), body: t("intro3Body") },
                ].map((item) => (
                  <div key={item.title} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span
                      style={{
                        display: "grid",
                        placeItems: "center",
                        width: 40,
                        height: 40,
                        borderRadius: 13,
                        background: "rgba(81,214,247,.14)",
                        color: "#51d6f7",
                        flex: "0 0 auto",
                      }}
                    >
                      {item.icon}
                    </span>
                    <span>
                      <b style={{ display: "block", fontSize: 14 }}>{item.title}</b>
                      <span style={{ fontSize: 12.5, color: "#a7a7c3", lineHeight: 1.5 }}>{item.body}</span>
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <span className="pill" style={{ background: "rgba(81,214,247,.16)", color: "#b9e4f5" }}>
                <Navigation size={13} /> {t("modeTitle")}
              </span>
              <h1>{t("modeTitle")}</h1>
              <p>{t("modeBody")}</p>
              <button className={`mode-card ${mode === "demo" ? "is-active" : ""}`} onClick={() => setMode("demo")}>
                <Map size={20} />
                <span>
                  <b>{t("demo")}</b>
                  <span>{t("demoDesc")}</span>
                </span>
              </button>
              <button className={`mode-card ${mode === "real" ? "is-active" : ""}`} onClick={() => setMode("real")}>
                <Navigation size={20} />
                <span>
                  <b>{t("real")}</b>
                  <span>{t("realDesc")}</span>
                </span>
              </button>
              <div style={{ marginTop: 12 }}>
                <label htmlFor="nick">{t("nickLabel")}</label>
                <input
                  id="nick"
                  value={nick}
                  maxLength={24}
                  onChange={(e) => setNick(e.target.value)}
                  placeholder={t("nickPlaceholder")}
                  autoComplete="nickname"
                />
                {!canBegin && (
                  <p style={{ margin: "8px 2px 0", fontSize: 12, color: "#f3b0b0" }}>
                    {t("nickRequired")}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div style={{ marginTop: "auto", paddingTop: 20 }}>
          <div className="onboard__dots">
            {[0, 1, 2].map((i) => (
              <i key={i} className={i === step ? "on" : ""} />
            ))}
          </div>
          <div className="onboard__actions">
            {step > 0 && (
              <button className="btn btn--ghost" onClick={() => setStep((s) => s - 1)}>
                {t("back")}
              </button>
            )}
            {step < 2 ? (
              <button className="btn" style={{ flex: 1 }} onClick={() => setStep((s) => s + 1)}>
                {t("next")}
              </button>
            ) : (
              <button className="btn" style={{ flex: 1 }} onClick={begin} disabled={!canBegin}>
                {t("begin")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
