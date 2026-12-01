import { useState } from "react";
import { tx, videos } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { SectionIcon } from "@/components/ui";

export function Videos() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState(videos[0]?.id ?? "");
  const current = videos.find((v) => v.id === active) ?? videos[0];
  if (!current) return null;
  return (
    <section id="videos" className="section">
      <div className="section-head">
        <h2><SectionIcon name="videos" />{t("vidTitle")}</h2>
        <p>{t("vidLead")}</p>
      </div>
      <div className="globe-grid">
        <figure style={{ margin: 0 }}>
          <figcaption className="kicker">{t("vidFeatured")}</figcaption>
          <h3>{tx(lang, current.title)}</h3>
          <video key={current.src} className="player" controls playsInline preload="metadata" poster={current.poster}>
            <source src={current.src} type="video/mp4" />
          </video>
          <p>{tx(lang, current.description)}</p>
        </figure>
        <div>
          <h3>{t("vidGallery")}</h3>
          <div className="video-grid">
            {videos.map((video) => (
              <button
                key={video.id}
                type="button"
                className="video-card"
                onClick={() => setActive(video.id)}
                aria-pressed={video.id === current.id}
                style={{ textAlign: "left", color: "inherit", border: video.id === current.id ? "2px solid var(--color-azure)" : undefined }}
              >
                <img src={video.poster} alt="" />
                <div>
                  <strong>{tx(lang, video.title)}</strong>
                  <p className="muted">{tx(lang, video.description)}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="muted">{t("vidCredits")}</p>
        </div>
      </div>
    </section>
  );
}
