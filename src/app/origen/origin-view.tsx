"use client";

import Link from "next/link";
import { ArrowUpRight, QrCode, ScanLine, Sprout } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { OriginMap } from "@/components/origin/origin-map";
import { LotQr } from "@/components/origin/lot-qr";
import { Reveal } from "@/components/reveal";
import {
  Button,
  CTABand,
  PageHero,
  SectionHeading,
  Tag,
  TextLink,
} from "@/components/ui";
import { farms, lots, regions, getFarm } from "@/data/origin";
import { getProduct } from "@/data/products";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function OriginView() {
  const { l } = useLocale();
  const producerTotal = regions.reduce((total, region) => total + region.producersCount, 0);
  const sample = lots[0];
  const sampleProduct = getProduct(sample.productSlug);
  const sampleFarm = getFarm(sample.farmSlug);

  const stats = [
    { value: String(regions.length).padStart(2, "0"), label: l("Regiones cafeteras", "Coffee regions"), wide: false },
    { value: String(producerTotal), label: l("Familias productoras", "Producer families"), wide: false },
    { value: "1.600–2.200", label: l("msnm · rango de cultivo", "masl · growing range"), wide: true },
    { value: "100 %", label: l("Lotes con expediente", "Lots with a record"), wide: false },
  ];

  const steps = [
    {
      icon: Sprout,
      title: l("La finca registra", "The farm records"),
      text: l(
        "Cada entrega se identifica con productor, parcela y fecha de recolección. Nada entra a la cadena sin nombre ni origen.",
        "Every delivery is identified by producer, plot and harvest date. Nothing enters the chain without a name and an origin.",
      ),
    },
    {
      icon: QrCode,
      title: l("El lote se codifica", "The lot is coded"),
      text: l(
        "El café recibe un código único que reúne origen, año y consecutivo: 444-HUI-2026-001. Ese código acompaña al lote hasta el empaque.",
        "The coffee receives a unique code combining origin, year and sequence: 444-HUI-2026-001. That code follows the lot to packaging.",
      ),
    },
    {
      icon: ScanLine,
      title: l("Tú lo verificas", "You verify it"),
      text: l(
        "Escanea el QR del empaque o introduce el código para abrir el pasaporte del lote: fechas, proceso, puntaje y documentos.",
        "Scan the QR on the bag or enter the code to open the lot passport: dates, process, score and documents.",
      ),
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow={l("Origen y trazabilidad", "Origin & traceability")}
        title={l("La tierra antes que la taza", "The land before the cup")}
        intro={l(
          "Seis territorios, seis formas de leer una montaña. Del macizo del Huila a la Sierra Nevada, cada región tiene su altura, sus variedades y su manera de trabajar el café. Aquí empieza todo lo que llega a tu taza.",
          "Six territories, six ways of reading a mountain. From the Huila massif to the Sierra Nevada, every region has its altitude, its varieties and its own way of working coffee. This is where everything in your cup begins.",
        )}
        art="mountains"
        size="lg"
      >
        <div className="grid max-w-3xl grid-cols-2 gap-6 border-t border-ivory-100/15 pt-7 sm:grid-cols-4 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p
                className={cn(
                  "font-serif text-ivory-100",
                  stat.wide ? "text-2xl leading-tight sm:text-3xl" : "text-3xl sm:text-4xl",
                )}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ivory-300/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("El mapa", "The map")}
              title={l("La geografía del café colombiano", "The geography of Colombian coffee")}
              intro={l(
                "Un mapa esquemático para recorrer las regiones donde trabajamos: la altura, las variedades y la cosecha de cada territorio. No es un mapa político; es un mapa de origen.",
                "A schematic map to travel through the regions where we work: the altitude, varieties and harvest of each territory. It is not a political map; it is a map of origin.",
              )}
              action={{ href: "/trazabilidad", label: l("Consultar un lote", "Look up a lot") }}
            />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <OriginMap />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Seis regiones", "Six regions")}
              title={l("Territorios con nombre propio", "Territories with a name of their own")}
              intro={l(
                "Cada región aporta un carácter distinto a la taza. Explora su altitud, sus variedades y el calendario de cosecha que guía nuestro trabajo.",
                "Each region brings a different character to the cup. Explore its altitude, varieties and the harvest calendar that guides our work.",
              )}
              action={{ href: "/origen#productores", label: l("Conocer productores", "Meet the producers") }}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region, index) => (
              <Reveal key={region.slug} as="article" delay={index * 50}>
                <Link href={`/origen/${region.slug}`} className="group block h-full">
                  <div className="relative aspect-[4/3] overflow-hidden bg-espresso-900">
                    <Artwork
                      variant={region.art}
                      className="absolute inset-0 opacity-75 transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/25 to-transparent" />
                    <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.18em] text-bronze-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute inset-x-4 bottom-4">
                      <h3 className="font-serif text-[1.7rem] leading-none text-ivory-100">{region.name}</h3>
                      <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-ivory-300/70">{region.tagline}</p>
                    </div>
                  </div>
                  <div className="h-full border border-t-0 border-espresso-900/10 bg-ivory-50 p-5">
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.18em] text-espresso-500/50">
                          {l("Altitud", "Altitude")}
                        </dt>
                        <dd className="mt-1 text-xs text-espresso-700">{region.altitude}</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.18em] text-espresso-500/50">
                          {l("Cosecha", "Harvest")}
                        </dt>
                        <dd className="mt-1 text-xs text-espresso-700">{region.harvest}</dd>
                      </div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {region.varieties.slice(0, 3).map((variety) => (
                        <Tag key={variety}>{variety}</Tag>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso-600 transition-colors group-hover:text-bronze-700">
                      {l("Explorar región", "Explore region")}
                      <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="productores" className="grain relative scroll-mt-24 overflow-hidden bg-espresso-950 section-y text-ivory-100">
        <Artwork variant="contour" className="absolute inset-0 opacity-[0.13]" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/40 via-transparent to-espresso-950" />
        <div className="container-x relative z-10">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow={l("Productores y fincas", "Producers & farms")}
              title={l("Las manos detrás de cada lote", "The hands behind every lot")}
              intro={l(
                "Fincas familiares, asociaciones y cooperativas que comparten una idea sencilla: el café se cuida desde la semilla. Conoce sus historias, sus prácticas y los lotes que firman.",
                "Family farms, associations and cooperatives that share one simple idea: coffee is cared for from the seed. Meet their stories, practices and the lots they sign.",
              )}
            />
            <p className="mt-4 max-w-2xl text-[9px] uppercase tracking-[0.16em] text-ivory-300/35">
              {l(
                "Ilustraciones editoriales de cada finca; no son fotografías de los productores.",
                "Editorial illustrations of each farm; they are not photographs of the producers.",
              )}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {farms.map((farm, index) => (
              <Reveal key={farm.slug} as="article" delay={index * 50}>
                <Link href={`/productores/${farm.slug}`} className="group block h-full">
                  <div className="relative aspect-[4/5] overflow-hidden border border-ivory-100/10">
                    <Artwork
                      variant={farm.art}
                      className="absolute inset-0 opacity-80 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/20 to-transparent" />
                    <span className="tag-light absolute left-4 top-4">{farm.region}</span>
                    <span className="absolute right-4 top-4 text-[7px] uppercase tracking-[0.2em] text-ivory-300/45">
                      {l("Ilustración", "Illustration")}
                    </span>
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-300">{farm.producer}</p>
                      <h3 className="mt-1.5 font-serif text-2xl leading-tight text-ivory-100">{farm.name}</h3>
                      <p className="mt-1 text-xs text-ivory-300/65">{farm.municipality}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-ivory-100/12 pt-3">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-ivory-300/55">
                      {farm.altitude} · {l("desde", "since")} {farm.since}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-bronze-300/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze-200"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow={l("Trazabilidad", "Traceability")}
                  title={l("Un código, toda una historia", "One code, a whole story")}
                  intro={l(
                    "Un lote es una cantidad de café con una misma procedencia, una misma cosecha y un mismo proceso. En 444 CAFÉ cada lote recibe un código único y un expediente que registra cada etapa, desde la finca hasta el empaque.",
                    "A lot is a quantity of coffee sharing one origin, one harvest and one process. At 444 CAFÉ every lot receives a unique code and a record that documents every stage, from farm to packaging.",
                  )}
                />
              </Reveal>

              <ol className="mt-10 space-y-0">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <Reveal key={step.title} as="li" delay={index * 70}>
                      <div className="flex gap-5 pb-8 last:pb-0">
                        <div className="relative flex w-10 shrink-0 flex-col items-center">
                          <span className="flex h-10 w-10 items-center justify-center border border-bronze-500/30 bg-bronze-500/[0.06] text-bronze-600">
                            <Icon size={16} aria-hidden="true" />
                          </span>
                          {index < steps.length - 1 ? (
                            <span className="mt-2 w-px flex-1 bg-bronze-500/20" aria-hidden="true" />
                          ) : null}
                        </div>
                        <div className="pt-1">
                          <p className="font-mono text-[9px] tracking-[0.18em] text-bronze-600/70">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-1 font-serif text-xl text-espresso-800">{step.title}</h3>
                          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-espresso-600/80">{step.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </ol>

              <div className="mt-9 border-t border-espresso-900/10 pt-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso-500/55">
                  {l("Prueba un código real de la plataforma", "Try a real code from the platform")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {lots.slice(0, 3).map((lot) => (
                    <Link
                      key={lot.code}
                      href={`/trazabilidad/${lot.code}`}
                      className="border border-espresso-900/15 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-espresso-600 transition-colors hover:border-bronze-500/60 hover:text-bronze-700"
                    >
                      {lot.code}
                    </Link>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button href="/trazabilidad" variant="dark" icon={<ArrowUpRight size={14} />}>
                    {l("Abrir el buscador de lotes", "Open the lot lookup")}
                  </Button>
                  <TextLink href="/calidad" arrow={false}>
                    {l("Ver estándares de calidad", "See quality standards")}
                  </TextLink>
                </div>
              </div>
            </div>

            <Reveal delay={120}>
              <div className="relative overflow-hidden border border-espresso-900/10 bg-espresso-900 p-6 text-ivory-100 shadow-[0_30px_70px_-45px_rgba(20,11,6,0.65)] sm:p-8">
                <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-bronze-400/50" aria-hidden="true" />
                <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-bronze-400/50" aria-hidden="true" />
                <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-bronze-400/50" aria-hidden="true" />
                <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-bronze-400/50" aria-hidden="true" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow-light">{l("Pasaporte de lote", "Lot passport")}</p>
                    <p className="mt-2 text-[8px] uppercase tracking-[0.2em] text-ivory-300/40">
                      {l("Expediente digital · ejemplo", "Digital record · sample")}
                    </p>
                  </div>
                  <span className="tag-light">{l("Disponible", "Available")}</span>
                </div>

                <div className="mt-7 flex items-start gap-5">
                  <div className="shrink-0 border border-ivory-100/15 bg-ivory-50 p-2">
                    <LotQr code={sample.code} size={116} />
                  </div>
                  <div className="min-w-0">
                    <p className="break-all font-mono text-sm tracking-[0.06em] text-bronze-200">{sample.code}</p>
                    <p className="mt-3 font-serif text-xl leading-tight text-ivory-100">
                      {sampleProduct ? sampleProduct.name : sample.productSlug}
                    </p>
                    <p className="mt-1.5 text-xs text-ivory-300/65">{sampleFarm ? sampleFarm.name : sample.farmSlug}</p>
                    <p className="mt-0.5 text-xs text-ivory-300/45">{sample.region}</p>
                    <p className="mt-4 text-[8px] uppercase tracking-[0.18em] text-bronze-300/60">
                      {l("Escanea en el empaque", "Scan on the bag")}
                    </p>
                  </div>
                </div>

                <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-ivory-100/10 pt-5">
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">{l("Variedad", "Variety")}</dt>
                    <dd className="mt-1 text-[11px] leading-snug text-ivory-200/85">{sample.variety}</dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">{l("Altitud", "Altitude")}</dt>
                    <dd className="mt-1 text-[11px] leading-snug text-ivory-200/85">
                      {sampleFarm ? sampleFarm.altitude : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">{l("Puntaje", "Score")}</dt>
                    <dd className="mt-1 text-[11px] leading-snug text-ivory-200/85">{sample.score} pts</dd>
                  </div>
                </dl>

                <Link
                  href={`/trazabilidad/${sample.code}`}
                  className="mt-7 inline-flex items-center gap-2 border-b border-bronze-400/50 pb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-bronze-200 transition-colors hover:text-ivory-100"
                >
                  {l("Abrir pasaporte de ejemplo", "Open sample passport")}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Continúa el recorrido", "Continue the journey")}
        title={l("De la montaña a tu taza", "From the mountain to your cup")}
        text={l(
          "Explora los cafés que nacen en estas regiones o abre el portal de exportación para llevar un lote hasta tu mercado.",
          "Explore the coffees born in these regions or open the export portal to bring a lot to your market.",
        )}
        primary={{ href: "/cafes", label: l("Explorar cafés", "Explore coffees") }}
        secondary={{ href: "/exportacion", label: l("Portal de exportación", "Export portal") }}
        art="contour"
      />
    </div>
  );
}
