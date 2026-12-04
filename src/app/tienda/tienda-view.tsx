"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  Package,
  Pause,
  Percent,
  RefreshCw,
  Truck,
} from "lucide-react";
import { Artwork } from "@/components/artwork";
import { BagPack } from "@/components/bag-pack";
import { ProductCard } from "@/components/product-card";
import { Price } from "@/components/price";
import { Reveal } from "@/components/reveal";
import { Accordion } from "@/components/interactive";
import { Button, CTABand, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { products } from "@/data/products";
import type { Product, ProductFamily } from "@/data/types";

function findProduct(slug: string): Product {
  return products.find((product) => product.slug === slug) ?? products[0];
}

const FAMILY_GROUPS: Array<{ family: ProductFamily; es: string; en: string; introEs: string; introEn: string }> = [
  {
    family: "origen",
    es: "Cafés de origen",
    en: "Single-origin coffees",
    introEs: "Tres territorios, tres identidades. Café de una finca o una región.",
    introEn: "Three territories, three identities. Coffee from a single farm or region.",
  },
  {
    family: "especialidad",
    es: "Especialidad & microlotes",
    en: "Specialty & microlots",
    introEs: "Producciones limitadas, puntajes altos y procesos precisos.",
    introEn: "Limited productions, high scores and precise processes.",
  },
  {
    family: "molido",
    es: "Café molido",
    en: "Ground coffee",
    introEs: "Molido para tu método y listo para preparar.",
    introEn: "Ground for your method and ready to brew.",
  },
  {
    family: "edicion",
    es: "Ediciones especiales",
    en: "Special editions",
    introEs: "Cajas de degustación y formatos para descubrir el mapa 444.",
    introEn: "Tasting boxes and formats to discover the 444 map.",
  },
  {
    family: "empresas",
    es: "Empresas y oficinas",
    en: "Business & offices",
    introEs: "Formatos profesionales y suministro recurrente.",
    introEn: "Professional formats and recurring supply.",
  },
];

export function TiendaView() {
  const { l, locale } = useLocale();

  const categories = [
    {
      family: "grano",
      label: l("Grano entero", "Whole bean"),
      desc: l("Para moler al momento.", "Grind fresh at home."),
      product: findProduct("444-origin-huila"),
    },
    {
      family: "molido",
      label: l("Molido", "Ground"),
      desc: l("Listo para tu método.", "Ready for your method."),
      product: findProduct("444-ground-daily"),
    },
    {
      family: "especialidad",
      label: l("Especialidad", "Specialty"),
      desc: l("Microlotes y puntajes altos.", "Microlots and high scores."),
      product: findProduct("444-reserve-tolima"),
    },
    {
      family: "edicion",
      label: l("Ediciones", "Editions"),
      desc: l("Cajas para descubrir.", "Boxes to discover."),
      product: findProduct("444-collection-discovery"),
    },
    {
      family: "empresas",
      label: l("Empresas", "Business"),
      desc: l("Suministro para tu negocio.", "Supply for your business."),
      product: findProduct("444-business-supply"),
    },
  ];

  const occasions = [
    {
      title: l("Para empezar", "To get started"),
      desc: l(
        "Un perfil dulce y equilibrado que funciona en cualquier cafetera.",
        "A sweet, balanced profile that works in any brewer.",
      ),
      product: findProduct("444-ground-daily"),
    },
    {
      title: l("Para regalar", "To give as a gift"),
      desc: l(
        "Cuatro orígenes en una caja con guía de cata y fichas de lote.",
        "Four origins in a box with a tasting guide and lot cards.",
      ),
      product: findProduct("444-collection-discovery"),
    },
    {
      title: l("Para la oficina", "For the office"),
      desc: l(
        "Formato de 1 kg con perfil estable y entregas programadas.",
        "1 kg format with a stable profile and scheduled deliveries.",
      ),
      product: findProduct("444-business-supply"),
    },
    {
      title: l("Para especialistas", "For specialists"),
      desc: l(
        "Un Geisha de 90 puntos para quienes buscan el detalle.",
        "A 90-point Geisha for those looking for detail.",
      ),
      product: findProduct("444-reserve-tolima"),
    },
  ];

  const subscriptionFeatures = [
    {
      icon: CalendarDays,
      title: l("Entrega mensual", "Monthly delivery"),
      text: l("Un café elegido por nuestro equipo cada mes.", "A coffee chosen by our team every month."),
    },
    {
      icon: RefreshCw,
      title: l("Entrega quincenal", "Biweekly delivery"),
      text: l("Para quienes preparan más de una taza al día.", "For those brewing more than one cup a day."),
    },
    {
      icon: Pause,
      title: l("Pausa cuando quieras", "Pause anytime"),
      text: l("Omite una entrega o cancela desde tu cuenta.", "Skip a delivery or cancel from your account."),
    },
    {
      icon: Percent,
      title: l("10 % de descuento", "10% off"),
      text: l("Aplicado automáticamente en cada entrega.", "Applied automatically to every delivery."),
    },
  ];

  const faqItems = [
    {
      title: l("¿Cuándo se tuesta mi café?", "When is my coffee roasted?"),
      content: (
        <p>
          {l(
            "Tostamos a pedido dos veces por semana. Tu café se despacha dentro de las 48 horas siguientes a la tostión y llega con la fecha impresa en la etiqueta.",
            "We roast to order twice a week. Your coffee ships within 48 hours of roasting and arrives with the date printed on the label.",
          )}
        </p>
      ),
    },
    {
      title: l("¿Puedo cambiar la molienda o la frecuencia?", "Can I change the grind or frequency?"),
      content: (
        <p>
          {l(
            "Sí. Antes de confirmar el pago puedes elegir molienda y frecuencia. Si ya tienes una suscripción activa, escríbenos y ajustamos la siguiente entrega.",
            "Yes. Before confirming payment you can choose grind and frequency. If you already have an active subscription, write to us and we will adjust the next delivery.",
          )}
        </p>
      ),
    },
    {
      title: l("¿Cómo funciona el descuento de suscripción?", "How does the subscription discount work?"),
      content: (
        <p>
          {l(
            "Las entregas mensuales y quincenales tienen un 10 % de descuento sobre el precio de compra única. El descuento se aplica en cada entrega y no exige permanencia mínima.",
            "Monthly and biweekly deliveries receive 10% off the one-time price. The discount applies to every delivery and requires no minimum commitment.",
          )}
        </p>
      ),
    },
    {
      title: l("¿Hacen envíos internacionales?", "Do you ship internationally?"),
      content: (
        <p>
          {l(
            "La tienda despacha únicamente en Colombia. Para compras fuera del país, visita el portal de exportación y solicita una cotización con volumen e Incoterm.",
            "The shop ships within Colombia only. For purchases abroad, visit the export portal and request a quote with volume and Incoterm.",
          )}{" "}
          <Link href="/exportacion/cotizacion" className="border-b border-bronze-500/50 text-bronze-700">
            {l("Solicitar cotización", "Request a quote")}
          </Link>
          .
        </p>
      ),
    },
    {
      title: l("¿Tienen precios para empresas?", "Do you offer business pricing?"),
      content: (
        <p>
          {l(
            "Sí. El programa Business incluye facturación, entregas recurrentes y condiciones por volumen. Revisa el portal de distribuidores o escríbenos desde contacto.",
            "Yes. The Business programme includes invoicing, recurring deliveries and volume terms. Visit the wholesale portal or write to us via contact.",
          )}{" "}
          <Link href="/distribuidores" className="border-b border-bronze-500/50 text-bronze-700">
            {l("Ver distribuidores", "View wholesale")}
          </Link>
          .
        </p>
      ),
    },
  ];

  return (
    <div className="bg-ivory-100">
      <PageHero
        eyebrow={l("Tienda", "Shop")}
        title={
          <>
            {l("Café para tu mesa,", "Coffee for your table,")}
            <br />
            <span className="display-italic text-bronze-300">{l("con origen.", "with origin.")}</span>
          </>
        }
        intro={l(
          "Seleccionamos, tostamos y empacamos café colombiano de especialidad. Cada bolsa lleva la finca, el lote y la fecha de tostión: comprar aquí es saber exactamente qué estás bebiendo.",
          "We select, roast and pack Colombian specialty coffee. Every bag carries the farm, the lot and the roast date: buying here means knowing exactly what you are drinking.",
        )}
        breadcrumbs={[{ label: l("Tienda", "Shop") }]}
        art="interior"
        size="lg"
      >
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-[9px] uppercase tracking-[0.16em] text-ivory-300/65">
          {[
            l("Tostado a pedido", "Roasted to order"),
            l("Envío nacional 2–4 días", "National shipping 2–4 days"),
            l("Suscripción −10 %", "Subscription −10%"),
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-bronze-400" />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="container-x py-14 sm:py-16">
        <SectionHeading
          eyebrow={l("Colecciones", "Collections")}
          title={l("Encuentra tu café", "Find your coffee")}
          intro={l(
            "Cinco familias, una misma cadena de trazabilidad. Elige por formato, por ocasión o por perfil de taza.",
            "Five families, one traceability chain. Choose by format, occasion or cup profile.",
          )}
          action={{ href: "/cafes", label: l("Ver catálogo completo", "View the full catalogue") }}
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category, index) => (
            <Reveal key={category.family} delay={index * 50}>
              <Link
                href="/cafes"
                className="group relative isolate flex min-h-[350px] flex-col justify-between overflow-hidden bg-espresso-950 p-5 text-ivory-100 transition-colors hover:text-ivory-100"
              >
                <Artwork
                  variant={category.product.art}
                  className="absolute inset-0 opacity-40 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/60 to-espresso-950/15" />
                <div className="relative flex justify-center pt-3">
                  <BagPack
                    tone={category.product.tone}
                    name={category.product.shortName}
                    meta={category.product.familyLabel}
                    weight={category.product.weights[0]?.label ?? "250 g"}
                    size="sm"
                    lot={category.product.origin.lot}
                    className="max-w-[96px]"
                  />
                </div>
                <div className="relative">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-bronze-300/80">
                    {l("Familia", "Family")}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl leading-tight">{category.label}</h3>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-ivory-300/60">{category.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 border-b border-bronze-400/40 pb-1 text-[8px] uppercase tracking-[0.16em] text-bronze-300">
                    {l("Explorar", "Explore")}
                    <ArrowUpRight size={10} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50">
        <div className="container-x py-14 sm:py-16">
          <SectionHeading
            eyebrow={l("Compra por ocasión", "Shop by occasion")}
            title={l("¿Para quién es este café?", "Who is this coffee for?")}
            intro={l(
              "Cuatro puntos de partida curados por nuestro equipo. Todos incluyen origen, lote y recomendación de preparación.",
              "Four starting points curated by our team. All include origin, lot and a brewing recommendation.",
            )}
          />

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map((occasion, index) => (
              <Reveal key={occasion.title} delay={index * 60} className="flex flex-col">
                <div className="border-t border-espresso-900/15 pt-4">
                  <p className="font-serif text-2xl text-bronze-600">0{index + 1}</p>
                  <h3 className="mt-1 font-serif text-xl text-espresso-800">{occasion.title}</h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-500/75">{occasion.desc}</p>
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <ProductCard product={occasion.product} compact />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="suscripciones"
        className="relative isolate scroll-mt-24 overflow-hidden bg-espresso-950 text-ivory-100"
      >
        <Artwork variant="roast" className="absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/88 to-espresso-950/45" />
        <div className="container-x relative py-14 sm:py-16">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow-light">{l("Suscripciones 444", "444 Subscriptions")}</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                {l("Nunca te quedes sin café", "Never run out of coffee")}
              </h2>
              <p className="lead-light mt-5 max-w-md">
                {l(
                  "Elige tu café favorito y recíbelo cada mes o cada quince días. Ahorra un 10 % en cada entrega y ajusta la frecuencia cuando tu rutina cambie.",
                  "Choose your favourite coffee and receive it every month or every two weeks. Save 10% on every delivery and adjust the frequency when your routine changes.",
                )}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href="/cafes/444-origin-huila#suscripcion"
                  variant="primary"
                  icon={<ArrowUpRight size={14} />}
                >
                  {l("Activar suscripción", "Start a subscription")}
                </Button>
                <Button href="/cafes" variant="outline-light">
                  {l("Ver todos los cafés", "View all coffees")}
                </Button>
              </div>
              <p className="mt-5 text-[9px] uppercase tracking-[0.16em] text-ivory-300/35">
                {l("Sin permanencia mínima · Cancela cuando quieras", "No minimum term · Cancel anytime")}
              </p>
            </Reveal>

            <div className="grid gap-px bg-ivory-100/10 sm:grid-cols-2">
              {subscriptionFeatures.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 60} className="bg-espresso-900 p-6">
                  <Icon size={18} className="text-bronze-400" />
                  <h3 className="mt-4 font-serif text-xl text-ivory-100">{title}</h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-ivory-300/60">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100">
        <div className="container-x py-14 sm:py-16">
          <SectionHeading
            eyebrow={l("Servicio", "Service")}
            title={l("Envíos y pagos", "Shipping & payments")}
            intro={l(
              "Una compra simple, sin sorpresas. Esto es lo que puedes esperar cuando pides café a 444.",
              "A simple purchase, no surprises. This is what to expect when you order coffee from 444.",
            )}
          />

          <div className="mt-10 grid gap-px bg-espresso-900/10 md:grid-cols-3">
            <div className="bg-ivory-100 p-6 sm:p-7">
              <Truck size={18} className="text-bronze-600" />
              <h3 className="mt-4 font-serif text-xl text-espresso-800">{l("Envíos", "Shipping")}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-espresso-600/80">
                {l("Envío sin costo en Colombia desde", "Free shipping in Colombia from")}{" "}
                <Price amountCOP={250000} className="font-medium text-espresso-800" />.{" "}
                {l(
                  "Entrega en 2–4 días hábiles con transportadora aliada.",
                  "Delivery in 2–4 business days with our partner carrier.",
                )}
              </p>
            </div>
            <div className="bg-ivory-100 p-6 sm:p-7">
              <CreditCard size={18} className="text-bronze-600" />
              <h3 className="mt-4 font-serif text-xl text-espresso-800">{l("Pagos", "Payments")}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-espresso-600/80">
                {l(
                  "Tarjetas de crédito y débito, PSE y pago contra entrega en ciudades principales. Checkout de demostración, sin cobros reales.",
                  "Credit and debit cards, PSE and cash on delivery in major cities. Demo checkout, no real charges.",
                )}
              </p>
            </div>
            <div className="bg-ivory-100 p-6 sm:p-7">
              <Package size={18} className="text-bronze-600" />
              <h3 className="mt-4 font-serif text-xl text-espresso-800">{l("Empaque", "Packaging")}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-espresso-600/80">
                {l(
                  "Bolsa con válvula de una vía y etiqueta con lote, finca y fecha de tostión. Cada compra incluye ficha de preparación.",
                  "Bag with a one-way valve and a label showing lot, farm and roast date. Every purchase includes a brewing card.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50">
        <div className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">{l("Preguntas frecuentes", "Frequently asked questions")}</p>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Antes de pedir", "Before you order")}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-espresso-600/80">
              {l(
                "Si no encuentras lo que buscas, escríbenos: respondemos personalmente de lunes a viernes.",
                "If you cannot find what you need, write to us: we reply personally from Monday to Friday.",
              )}
            </p>
            <TextLink href="/contacto" className="mt-6">
              {l("Hablar con 444", "Talk to 444")}
            </TextLink>
          </div>
          <Accordion items={faqItems} defaultOpen={0} />
        </div>
      </section>

      <section className="container-x py-14 sm:py-16">
        <SectionHeading
          eyebrow={l("Todos los cafés", "All coffees")}
          title={l("El catálogo completo", "The full catalogue")}
          intro={l(
            "Agrupado por familia para que compares perfiles, formatos y precios con calma.",
            "Grouped by family so you can compare profiles, formats and prices calmly.",
          )}
          action={{ href: "/cafes", label: l("Filtrar en el catálogo", "Filter in the catalogue") }}
        />

        <div className="mt-12 space-y-14">
          {FAMILY_GROUPS.map((group) => {
            const grouped = products.filter((product) => product.family === group.family);
            if (!grouped.length) return null;

            return (
              <div key={group.family} className="border-t border-espresso-900/15 pt-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze-700">
                      {grouped.length} {l("cafés", "coffees")}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl text-espresso-800 sm:text-3xl">
                      {locale === "en" ? group.en : group.es}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-espresso-500/70">
                      {locale === "en" ? group.introEn : group.introEs}
                    </p>
                  </div>
                  <TextLink href="/cafes" className="shrink-0">
                    {l("Explorar", "Explore")}
                  </TextLink>
                </div>

                <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                  {grouped.map((product) => (
                    <ProductCard key={product.slug} product={product} compact />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTABand
        eyebrow={l("444 CAFÉ", "444 CAFÉ")}
        title={l("Del origen a tu mesa, sin intermediarios", "From origin to your table, without intermediaries")}
        text={l(
          "Compra al detal o consulta condiciones de suministro para tu cafetería, hotel u oficina.",
          "Shop retail or ask about supply terms for your café, hotel or office.",
        )}
        primary={{ href: "/cafes", label: l("Explorar el catálogo", "Explore the catalogue") }}
        secondary={{ href: "/distribuidores", label: l("Comprar al por mayor", "Buy wholesale") }}
        art="warehouse"
      />
    </div>
  );
}
