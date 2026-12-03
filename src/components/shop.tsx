import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { productCategoryKey, products, tx, type ProductCategory } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";
import { useStore, useHydrated } from "@/lib/store";
import { SectionIcon, money } from "@/components/ui";
import { Stagger } from "@/components/motion-bits";

const cats: Array<ProductCategory | "all"> = ["all", "bag", "wear", "trip", "paper"];

export function Shop() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<ProductCategory | "all">("all");
  const hydrated = useHydrated();
  const cartAll = useStore((s) => s.cart);
  const cart = hydrated ? cartAll : [];
  const addToCart = useStore((s) => s.addToCart);
  const notify = useStore((s) => s.notify);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      return `${p.name.es} ${p.name.en} ${p.description.es} ${p.description.en}`.toLowerCase().includes(q);
    });
  }, [query, cat]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section id="tienda" className="section section-alt">
      <div className="section-head">
        <h2><SectionIcon name="tienda" />{t("shopTitle")}</h2>
      </div>
      <div className="toolbar">
        <label className="search">
          {t("shopSearch")}
          <input value={query} placeholder={t("shopSearchPh")} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <Link className="btn cart-btn" to="/carrito">
          <ShoppingBag size={18} aria-hidden="true" />
          {t("shopCart")} ({count})
        </Link>
      </div>
      <div className="chips" style={{ marginBottom: "1rem" }}>
        {cats.map((id) => (
          <button key={id} type="button" className="chip" aria-pressed={cat === id} onClick={() => setCat(id)}>
            {t(productCategoryKey(id) as MessageKey)}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="empty">{t("shopEmpty")}</div>
      ) : (
        <Stagger className="shop-grid">
          {list.map((product) => {
            const alt = product.gallery.find((src) => src !== product.image);
            return (
              <article key={product.id} className="product">
                <Link to="/producto/$id" params={{ id: product.id }} className="product-shot">
                  <img src={product.image} alt={tx(lang, product.name)} loading="lazy" />
                  {alt ? (
                    <span className="product-pop">
                      <img src={alt} alt="" />
                    </span>
                  ) : null}
                </Link>
                <div>
                  <h3 style={{ margin: "0 0 0.3rem" }}>
                    <Link to="/producto/$id" params={{ id: product.id }}>{tx(lang, product.name)}</Link>
                  </h3>
                  <p className="price">{money(product.price, lang)}</p>
                  <div className="actions">
                    <Link className="btn btn-soft" to="/producto/$id" params={{ id: product.id }}>
                      {t("shopDetails")}
                    </Link>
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
                  </div>
                </div>
              </article>
            );
          })}
        </Stagger>
      )}
    </section>
  );
}
