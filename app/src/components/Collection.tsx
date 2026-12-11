import { useMemo, useState } from "react";
import { Check, Lock } from "lucide-react";
import { POIS, useStore } from "../lib/store";
import { useT } from "../lib/hooks";
import { CATEGORY_COLORS, CATEGORY_LABELS, CATEGORY_ORDER } from "../lib/game";
import { CategoryIcon } from "./Icon";
import type { Category } from "../lib/types";

export function Collection({ onOpenPoi }: { onOpenPoi: (id: string) => void }) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const discoveries = useStore((s) => s.discoveries);
  const [filter, setFilter] = useState<Category | "all">("all");

  const count = Object.keys(discoveries).length;
  const pct = Math.round((count / POIS.length) * 100);
  const categories = useMemo(() => CATEGORY_ORDER.filter((c) => POIS.some((p) => p.category === c)), []);
  const list = POIS.filter((p) => filter === "all" || p.category === filter);

  return (
    <div className="screen">
      <div className="screen-head">
        <h1>{t("collectionTitle")}</h1>
        <p>{t("collectionBody")}</p>
      </div>

      <div className="progress-card">
        <div className="progress-card__num">
          {count}
          <small> / {POIS.length}</small>
        </div>
        <div className="progress-card__meta">
          <b>{t("discoveredOf")}</b>
          <div className="bar">
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#b9e4f5" }}>{pct}%</div>
      </div>

      <div className="chip-row">
        <button className={`chip ${filter === "all" ? "is-active" : ""}`} onClick={() => setFilter("all")}>
          {t("filterAll")}
        </button>
        {categories.map((c) => (
          <button key={c} className={`chip ${filter === c ? "is-active" : ""}`} onClick={() => setFilter(c)}>
            {CATEGORY_LABELS[c][lang]}
          </button>
        ))}
      </div>

      <div className="collection-grid">
        {list.map((poi) => {
          const found = Boolean(discoveries[poi.id]);
          return (
            <button
              key={poi.id}
              className={`poi-card ${found ? "" : "is-locked"}`}
              onClick={() => found && onOpenPoi(poi.id)}
              aria-disabled={!found}
            >
              {found && (
                <span className="poi-card__check">
                  <Check size={12} />
                </span>
              )}
              <span
                className="poi-card__icon"
                style={{ backgroundColor: CATEGORY_COLORS[poi.category] }}
              >
                {found ? <CategoryIcon category={poi.category} size={19} /> : <Lock size={16} />}
              </span>
              <span className="poi-card__name">{found ? poi.name[lang] : t("locked")}</span>
              <span className="poi-card__cat">{CATEGORY_LABELS[poi.category][lang]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
