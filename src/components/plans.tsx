import { Check, Minus } from "lucide-react";
import { plans, tx, type PlanId } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";
import { useStore, useHydrated } from "@/lib/store";
import { SectionIcon, money } from "@/components/ui";

const rows: { label: MessageKey; values: Record<PlanId, "yes" | "free" | "all" | "no" | "later"> }[] = [
  { label: "featBrowse", values: { free: "yes", premium: "yes", exclusive: "yes" } },
  { label: "featTrips", values: { free: "free", premium: "all", exclusive: "all" } },
  { label: "featChat", values: { free: "yes", premium: "yes", exclusive: "yes" } },
  { label: "featCommunity", values: { free: "yes", premium: "yes", exclusive: "yes" } },
  { label: "featExport", values: { free: "yes", premium: "yes", exclusive: "yes" } },
  { label: "featBadge", values: { free: "no", premium: "no", exclusive: "yes" } },
  { label: "featHuman", values: { free: "later", premium: "later", exclusive: "later" } },
  { label: "featPay", values: { free: "later", premium: "later", exclusive: "later" } },
];

function Cell({ kind, t }: { kind: "yes" | "free" | "all" | "no" | "later"; t: (key: MessageKey) => string }) {
  if (kind === "yes") return <span><Check size={16} aria-hidden="true" /> {t("included")}</span>;
  if (kind === "free") return <span>{t("featTripsFree")}</span>;
  if (kind === "all") return <span>{t("featTripsAll")}</span>;
  if (kind === "later") return <span>{t("later")}</span>;
  return <span><Minus size={16} aria-hidden="true" /> {t("notIncluded")}</span>;
}

export function Plans() {
  const { t, lang } = useI18n();
  const hydrated = useHydrated();
  const storedPlan = useStore((s) => s.plan);
  const current = hydrated ? storedPlan : "free";
  const setPlan = useStore((s) => s.setPlan);
  const notify = useStore((s) => s.notify);
  return (
    <section id="planes" className="section">
      <div className="section-head">
        <h2><SectionIcon name="planes" />{t("subTitle")}</h2>
        <p>{t("subLead")}</p>
      </div>
      <div className="plan-grid">
        {plans.map((plan) => (
          <article key={plan.id} className={`plan ${plan.popular ? "pop" : ""}`}>
            {plan.popular ? <span className="badge">{t("subPopular")}</span> : null}
            <h3>{tx(lang, plan.name)}</h3>
            <p className="price">{plan.price === 0 ? t("subFree") : money(plan.price, lang)}</p>
            <p className="muted">{plan.price === 0 ? t("subPayNote") : t("subMonth")}</p>
            <p>{tx(lang, plan.blurb)}</p>
            <ul>
              {rows.slice(0, 5).map((row) => (
                <li key={row.label}>
                  {t(row.label)}: <Cell kind={row.values[plan.id]} t={t} />
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn"
              disabled={current === plan.id}
              onClick={() => {
                setPlan(plan.id);
                notify(t("subPayNote"));
              }}
            >
              {current === plan.id ? t("subCurrent") : t("subSelect")}
            </button>
          </article>
        ))}
      </div>
      <h3 style={{ marginTop: "2rem" }}>{t("subCompare")}</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t("subCompare")}</th>
              {plans.map((plan) => (
                <th key={plan.id}>{tx(lang, plan.name)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{t(row.label)}</th>
                {plans.map((plan) => (
                  <td key={plan.id}>
                    <Cell kind={row.values[plan.id]} t={t} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">{t("subPayNote")}</p>
    </section>
  );
}
