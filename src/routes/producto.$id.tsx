import { createFileRoute, Link } from "@tanstack/react-router";
import { products, tx } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { Shell } from "@/components/shell";
import { money } from "@/components/ui";

export const Route = createFileRoute("/producto/$id")({
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { lang, t } = useI18n();
  const es = lang === "es";
  const addToCart = useStore((s) => s.addToCart);
  const notify = useStore((s) => s.notify);
  const product = products.find((item) => item.id === id);

  return (
    <Shell>
      <main id="contenido" className="section">
        {product ? (
          <article className="product-page">
            <div className="product-gallery">
              {product.gallery.map((src) => (
                <img key={src} src={src} alt={tx(lang, product.name)} />
              ))}
            </div>
            <div>
              <p className="kicker">{es ? "Tienda" : "Shop"}</p>
              <h1>{tx(lang, product.name)}</h1>
              <p>{tx(lang, product.description)}</p>
              <p>{tx(lang, product.detail)}</p>
              <p className="price">{money(product.price, lang)}</p>
              <ul>
                <li>{es ? "Material" : "Material"}: {tx(lang, product.material)}</li>
                <li>{es ? "Medida" : "Size"}: {tx(lang, product.size)}</li>
                <li>{es ? "Cuidado" : "Care"}: {tx(lang, product.care)}</li>
              </ul>
              <div className="actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    addToCart(product.id);
                    notify(t("shopAdded"));
                  }}
                >
                  {t("shopAdd")}
                </button>
                <Link className="btn btn-soft" to="/$section" params={{ section: "tienda" }}>
                  {es ? "Volver a la tienda" : "Back to the shop"}
                </Link>
              </div>
            </div>
          </article>
        ) : (
          <div className="empty">
            <p>{es ? "Esa pieza no está en la tienda." : "That piece is not in the shop."}</p>
            <Link to="/">{t("polBack")}</Link>
          </div>
        )}
      </main>
    </Shell>
  );
}
