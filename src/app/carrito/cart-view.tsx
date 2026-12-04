"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Lock,
  Minus,
  Plus,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { Artwork } from "@/components/artwork";
import { BagPack } from "@/components/bag-pack";
import { Emblem } from "@/components/emblem";
import { Price } from "@/components/price";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Breadcrumbs, Button, Eyebrow, SectionHeading, Tag } from "@/components/ui";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { useCommerce, type SubscriptionFrequency } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";

const FREE_SHIPPING_COP = 250000;
const SHIPPING_COP = 12000;
const COUPON_CODE = "444BIENVENIDA";
const COUPON_RATE = 0.1;

const trustItems = [
  { icon: Truck, es: "Envío nacional 2–4 días", en: "National shipping 2–4 days", dEs: "Desde Cali a todo Colombia", dEn: "From Cali to all of Colombia" },
  { icon: ShieldCheck, es: "Pago seguro demo", en: "Secure demo payment", dEs: "Sin cargos reales", dEn: "No real charges" },
  { icon: QrCode, es: "Trazabilidad por lote", en: "Lot-level traceability", dEs: "Código único en cada bolsa", dEn: "A unique code on every bag" },
  { icon: RefreshCw, es: "Suscripciones flexibles", en: "Flexible subscriptions", dEs: "Pausa u omite cuando quieras", dEn: "Pause or skip anytime" },
];

const subscriptionCopy: Record<SubscriptionFrequency, { es: string; en: string }> = {
  none: { es: "Compra única", en: "One-time purchase" },
  monthly: { es: "Suscripción mensual", en: "Monthly subscription" },
  biweekly: { es: "Suscripción quincenal", en: "Fortnightly subscription" },
};

export function CartView() {
  const { cart, cartCount, subtotalCOP, updateQty, removeItem, updateSubscription, hydrated } =
    useCommerce();
  const { l } = useLocale();
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  const discountCOP = couponApplied ? Math.round(subtotalCOP * COUPON_RATE) : 0;
  const shippingCOP =
    cart.length === 0 ? 0 : subtotalCOP >= FREE_SHIPPING_COP ? 0 : SHIPPING_COP;
  const totalCOP = Math.max(0, subtotalCOP - discountCOP + shippingCOP);
  const remainingCOP = Math.max(0, FREE_SHIPPING_COP - subtotalCOP);
  const progress = Math.min(100, Math.round((subtotalCOP / FREE_SHIPPING_COP) * 100));

  const inCart = new Set(cart.map((item) => item.slug));
  const suggestions = [...getRelatedProducts(cart[0]?.slug ?? "444-origin-huila", 6), ...products]
    .filter((product, index, list) => list.findIndex((entry) => entry.slug === product.slug) === index)
    .filter((product) => !inCart.has(product.slug))
    .slice(0, 3);

  const applyCoupon = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (couponInput.trim().toUpperCase() === COUPON_CODE) {
      setCouponApplied(true);
      setCouponError(null);
      setCouponInput(COUPON_CODE);
    } else {
      setCouponApplied(false);
      setCouponError(l("Código no válido. Prueba con 444BIENVENIDA.", "Invalid code. Try 444BIENVENIDA."));
    }
  };

  return (
    <div>
      <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
        <Artwork variant="beans" className="absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/90 to-espresso-950/45" />
        <div className="container-x relative z-10 py-10 sm:py-14">
          <Breadcrumbs items={[{ label: l("Carrito", "Cart") }]} />
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow tone="light">{l("Carrito", "Cart")}</Eyebrow>
              <h1 className="display mt-4 text-4xl sm:text-5xl lg:text-6xl">
                {l("Tu selección", "Your selection")}
              </h1>
              <p className="lead-light mt-4 max-w-xl text-sm sm:text-base">
                {l(
                  "Revisa tu café, ajusta cantidades y elige la suscripción que mejor acompañe tu rutina.",
                  "Review your coffee, adjust quantities and choose the subscription that best fits your routine.",
                )}
              </p>
            </div>
            <div className="flex items-end gap-3 border-l border-ivory-100/15 pl-5 md:mb-1">
              <span className="font-serif text-5xl leading-none text-bronze-300">
                {hydrated ? cartCount : "—"}
              </span>
              <span className="pb-1 text-[9px] uppercase tracking-[0.2em] text-ivory-300/55">
                {l(cartCount === 1 ? "artículo" : "artículos", cartCount === 1 ? "item" : "items")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {!hydrated ? (
        <CartSkeleton />
      ) : cart.length === 0 ? (
        <CartEmpty />
      ) : (
        <section className="container-x py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
            <div>
              <div className="flex items-center justify-between border-b border-espresso-900/10 pb-4">
                <h2 className="font-serif text-2xl text-espresso-800">{l("Tus productos", "Your items")}</h2>
                <span className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/60">
                  {l("Precios en COP", "Prices in COP")}
                </span>
              </div>

              <ul>
                {cart.map((item) => {
                  const product = getProduct(item.slug);
                  const eligible = product?.subscription ?? false;
                  const selectId = `subscription-${item.key}`;
                  return (
                    <li
                      key={item.key}
                      className="grid grid-cols-[76px_minmax(0,1fr)] gap-4 border-b border-espresso-900/10 py-6 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-6"
                    >
                      <Link
                        href={`/cafes/${item.slug}`}
                        aria-label={item.name}
                        className="block self-start bg-gradient-to-b from-ivory-200 to-ivory-300/60 p-2 transition-colors hover:from-ivory-300/80"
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

                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-bronze-600">
                              {product?.familyLabel ?? l("Café 444", "444 coffee")}
                              {product ? ` · ${product.origin.region}` : null}
                            </p>
                            <h3 className="mt-1 font-serif text-xl leading-tight text-espresso-800">
                              <Link
                                href={`/cafes/${item.slug}`}
                                className="transition-colors hover:text-bronze-700"
                              >
                                {item.name}
                              </Link>
                            </h3>
                            <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-500/60">
                              {item.weight} · {item.grind}
                            </p>
                            {item.subscription !== "none" ? (
                              <p className="mt-1.5 flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-bronze-700">
                                <RefreshCw size={10} aria-hidden="true" />
                                {l(
                                  subscriptionCopy[item.subscription].es,
                                  subscriptionCopy[item.subscription].en,
                                )}
                              </p>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`${l("Eliminar", "Remove")} ${item.name}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center border border-espresso-900/10 text-espresso-500/60 transition-colors hover:border-bronze-500/50 hover:text-bronze-700 sm:hidden"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                          <div className="min-w-0">
                            {eligible ? (
                              <div>
                                <label
                                  htmlFor={selectId}
                                  className="mb-1.5 block text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-500/60"
                                >
                                  {l("Frecuencia", "Frequency")}
                                </label>
                                <select
                                  id={selectId}
                                  value={item.subscription}
                                  onChange={(event) =>
                                    updateSubscription(
                                      item.key,
                                      event.target.value as SubscriptionFrequency,
                                    )
                                  }
                                  className="field max-w-[230px] py-2 text-[11px]"
                                >
                                  {(Object.keys(subscriptionCopy) as SubscriptionFrequency[]).map(
                                    (frequency) => (
                                      <option key={frequency} value={frequency}>
                                        {l(subscriptionCopy[frequency].es, subscriptionCopy[frequency].en)}
                                      </option>
                                    ),
                                  )}
                                </select>
                              </div>
                            ) : (
                              <p className="max-w-[220px] text-[10px] leading-relaxed text-espresso-500/55">
                                {l(
                                  "Este lote se ofrece como compra única.",
                                  "This lot is offered as a one-time purchase.",
                                )}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-4 sm:gap-6">
                            <QtyStepper
                              qty={item.qty}
                              label={`${l("Cantidad", "Quantity")} · ${item.name}`}
                              onChange={(next) => updateQty(item.key, next)}
                            />
                            <div className="text-right">
                              <Price
                                amountCOP={item.unitPriceCOP * item.qty}
                                className="block font-serif text-xl text-espresso-800"
                              />
                              <span className="mt-0.5 flex items-center justify-end gap-1 text-[9px] uppercase tracking-[0.12em] text-espresso-500/55">
                                <Price amountCOP={item.unitPriceCOP} />
                                {l("c/u", "each")}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="mt-4 hidden items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-espresso-500/55 transition-colors hover:text-bronze-700 sm:flex"
                        >
                          <Trash2 size={12} aria-hidden="true" />
                          {l("Eliminar del carrito", "Remove from cart")}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/cafes"
                  className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-700 transition-colors hover:text-bronze-700"
                >
                  <ArrowRight size={13} className="rotate-180 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  {l("Seguir explorando", "Continue exploring")}
                </Link>
                <p className="flex items-center gap-2 text-[10px] text-espresso-500/60">
                  <Lock size={11} className="text-bronze-600" aria-hidden="true" />
                  {l("Tu carrito se guarda en este navegador", "Your cart is saved in this browser")}
                </p>
              </div>
            </div>

            <aside className="h-fit lg:sticky lg:top-24">
              <div className="card p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl text-espresso-800">{l("Resumen", "Summary")}</h2>
                  <Tag>
                    {cartCount} {l("uds.", "pcs")}
                  </Tag>
                </div>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-espresso-500/75">{l("Subtotal", "Subtotal")}</dt>
                    <dd>
                      <Price amountCOP={subtotalCOP} className="text-espresso-800" />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-espresso-500/75">
                      {l("Envío estimado", "Estimated shipping")}
                    </dt>
                    <dd>
                      {shippingCOP === 0 ? (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                          {l("Gratis", "Free")}
                        </span>
                      ) : (
                        <Price amountCOP={shippingCOP} className="text-espresso-800" />
                      )}
                    </dd>
                  </div>
                  {discountCOP > 0 ? (
                    <div className="flex items-center justify-between gap-4 text-forest-800">
                      <dt className="flex items-center gap-1.5">
                        <Check size={12} aria-hidden="true" />
                        {l("Descuento 444BIENVENIDA", "444BIENVENIDA discount")}
                      </dt>
                      <dd>
                        −<Price amountCOP={discountCOP} className="text-forest-800" />
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-4">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-700">
                      {l("Total", "Total")}
                    </dt>
                    <dd>
                      <Price
                        amountCOP={totalCOP}
                        className="font-serif text-3xl leading-none text-espresso-800"
                      />
                    </dd>
                  </div>
                </dl>

                <p className="mt-2 text-[10px] leading-relaxed text-espresso-500/55">
                  {l("Impuestos incluidos · Envío calculado para Colombia", "Taxes included · Shipping calculated for Colombia")}
                </p>

                <div className="mt-6">
                  <div className="flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">
                    <span>{l("Envío gratis", "Free shipping")}</span>
                    <span className="tabular-nums">{progress}%</span>
                  </div>
                  <div
                    className="mt-2 h-1 w-full overflow-hidden bg-espresso-900/10"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={FREE_SHIPPING_COP}
                    aria-valuenow={Math.min(subtotalCOP, FREE_SHIPPING_COP)}
                    aria-label={l("Progreso hacia el envío gratis", "Progress towards free shipping")}
                  >
                    <div
                      className="h-full bg-bronze-500 transition-[width] duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-espresso-600/75">
                    {remainingCOP > 0 ? (
                      <>
                        {l("Te faltan", "You are")}{" "}
                        <Price amountCOP={remainingCOP} className="font-medium text-espresso-800" />{" "}
                        {l("para el envío nacional gratis.", "away from free national shipping.")}
                      </>
                    ) : (
                      <span className="flex items-center gap-1.5 font-medium text-forest-700">
                        <Check size={12} aria-hidden="true" />
                        {l("Envío nacional gratis desbloqueado.", "Free national shipping unlocked.")}
                      </span>
                    )}
                  </p>
                </div>

                <div className="mt-6 border-t border-espresso-900/10 pt-5">
                  <p className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-500/60">
                    {l("Código de descuento", "Discount code")}
                  </p>
                  {couponApplied ? (
                    <div className="flex items-center justify-between gap-3 border border-forest-800/20 bg-forest-800/[0.05] px-3 py-2.5">
                      <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-forest-800">
                        <Check size={12} aria-hidden="true" />
                        {COUPON_CODE} · −10%
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCouponApplied(false);
                          setCouponInput("");
                          setCouponError(null);
                        }}
                        aria-label={l("Quitar cupón", "Remove coupon")}
                        className="text-espresso-500/60 transition-colors hover:text-bronze-700"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={applyCoupon} noValidate>
                      <div className="flex gap-2">
                        <label htmlFor="cart-coupon" className="sr-only">
                          {l("Código de descuento", "Discount code")}
                        </label>
                        <input
                          id="cart-coupon"
                          value={couponInput}
                          onChange={(event) => {
                            setCouponInput(event.target.value);
                            if (couponError) setCouponError(null);
                          }}
                          placeholder="444BIENVENIDA"
                          autoComplete="off"
                          className="field min-w-0 flex-1 py-2.5 text-xs uppercase tracking-[0.08em]"
                        />
                        <button type="submit" className="btn-dark btn-sm shrink-0">
                          {l("Aplicar", "Apply")}
                        </button>
                      </div>
                      {couponError ? (
                        <p role="alert" className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-bronze-700">
                          <AlertCircle size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                          {couponError}
                        </p>
                      ) : (
                        <p className="mt-2 text-[10px] text-espresso-500/55">
                          {l("Código demo: 444BIENVENIDA · 10 % de descuento", "Demo code: 444BIENVENIDA · 10% off")}
                        </p>
                      )}
                    </form>
                  )}
                </div>

                <Button
                  href="/checkout"
                  variant="primary"
                  className="mt-6 w-full"
                  icon={<ArrowRight size={14} />}
                >
                  {l("Finalizar compra", "Checkout")}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-2 text-center text-[9px] uppercase tracking-[0.14em] text-espresso-500/55">
                  <Lock size={11} className="text-bronze-600" aria-hidden="true" />
                  {l("Pago seguro · demostración sin cargos reales", "Secure payment · demo, no real charges")}
                </p>
              </div>
            </aside>
          </div>
        </section>
      )}

      <section className="border-t border-espresso-900/10 bg-ivory-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Completa tu mesa", "Complete your table")}
            title={l("Para acompañar tu selección", "To pair with your selection")}
            intro={l(
              "Tres cafés que conversan bien con lo que ya elegiste: distintos orígenes, una misma mesa.",
              "Three coffees that pair well with your choices: different origins, one table.",
            )}
            action={{ href: "/cafes", label: l("Ver todo el catálogo", "View the full catalogue") }}
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {suggestions.map((product, index) => (
              <Reveal key={product.slug} delay={index * 80}>
                <ProductCard product={product} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso-900 text-ivory-100">
        <div className="container-x grid gap-x-8 gap-y-7 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.es} className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-bronze-500/35 text-bronze-300">
                  <Icon size={15} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-100">
                    {l(item.es, item.en)}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ivory-300/55">
                    {l(item.dEs, item.dEn)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function QtyStepper({
  qty,
  onChange,
  label,
}: {
  qty: number;
  onChange: (next: number) => void;
  label: string;
}) {
  const { l } = useLocale();
  return (
    <div role="group" aria-label={label} className="flex items-center border border-espresso-900/15">
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        aria-label={l("Restar una unidad", "Decrease quantity")}
        className="flex h-9 w-9 items-center justify-center text-espresso-600 transition-colors hover:bg-espresso-800 hover:text-ivory-100 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Minus size={12} />
      </button>
      <span aria-live="polite" className="w-9 text-center text-xs tabular-nums text-espresso-800">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        aria-label={l("Sumar una unidad", "Increase quantity")}
        className="flex h-9 w-9 items-center justify-center text-espresso-600 transition-colors hover:bg-espresso-800 hover:text-ivory-100"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}

function CartEmpty() {
  const { l } = useLocale();
  return (
    <section className="container-x py-12 sm:py-16">
      <Reveal>
        <div className="grid overflow-hidden border border-espresso-900/10 bg-ivory-50 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative isolate min-h-[300px] overflow-hidden bg-espresso-900 lg:min-h-[440px]">
            <Artwork variant="beans" className="absolute inset-0 opacity-55" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/45 to-espresso-950/10" />
            <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
              <Emblem className="h-14 w-14" />
              <p className="eyebrow-light mt-6">{l("Selección 444", "444 selection")}</p>
              <p className="mt-2 max-w-xs font-serif text-3xl leading-tight text-ivory-100">
                {l("El origen empieza por elegir.", "Origin begins with a choice.")}
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-ivory-300/60">
                {l(
                  "Cada bolsa lleva el código de su lote, la finca y la fecha de tostión.",
                  "Every bag carries its lot code, farm and roast date.",
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <Eyebrow>{l("Tu carrito", "Your cart")}</Eyebrow>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Tu carrito está vacío", "Your cart is empty")}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-espresso-600/80">
              {l(
                "Explora el mapa de orígenes de 444 y elige el café que quieres tener en tu mesa. Podrás ajustar la molienda, el peso y la frecuencia de entrega.",
                "Explore the 444 map of origins and choose the coffee you want on your table. You can adjust grind, size and delivery frequency.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/cafes" variant="primary" icon={<ArrowRight size={14} />}>
                {l("Explorar cafés", "Explore coffees")}
              </Button>
              <Button href="/tienda" variant="outline">
                {l("Visitar la tienda", "Visit the shop")}
              </Button>
            </div>
            <ul className="mt-10 space-y-2.5 border-t border-espresso-900/10 pt-6 text-xs text-espresso-600/80">
              {[
                l("Envío nacional gratis desde $250.000 COP", "Free national shipping from $250,000 COP"),
                l("Tostión reciente y trazabilidad por lote", "Fresh roast and lot-level traceability"),
                l("Suscripciones que puedes pausar u omitir", "Subscriptions you can pause or skip"),
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <Check size={13} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function CartSkeleton() {
  const { l } = useLocale();
  return (
    <section className="container-x py-10 sm:py-14" aria-busy="true" aria-label={l("Cargando carrito", "Loading cart")}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
        <div>
          <div className="h-4 w-36 bg-espresso-900/10" />
          <div className="mt-8 space-y-6">
            {[0, 1].map((row) => (
              <div key={row} className="grid grid-cols-[76px_minmax(0,1fr)] gap-4 border-b border-espresso-900/10 pb-6 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-6">
                <div className="aspect-[3/4] bg-espresso-900/[0.07]" />
                <div className="space-y-3 pt-2">
                  <div className="h-2 w-24 bg-espresso-900/10" />
                  <div className="h-5 w-2/3 bg-espresso-900/10" />
                  <div className="h-2 w-32 bg-espresso-900/[0.07]" />
                  <div className="flex justify-between pt-6">
                    <div className="h-9 w-32 bg-espresso-900/[0.07]" />
                    <div className="h-5 w-20 bg-espresso-900/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-[430px] border border-espresso-900/10 bg-ivory-50 p-7">
          <div className="h-6 w-32 bg-espresso-900/10" />
          <div className="mt-8 space-y-4">
            <div className="h-3 w-full bg-espresso-900/[0.07]" />
            <div className="h-3 w-full bg-espresso-900/[0.07]" />
            <div className="h-3 w-2/3 bg-espresso-900/[0.07]" />
          </div>
          <div className="mt-10 h-3 w-full bg-espresso-900/[0.07]" />
          <div className="mt-8 h-12 w-full bg-espresso-900/10" />
        </div>
      </div>
    </section>
  );
}
