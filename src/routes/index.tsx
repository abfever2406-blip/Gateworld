import { useCallback, useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { advisors, destinations } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import type { SectionId } from "@/lib/sections";
import { useStore, useHydrated } from "@/lib/store";
import { Shell } from "@/components/shell";
import { Globe } from "@/components/globe";
import { Destinations } from "@/components/destinations";
import { Advisors } from "@/components/advisors";
import { Planner } from "@/components/planner";
import { Community } from "@/components/community";
import { Videos } from "@/components/videos";
import { Shop } from "@/components/shop";
import { Plans } from "@/components/plans";
import { Contact } from "@/components/contact";
import { Reveal, SectionIcon } from "@/components/ui";

export const Route = createFileRoute("/")({
  component: () => <Home />,
});

function scrollToSection(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function PublicHome() {
  const { t, lang } = useI18n();
  const es = lang === "es";
  return (
    <Shell>
      <main id="contenido">
        <header className="hero">
          <div className="hero-copy">
            <p className="hero-eyebrow">{t("heroKicker")}</p>
            <h1>{t("heroTitle")}</h1>
            <p className="hero-lead">
              {es
                ? "Gateworld ordena destinos, un planeta, una agenda y asesores en un solo lugar. Entras, aceptas los términos y después ves el menú completo."
                : "Gateworld puts destinations, a planet, an agenda and advisors in one place. You sign in, accept the terms, and then the full menu opens."}
            </p>
            <div className="actions">
              <Link className="link-cta" to="/login">
                {es ? "Entrar" : "Sign in"}
              </Link>
            </div>
          </div>
        </header>
        <section id="como" className="section">
          <div className="section-head">
            <h2><SectionIcon name="como" />{t("howTitle")}</h2>
            <p>{t("howLead")}</p>
          </div>
          <div className="steps">
            <article className="step"><i>1</i><h3>{t("step1t")}</h3><p>{t("step1d")}</p></article>
            <article className="step"><i>2</i><h3>{t("step2t")}</h3><p>{t("step2d")}</p></article>
            <article className="step"><i>3</i><h3>{t("step3t")}</h3><p>{t("step3d")}</p></article>
          </div>
        </section>
      </main>
    </Shell>
  );
}

export function Home({ section }: { section?: SectionId }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const sessionEmail = useStore((s) => s.sessionEmail);
  const selectedId = useStore((s) => s.mapFocus);
  const setSelectedId = useStore((s) => s.setMapFocus);
  const draft = useStore((s) => s.planDraft);
  const setDraft = useStore((s) => s.setPlanDraft);

  useEffect(() => {
    if (!section) return;
    let ignore = false;
    const navOffset = 48;
    const align = () => {
      if (ignore) return;
      const el = document.getElementById(section);
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (Math.abs(top - navOffset) > 4) {
        window.scrollTo({ top: Math.max(0, window.scrollY + top - navOffset), behavior: "auto" });
      }
    };
    const stop = () => {
      ignore = true;
    };
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) stop();
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(document.documentElement);
    const tick = window.setInterval(align, 180);
    const timer = window.setTimeout(() => {
      window.clearInterval(tick);
      observer.disconnect();
    }, 4000);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      ignore = true;
      window.clearInterval(tick);
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", onKey);
    };
  }, [section]);

  const go = useCallback(
    (id: SectionId) => {
      if (section === id) {
        scrollToSection(id);
        return;
      }
      navigate({ to: "/$section", params: { section: id } });
    },
    [navigate, section],
  );
  const onMap = useCallback(
    (id: string) => {
      setSelectedId(id);
      go("planeta");
    },
    [go, setSelectedId],
  );
  const onPlan = useCallback(
    (id: string) => {
      setDraft(id);
      go("agenda");
    },
    [go, setDraft],
  );
  const consume = useCallback(() => setDraft(null), [setDraft]);
  const countries = new Set(destinations.map((d) => d.country.es)).size;
  if (!hydrated || !sessionEmail) return <PublicHome />;
  const mosaic = [
    { id: "santorini", src: "/media/dest/santorini.jpg", name: "Santorini" },
    { id: "cancun", src: "/media/dest/cancun.jpg", name: "Cancún" },
    { id: "kioto", src: "/media/dest/kioto.jpg", name: "Kioto" },
    { id: "paris", src: "/media/dest/paris.jpg", name: "París" },
  ];

  return (
    <Shell>
      <main id="contenido">
        <header className="hero">
          <p className="banner">{t("demoBanner")}</p>
          <div className="hero-copy">
            <p className="hero-eyebrow">{t("heroKicker")}</p>
            <h1>{t("heroTitle")}</h1>
            <p className="hero-lead">{t("heroLead")}</p>
            <div className="actions">
              <Link className="link-cta" to="/$section" params={{ section: "destinos" }}>
                {t("heroCta")}
              </Link>
              <Link className="link-cta" to="/$section" params={{ section: "como" }}>
                {t("heroHow")}
              </Link>
            </div>
          </div>
        </header>
        <section className="promo-grid" aria-label={t("heroMosaic")}>
          {mosaic.map((spot) => (
            <button key={spot.id} type="button" className="promo" onClick={() => onMap(spot.id)}>
              <img src={spot.src} alt="" />
              <span className="promo-copy">
                <strong>{spot.name}</strong>
                <span>{t("promoSee")}</span>
              </span>
            </button>
          ))}
        </section>
        <div className="stats">
          <div className="stat">
            <b>{destinations.length}</b>
            <span>{t("statDest")}</span>
          </div>
          <div className="stat">
            <b>{countries}</b>
            <span>{t("statCountries")}</span>
          </div>
          <div className="stat">
            <b>{advisors.length}</b>
            <span>{t("statAdvisors")}</span>
          </div>
          <div className="stat">
            <b>4</b>
            <span>{t("statTrips")}</span>
          </div>
        </div>
        <section id="como" className="section">
          <Reveal>
            <div className="section-head">
              <h2><SectionIcon name="como" />{t("howTitle")}</h2>
              <p>{t("howLead")}</p>
            </div>
          </Reveal>
          <div className="steps">
            <Reveal>
              <article className="step">
                <i>1</i>
                <h3>{t("step1t")}</h3>
                <p>{t("step1d")}</p>
              </article>
            </Reveal>
            <Reveal>
              <article className="step">
                <i>2</i>
                <h3>{t("step2t")}</h3>
                <p>{t("step2d")}</p>
              </article>
            </Reveal>
            <Reveal>
              <article className="step">
                <i>3</i>
                <h3>{t("step3t")}</h3>
                <p>{t("step3d")}</p>
              </article>
            </Reveal>
          </div>
        </section>
        <div className="cta-band">
          <p>{t("ctaReady")}</p>
          <Link className="link-cta" to="/$section" params={{ section: "destinos" }}>
            {t("ctaExplore")}
          </Link>
        </div>
        <Globe selectedId={selectedId} onSelect={setSelectedId} />
        <Destinations onMap={onMap} onPlan={onPlan} />
        <div className="cta-band">
          <p>{t("ctaLost")}</p>
          <Link className="link-cta" to="/$section" params={{ section: "asesores" }}>
            {t("ctaTalk")}
          </Link>
        </div>
        <Advisors />
        <Planner draftDestination={draft} onDraftConsumed={consume} />
        <Community />
        <Videos />
        <Shop />
        <Plans />
        <Contact />
        <div className="cta-final">
          <h2>{t("heroTitle")}</h2>
          <p>{t("footerTag")}</p>
          <Link className="link-cta" to="/$section" params={{ section: "agenda" }}>
            {t("planNew")}
          </Link>
        </div>
      </main>
    </Shell>
  );
}
