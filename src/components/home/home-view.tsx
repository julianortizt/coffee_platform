"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Engraving, LotSeal, PaperTexture } from "@/components/identity";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SensoryRadar } from "@/components/sensory-radar";
import { CTABand, Eyebrow, SectionHeading, Stat, TextLink } from "@/components/ui";
import { featuredSlugs, getProduct } from "@/data/products";
import { processSteps, qualityMetrics, regions } from "@/data/origin";
import { journalPosts } from "@/data/journal";
import { useLocale } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { HomeHero } from "./home-hero";

const sampleProfile = [8.5, 7.5, 7, 8, 8.5, 8];

export function HomeView() {
  const { l, locale } = useLocale();
  const dateLocale = locale === "en" ? "en-GB" : "es-CO";

  const featured = featuredSlugs.flatMap((slug) => {
    const product = getProduct(slug);
    return product ? [product] : [];
  });
  const latestPosts = [...journalPosts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const producerFamilies = regions.reduce((total, region) => total + region.producersCount, 0);

  const pillars = [
    {
      title: l("Origen", "Origin"),
      kicker: l("La tierra, el cultivo, los productores", "The land, the crop, the producers"),
      text: l(
        "Todo empieza en una ladera concreta y en una decisión que no se puede industrializar: qué cereza se recoge y cuándo. Trabajamos con familias y asociaciones que registran su café desde la parcela.",
        "Everything begins on a specific slope and with a decision that cannot be industrialised: which cherry is picked and when. We work with families and associations that record their coffee from the plot onwards.",
      ),
      items: [
        l("Altitud y variedad", "Altitude and variety"),
        l("Relación directa", "Direct relationship"),
        l("Registro por lote", "Lot-level records"),
      ],
    },
    {
      title: l("Transformación", "Transformation"),
      kicker: l("Selección, procesamiento, tostión", "Selection, processing, roasting"),
      text: l(
        "Seleccionamos, fermentamos, secamos y tostamos por separado. Cada etapa tiene una variable crítica y una medición. El objetivo no es corregir el café, sino dejar que exprese su origen con claridad.",
        "We select, ferment, dry and roast separately. Every stage has a critical variable and a measurement. The goal is not to correct the coffee but to let it express its origin clearly.",
      ),
      items: [
        l("Selección manual", "Hand selection"),
        l("Proceso documentado", "Documented process"),
        l("Tostión por origen", "Origin-specific roast"),
      ],
    },
    {
      title: l("Experiencia", "Experience"),
      kicker: l("Aroma, sabor, conexión", "Aroma, flavour, connection"),
      text: l(
        "El café se completa en la mesa. Aroma, sabor, memoria y conversación: la parte que no cabe en una ficha técnica y que, sin embargo, es la razón por la que volvemos a servirlo.",
        "Coffee is completed at the table. Aroma, flavour, memory and conversation: the part that does not fit on a spec sheet and yet is the reason we pour another cup.",
      ),
      items: [
        l("Perfil sensorial", "Sensory profile"),
        l("Ritual diario", "Daily ritual"),
        l("Mesa y encuentro", "Table and gathering"),
      ],
    },
  ];

  const doors = [
    {
      href: "/tienda",
      art: "espresso" as const,
      eyebrow: l("Para tu mesa", "For your table"),
      title: l("Compra nacional", "National shop"),
      text: l(
        "Café tostado y molido, ediciones especiales y suscripción mensual. Envíos a toda Colombia desde Cali, con fecha de tostión impresa en cada bolsa.",
        "Roasted and ground coffee, special editions and a monthly subscription. Shipping across Colombia from Cali, with the roast date printed on every bag.",
      ),
      meta: l("250 g – 1 kg · COP · envío nacional", "250 g – 1 kg · COP · national shipping"),
    },
    {
      href: "/exportacion",
      art: "warehouse" as const,
      eyebrow: l("Para tu mercado", "For your market"),
      title: l("Importación y distribución", "Import & distribution"),
      text: l(
        "Café verde, tostado y marca privada para importadores, tostadores y distribuidores. MOQ desde 120 kg, Incoterms definidos por operación y expediente documental por lote.",
        "Green, roasted and private-label coffee for importers, roasters and distributors. MOQ from 120 kg, Incoterms agreed per shipment and a documentary file for every lot.",
      ),
      meta: l("MOQ desde 120 kg · FOB / CIF / DAP", "MOQ from 120 kg · FOB / CIF / DAP"),
    },
  ];

  return (
    <>
      <HomeHero />

      {/* La esencia de 444 */}
      <section className="relative isolate overflow-hidden bg-ivory-100 section-y">
        <PaperTexture />
        <Engraving
          kind="branch"
          className="pointer-events-none absolute -right-8 top-2 hidden h-[600px] w-auto text-espresso-900/[0.08] lg:block"
        />
        <div className="container-x relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{l("La esencia de 444", "The essence of 444")}</Eyebrow>
              <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl lg:text-[3.6rem]">
                {l("Tres cuatros.", "Three fours.")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("Una forma de hacer las cosas.", "A way of doing things.")}
                </span>
              </h2>
            </Reveal>
            <Reveal delay={120} className="lg:pt-10">
              <p className="lead">
                {l(
                  "444 no es un número decorativo. Es una manera de ordenar el trabajo: tres cuatros que van del suelo a la mesa y que no permiten saltarse etapas. Origen, transformación y experiencia.",
                  "444 is not a decorative number. It is a way of ordering the work: three fours that run from soil to table and allow no stage to be skipped. Origin, transformation and experience.",
                )}
              </p>
              <p className="mt-4 text-[15px] leading-[1.75] text-espresso-700">
                {l(
                  "Lo que sigue no es una historia antigua. Es una filosofía de marca que construimos desde 2019, con nombres propios y decisiones verificables. Cada cuatro contiene, a su vez, cuatro decisiones que sostienen el resultado.",
                  "What follows is not an ancient story. It is a brand philosophy built since 2019, with real names and verifiable decisions. Each four contains, in turn, four decisions that hold the result together.",
                )}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px border-y border-espresso-900/10 bg-espresso-900/10 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 90}
                className="group relative bg-ivory-100 p-7 transition-colors duration-500 hover:bg-ivory-50 sm:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-serif text-[5.5rem] leading-[0.75] text-bronze-500/25 transition-colors duration-500 group-hover:text-bronze-500/40 sm:text-[6.5rem]">
                    4
                  </span>
                  <span className="eyebrow pt-1">0{index + 1}</span>
                </div>
                <h3 className="display mt-8 text-3xl text-espresso-800">{pillar.title}</h3>
                <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bronze-700">
                  {pillar.kicker}
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-espresso-700">{pillar.text}</p>
                <ul className="mt-6 space-y-2 border-t border-espresso-900/10 pt-5">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-espresso-700"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-bronze-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-3xl border-l border-bronze-500/60 pl-4 text-[13px] leading-[1.7] text-espresso-600">
            {l(
              "Nota de marca: 444 es una filosofía original de 444 CAFÉ. No reivindicamos un origen histórico, celta ni esotérico para el número; lo usamos como estructura de trabajo y como recordatorio de que cada etapa cuenta.",
              "Brand note: 444 is an original philosophy created by 444 CAFÉ. We make no historical, Celtic or esoteric claim for the number; we use it as a working structure and a reminder that every stage matters.",
            )}
          </p>
        </div>
      </section>

      {/* Featured coffees */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Selección 2026", "2026 selection")}
            title={
              <>
                {l("Cuatro cafés,", "Four coffees,")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("cuatro expresiones.", "four expressions.")}
                </span>
              </>
            }
            intro={l(
              "Del clásico dulce del Huila al Geisha floral del Tolima. Cada bolsa pertenece a un lote identificado y a una decisión de origen.",
              "From the classic sweetness of Huila to the floral Geisha of Tolima. Every bag belongs to an identified lot and an origin decision.",
            )}
            action={{ href: "/cafes", label: l("Ver catálogo completo", "View full catalogue") }}
          />

          <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={index * 70}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-[11px] uppercase tracking-[0.14em] text-espresso-600">
            {l(
              "Precios minoristas en COP · Envíos nacionales desde Cali",
              "Retail prices in COP · National shipping from Cali",
            )}
          </p>
        </div>
      </section>

      {/* Origin teaser */}
      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden">
              <Artwork variant="mountains" className="aspect-[4/5] w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/25 to-transparent" />
              <LotSeal
                code="444-COL-2026"
                className="absolute right-4 top-4 h-20 w-20 rounded-full bg-espresso-950/25 p-1 text-bronze-200/70 backdrop-blur-[2px]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <Eyebrow tone="light">{l("Seis territorios", "Six territories")}</Eyebrow>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
                  {regions.map((region) => (
                    <div
                      key={region.slug}
                      className="flex items-baseline justify-between gap-2 border-t border-ivory-100/15 pt-2"
                    >
                      <span className="font-serif text-lg text-ivory-100">{region.name}</span>
                      <span className="hidden text-[10px] uppercase tracking-[0.1em] text-ivory-200/70 sm:inline">
                        {region.altitude}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-ivory-200/65">
                  {l("Mapa ilustrativo · datos de demostración", "Illustrative map · demo data")}
                </p>
              </div>
            </div>
            <span
              className="pointer-events-none absolute -left-3 -top-3 h-24 w-24 border-l border-t border-bronze-500/50"
              aria-hidden="true"
            />
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              eyebrow={l("Origen", "Origin")}
              title={
                <>
                  {l("Colombia,", "Colombia,")}
                  <br />
                  <span className="display-italic text-bronze-700">
                    {l("leída por sus laderas.", "read through its slopes.")}
                  </span>
                </>
              }
            />
            <p className="lead mt-6">
              {l(
                "Colombia no es un solo café. Es una suma de laderas con alturas, suelos y manos distintas. Trabajamos con seis territorios y registramos cada lote desde la finca hasta el empaque: código, productor, proceso, humedad y fecha de tostión.",
                "Colombia is not a single coffee. It is a sum of slopes with different altitudes, soils and hands. We work with six territories and record every lot from farm to packaging: code, producer, process, moisture and roast date.",
              )}
            </p>
            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-y border-espresso-900/10 py-7">
              <Stat tone="dark" value={String(regions.length)} label={l("orígenes activos", "active origins")} />
              <Stat tone="dark" value={String(producerFamilies)} label={l("familias productoras", "producer families")} />
              <Stat tone="dark" value="100 %" label={l("lotes con expediente", "lots with a record")} />
              <Stat tone="dark" value="1.600–2.200" label={l("msnm de cultivo", "masl of cultivation")} />
            </div>
            <TextLink href="/origen" className="mt-8">
              {l("Explorar el mapa de origen", "Explore the origin map")}
            </TextLink>
          </Reveal>
        </div>
      </section>

      {/* Process index */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Del cultivo a la taza", "From crop to cup")}
            title={
              <>
                {l("Ocho etapas.", "Eight stages.")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("Ninguna se puede saltar.", "None can be skipped.")}
                </span>
              </>
            }
            intro={l(
              "Cada una deja una marca que se puede medir, documentar y —al final— saborear.",
              "Each one leaves a mark that can be measured, documented and —in the end— tasted.",
            )}
            action={{ href: "/proceso", label: l("Recorrer el proceso", "Walk the process") }}
          />

          <div className="mt-12 border-b border-espresso-900/12">
            {processSteps.map((step) => (
              <Link
                key={step.n}
                href="/proceso"
                className="group grid items-center gap-3 border-t border-espresso-900/12 px-3 py-5 transition-colors duration-300 hover:bg-espresso-900 sm:grid-cols-[3rem_1fr_auto] sm:gap-7 sm:px-5 sm:py-6"
              >
                <span className="font-serif text-2xl text-bronze-600 transition-colors duration-300 group-hover:text-bronze-300 sm:text-3xl">
                  {step.n}
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-serif text-xl text-espresso-800 transition-colors duration-300 group-hover:text-ivory-100 sm:text-2xl">
                      {step.title}
                    </span>
                    <span className="text-[10.5px] uppercase tracking-[0.12em] text-espresso-600 transition-colors duration-300 group-hover:text-ivory-200/70">
                      {step.subtitle}
                    </span>
                  </span>
                  <span className="mt-1 block max-w-xl text-[13.5px] leading-[1.6] text-espresso-700 transition-colors duration-300 group-hover:text-ivory-200/80">
                    {step.description}
                  </span>
                </span>
                <span className="flex items-center gap-3 text-[10.5px] uppercase tracking-[0.1em] text-espresso-600 transition-colors duration-300 group-hover:text-bronze-300 sm:justify-end">
                  {step.metric}
                  <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quality band */}
      <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100 section-y">
        <div className="absolute inset-0 opacity-[0.14]" aria-hidden="true">
          <Artwork variant="contour" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/85 to-espresso-950/45" />
        <div className="container-x relative z-10 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm">
            <div className="border border-ivory-100/12 bg-espresso-950/55 p-6">
              <div className="flex items-center justify-between">
                <Eyebrow tone="light">{l("Perfil de referencia", "Reference profile")}</Eyebrow>
                <span className="text-[11px] uppercase tracking-[0.12em] text-bronze-300">88 pts</span>
              </div>
              <div className="mt-2">
                <SensoryRadar values={sampleProfile} tone="dark" size={300} />
              </div>
              <div className="mt-1 flex items-end justify-between gap-3 border-t border-ivory-100/10 pt-4">
                <div>
                  <p className="font-serif text-xl text-ivory-100">Origin Huila</p>
                  <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-ivory-200/80">
                    {l("Lavado · 1.850 msnm", "Washed · 1,850 masl")}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.12em] text-ivory-200/65">
                  {l("Catación interna", "In-house cupping")}
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              tone="light"
              eyebrow={l("Calidad", "Quality")}
              title={
                <>
                  {l("La calidad no se promete.", "Quality is not promised.")}
                  <br />
                  <span className="display-italic text-bronze-300">
                    {l("Se mide y se documenta.", "It is measured and documented.")}
                  </span>
                </>
              }
              intro={l(
                "Catamos con panel interno, medimos humedad y defectos, y publicamos el perfil completo. La calidad no es una promesa: es un expediente.",
                "We cup with an in-house panel, measure moisture and defects, and publish the full profile. Quality is not a promise: it is a record.",
              )}
              action={{ href: "/calidad", label: l("Ver protocolo de calidad", "See quality protocol") }}
            />

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {qualityMetrics.slice(0, 4).map((metric) => (
                <div key={metric.label} className="border-t border-ivory-100/12 pt-4">
                  <p className="font-serif text-2xl text-ivory-100 sm:text-3xl">{metric.value}</p>
                  <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-bronze-300">{metric.label}</p>
                  <p className="mt-2 text-[13px] leading-[1.65] text-ivory-200/80">{metric.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 border-t border-ivory-100/10 pt-5 text-[13px] leading-[1.7] text-ivory-200/75">
              {l(
                "Certificaciones: solo mostramos sellos que podemos sostener. Las que están en evaluación o no aplican se publican con su estado real, sin convertirlas en promesas de marketing.",
                "Certifications: we only display claims we can support. Those under evaluation or not applicable are published with their real status, never turned into marketing promises.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Two commercial doors */}
      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Dos puertas", "Two doors")}
            title={
              <>
                {l("Un mismo origen.", "One same origin.")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("Dos formas de entrar.", "Two ways in.")}
                </span>
              </>
            }
            intro={l(
              "Compra una bolsa para tu cocina o negocia un contenedor para tu mercado. El café es el mismo; el acompañamiento, distinto.",
              "Buy a bag for your kitchen or negotiate a container for your market. The coffee is the same; the support is different.",
            )}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {doors.map((door, index) => (
              <Reveal key={door.href} delay={index * 100}>
                <Link
                  href={door.href}
                  className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden sm:min-h-[400px]"
                >
                  <Artwork
                    variant={door.art}
                    className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/55 to-espresso-950/10" />
                  <div className="relative z-10 p-7 text-ivory-100 sm:p-9">
                    <Eyebrow tone="light">{door.eyebrow}</Eyebrow>
                    <h3 className="display mt-3 text-4xl text-ivory-50 sm:text-5xl">{door.title}</h3>
                    <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-ivory-200/90">{door.text}</p>
                    <div className="mt-7 flex items-center justify-between gap-4 border-t border-ivory-100/20 pt-4">
                      <span className="text-[10.5px] uppercase tracking-[0.12em] text-ivory-200/80">{door.meta}</span>
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-bronze-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journal */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Journal", "Journal")}
            title={
              <>
                {l("Historias que empiezan", "Stories that begin")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("en una ladera.", "on a slope.")}
                </span>
              </>
            }
            intro={l(
              "Reportajes, guías y notas técnicas del equipo 444. Sin ruido, sin promesas vacías.",
              "Features, guides and technical notes from the 444 team. No noise, no empty promises.",
            )}
            action={{ href: "/journal", label: l("Leer el journal", "Read the journal") }}
          />

          <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 80}>
                <article className="group flex h-full flex-col">
                  <Link href={`/journal/${post.slug}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Artwork
                        variant={post.art}
                        className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/10 to-transparent" />
                      <span className="absolute left-4 top-4 border border-ivory-100/25 bg-espresso-950/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory-100 backdrop-blur">
                        {post.category}
                      </span>
                      <span className="absolute bottom-3 right-4 font-serif text-5xl leading-none text-ivory-100/20">
                        0{index + 1}
                      </span>
                    </div>
                  </Link>
                  <p className="mt-5 text-[10.5px] uppercase tracking-[0.14em] text-espresso-600">
                    {formatDate(post.date, dateLocale)} · {post.readTime} {l("de lectura", "read")}
                  </p>
                  <h3 className="display mt-2 text-2xl leading-tight text-espresso-800">
                    <Link href={`/journal/${post.slug}`} className="transition-colors hover:text-bronze-700">
                      {locale === "en" ? post.titleEn : post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.65] text-espresso-700">
                    {locale === "en" ? post.excerptEn : post.excerpt}
                  </p>
                  <TextLink href={`/journal/${post.slug}`} className="mt-4">
                    {l("Leer artículo", "Read article")}
                  </TextLink>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Siguiente paso", "Next step")}
        title={
          <>
            {l("Empieza por una taza.", "Start with a cup.")}
            <br />
            {l("Termina en un lote.", "End with a lot.")}
          </>
        }
        text={l(
          "Explora el catálogo nacional o cuéntanos qué mercado quieres atender. Respondemos con fichas, muestras y números concretos.",
          "Explore the national catalogue or tell us which market you want to serve. We reply with spec sheets, samples and concrete numbers.",
        )}
        primary={{ href: "/cafes", label: l("Descubrir nuestros cafés", "Explore our coffees") }}
        secondary={{ href: "/exportacion/cotizacion", label: l("Solicitar cotización", "Request a quote") }}
        art="cherries"
      />
    </>
  );
}
