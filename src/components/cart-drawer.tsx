"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { BagPack } from "@/components/bag-pack";
import { Price } from "@/components/price";
import { useCommerce } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, updateQty, removeItem, subtotalCOP } = useCommerce();
  const { l } = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    setCartOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  return (
    <div
      className={cn("fixed inset-0 z-[95]", cartOpen ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!cartOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-espresso-950/70 backdrop-blur-sm transition-opacity duration-300",
          cartOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={() => setCartOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={l("Carrito de compras", "Shopping cart")}
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory-100 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          cartOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-espresso-900/10 px-6 py-5">
          <div>
            <p className="eyebrow">{l("Carrito", "Cart")}</p>
            <h2 className="mt-1 font-serif text-2xl text-espresso-800">{l("Tu selección", "Your selection")}</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Cerrar carrito"
            className="flex h-9 w-9 items-center justify-center border border-espresso-900/15 text-espresso-700 transition-colors hover:bg-espresso-800 hover:text-ivory-100"
          >
            <X size={16} />
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze-500/30 text-bronze-600">
              <ShoppingBag size={22} />
            </span>
            <p className="mt-5 font-serif text-2xl text-espresso-800">{l("Tu carrito está vacío.", "Your cart is empty.")}</p>
            <p className="mt-2 text-sm text-espresso-500/70">
              {l("Empieza por descubrir el mapa de orígenes de 444.", "Start by exploring the 444 map of origins.")}
            </p>
            <Link href="/cafes" onClick={() => setCartOpen(false)} className="btn-dark mt-6">
              {l("Explorar el catálogo", "Explore the catalog")}
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-5">
                {cart.map((item) => (
                  <li key={item.key} className="flex gap-4 border-b border-espresso-900/10 pb-5 last:border-0">
                    <Link
                      href={`/cafes/${item.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="w-20 shrink-0 bg-ivory-200/60 p-1"
                    >
                      <BagPack
                        tone={item.tone}
                        name={item.name}
                        meta={item.subscription !== "none" ? "Suscripción 444" : "Café 444"}
                        weight={item.weight}
                        size="sm"
                        className="[&>div:last-child]:hidden"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/cafes/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="font-serif text-base leading-tight text-espresso-800 hover:text-bronze-700"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label="Eliminar"
                          className="text-espresso-400 transition-colors hover:text-bronze-700"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">
                        {item.weight} · {item.grind}
                      </p>
                      {item.subscription !== "none" ? (
                        <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-bronze-700">
                          {item.subscription === "monthly" ? l("Entrega mensual", "Monthly delivery") : l("Entrega quincenal", "Fortnightly delivery")}
                        </p>
                      ) : null}
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-espresso-900/15">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, item.qty - 1)}
                            className="flex h-7 w-7 items-center justify-center text-espresso-600 hover:bg-espresso-800 hover:text-ivory-100"
                            aria-label="Restar"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="w-7 text-center text-[11px] tabular-nums">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, item.qty + 1)}
                            className="flex h-7 w-7 items-center justify-center text-espresso-600 hover:bg-espresso-800 hover:text-ivory-100"
                            aria-label="Sumar"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                        <Price amountCOP={item.unitPriceCOP * item.qty} className="text-sm font-medium text-espresso-800" />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <footer className="border-t border-espresso-900/10 bg-ivory-50 px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[10px] uppercase tracking-[0.18em] text-espresso-500/60">{l("Subtotal", "Subtotal")}</span>
                <Price amountCOP={subtotalCOP} className="font-serif text-xl text-espresso-800" />
              </div>
              <p className="mt-2 text-[10px] text-espresso-500/60">
                {l("Envío calculado en el checkout · Impuestos incluidos", "Shipping calculated at checkout · Taxes included")}
              </p>
              <Link href="/checkout" onClick={() => setCartOpen(false)} className="btn-primary mt-4 w-full">
                {l("Finalizar compra", "Checkout")}
              </Link>
              <Link
                href="/carrito"
                onClick={() => setCartOpen(false)}
                className="mt-3 block text-center text-[9px] uppercase tracking-[0.18em] text-espresso-500/70 underline-offset-4 hover:underline"
              >
                {l("Ver carrito completo", "View full cart")}
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
