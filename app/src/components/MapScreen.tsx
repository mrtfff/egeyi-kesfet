import { useEffect, useMemo, useState } from "react";
import { Check, Navigation, Target } from "lucide-react";
import { useStore, POIS } from "../lib/store";
import { useT } from "../lib/hooks";
import { CATEGORY_COLORS, CATEGORY_LABELS, CATEGORY_ORDER, dailyQuests, distanceMeters, formatDistance } from "../lib/game";
import { MapView, type UserLocation } from "./MapView";
import { CategoryIcon } from "./Icon";
import type { Category, Poi } from "../lib/types";
import { chime } from "../lib/audio";

interface Props {
  theme: "light" | "dark";
  onDiscover: (poiId: string) => void;
}

const CAMPUS = { lat: 38.4575, lng: 27.2265 };

export function MapScreen({ theme, onDiscover }: Props) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const mode = useStore((s) => s.mode);
  const discoveries = useStore((s) => s.discoveries);
  const userId = useStore((s) => s.userId);
  const xp = useStore((s) => s.xp);
  const setMode = useStore((s) => s.setMode);
  const daily = useStore((s) => s.daily);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [userLoc, setUserLoc] = useState<UserLocation | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const quests = useMemo(
    () => dailyQuests(useStore.getState(), POIS),
    [daily, discoveries, userId, xp]
  );

  useEffect(() => {
    useStore.getState().ensureDailyQuests();
  }, []);

  const categories = useMemo(() => CATEGORY_ORDER.filter((c) => POIS.some((p) => p.category === c)), []);
  const visible = useMemo(
    () => (filter === "all" ? POIS : POIS.filter((p) => p.category === filter)),
    [filter]
  );

  const selected = selectedId ? POIS.find((p) => p.id === selectedId) ?? null : null;
  const origin = userLoc ?? CAMPUS;
  const nearest = useMemo(() => {
    const pool = visible.filter((p) => !discoveries[p.id]);
    const list = pool.length ? pool : visible;
    return [...list].sort((a, b) => distanceMeters(origin, a) - distanceMeters(origin, b))[0];
  }, [discoveries, origin.lat, origin.lng, visible]);

  const poi = selected;
  const dist = poi ? distanceMeters(origin, poi) : 0;
  const discovered = poi ? Boolean(discoveries[poi.id]) : false;
  const inRange = dist <= (poi?.radius ?? 30) + (userLoc?.accuracy ?? 0) * 0.5;
  const canDiscover = mode === "demo" || inRange;

  useEffect(() => {
    if (Object.keys(discoveries).length > 0) return;
    setToast(t("mapHint"));
    const id = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = (id: string | null) => {
    setSelectedId(id);
    if (id) chime("tap");
  };

  const handleDiscoverClick = () => {
    if (!poi) return;
    if (mode === "real" && !inRange) {
      setToast(t("tooFar"));
      setTimeout(() => setToast(null), 2600);
      return;
    }
    onDiscover(poi.id);
  };

  return (
    <div className="map-screen">
      <MapView
        pois={visible}
        discoveries={discoveries}
        selectedId={selectedId}
        onSelect={handleSelect}
        theme={theme}
        mode={mode}
        lang={lang}
        fitKey={filter}
        onLocation={(loc, err) => {
          setUserLoc(loc);
          if (err && err !== "unsupported") {
            setToast(t("locationDenied"));
            setTimeout(() => setToast(null), 3200);
          }
        }}
      />

      <div className="map-top">
        <button
          className={`filter-chip ${filter === "all" ? "is-active" : ""}`}
          onClick={() => {
            setFilter("all");
            setSelectedId(null);
          }}
        >
          {t("filterAll")} <span className="filter-chip__count">{POIS.length}</span>
        </button>
        {categories.map((c) => {
          const n = POIS.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              className={`filter-chip ${filter === c ? "is-active" : ""}`}
              onClick={() => {
                setFilter(filter === c ? "all" : c);
                setSelectedId(null);
              }}
            >
              {CATEGORY_LABELS[c][lang]} <span className="filter-chip__count">{n}</span>
            </button>
          );
        })}
      </div>

      {toast && <div className="map-toast">{toast}</div>}

      <div className="map-sheet">
        <div className="quest-bar">
          <span className="quest-bar__label">
            <Target size={12} /> {t("today")}
          </span>
          <div className="quest-bar__items">
            {quests.map((q) => {
              const p = POIS.find((x) => x.id === q.poiId);
              if (!p) return null;
              return (
                <button
                  key={q.poiId}
                  className={`quest-dot ${q.done ? "is-done" : ""}`}
                  onClick={() => {
                    setSelectedId(p.id);
                    chime("tap");
                  }}
                >
                  {q.done && <Check size={10} />} {p.name[lang]}
                </button>
              );
            })}
          </div>
          <span className="quest-bar__count">{quests.filter((q) => q.done).length}/3</span>
        </div>

        {poi && (
          <div className="poi-sheet" key={poi.id}>
            <div className="poi-sheet__top">
              <span className="cat-dot" style={{ backgroundColor: CATEGORY_COLORS[poi.category] }}>
                <CategoryIcon category={poi.category} size={20} />
              </span>
              <div className="poi-sheet__meta">
                <div className="poi-sheet__cat">{CATEGORY_LABELS[poi.category][lang]}</div>
                <h2 className="poi-sheet__name">{poi.name[lang]}</h2>
              </div>
              {discovered ? (
                <span className="done-tag">
                  <Check size={11} /> {t("discovered")}
                </span>
              ) : (
                <span className="poi-sheet__dist">
                  <Navigation size={11} style={{ verticalAlign: -1, marginRight: 3 }} />
                  {formatDistance(dist, lang)}
                </span>
              )}
            </div>
            <p className="poi-sheet__story">{poi.story[lang]}</p>
            <div className="poi-sheet__row">
              {mode === "real" && !inRange && !discovered ? (
                <button className="btn btn--ghost btn--sm" onClick={() => setMode("demo")}>
                  {t("openDemo")}
                </button>
              ) : null}
              <button className="btn" onClick={handleDiscoverClick} disabled={!canDiscover && !discovered}>
                {discovered ? t("visitAgain") : t("discover")}
              </button>
            </div>
          </div>
        )}

        {!poi && (
          <div className="poi-sheet poi-sheet--empty">
            <span className="poi-empty__icon">
              <Target size={20} />
            </span>
            <div className="poi-empty__body">
              <div className="poi-sheet__cat">{t("mapHint")}</div>
              <h2 className="poi-sheet__name">{t("chooseStop")}</h2>
              <p className="poi-empty__text">{t("chooseStopBody")}</p>
              {nearest && (
                <button
                  className="btn btn--ghost btn--sm mt-8"
                  onClick={() => {
                    setSelectedId(nearest.id);
                    chime("tap");
                  }}
                >
                  {t("findNearest")} · {nearest.name[lang]}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

