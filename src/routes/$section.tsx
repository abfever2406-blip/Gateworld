import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { useI18n } from "@/lib/i18n";
import { isSection } from "@/lib/sections";
import { Home } from "@/routes/index";

export const Route = createFileRoute("/$section")({
  component: SectionPage,
});

function SectionPage() {
  const { section } = Route.useParams();
  const { t } = useI18n();
  if (!isSection(section)) {
    return (
      <Shell>
        <main id="contenido" className="section">
          <div className="empty">
            <p>{t("sectionMissing")}</p>
            <Link className="btn" to="/">
              {t("polBack")}
            </Link>
          </div>
        </main>
      </Shell>
    );
  }
  return <Home section={section} />;
}
