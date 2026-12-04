"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { OriginMap } from "@/components/origin/origin-map";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import {
  Button,
  CTABand,
  Eyebrow,
  PageHero,
  SectionHeading,
  Tag,
  TextLink,
} from "@/components/ui";
import { farms, lots } from "@/data/origin";
import { products } from "@/data/products";
import type { Region } from "@/data/types";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function RegionView({ region }: { region: Region }) {
  const { l } = useLocale();
  const regionFarms = farms.filter((farm) => farm.regionSlug === region.slug);
  const regionLots = lots.filter((lot) => regionFarms.some((farm) => farm.slug === lot.farmSlug));
  const regionProducts = products.filter((product) => product.origin.regionSlug === region.slug);
  const sampleLot = regionLots[0];

  const facts = [
    { label: l("Altitud", "Altitude"), value: region.altitude },
    { label: l("Clima", "Climate"), value: region.climate },
    { label: l("Suelo", "Soil"), value: region.soil },
    { label: l("Lluvia", "Rainfall"), value: region.rainfall },
    { label: l("Cosecha", "Harvest"), value: region.harvest },
    { label: l("Fincas", "Farms"), value: `${region.farmsCount}` },
    { label: l("Productores", "Producers"), value: `${region.producersCount}` },
    { label: l("Variedades", "Varieties"), value: region.varieties.join(" · ") },
  ];

  const specialPoints = [
    {
      n: "01",
      title: l("Altitud y clima", "Altitude and climate"),
      text: l(
        `El café crece entre ${region.altitude}. La diferencia térmica entre el día y la noche frena la maduración y concentra azúcares en la cereza.`,
        `Coffee grows between ${region.altitude}. The thermal gap between day and night slows ripening and concentrates sugars in the cherry.`,
      ),
    },
    {
      n: "02",
      title: l("Variedades", "Varieties"),
      text: l(
        `Trabajamos ${region.varieties.join(", ")}. Cada variedad aporta una capa distinta de aroma, acidez y cuerpo al perfil de la región.`,
        `We work with ${region.varieties.join(", ")}. Each variety adds a different layer of aroma, acidity and body to the region's profile.`,
      ),
    },
    {
      n: "03",
      title: l("Cosecha y registro", "Harvest and record"),
      text: l(
        `La recolección se concentra en ${region.harvest.toLowerCase()}. Cada pasada se registra para conservar la identidad del lote.`,
        "Harvest follows the rhythm of the mountain. Every pass is recorded so the identity of the lot is preserved from cherry to bag.",
      ),
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow={l("Región cafetera", "Coffee region")}
        title={region.name}
        intro={
          <span className="font-serif text-xl italic text-bronze-200 sm:text-2xl">{region.tagline}</span>
        }
        art={region.art}
        size="lg"
        breadcrumbs={[{ label: l("Origen", "Origin"), href: "/origen" }, { label: region.name }]}
      >
        <div className="flex flex-wrap gap-2">
          {region.highlights.map((highlight) => (
            <Tag key={highlight} tone="light">
              {highlight}
            </Tag>
          ))}
        </div>
      </PageHero>

      <section className="border-b border-espresso-900/10 bg-ivory-50">
        <div className="container-x">
          <div className="grid grid-cols-2 border-l border-t border-espresso-900/10 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b border-r border-espresso-900/10 px-4 py-5 sm:px-6">
                <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/50">
                  {fact.label}
                </p>
                <p
                  className={cn(
                    "mt-2 text-espresso-700",
                    fact.label === l("Variedades", "Varieties") ? "text-[11px] leading-relaxed" : "text-xs leading-relaxed",
                  )}
                >
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.75fr] lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>{l("El territorio", "The territory")}</Eyebrow>
                <h2 className="display mt-4 max-w-2xl text-4xl text-espresso-800 sm:text-5xl">
                  {l("Una geografía que se bebe", "A geography you can taste")}
                </h2>
                <div className="prose-444 mt-6 max-w-2xl">
                  <p>{l(region.description, region.descriptionEn)}</p>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h3 className="mt-12 font-serif text-2xl text-espresso-800 sm:text-3xl">
                  {l(`Qué hace especial a ${region.name}`, `What makes ${region.name} special`)}
                </h3>
                <div className="mt-6 grid gap-px border border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-3">
                  {specialPoints.map((point) => (
                    <div key={point.n} className="bg-ivory-100 p-5">
                      <span className="font-mono text-[9px] tracking-[0.16em] text-bronze-600/70">{point.n}</span>
                      <h4 className="mt-2 font-serif text-lg text-espresso-800">{point.title}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-espresso-600/75">{point.text}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <aside className="space-y-6">
              <Reveal delay={100}>
                <OriginMap compact activeSlug={region.slug} />
              </Reveal>
              <Reveal delay={160}>
                <div className="card p-6">
                  <p className="eyebrow">{l("Señales de origen", "Signals of origin")}</p>
                  <ul className="mt-4 space-y-3">
                    {region.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-espresso-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-bronze-500" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-espresso-900/10 pt-5">
                    <TextLink href="/trazabilidad" arrow={false}>
                      {l("Consultar un lote", "Look up a lot")}
                    </TextLink>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Fincas", "Farms")}
              title={l(`Fincas en ${region.name}`, `Farms in ${region.name}`)}
              intro={l(
                "Fincas y organizaciones que representan el trabajo de la región en nuestra red de origen.",
                "Farms and organisations that represent the region's work in our origin network.",
              )}
              action={{ href: "/origen#productores", label: l("Ver todas las fincas", "See all farms") }}
            />
          </Reveal>

          <div className="mt-10 space-y-6">
            {regionFarms.map((farm) => (
              <Reveal key={farm.slug} as="article">
                <Link
                  href={`/productores/${farm.slug}`}
                  className="group grid overflow-hidden border border-espresso-900/10 bg-ivory-100 transition-colors duration-300 hover:border-bronze-500/30 sm:grid-cols-[0.85fr_1.15fr]"
                >
                  <div className="relative min-h-[220px] overflow-hidden bg-espresso-900 sm:min-h-[300px]">
                    <Artwork
                      variant={farm.art}
                      className="absolute inset-0 opacity-85 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent" />
                    <span className="tag-light absolute left-4 top-4">{farm.region}</span>
                    <p className="absolute inset-x-4 bottom-4 text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">
                      {l("Ilustración editorial", "Editorial illustration")}
                    </p>
                  </div>
                  <div className="flex flex-col p-6 sm:p-8">
                    <p className="eyebrow">{farm.producer}</p>
                    <h3 className="mt-2 font-serif text-2xl text-espresso-800 sm:text-3xl">{farm.name}</h3>
                    <p className="mt-1 text-xs text-espresso-500/70">{farm.municipality}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-espresso-900/10 pt-5 text-xs">
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">
                          {l("Altitud", "Altitude")}
                        </dt>
                        <dd className="mt-1 text-espresso-700">{farm.altitude}</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">
                          {l("Desde", "Since")}
                        </dt>
                        <dd className="mt-1 text-espresso-700">{farm.since}</dd>
                      </div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {farm.varieties.map((variety) => (
                        <Tag key={variety}>{variety}</Tag>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso-600 transition-colors group-hover:text-bronze-700">
                      {l("Conocer la finca", "Meet the farm")}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}

            <Reveal as="article" delay={80}>
              <div className="flex flex-col justify-between border border-espresso-900/10 bg-forest-900 p-7 text-ivory-100 sm:flex-row sm:items-end sm:gap-10">
                <div className="max-w-xl">
                  <p className="eyebrow-light">{l("Red de origen", "Origin network")}</p>
                  <p className="mt-3 font-serif text-2xl leading-snug text-ivory-100">
                    {l(
                      `Cada finca de ${region.name} conserva su propio ritmo de cosecha, beneficio y secado.`,
                      `Every farm in ${region.name} keeps its own rhythm of harvest, processing and drying.`,
                    )}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-300/60">
                    {l(
                      "La red reúne fincas familiares, asociaciones y cooperativas con un mismo estándar de registro y calidad.",
                      "The network brings together family farms, associations and cooperatives under one standard of record-keeping and quality.",
                    )}
                  </p>
                </div>
                <TextLink href="/origen#productores" tone="light" className="mt-6 shrink-0 sm:mt-0">
                  {l("Ver productores", "See producers")}
                </TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Cafés de la región", "Coffees from the region")}
              title={l(`Cafés de ${region.name}`, `Coffees from ${region.name}`)}
              intro={l(
                "Lotes tostados que traducen la altura, la variedad y el proceso de esta región en una taza.",
                "Roasted lots that translate this region's altitude, variety and process into a cup.",
              )}
              action={{ href: "/cafes", label: l("Ver catálogo completo", "See full catalogue") }}
            />
          </Reveal>

          {regionProducts.length > 0 ? (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {regionProducts.map((product) => (
                <Reveal key={product.slug} as="article">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-10">
              <div className="card flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow">{l("Próximamente", "Coming soon")}</p>
                  <p className="mt-3 font-serif text-2xl text-espresso-800">
                    {l(
                      "Estamos preparando el primer café comercial de esta región.",
                      "We are preparing this region's first commercial coffee.",
                    )}
                  </p>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-espresso-600/75">
                    {l(
                      "Mientras tanto, puedes explorar los cafés disponibles o consultar los lotes de la red.",
                      "In the meantime, explore the available coffees or look up lots in the network.",
                    )}
                  </p>
                </div>
                <Button href="/cafes" variant="dark" icon={<ArrowUpRight size={14} />}>
                  {l("Explorar cafés", "Explore coffees")}
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-espresso-900 text-ivory-100">
        <div className="container-x flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <Eyebrow tone="light">{l("Trazabilidad", "Traceability")}</Eyebrow>
            <p className="mt-3 font-serif text-2xl leading-snug">
              {l(
                `Cada lote de ${region.name} tiene su pasaporte digital.`,
                `Every lot from ${region.name} has its digital passport.`,
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {sampleLot ? (
              <Button href={`/trazabilidad/${sampleLot.code}`} variant="primary">
                {l("Abrir un lote de la región", "Open a lot from the region")}
              </Button>
            ) : null}
            <Button href="/trazabilidad" variant="outline-light">
              {l("Buscar un código", "Search a code")}
            </Button>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Del origen a la taza", "From origin to cup")}
        title={l(`Lleva ${region.name} a tu taza`, `Bring ${region.name} to your cup`)}
        text={l(
          "Compra un café de esta región o solicita una cotización para tu mercado.",
          "Buy a coffee from this region or request a quote for your market.",
        )}
        primary={{ href: "/cafes", label: l("Explorar cafés", "Explore coffees") }}
        secondary={{ href: "/exportacion", label: l("Cotizar exportación", "Request export quote") }}
        art="contour"
      />
    </div>
  );
}
