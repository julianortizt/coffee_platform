"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Flame,
  Leaf,
  ScanLine,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Breadcrumbs, Button, CTABand, SectionHeading, Tag } from "@/components/ui";
import { Price } from "@/components/price";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { useCommerce, type SubscriptionFrequency } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import type { Farm, Lot, Product, Region } from "@/data/types";
import { cn } from "@/lib/utils";
import { ProductStage } from "@/components/commerce/product-stage";
import { QuantityStepper } from "@/components/commerce/quantity-stepper";
import { BrewSection, SensorySection, SpecsSection, StorySection } from "@/components/commerce/product-detail";
import { OriginSection, ReviewsSection } from "@/components/commerce/product-origin";
import {
  formatScore,
  localizeAltitude,
  localizeGrind,
  localizeRoast,
  productFamilyLabel,
  productTagline,
} from "@/components/commerce/product-copy";

export function ProductView({
  product,
  related,
  lot,
  farm,
  region,
}: {
  product: Product;
  related: Product[];
  lot?: Lot;
  farm?: Farm;
  region?: Region;
}) {
  const { addItem } = useCommerce();
  const { l, locale } = useLocale();

  const [weightIndex, setWeightIndex] = useState(0);
  const [grindIndex, setGrindIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [subscription, setSubscription] = useState<SubscriptionFrequency>("none");

  const weight = product.weights[weightIndex] ?? product.weights[0] ?? { label: "250 g", grams: 250, price: 0 };
  const grind = product.grinds[grindIndex] ?? product.grinds[0] ?? "Grano entero";
  const hasSubscription = product.subscription;
  const unitPrice = subscription === "none" ? weight.price : Math.round(weight.price * 0.9);
  const hasDiscount = subscription !== "none";

  const availabilityLabel =
    product.stock > 20
      ? l("Disponible", "In stock")
      : product.stock > 0
        ? l("Últimas unidades", "Low stock")
        : l("Agotado", "Sold out");

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      name: product.shortName,
      tone: product.tone,
      weight: weight.label,
      grams: weight.grams,
      grind,
      unitPriceCOP: unitPrice,
      qty,
      subscription,
    });
  };

  const subscriptionOptions: Array<{ value: SubscriptionFrequency; es: string; en: string }> = [
    { value: "none", es: "Compra única", en: "One-time" },
    { value: "monthly", es: "Mensual", en: "Monthly" },
    { value: "biweekly", es: "Quincenal", en: "Biweekly" },
  ];

  const anchors = [
    { id: "descripcion", es: "Descripción", en: "Description" },
    { id: "tecnica", es: "Ficha técnica", en: "Technical" },
    { id: "sensorial", es: "Sensorial", en: "Sensory" },
    { id: "preparacion", es: "Preparación", en: "Brewing" },
    { id: "origen", es: "Origen", en: "Origin" },
    { id: "resenas", es: "Reseñas", en: "Reviews" },
  ];

  const features = [
    {
      icon: Flame,
      title: l("Tostado a pedido", "Roasted to order"),
      detail: l("Cada lote se tuesta y reposa antes de empacar.", "Every lot is roasted and rested before packing."),
    },
    {
      icon: ScanLine,
      title: l("Trazabilidad completa", "Full traceability"),
      detail: l("Finca, proceso y fecha de tostión en cada bolsa.", "Farm, process and roast date in every bag."),
    },
    {
      icon: Truck,
      title: l("Envío nacional", "National shipping"),
      detail: l("Entrega en 2–4 días hábiles en Colombia.", "Delivery in 2–4 business days in Colombia."),
    },
    {
      icon: Leaf,
      title: l("Molienda sin costo", "Grinding at no cost"),
      detail: l("Elige tu método y lo molemos al despachar.", "Choose your method and we grind before shipping."),
    },
  ];

  return (
    <div className="bg-ivory-100 pb-20 lg:pb-0">
      <div className="container-x pb-10 pt-6 sm:pt-8">
        <Breadcrumbs
          tone="dark"
          items={[{ label: l("Cafés", "Coffees"), href: "/cafes" }, { label: product.name }]}
        />

        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <ProductStage product={product} weightLabel={weight.label} />

          <div className="lg:pt-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-bronze-700">
              {productFamilyLabel(product, locale)}
            </p>
            <h1 className="display mt-3 text-[2.5rem] leading-[1.02] text-espresso-900 sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 max-w-lg font-serif text-xl leading-snug text-espresso-600 sm:text-[1.35rem]">
              {productTagline(product, locale)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] uppercase tracking-[0.16em] text-espresso-500/65">
              <span className="font-semibold text-bronze-700">
                {formatScore(product.score, locale)} pts SCA
              </span>
              <span className="h-3 w-px bg-espresso-900/15" />
              <span>
                {product.origin.region} · {localizeAltitude(product.origin.altitude, locale)}
              </span>
              <span className="h-3 w-px bg-espresso-900/15" />
              <span>{product.origin.farm}</span>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-espresso-600/85">
              {locale === "en" ? product.descriptionEn : product.description}
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1 border-t border-espresso-900/10 pt-6">
              <Price
                amountCOP={unitPrice}
                showCode
                className="font-serif text-[2.7rem] leading-none text-espresso-900"
              />
              {hasDiscount ? (
                <Price
                  amountCOP={weight.price}
                  className="pb-1 text-sm text-espresso-500/55 line-through"
                />
              ) : null}
              <span className="pb-1 text-[9px] uppercase tracking-[0.16em] text-espresso-500/60">
                {weight.label} · {localizeGrind(grind, locale)}
              </span>
            </div>

            <div className="mt-6">
              <p className="label">{l("Presentación", "Size")}</p>
              <div className="flex flex-wrap gap-2">
                {product.weights.map((option, index) => {
                  const active = index === weightIndex;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setWeightIndex(index)}
                      className={cn(
                        "flex flex-col border px-4 py-2.5 text-left transition-colors",
                        active
                          ? "border-bronze-500 bg-bronze-500/10"
                          : "border-espresso-900/15 hover:border-bronze-500",
                      )}
                    >
                      <span className="text-[11px] font-medium text-espresso-800">{option.label}</span>
                      <Price
                        amountCOP={option.price}
                        className="mt-0.5 text-[9px] text-espresso-500/65"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <p className="label">{l("Molienda", "Grind")}</p>
              <div className="flex flex-wrap gap-2">
                {product.grinds.map((option, index) => {
                  const active = index === grindIndex;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setGrindIndex(index)}
                      className={cn(
                        "border px-3 py-2 text-[9px] uppercase tracking-[0.14em] transition-colors",
                        active
                          ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                          : "border-espresso-900/15 text-espresso-600/80 hover:border-bronze-500 hover:text-espresso-800",
                      )}
                    >
                      {localizeGrind(option, locale)}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-espresso-500/65">
                {grind === "Grano entero"
                  ? l(
                      "Recibirás el café en grano. Recomendamos moler justo antes de preparar.",
                      "You will receive whole-bean coffee. We recommend grinding just before brewing.",
                    )
                  : l(
                      "Molienda ajustada al método elegido, sin costo adicional.",
                      "Ground for your chosen method at no extra cost.",
                    )}
              </p>
            </div>

            {hasSubscription ? (
              <div id="suscripcion" className="mt-6 scroll-mt-24 border-t border-espresso-900/10 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-600">
                    {l("Modalidad de compra", "Purchase type")}
                  </p>
                  <Tag>{l("−10 % en suscripción", "−10% on subscription")}</Tag>
                </div>
                <div
                  role="group"
                  aria-label={l("Modalidad de compra", "Purchase type")}
                  className="mt-3 grid grid-cols-3 border border-espresso-900/15"
                >
                  {subscriptionOptions.map((option) => {
                    const active = subscription === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSubscription(option.value)}
                        className={cn(
                          "px-2 py-2.5 text-[9px] uppercase tracking-[0.12em] transition-colors",
                          active
                            ? "bg-espresso-800 text-ivory-100"
                            : "text-espresso-600/75 hover:bg-ivory-200/60 hover:text-espresso-800",
                        )}
                      >
                        {locale === "en" ? option.en : option.es}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-espresso-500/65">
                  {subscription === "none"
                    ? l(
                        "Un solo envío. Elige la suscripción para ahorrar un 10 % y recibirlo con la frecuencia que prefieras.",
                        "One-time delivery. Choose a subscription to save 10% and receive it as often as you like.",
                      )
                    : l(
                        `Entrega ${subscription === "monthly" ? "mensual" : "quincenal"} con 10 % de descuento. Pausa o cancela cuando quieras.`,
                        `${subscription === "monthly" ? "Monthly" : "Biweekly"} delivery with 10% off. Pause or cancel anytime.`,
                      )}
                </p>
              </div>
            ) : (
              <div id="suscripcion" className="mt-6 scroll-mt-24 border-t border-espresso-900/10 pt-5">
                <p className="text-[10px] leading-relaxed text-espresso-500/65">
                  {l(
                    "Este lote se ofrece como compra única por su producción limitada.",
                    "This lot is offered as a one-time purchase due to its limited production.",
                  )}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <QuantityStepper
                value={qty}
                onChange={setQty}
                label={l("Cantidad", "Quantity")}
                className="sm:w-auto"
              />
              <Button
                onClick={handleAdd}
                variant="primary"
                icon={<ShoppingBag size={15} />}
                className="flex-1"
              >
                {l("Añadir al carrito", "Add to cart")}
              </Button>
            </div>

            <div className={cn("mt-3 grid gap-2", product.wholesale ? "sm:grid-cols-2" : "")}>
              {product.wholesale ? (
                <Link
                  href="/distribuidores"
                  className="group flex items-center justify-between gap-3 border border-espresso-900/15 px-4 py-3 text-[9px] uppercase tracking-[0.14em] text-espresso-700 transition-colors hover:border-espresso-800 hover:bg-espresso-800 hover:text-ivory-100"
                >
                  <span>{l("Consultar disponibilidad mayorista", "Check wholesale availability")}</span>
                  <ArrowUpRight size={12} className="shrink-0" />
                </Link>
              ) : null}
              <Link
                href="/exportacion/cotizacion"
                className="group flex items-center justify-between gap-3 border border-espresso-900/15 px-4 py-3 text-[9px] uppercase tracking-[0.14em] text-espresso-700 transition-colors hover:border-espresso-800 hover:bg-espresso-800 hover:text-ivory-100"
              >
                <span>{l("Solicitar cotización de exportación", "Request an export quote")}</span>
                <ArrowUpRight size={12} className="shrink-0" />
              </Link>
            </div>

            <dl className="mt-6 space-y-2 border-t border-espresso-900/10 pt-5 text-[9px] uppercase tracking-[0.14em]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-espresso-500/55">SKU</dt>
                <dd className="text-espresso-700">{product.sku}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-espresso-500/55">{l("Lote", "Lot")}</dt>
                <dd>
                  <Link
                    href={`/trazabilidad/${product.origin.lot}`}
                    className="inline-flex items-center gap-1 border-b border-bronze-500/40 pb-0.5 text-bronze-700 transition-colors hover:text-espresso-800"
                  >
                    {product.origin.lot}
                    <ArrowUpRight size={10} />
                  </Link>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-espresso-500/55">{l("Tostión", "Roast")}</dt>
                <dd className="text-espresso-700">{localizeRoast(product.roast, locale)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-espresso-500/55">{l("Disponibilidad", "Availability")}</dt>
                <dd className="flex items-center gap-1.5 text-forest-700">
                  <span className={cn("h-1.5 w-1.5 rounded-full", product.stock > 0 ? "bg-forest-600" : "bg-bronze-500")} />
                  {availabilityLabel}
                  {product.stock > 0 ? <span className="text-espresso-500/50">· {product.stock}</span> : null}
                </dd>
              </div>
            </dl>

            <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-espresso-500/70">
              <Truck size={13} className="mt-px shrink-0 text-bronze-600" />
              {l(
                "Envío nacional en 2–4 días hábiles. Tostado y empacado a pedido; despachamos dentro de 48 horas.",
                "National shipping in 2–4 business days. Roasted and packed to order; we dispatch within 48 hours.",
              )}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-px border-y border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-3 bg-ivory-100 px-4 py-5 sm:px-5">
              <Icon size={16} className="mt-0.5 shrink-0 text-bronze-600" />
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-800">{title}</p>
                <p className="mt-1 text-[10px] leading-relaxed text-espresso-500/70">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-espresso-900/10 bg-ivory-50">
        <div className="container-x">
          <nav
            aria-label={l("Secciones del producto", "Product sections")}
            className="no-scrollbar flex gap-6 overflow-x-auto py-3.5"
          >
            {anchors.map((anchor) => (
              <a
                key={anchor.id}
                href={`#${anchor.id}`}
                className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-500/65 transition-colors hover:text-bronze-700"
              >
                {locale === "en" ? anchor.en : anchor.es}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <StorySection product={product} />
      <SpecsSection product={product} lot={lot} farm={farm} region={region} />
      <SensorySection product={product} />
      <BrewSection product={product} />
      <OriginSection product={product} lot={lot} farm={farm} region={region} />
      <ReviewsSection />

      <section className="bg-ivory-100">
        <div className="container-x py-14 sm:py-16">
          <SectionHeading
            eyebrow={l("También te puede gustar", "You may also like")}
            title={l("Cafés relacionados", "Related coffees")}
            action={{ href: "/cafes", label: l("Ver todo el catálogo", "View the full catalogue") }}
          />
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("444 CAFÉ", "444 CAFÉ")}
        title={l("Lleva el origen a tu mesa", "Bring the origin to your table")}
        text={l(
          "Explora la tienda, elige tu método y recibe café tostado a pedido con trazabilidad completa.",
          "Explore the shop, choose your method and receive coffee roasted to order with full traceability.",
        )}
        primary={{ href: "/tienda", label: l("Visitar la tienda", "Visit the shop") }}
        secondary={{ href: "/cafes", label: l("Seguir explorando", "Keep exploring") }}
        art="cherries"
      />

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-espresso-900/15 bg-ivory-50/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-sm text-espresso-800">{product.shortName}</p>
            <div className="mt-0.5 flex items-center gap-2">
              <Price amountCOP={unitPrice} className="text-[11px] font-medium text-espresso-700" />
              <span className="text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                {weight.label}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="btn btn-primary btn-sm shrink-0 gap-2"
          >
            <ShoppingBag size={13} />
            {l("Añadir", "Add")}
          </button>
        </div>
      </div>
    </div>
  );
}
