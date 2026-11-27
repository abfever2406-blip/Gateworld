import { createFileRoute, Link } from "@tanstack/react-router";
import { findPolicy, policies } from "@/lib/policies";
import { tx } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/politicas/$slug")({
  component: PolicyPage,
});

function PolicyPage() {
  const { slug } = Route.useParams();
  const { t, lang } = useI18n();
  const policy = findPolicy(slug);
  return (
    <Shell>
      <main id="contenido" className="section">
        {policy ? (
          <article className="policy-card" style={{ padding: "1.5rem", maxWidth: "46rem", margin: "0 auto" }}>
            <p className="kicker">{t(policy.nav)}</p>
            <h1>{tx(lang, policy.title)}</h1>
            {policy.paragraphs.map((paragraph) => (
              <p key={paragraph.es}>{tx(lang, paragraph)}</p>
            ))}
            <div className="chips" style={{ marginTop: "1rem" }}>
              {policies.map((item) => (
                <Link key={item.slug} to="/politicas/$slug" params={{ slug: item.slug }} className="chip">
                  {t(item.nav)}
                </Link>
              ))}
            </div>
          </article>
        ) : (
          <div className="empty">
            <p>{t("polMissing")}</p>
            <Link to="/">{t("polBack")}</Link>
          </div>
        )}
      </main>
    </Shell>
  );
}
