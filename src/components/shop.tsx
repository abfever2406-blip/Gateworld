import { useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { productCategoryKey, products, tx, type ProductCategory } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/lib/messages";
import { useStore, useHydrated } from "@/lib/store";
import { Modal, SectionIcon, money } from "@/components/ui";

const cats: Array<ProductCategory | "all"> = ["all", "bag", "wear", "trip", "paper"];

export function Shop() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<ProductCategory | "all">("all");
  const [detail, setDetail] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [summary, setSummary] = useState(false);
  const hydrated = useHydrated();
  const cartAll = useStore((s) => s.cart);
  const cart = hydrated ? cartAll : [];
  const addToCart = useStore((s) => s.addToCart);
  const setQty = useStore((s) => s.setQty);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const saveOrder = useStore((s) => s.saveOrder);
  const notify = useStore((s) => s.notify);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      return `${p.name.es} ${p.name.en} ${p.description.es} ${p.description.en}`.toLowerCase().includes(q);
    });
  }, [query, cat]);

  const lines = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, qty: item.qty } : null;
    })
    .filter((x): x is { product: (typeof products)[number]; qty: number } => !!x);
  const total = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const current = products.find((p) => p.id === detail) ?? null;
  const popped = products.find((p) => p.id === preview) ?? null;

  return (
    <section id="tienda" className="section section-alt">
      <div className="section-head">
        <h2><SectionIcon name="tienda" />{t("shopTitle")}</h2>
        <p>{t("shopLead")}</p>
      </div>
      <div className="toolbar">
        <label className="search">
          {t("shopSearch")}
          <input value={query} placeholder={t("shopSearchPh")} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <button type="button" className="btn cart-btn" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={18} aria-hidden="true" />
          {t("shopCart")} ({count})
        </button>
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
        <div className="shop-grid">
          {list.map((product) => (
            <article key={product.id} className="product">
              <button type="button" className="product-shot" onClick={() => setPreview(product.id)}>
                <img src={product.image} alt={tx(lang, product.name)} loading="lazy" />
              </button>
              <div>
                <h3 style={{ margin: "0 0 0.3rem" }}>{tx(lang, product.name)}</h3>
                <p className="muted">{tx(lang, product.description)}</p>
                <p className="price">{money(product.price, lang)}</p>
                <p className="muted">{t("shopReference")}</p>
                <div className="actions">
                  <button type="button" className="btn btn-soft" onClick={() => setDetail(product.id)}>
                    {t("shopDetails")}
                  </button>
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
          ))}
        </div>
      )}
      <Modal open={!!current} title={current ? tx(lang, current.name) : ""} closeLabel={t("commonClose")} onClose={() => setDetail(null)}>
        {current ? (
          <div>
            <img className="cover" src={current.image} alt={tx(lang, current.name)} />
            <p>{tx(lang, current.description)}</p>
            <p>{tx(lang, current.detail)}</p>
            <ul>
              <li>{lang === "es" ? "Material" : "Material"}: {tx(lang, current.material)}</li>
              <li>{lang === "es" ? "Medida" : "Size"}: {tx(lang, current.size)}</li>
              <li>{lang === "es" ? "Cuidado" : "Care"}: {tx(lang, current.care)}</li>
            </ul>
            <p className="price">{money(current.price, lang)}</p>
            <div className="actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  addToCart(current.id);
                  notify(t("shopAdded"));
                }}
              >
                {t("shopAdd")}
              </button>
              <button type="button" className="btn btn-soft" onClick={() => window.open(`/producto/${current.id}`, "_blank", "noopener")}>
                {lang === "es" ? "Abrir en otra ventana" : "Open in a new window"}
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
      <Modal open={cartOpen} title={t("shopCart")} closeLabel={t("shopClose")} onClose={() => setCartOpen(false)}>
        {lines.length === 0 ? (
          <div className="empty">{t("shopEmptyCart")}</div>
        ) : (
          <div>
            {lines.map((line) => (
              <div key={line.product.id} className="trip">
                <strong>{tx(lang, line.product.name)}</strong>
                <p className="muted">{money(line.product.price, lang)}</p>
                <div className="actions">
                  <button type="button" className="icon-btn" aria-label={t("shopQty")} onClick={() => setQty(line.product.id, line.qty - 1)}>
                    −
                  </button>
                  <span>
                    {t("shopQty")}: {line.qty}
                  </span>
                  <button type="button" className="icon-btn" aria-label={t("shopQty")} onClick={() => setQty(line.product.id, line.qty + 1)}>
                    +
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={() => removeFromCart(line.product.id)}>
                    {t("shopRemove")}
                  </button>
                </div>
              </div>
            ))}
            <p className="price">
              {t("shopTotal")}: {money(total, lang)}
            </p>
            <button type="button" className="btn" onClick={() => setSummary(true)}>
              {t("shopCheckout")}
            </button>
          </div>
        )}
      </Modal>
      <Modal open={summary} title={t("shopCheckout")} closeLabel={t("commonClose")} onClose={() => setSummary(false)}>
        <ul>
          {lines.map((line) => (
            <li key={line.product.id}>
              {tx(lang, line.product.name)} × {line.qty} · {money(line.product.price * line.qty, lang)}
            </li>
          ))}
        </ul>
        <p className="price">
          {t("shopTotal")}: {money(total, lang)}
        </p>
        <p>{t("shopCheckoutNote")}</p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            saveOrder();
            setSummary(false);
            setCartOpen(false);
            notify(t("shopCheckoutOk"));
          }}
        >
          {t("shopCheckout")}
        </button>
      </Modal>
      {popped ? (
        <div className="preview-pop" role="dialog" aria-modal="true" aria-label={tx(lang, popped.name)}>
          <article className="preview-card">
            <img src={popped.image} alt={tx(lang, popped.name)} />
            <div>
              <h3>{tx(lang, popped.name)}</h3>
              <p>{tx(lang, popped.description)}</p>
              <p className="price">{money(popped.price, lang)}</p>
              <div className="actions">
                <button type="button" className="btn btn-soft" onClick={() => setPreview(null)}>
                  {t("commonClose")}
                </button>
                <button type="button" className="btn" onClick={() => window.open(`/producto/${popped.id}`, "_blank", "noopener")}>
                  {lang === "es" ? "Ver detalle" : "See details"}
                </button>
              </div>
            </div>
          </article>
        </div>
      ) : null}
      <h3 style={{ marginTop: "2rem" }}>{lang === "es" ? "Ficha técnica" : "Specifications"}</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{lang === "es" ? "Pieza" : "Piece"}</th>
              <th>{lang === "es" ? "Material" : "Material"}</th>
              <th>{lang === "es" ? "Medida" : "Size"}</th>
              <th>{lang === "es" ? "Cuidado" : "Care"}</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{tx(lang, product.name)}</td>
                <td>{tx(lang, product.material)}</td>
                <td>{tx(lang, product.size)}</td>
                <td>{tx(lang, product.care)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
