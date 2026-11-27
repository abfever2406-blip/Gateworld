import { useMemo, useState } from "react";
import { destinations, findDestination, tx } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { seedReviews, useHydrated, useStore } from "@/lib/store";
import { SectionIcon, Stars } from "@/components/ui";

export function Community() {
  const { t, lang } = useI18n();
  const hydrated = useHydrated();
  const stored = useStore((s) => s.reviews);
  const reviews = hydrated ? stored : seedReviews;
  const addReview = useStore((s) => s.addReview);
  const removeReview = useStore((s) => s.removeReview);
  const profileName = useStore((s) => s.profileName);
  const setProfileName = useStore((s) => s.setProfileName);
  const [destinationId, setDestinationId] = useState("all");
  const [sort, setSort] = useState<"new" | "top">("new");
  const [name, setName] = useState("");
  const [place, setPlace] = useState(destinations[0]?.id ?? "");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const visible = useMemo(() => {
    const rows = reviews.filter((r) => destinationId === "all" || r.destinationId === destinationId);
    return [...rows].sort((a, b) => (sort === "top" ? b.rating - a.rating || b.createdAt.localeCompare(a.createdAt) : b.createdAt.localeCompare(a.createdAt)));
  }, [reviews, destinationId, sort]);

  const publish = () => {
    const author = (name || profileName).trim();
    if (author.length < 2 || text.trim().length < 10 || !place) {
      setError(t("revErr"));
      return;
    }
    if (!profileName) setProfileName(author);
    addReview({
      id: crypto.randomUUID(),
      destinationId: place,
      author,
      rating,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    });
    setText("");
    setError("");
  };

  return (
    <section id="comunidad" className="section section-alt">
      <div className="section-head">
        <h2><SectionIcon name="comunidad" />{t("revTitle")}</h2>
        <p>{t("revLead")}</p>
      </div>
      <div className="contact-grid">
        <form
          className="field"
          onSubmit={(e) => {
            e.preventDefault();
            publish();
          }}
        >
          <h3>{t("revWrite")}</h3>
          <p className="muted">{t("profileLead")}</p>
          <label>
            {t("revName")}
            <input value={name || profileName} placeholder={t("revNamePh")} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            {t("planDest")}
            <select value={place} onChange={(e) => setPlace(e.target.value)}>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {tx(lang, d.name)}
                </option>
              ))}
            </select>
          </label>
          <div>
            <span>{t("revRating")}</span>
            <div className="chips" role="radiogroup" aria-label={t("revRating")}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" className="chip" aria-pressed={rating === n} onClick={() => setRating(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <label>
            {t("revText")}
            <textarea value={text} placeholder={t("revTextPh")} onChange={(e) => setText(e.target.value)} />
          </label>
          {error ? <p className="err">{error}</p> : null}
          <button type="submit" className="btn">
            {t("revPublish")}
          </button>
        </form>
        <div>
          <div className="toolbar">
            <label className="field">
              {t("revFilter")}
              <select value={destinationId} onChange={(e) => setDestinationId(e.target.value)} aria-label={t("revSort")}>
                <option value="all">{t("revAllDest")}</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {tx(lang, d.name)}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              {t("revSort")}
              <select value={sort} onChange={(e) => setSort(e.target.value as "new" | "top")}>
                <option value="new">{t("revSortNew")}</option>
                <option value="top">{t("revSortTop")}</option>
              </select>
            </label>
          </div>
          <div className="review-list">
            {visible.length === 0 ? <div className="empty">{t("revEmpty")}</div> : null}
            {visible.map((review) => {
              const dest = findDestination(review.destinationId);
              return (
                <article key={review.id} className="review">
                  <div className="cal-head">
                    <strong>{review.author}</strong>
                    <span className="muted">
                      {new Date(review.createdAt).toLocaleDateString(lang === "es" ? "es-MX" : "en-US")}
                    </span>
                  </div>
                  <div className="actions">
                    <Stars value={review.rating} label={`${review.rating} / 5`} />
                    {dest ? <span className="badge">{tx(lang, dest.name)}</span> : null}
                    {review.demo ? <span className="badge">{t("revDemo")}</span> : <span className="badge">{t("revYours")}</span>}
                  </div>
                  <p>{lang === "en" && review.textEn ? review.textEn : review.text}</p>
                  <button type="button" className="btn btn-ghost" onClick={() => removeReview(review.id)}>
                    {t("planDelete")}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
