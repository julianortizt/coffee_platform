"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { LotQr } from "@/components/origin/lot-qr";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import {
  Breadcrumbs,
  Button,
  CTABand,
  Eyebrow,
  SectionHeading,
  Tag,
  TextLink,
} from "@/components/ui";
import { getRegion, lots } from "@/data/origin";
import { getProduct, products } from "@/data/products";
import type { Farm } from "@/data/types";
import { useLocale } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

export function FarmView({ farm }: { farm: Farm }) {
  const { l, locale } = useLocale();
  const dateLocale = locale === "en" ? "en-GB" : "es-CO";
  const region = getRegion(farm.regionSlug);
  const farmLots = lots.filter((lot) => lot.farmSlug === farm.slug);
  const primaryLot = farmLots[0];

  const farmProducts = products.filter((product) => product.origin.farmSlug === farm.slug);
  const regionProducts = products.filter(
    (product) =>
      product.origin.regionSlug === farm.regionSlug && !farmProducts.some((owned) => owned.slug === product.slug),
  );
  const relatedProducts = [...farmProducts, ...regionProducts].slice(0, 3);

  const crumbs: Array<{ label: string; href?: string }> = [
    { label: l("Origen", "Origin"), href: "/origen" },
    ...(region ? [{ label: region.name, href: `/origen/${region.slug}` }] : []),
    { label: farm.name },
  ];

  const profile = [
    { label: l("Municipio", "Municipality"), value: farm.municipality },
    { label: l("Desde", "Since"), value: farm.since },
    { label: l("Altitud", "Altitude"), value: farm.altitude },
    { label: l("Extensión", "Area"), value: farm.hectares },
  ];

  const timeline = primaryLot
    ? [
        {
          label: l("Cosecha", "Harvest"),
          date: primaryLot.harvestDate,
          title: l("Recolección selectiva", "Selective harvest"),
          text: l(
            `${primaryLot.variety}. Cereza madura seleccionada a mano en varias pasadas.`,
            `${primaryLot.variety}. Ripe cherry hand-selected over several passes.`,
          ),
        },
        {
          label: l("Proceso", "Process"),
          date: primaryLot.processDate,
          title: primaryLot.process,
          text: l(
            `Beneficio documentado, humedad final de ${primaryLot.moisture} y control de calidad antes del empaque.`,
            `Documented processing, final moisture of ${primaryLot.moisture} and quality control before packaging.`,
          ),
        },
        {
          label: l("Tostión", "Roast"),
          date: primaryLot.roastDate,
          title: l("Tostión y empaque", "Roast and packaging"),
          text: l(
            "Curva de tostión ajustada al perfil del lote y empaque con válvula de una vía.",
            "Roast curve tuned to the lot profile and one-way valve packaging.",
          ),
        },
      ]
    : [];

  const statusLabel = (status: (typeof lots)[number]["status"]) => {
    if (status === "Disponible") return l("Disponible", "Available");
    if (status === "Reservado") return l("Reservado", "Reserved");
    return l("Agotado", "Sold out");
  };

  return (
    <div>
      <section className="grain relative isolate overflow-hidden bg-espresso-950 text-ivory-100">
        <Artwork variant="contour" className="absolute inset-0 opacity-[0.11]" />
        <div className="absolute inset-0 bg-gradient-to-br from-espresso-950 via-espresso-950/92 to-espresso-900/55" />
        <div className="container-x relative z-10 py-14 sm:py-20">
          <Breadcrumbs items={crumbs} tone="light" />

          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
            <div>
              <div className="relative aspect-[4/5] overflow-hidden border border-ivory-100/10">
                <Artwork variant={farm.art} className="absolute inset-0 opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-transparent to-transparent" />
                <span className="tag-light absolute left-4 top-4">{farm.region}</span>
                <p className="absolute inset-x-4 bottom-4 text-[8px] uppercase tracking-[0.2em] text-ivory-300/50">
                  {l("Ilustración editorial · no es una fotografía", "Editorial illustration · not a photograph")}
                </p>
              </div>
            </div>

            <div>
              <Eyebrow tone="light">{l("Finca y productor", "Farm & producer")}</Eyebrow>
              <h1 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">{farm.name}</h1>
              <p className="mt-4 font-serif text-2xl italic text-bronze-200 sm:text-3xl">{farm.producer}</p>
              {region ? (
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-ivory-300/45">
                  {l("Región", "Region")}: {region.name} · {farm.municipality}
                </p>
              ) : null}

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ivory-100/15 pt-6">
                {profile.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">{item.label}</dt>
                    <dd className="mt-1 text-sm text-ivory-200/85">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {farm.varieties.map((variety) => (
                  <Tag key={variety} tone="light">
                    {variety}
                  </Tag>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {region ? (
                  <Button href={`/origen/${region.slug}`} variant="outline-light">
                    {l("Ver la región", "See the region")}
                  </Button>
                ) : null}
                <Button
                  href={primaryLot ? `/trazabilidad/${primaryLot.code}` : "/trazabilidad"}
                  variant="primary"
                  icon={<ArrowUpRight size={14} />}
                >
                  {l("Ver pasaporte del lote", "View lot passport")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{l("La historia", "The story")}</Eyebrow>
              <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
                {l("Una finca con memoria", "A farm with memory")}
              </h2>
              <div className="prose-444 mt-6 max-w-2xl">
                <p>{l(farm.story, farm.storyEn)}</p>
              </div>
              <div className="mt-9 border-l border-bronze-500/50 pl-6">
                <p className="font-serif text-2xl italic leading-snug text-espresso-700">
                  {l(
                    "Cada lote conserva el nombre de quien lo cuidó.",
                    "Every lot keeps the name of the person who cared for it.",
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="card p-6 sm:p-7">
                <p className="eyebrow">{l("Prácticas en finca", "Farm practices")}</p>
                <ul className="mt-4 space-y-3">
                  {farm.practices.map((practice) => (
                    <li key={practice} className="flex items-start gap-3 text-sm leading-relaxed text-espresso-700">
                      <Check size={14} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                      {practice}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-espresso-900/10 pt-5">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/50">
                    {l("Variedades cultivadas", "Cultivated varieties")}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {farm.varieties.map((variety) => (
                      <Tag key={variety}>{variety}</Tag>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-espresso-900/10 pt-5">
                  <dl className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">
                        {l("Altitud", "Altitude")}
                      </dt>
                      <dd className="mt-1 text-espresso-700">{farm.altitude}</dd>
                    </div>
                    <div>
                      <dt className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">
                        {l("Hectáreas", "Hectares")}
                      </dt>
                      <dd className="mt-1 text-espresso-700">{farm.hectares}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-espresso-900/10 pt-5">
                  <TextLink href="/distribuidores" arrow={false}>
                    {l("Comprar al por mayor", "Buy wholesale")}
                  </TextLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-espresso-950 section-y text-ivory-100">
        <Artwork variant="contour" className="absolute inset-0 opacity-[0.1]" />
        <div className="container-x relative z-10">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow={l("Trazabilidad", "Traceability")}
              title={l("Lotes firmados por esta finca", "Lots signed by this farm")}
              intro={l(
                "Cada código abre el expediente completo del lote: fechas, proceso, perfil sensorial y documentos.",
                "Every code opens the lot's full record: dates, process, sensory profile and documents.",
              )}
              action={{ href: "/trazabilidad", label: l("Buscar un código", "Search a code") }}
            />
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {farmLots.map((lot) => {
              const product = getProduct(lot.productSlug);
              return (
                <Reveal key={lot.code} delay={40}>
                  <Link
                    href={`/trazabilidad/${lot.code}`}
                    className="group flex h-full flex-col border border-ivory-100/12 bg-espresso-900/60 p-5 transition-colors duration-300 hover:border-bronze-500/40 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.1em] text-bronze-200">{lot.code}</p>
                        <p className="mt-2 font-serif text-xl leading-tight text-ivory-100">
                          {product ? product.name : lot.productSlug}
                        </p>
                      </div>
                      <span className="tag-light shrink-0">{statusLabel(lot.status)}</span>
                    </div>

                    <div className="mt-5 flex items-start gap-5">
                      <div className="shrink-0 border border-ivory-100/15 bg-ivory-50 p-1.5">
                        <LotQr code={lot.code} size={76} />
                      </div>
                      <dl className="grid flex-1 grid-cols-2 gap-x-3 gap-y-3 text-[10px]">
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-ivory-300/40">{l("Variedad", "Variety")}</dt>
                          <dd className="mt-1 leading-snug text-ivory-200/80">{lot.variety}</dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-ivory-300/40">{l("Puntaje", "Score")}</dt>
                          <dd className="mt-1 leading-snug text-ivory-200/80">{lot.score} pts</dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-ivory-300/40">{l("Proceso", "Process")}</dt>
                          <dd className="mt-1 leading-snug text-ivory-200/80">{lot.process}</dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-ivory-300/40">
                            {l("Disponible", "Available")}
                          </dt>
                          <dd className="mt-1 leading-snug text-ivory-200/80">{lot.availableKg} kg</dd>
                        </div>
                      </dl>
                    </div>

                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-bronze-200/80 transition-colors group-hover:text-bronze-100">
                      {l("Abrir pasaporte", "Open passport")}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}

            {farmLots.length === 0 ? (
              <div className="border border-ivory-100/12 bg-espresso-900/50 p-7">
                <p className="font-serif text-2xl text-ivory-100">
                  {l("Esta finca aún no tiene lotes publicados.", "This farm has no published lots yet.")}
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory-300/60">
                  {l(
                    "La próxima cosecha se registrará con su propio código y expediente digital.",
                    "The next harvest will be recorded with its own code and digital record.",
                  )}
                </p>
                <TextLink href="/trazabilidad" tone="light" className="mt-6">
                  {l("Ver lotes disponibles", "See available lots")}
                </TextLink>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{l("Del lote a la taza", "From lot to cup")}</Eyebrow>
              <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
                {l("El recorrido de un lote", "A lot's journey")}
              </h2>
              <p className="lead mt-5 max-w-md">
                {l(
                  "Tres fechas que conectan la cereza con la bolsa. Cada una queda registrada en el pasaporte digital.",
                  "Three dates that connect the cherry to the bag. Each one is recorded in the digital passport.",
                )}
              </p>
              {primaryLot ? (
                <TextLink href={`/trazabilidad/${primaryLot.code}`} className="mt-7">
                  {l("Ver expediente completo", "See full record")}
                </TextLink>
              ) : null}
            </Reveal>

            <Reveal delay={80}>
              {primaryLot ? (
                <ol className="grid gap-6 sm:grid-cols-3">
                  {timeline.map((step, index) => (
                    <li key={step.label} className="relative">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-[0.16em] text-bronze-600/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">
                          {step.label}
                        </span>
                      </div>
                      <div className="relative mt-3 h-px w-full bg-espresso-900/15">
                        <span className="absolute -top-[3px] left-0 h-[7px] w-[7px] bg-bronze-500" aria-hidden="true" />
                      </div>
                      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.1em] text-espresso-500/60">
                        {formatDate(step.date, dateLocale)}
                      </p>
                      <h3 className="mt-2 font-serif text-lg leading-tight text-espresso-800">{step.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-espresso-600/75">{step.text}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="card p-7">
                  <p className="text-sm leading-relaxed text-espresso-600/75">
                    {l(
                      "El recorrido del próximo lote se publicará cuando cierre la cosecha.",
                      "The next lot's journey will be published when the harvest closes.",
                    )}
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Cafés", "Coffees")}
              title={l("Cafés de esta finca", "Coffees from this farm")}
              intro={l(
                "Los lotes de esta finca que hoy están disponibles para comprar.",
                "The lots from this farm that are available to buy today.",
              )}
              action={{ href: "/cafes", label: l("Ver catálogo", "See catalogue") }}
            />
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product) => (
              <Reveal key={product.slug} as="article">
                <ProductCard product={product} />
              </Reveal>
            ))}

            {relatedProducts.length < 3 ? (
              <Reveal delay={60}>
                <div className="card flex h-full flex-col justify-between p-7">
                  <div>
                    <p className="eyebrow">{l("Región", "Region")}</p>
                    <p className="mt-3 font-serif text-2xl leading-snug text-espresso-800">
                      {region
                        ? l(`Más cafés de ${region.name}`, `More coffees from ${region.name}`)
                        : l("Más cafés de la red", "More coffees from the network")}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-espresso-600/75">
                      {l(
                        "Explora el perfil completo de la región y sus otros lotes disponibles.",
                        "Explore the region's full profile and its other available lots.",
                      )}
                    </p>
                  </div>
                  <div className="mt-6">
                    <TextLink href={region ? `/origen/${region.slug}` : "/origen"}>
                      {l("Ver la región", "See the region")}
                    </TextLink>
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>

          {relatedProducts.length === 0 ? (
            <Reveal className="mt-8">
              <div className="card p-7">
                <p className="font-serif text-2xl text-espresso-800">
                  {l("Sin cafés tostados por ahora.", "No roasted coffees for now.")}
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-espresso-600/75">
                  {l(
                    "Puedes consultar los lotes de la finca o explorar el catálogo completo.",
                    "You can look up the farm's lots or explore the full catalogue.",
                  )}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href="/cafes" variant="dark">
                    {l("Explorar cafés", "Explore coffees")}
                  </Button>
                  <Button href="/trazabilidad" variant="outline">
                    {l("Buscar un lote", "Look up a lot")}
                  </Button>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      {region ? (
        <section className="border-t border-espresso-900/10 bg-ivory-50">
          <div className="container-x flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-espresso-600/75">
              {l("Esta finca forma parte de", "This farm is part of")}{" "}
              <Link
                href={`/origen/${region.slug}`}
                className="font-serif text-lg text-espresso-800 underline decoration-bronze-500/40 underline-offset-4 transition-colors hover:text-bronze-700"
              >
                {region.name}
              </Link>
              .
            </p>
            <TextLink href={`/origen/${region.slug}`}>{l("Perfil de la región", "Region profile")}</TextLink>
          </div>
        </section>
      ) : null}

      <CTABand
        eyebrow={l("Trazabilidad y comercio", "Traceability & trade")}
        title={l("Del lote a tu mercado", "From the lot to your market")}
        text={l(
          "Consulta el expediente digital de este lote o solicita condiciones para compra mayorista y exportación.",
          "Open this lot's digital record or request terms for wholesale and export.",
        )}
        primary={{
          href: primaryLot ? `/trazabilidad/${primaryLot.code}` : "/trazabilidad",
          label: l("Ver pasaporte del lote", "View lot passport"),
        }}
        secondary={{ href: "/distribuidores", label: l("Comprar al por mayor", "Buy wholesale") }}
        art="contour"
      />
    </div>
  );
}
