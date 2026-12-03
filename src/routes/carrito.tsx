import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { products, tx } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { useHydrated, useStore, type Order } from "@/lib/store";
import { Shell } from "@/components/shell";
import { money } from "@/components/ui";

export const Route = createFileRoute("/carrito")({
  component: CartPage,
});

function linesOf(items: { productId: string; qty: number }[]) {
  return items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, qty: item.qty } : null;
    })
    .filter((line): line is { product: (typeof products)[number]; qty: number } => !!line);
}

function CartPage() {
  const { t, lang } = useI18n();
  const es = lang === "es";
  const hydrated = useHydrated();
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const saveOrder = useStore((s) => s.saveOrder);
  const notify = useStore((s) => s.notify);
  const [placed, setPlaced] = useState<Order | null>(null);
  const reduce = useReducedMotion();
  const items = hydrated ? cart : [];
  const lines = linesOf(items);
  const total = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const receipt = placed ? linesOf(placed.items) : [];
  const receiptTotal = receipt.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  return (
    <Shell>
      <main id="contenido" className="section">
        <div className="cart-page">
          <p className="kicker">{es ? "Tienda" : "Shop"}</p>
          <h1>{t("shopCart")}</h1>
          {placed ? (
            <section className="cart-receipt">
              <h2>{es ? "Pedido registrado" : "Order saved"}</h2>
              <ul>
                {receipt.map((line) => (
                  <li key={line.product.id}>
                    {tx(lang, line.product.name)} × {line.qty} · {money(line.product.price * line.qty, lang)}
                  </li>
                ))}
              </ul>
              <p className="price">
                {t("shopTotal")}: {money(receiptTotal, lang)}
              </p>
            </section>
          ) : null}
          {lines.length === 0 ? (
            <div className="empty">
              <p>{t("shopEmptyCart")}</p>
              <Link className="btn" to="/$section" params={{ section: "tienda" }}>
                {es ? "Ir a la tienda" : "Go to the shop"}
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <ul className="cart-lines">
                <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <motion.li
                    key={line.product.id}
                    layout
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
                    transition={{ duration: reduce ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img src={line.product.image} alt="" />
                    <div>
                      <strong>
                        <Link to="/producto/$id" params={{ id: line.product.id }}>
                          {tx(lang, line.product.name)}
                        </Link>
                      </strong>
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
                    <b>{money(line.product.price * line.qty, lang)}</b>
                  </motion.li>
                ))}
                </AnimatePresence>
              </ul>
              <aside className="cart-summary">
                <p className="price">
                  {t("shopTotal")}: {money(total, lang)}
                </p>
                <p className="muted">
                  {lines.reduce((sum, line) => sum + line.qty, 0)} {es ? "piezas" : "pieces"}
                </p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    const order = saveOrder();
                    if (!order) return;
                    setPlaced(order);
                    notify(t("shopCheckoutOk"));
                  }}
                >
                  {t("shopCheckout")}
                </button>
                <Link className="btn btn-soft" to="/$section" params={{ section: "tienda" }}>
                  {es ? "Seguir viendo" : "Keep browsing"}
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>
    </Shell>
  );
}
