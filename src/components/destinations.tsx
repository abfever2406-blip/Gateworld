import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, MapPin } from "lucide-react";
import {
  categoryKey,
  continentKey,
  destinations,
  tx,
  type Category,
  type Continent,
  type Destination,
} from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";
import { useStore, useHydrated } from "@/lib/store";
import { Modal, SectionIcon, Stars } from "@/components/ui";

const continents: Array<Continent | "all"> = ["all", "america", "europe", "africa", "asia", "oceania"];
const categories: Array<Category | "all"> = ["all", "beach", "culture", "adventure", "city"];

function Photo({ dest, alt, className }: { dest: Destination; alt: string; className?: string }) {
  return (
    <img
      className={className}
      src={dest.image}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={(event) => {
        const img = event.currentTarget;
        if (img.dataset.fallback === "1") return;
        img.dataset.fallback = "1";
        img.src = dest.fallback;
      }}
    />
  );
}

export function Destinations({
  onMap,
  onPlan,
}: {
  onMap: (id: string) => void;
  onPlan: (id: string) => void;
}) {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState<Continent | "all">("all");
  const [category, setCategory] = useState<Category | "all">("all");
  const [favOnly, setFavOnly] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [timeline, setTimeline] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => setTimeline(CSS.supports("animation-timeline: scroll()")), []);
  const reviews = useStore((s) => s.reviews);
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const notify = useStore((s) => s.notify);
  const hydrated = useHydrated();
  const favs = hydrated ? favorites : [];

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      if (continent !== "all" && d.continent !== continent) return false;
      if (category !== "all" && d.category !== category) return false;
      if (favOnly && hydrated && !favorites.includes(d.id)) return false;
      if (!q) return true;
      const blob = [
        d.name.es,
        d.name.en,
        d.country.es,
        d.country.en,
        d.summary.es,
        d.summary.en,
        d.season.es,
        d.season.en,
        ...d.highlights.flatMap((h) => [h.es, h.en]),
        ...d.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((word) => blob.includes(word));
    });
  }, [query, continent, category, favOnly, hydrated, favorites]);

  const open = destinations.find((d) => d.id === openId) ?? null;
  const related = open ? reviews.filter((r) => r.destinationId === open.id) : [];

  const scrollByCard = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 400), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <section id="destinos" className="section">
      <div className="section-head">
        <h2><SectionIcon name="destinos" />{t("destTitle")}</h2>
        <p>{t("destLead")}</p>
      </div>
      <div className="toolbar">
        <label className="search">
          {t("destSearch")}
          <input value={query} placeholder={t("destSearchPh")} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="chips" style={{ marginBottom: "0.7rem" }}>
        {continents.map((id) => (
          <button key={id} type="button" className="chip" aria-pressed={continent === id} onClick={() => setContinent(id)}>
            {t(continentKey(id))}
          </button>
        ))}
      </div>
      <div className="chips" style={{ marginBottom: "1rem" }}>
        {categories.map((id) => (
          <button key={id} type="button" className="chip" aria-pressed={category === id} onClick={() => setCategory(id)}>
            {t(categoryKey(id) as MessageKey)}
          </button>
        ))}
        <button type="button" className="chip" aria-pressed={favOnly} onClick={() => setFavOnly((v) => !v)}>
          <Heart size={14} aria-hidden="true" fill={favOnly ? "currentColor" : "none"} /> {t("favOnly")}
          {hydrated ? ` (${favorites.length})` : ""}
        </button>
      </div>
      {list.length === 0 ? (
        <div className="empty" role="status">
          {favOnly && !query && continent === "all" && category === "all" ? t("favEmpty") : t("destEmpty")}
        </div>
      ) : (
        <div className="rail-wrap">
          <button type="button" className="icon-btn arrow arrow-l" aria-label={t("destPrev")} onClick={() => scrollByCard(-1)}>
            <ChevronLeft />
          </button>
          <div
            ref={rail}
            className="rail"
            onScroll={onScroll}
            tabIndex={0}
            aria-label={t("destScroll")}
          >
            {list.map((d) => {
              const saved = favs.includes(d.id);
              return (
              <article key={d.id} className="dest-card">
                <Photo dest={d} alt="" className="dest-photo" />
                <div className="dest-shade" />
                <button
                  type="button"
                  className={`heart ${saved ? "on" : ""}`}
                  aria-pressed={saved}
                  aria-label={saved ? t("favSaved") : t("favSave")}
                  onClick={() => {
                    toggleFavorite(d.id);
                    notify(saved ? t("favOff") : t("favOn"));
                  }}
                >
                  <Heart size={18} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
                </button>
                <div className="dest-glass">
                  <p className="dest-kicker">
                    {tx(lang, d.country)} · {t(categoryKey(d.category))}
                  </p>
                  <h3>{tx(lang, d.name)}</h3>
                  <p className="dest-sum">{tx(lang, d.summary)}</p>
                  <p className="dest-meta">
                    <MapPin size={14} aria-hidden="true" /> {tx(lang, d.season)}
                  </p>
                  <div className="dest-actions">
                    <button type="button" className="btn" onClick={() => onMap(d.id)}>
                      {t("destMap")}
                    </button>
                    <button type="button" className="btn btn-soft" onClick={() => setOpenId(d.id)}>
                      {t("destDetails")}
                    </button>
                    <button type="button" className="btn btn-white" onClick={() => onPlan(d.id)}>
                      {t("destAdd")}
                    </button>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
          <button type="button" className="icon-btn arrow arrow-r" aria-label={t("destNext")} onClick={() => scrollByCard(1)}>
            <ChevronRight />
          </button>
          <div className="rail-meter" aria-hidden="true">
            <span style={timeline ? undefined : { transform: `scaleX(${Math.max(progress, list.length > 1 ? 0.08 : 1)})` }} />
          </div>
        </div>
      )}
      <Modal open={!!open} title={open ? tx(lang, open.name) : ""} closeLabel={t("commonClose")} onClose={() => setOpenId(null)}>
        {open ? (
          <div>
            <Photo dest={open} alt={tx(lang, open.name)} className="cover" />
            <p className="kicker">
              {tx(lang, open.country)} · {t(categoryKey(open.category))}
            </p>
            <p>{tx(lang, open.summary)}</p>
            <h4>{t("detailHighlights")}</h4>
            <ul>
              {open.highlights.map((h) => (
                <li key={h.es}>{tx(lang, h)}</li>
              ))}
            </ul>
            <dl className="dl">
              <dt>{t("detailSeason")}</dt>
              <dd>{tx(lang, open.season)}</dd>
              <dt>{t("detailLang")}</dt>
              <dd>{tx(lang, open.language)}</dd>
              <dt>{t("detailCurrency")}</dt>
              <dd>{tx(lang, open.currency)}</dd>
              <dt>{t("detailClimate")}</dt>
              <dd>{tx(lang, open.climate)}</dd>
            </dl>
            {open.stays.length ? (
              <>
                <h4>{t("detailStay")}</h4>
                <ul>
                  {open.stays.map((s) => (
                    <li key={s.name}>
                      <strong>{s.name}</strong> · {tx(lang, s.address)}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {open.activities.length ? (
              <>
                <h4>{t("detailActivities")}</h4>
                <ul>
                  {open.activities.map((a) => (
                    <li key={a.name.es}>
                      <strong>{tx(lang, a.name)}</strong> — {tx(lang, a.description)}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {open.references.length ? (
              <>
                <h4>{t("detailRefs")}</h4>
                <ul>
                  {open.references.map((r) => (
                    <li key={r.es}>{tx(lang, r)}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <h4>{t("detailReviews")}</h4>
            {related.length === 0 ? (
              <p className="muted">{t("detailNoReviews")}</p>
            ) : (
              related.map((r) => (
                <article key={r.id} className="trip">
                  <strong>{r.author}</strong> {r.demo ? <span className="badge">{t("revDemo")}</span> : null}
                  <div>
                    <Stars value={r.rating} label={`${r.rating}/5`} />
                  </div>
                  <p>{lang === "en" && r.textEn ? r.textEn : r.text}</p>
                </article>
              ))
            )}
            <div className="actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setOpenId(null);
                  onMap(open.id);
                }}
              >
                {t("destMap")}
              </button>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => {
                  setOpenId(null);
                  onPlan(open.id);
                }}
              >
                {t("destAdd")}
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
