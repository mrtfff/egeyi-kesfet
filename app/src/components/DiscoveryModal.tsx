import { useMemo, useRef, useState } from "react";
import { Camera, Check, ChevronRight, Share2, Sparkles, X } from "lucide-react";
import { POIS, POI_MAP, useStore, type DiscoverResult } from "../lib/store";
import { useT } from "../lib/hooks";
import { achievementDefs, CATEGORY_LABELS } from "../lib/game";
import { CategoryIcon } from "./Icon";
import { chime } from "../lib/audio";
import logo from "../../../brand/logo/ege-logo-1200.png";
import type { Poi } from "../lib/types";

interface Props {
  poiId: string;
  onClose: () => void;
  onShare: (poi: Poi, note?: string) => void;
}

async function readPhoto(file: File): Promise<string | undefined> {
  if (!file.type.startsWith("image/")) return undefined;
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = dataUrl;
  });
  const max = 900;
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function DiscoveryModal({ poiId, onClose, onShare }: Props) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const discover = useStore((s) => s.discover);
  const existing = useStore((s) => s.discoveries[poiId]);
  const poi = POI_MAP.get(poiId);
  const [choice, setChoice] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<DiscoverResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const badges = useMemo(() => achievementDefs(POIS), []);
  if (!poi) return null;

  const pick = (i: number) => {
    if (result) return;
    setChoice(i);
    chime("tap");
  };

  const complete = () => {
    if (busy) return;
    setBusy(true);
    const correct = Boolean(poi.quiz && choice !== null && choice === poi.quiz.answer);
    const res = discover(poi.id, { note, photo, quizCorrect: correct });
    setResult(res);
    setBusy(false);
    chime(res.newBadges.length ? "badge" : "discover");
  };

  const showResult = Boolean(result);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal__close" onClick={onClose} aria-label={t("close")}>
          <X size={18} />
        </button>
        <div className="modal__hero">
          <div className="modal__cat">{CATEGORY_LABELS[poi.category][lang]}</div>
          <h2 className="modal__title">{poi.name[lang]}</h2>
          {existing && !showResult && (
            <div style={{ marginTop: 8, fontSize: 11.5, color: "#b9e4f5" }}>
              {t("already")} · {existing.count}×
            </div>
          )}
        </div>

        <div className="modal__body">
          {!showResult && (
            <>
              <p className="modal__story">{poi.story[lang]}</p>

              <div className="fact-box">
                <span className="fact-box__mark">?</span>
                <div>
                  <b>{t("fact")}</b>
                  <p>{poi.fact[lang]}</p>
                </div>
              </div>

              {poi.quiz && (
                <div className="quiz">
                  <h4>
                    {t("quiz")} <span className="muted small">· {t("quizReward")}</span>
                  </h4>
                  <p style={{ margin: "0 0 9px", fontSize: 13.5, fontWeight: 600 }}>{poi.quiz.question[lang]}</p>
                  <div className="quiz-options">
                    {poi.quiz.options.map((opt, i) => (
                      <button
                        key={i}
                        className={`quiz-option ${choice === i ? "is-selected" : ""} ${
                          result ? (i === poi.quiz!.answer ? "is-correct" : choice === i ? "is-wrong" : "") : ""
                        }`}
                        onClick={() => pick(i)}
                      >
                        <span className="quiz-option__key">{String.fromCharCode(65 + i)}</span>
                        <span>{opt[lang]}</span>
                        {choice === i && !result && <Check size={14} style={{ marginLeft: "auto" }} />}
                      </button>
                    ))}
                  </div>
                  {choice !== null && (
                    <p className="quiz-explain">{poi.quiz.explain[lang]}</p>
                  )}
                </div>
              )}

              <div className="note-field">
                <label htmlFor="note">{t("note")}</label>
                <textarea
                  id="note"
                  value={note}
                  maxLength={280}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t("notePlaceholder")}
                />
                <div className="photo-row">
                  {photo ? (
                    <img className="photo-thumb" src={photo} alt="" />
                  ) : null}
                  <button className="file-btn" onClick={() => fileRef.current?.click()} type="button">
                    <Camera size={13} /> {photo ? t("removePhoto") : t("addPhoto")}
                  </button>
                  {photo && (
                    <button className="file-btn" onClick={() => setPhoto(undefined)} type="button">
                      <X size={13} />
                    </button>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) setPhoto(await readPhoto(f));
                    }}
                  />
                </div>
              </div>

              <button className="btn btn--wide" onClick={complete} disabled={busy}>
                {existing ? t("visitAgain") : t("complete")} <ChevronRight size={16} />
              </button>
              <p className="center small muted mt-8">
                {t("demoBadge")}: {useStore.getState().mode === "demo" ? "✓" : "—"} · {t("offlineNote")}
              </p>
            </>
          )}

          {showResult && result && (
            <div className="result">
              <img className="result__seal" src={logo} alt="" />
              <h3>{result.repeat ? t("visitAgain") : t("discovered")}</h3>
              <p>{poi.name[lang]}</p>
              <div className="xp-pill">+{result.xp} XP</div>

              {poi.quiz && (
                <p className={`quiz-explain ${choice === null ? "" : result.quizCorrect ? "is-correct" : "is-wrong"}`}>
                  {choice === null
                    ? poi.quiz.explain[lang]
                    : `${result.quizCorrect ? t("correct") : t("wrong")} — ${poi.quiz.explain[lang]}`}
                </p>
              )}

              {result.levelUp && (
                <p className="center small" style={{ color: "var(--color-primary)", fontWeight: 800 }}>
                  <Sparkles size={13} style={{ verticalAlign: -2 }} /> {t("levelUp")}
                </p>
              )}

              {result.newBadges.map((id) => {
                const b = badges.find((x) => x.id === id);
                if (!b) return null;
                return (
                  <div className="new-badge" key={id}>
                    <span className="badge__icon">
                      <Sparkles size={16} />
                    </span>
                    <div>
                      <b>{t("newBadge")}: {b.name[lang]}</b>
                      <span>{b.desc[lang]}</span>
                    </div>
                  </div>
                );
              })}

              <div className="row mt-12">
                <button
                  className="btn btn--ghost"
                  onClick={() => onShare(poi, note)}
                >
                  <Share2 size={15} /> {t("share")}
                </button>
                <button className="btn" onClick={onClose}>
                  {t("close")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
