import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, Facebook, Instagram, Moon, ShoppingBag, Sun } from "lucide-react";
import { ETHICS_URL, TERMS_URL, socialLinks } from "@/lib/content";
import { policies } from "@/lib/policies";
import { useI18n } from "@/lib/i18n";
import { isSection } from "@/lib/sections";
import { useStore, useHydrated } from "@/lib/store";
import { ChatDock } from "@/components/advisors";
import { LogoBoot, Nuvira } from "@/components/nuvira";

export function SocialIcon({ id }: { id: string }) {
  if (id === "instagram") return <Instagram size={16} aria-hidden="true" />;
  if (id === "facebook") return <Facebook size={16} aria-hidden="true" />;
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M14.5 3c.6 3.2 2.4 5.4 5.5 6.2v3.1c-1.9 0-3.5-.6-5-1.6v6.8c0 3.4-2.6 6.5-6.3 6.5S2.4 20.9 2.4 17.5c0-3.3 2.5-6 5.8-6.4v3.2c-1.3.4-2.2 1.6-2.2 3.1 0 1.8 1.4 3.2 3.2 3.2s3.2-1.4 3.2-3.2V3h2.1Z" />
    </svg>
  );
}
const mainLinks = [
  ["destinos", "navDest"],
  ["planeta", "navPlanet"],
  ["agenda", "navPlan"],
  ["asesores", "navAdvisors"],
  ["tienda", "navShop"],
] as const;

const moreLinks = [
  ["comunidad", "navCommunity"],
  ["videos", "navVideos"],
  ["planes", "navPlans"],
  ["contacto", "navContact"],
  ["como", "navHow"],
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [up, setUp] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeline, setTimeline] = useState(false);
  const [current, setCurrent] = useState("");
  const toast = useStore((s) => s.toast);
  const clearToast = useStore((s) => s.clearToast);
  const hydrated = useHydrated();
  const profileName = useStore((s) => s.profileName);
  const plan = useStore((s) => s.plan);
  const sessionEmail = useStore((s) => s.sessionEmail);
  const cart = useStore((s) => s.cart);
  const logoutAccount = useStore((s) => s.logoutAccount);
  const signed = hydrated && !!sessionEmail;
  const cartCount = hydrated ? cart.reduce((sum, item) => sum + item.qty, 0) : 0;
  const name = signed ? profileName : "";
  const activePlan = hydrated ? plan : "free";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const fromPath = pathname.replace(/^\//, "");
  const active = current || (isSection(fromPath) ? fromPath : "");

  useEffect(() => {
    const current = document.documentElement.dataset.tema === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  useEffect(() => {
    const linked = CSS.supports("animation-timeline: scroll()");
    setTimeline(linked);
    const onScroll = () => {
      setUp(window.scrollY > 640);
      if (linked) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(clearToast, 2600);
    return () => window.clearTimeout(id);
  }, [toast, clearToast]);

  useEffect(() => {
    const ids = ["como", "planeta", "destinos", "asesores", "agenda", "comunidad", "videos", "tienda", "planes", "contacto"];
    const nodes = ids.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => !!node);
    if (!nodes.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] },
    );
    nodes.forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.add("theme-anim");
    document.documentElement.dataset.tema = next;
    localStorage.setItem("gw-tema", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#000000" : "#f5f5f7");
    setTheme(next);
    window.setTimeout(() => document.documentElement.classList.remove("theme-anim"), 450);
  };

  const close = () => {
    setOpen(false);
    setMore(false);
  };

  return (
    <>
      <div className="progress" style={timeline ? undefined : { transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a className="skip" href="#contenido">
        {t("skip")}
      </a>
      <header className={`nav ${open ? "open" : ""}`}>
        <Link className="brand" to="/" onClick={close}>
          <img src="/brand/logo.png" alt="" width={120} height={48} />
          Gateworld
        </Link>
        <nav className="nav-links" aria-label="Gateworld">
          {signed
            ? mainLinks.map(([id, key]) => (
                <Link
                  key={id}
                  to="/$section"
                  params={{ section: id }}
                  className={active === id ? "is-on" : undefined}
                  onClick={close}
                >
                  {t(key)}
                </Link>
              ))
            : null}
          {signed ? (
          <div className="more">
            <button type="button" className="btn btn-ghost" aria-expanded={more} onClick={() => setMore((v) => !v)}>
              {t("navMore")}
            </button>
            {more ? (
              <div className="more-menu">
                {moreLinks.map(([id, key]) => (
                  <Link
                    key={id}
                    to="/$section"
                    params={{ section: id }}
                    className={active === id ? "is-on" : undefined}
                    onClick={close}
                  >
                    {t(key)}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          ) : (
            <Link className="btn" to="/login" onClick={close}>
              {lang === "es" ? "Entrar" : "Sign in"}
            </Link>
          )}
          {name ? (
            <span title={t("helloHint")}>
              {t("hello")}, {name}
              {activePlan === "exclusive" ? " · Expedición" : activePlan === "premium" ? " · Viajero" : ""}
            </span>
          ) : null}
          {signed ? (
            <button type="button" className="btn btn-ghost" onClick={logoutAccount}>
              {lang === "es" ? "Salir" : "Log out"}
            </button>
          ) : null}
          <Link to="/politicas/$slug" params={{ slug: "privacidad" }} onClick={close}>
            {lang === "es" ? "Privacidad" : "Privacy"}
          </Link>
          <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
            {lang === "es" ? "Seguridad" : "Security"}
          </a>
          <a href={ETHICS_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
            {lang === "es" ? "Código de ética" : "Code of ethics"}
          </a>
          <Link className="icon-btn cart-link" to="/carrito" aria-label={t("shopCart")} onClick={close}>
            <ShoppingBag size={18} aria-hidden="true" />
            {cartCount > 0 ? <span className="cart-count">{cartCount}</span> : null}
          </Link>
          <button
            type="button"
            className="icon-btn"
            aria-label={lang === "es" ? t("langSwitch") : t("langSwitch")}
            onClick={() => setLang(lang === "es" ? "en" : "es")}
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={theme === "dark" ? t("themeToLight") : t("themeToDark")}
            onClick={toggleTheme}
          >
            <span className="theme-swap" data-mode={theme}>
              <Sun size={18} />
              <Moon size={18} />
            </span>
          </button>
        </nav>
        <button
          type="button"
          className="burger"
          aria-label={open ? t("menuClose") : t("menuOpen")}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      {children}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <strong style={{ fontSize: "1.4rem" }}>Gateworld</strong>
            <p>{t("footerBlurb")}</p>
            <p>
              <em>{t("footerTag")}</em>
            </p>
          </div>
          <div>
            <strong>{t("footerExplore")}</strong>
            <div>
              {signed
                ? mainLinks.map(([id, key]) => (
                    <div key={id}>
                      <Link to="/$section" params={{ section: id }}>
                        {t(key)}
                      </Link>
                    </div>
                  ))
                : null}
            </div>
          </div>
          <div>
            <strong>{t("footerCompany")}</strong>
            <div>
              {signed
                ? moreLinks.map(([id, key]) => (
                    <div key={id}>
                      <Link to="/$section" params={{ section: id }}>
                        {t(key)}
                      </Link>
                    </div>
                  ))
                : null}
            </div>
          </div>
          <div>
            <strong>{t("footerPolicies")}</strong>
            <div>
              {policies.map((policy) => (
                <div key={policy.slug}>
                  <Link to="/politicas/$slug" params={{ slug: policy.slug }}>
                    {t(policy.nav)}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="social-row">
          <strong>{t("footerFollow")}</strong>
          <div className="socials">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                className="icon-btn"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label}. ${t("openExternal")}`}
              >
                <SocialIcon id={item.id} />
              </a>
            ))}
          </div>
        </div>
        <div className="legal">
          <div>© {t("footerCopy")}</div>
        </div>
      </footer>
      <button
        type="button"
        className={`icon-btn to-top ${up ? "on" : ""}`}
        aria-label={t("backTop")}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={18} />
      </button>
      <LogoBoot />
      <Nuvira />
      <ChatDock />
      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}
    </>
  );
}
