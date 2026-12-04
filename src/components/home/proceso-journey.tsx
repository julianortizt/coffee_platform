"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import {
  Button,
  CTABand,
  Eyebrow,
  PageHero,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import { processSteps, qualityMetrics } from "@/data/origin";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ProcesoJourney() {
  const { l } = useLocale();
  const [active, setActive] = useState(0);
  const step = processSteps[active];
  const total = processSteps.length;

  return (
    <>
      <PageHero
        eyebrow={l("Proceso · Ocho etapas", "Process · Eight stages")}
        title={
          <>
            {l("Del cultivo", "From crop")}
            <br />
            <span className="display-italic text-bronze-300">{l("a la taza.", "to cup.")}</span>
          </>
        }
        intro={l(
          "Un recorrido por las decisiones que transforman una cereza en una taza reconocible. Ninguna etapa es decorativa: cada una deja una huella medible en el resultado.",
          "A journey through the decisions that turn a cherry into a recognisable cup. No stage is decorative: each one leaves a measurable mark on the result.",
        )}
        art="cherries"
        size="lg"
        breadcrumbs={[{ label: l("Proceso", "Process") }]}
      />

      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <div className="flex flex-col gap-6 border-b border-espresso-900/10 pb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>{l("El recorrido", "The journey")}</Eyebrow>
              <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
                {l("Ocho etapas.", "Eight stages.")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("Ninguna se puede saltar.", "None can be skipped.")}
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-espresso-600/75">
              {l(
                "Selecciona una etapa para ver qué ocurre, qué se mide y qué variable decide el resultado. En móvil, el recorrido se lee como una línea de tiempo.",
                "Select a stage to see what happens, what is measured and which variable decides the result. On mobile, the journey reads as a timeline.",
              )}
            </p>
          </div>

          {/* Desktop: selector + detail */}
          <div className="hidden gap-10 pt-10 lg:grid lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">{l("Las ocho etapas", "The eight stages")}</p>
              <div className="mt-5 border-t border-espresso-900/12">
                {processSteps.map((item, index) => {
                  const isActive = active === index;
                  return (
                    <button
                      key={item.n}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={isActive}
                      className={cn(
                        "group flex w-full items-center gap-4 border-b border-espresso-900/12 py-4 text-left transition-colors duration-300",
                        isActive ? "text-espresso-900" : "text-espresso-600/55 hover:text-espresso-900",
                      )}
                    >
                      <span
                        className={cn(
                          "w-7 shrink-0 font-serif text-lg transition-colors",
                          isActive ? "text-bronze-600" : "text-espresso-500/35",
                        )}
                      >
                        {item.n}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-xl leading-tight">{item.title}</span>
                        <span className="mt-0.5 block truncate text-[9px] uppercase tracking-[0.14em] opacity-60">
                          {item.metric}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "h-px shrink-0 transition-all duration-300",
                          isActive ? "w-9 bg-bronze-500" : "w-5 bg-espresso-900/20 group-hover:bg-bronze-500/50",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 text-[10px] leading-relaxed text-espresso-500/55">
                {l(
                  "Las métricas son referencias internas del protocolo 444 y datos ilustrativos de la plataforma.",
                  "Metrics are internal 444 protocol references and illustrative platform data.",
                )}
              </p>
            </div>

            <div className="min-w-0">
              <div key={step.n} className="animate-fade-up">
                <div className="relative overflow-hidden">
                  <Artwork variant={step.art} className="aspect-[16/10] w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/95 via-espresso-950/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                    <div>
                      <p className="eyebrow-light">
                        {l("Etapa", "Stage")} {step.n}
                      </p>
                      <h3 className="display mt-2 text-4xl text-ivory-50 sm:text-5xl">{step.title}</h3>
                    </div>
                    <span className="font-serif text-6xl leading-none text-ivory-100/20 sm:text-7xl">
                      {step.n}
                    </span>
                  </div>
                </div>

                <div className="border border-t-0 border-espresso-900/10 bg-ivory-50 p-6 sm:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-700">
                    {step.subtitle}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-espresso-600/85">
                    {step.description}
                  </p>

                  <div className="mt-7 grid gap-5 border-t border-espresso-900/10 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/50">
                        {l("Variables que se controlan", "Variables under control")}
                      </p>
                      <p className="mt-1.5 font-serif text-lg leading-snug text-espresso-800">{step.detail}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/50">
                        {l("Métrica de referencia", "Reference metric")}
                      </p>
                      <p className="mt-1.5 font-serif text-lg leading-snug text-bronze-700">{step.metric}</p>
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3 border-t border-espresso-900/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setActive((value) => Math.max(0, value - 1))}
                      disabled={active === 0}
                      className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-700 transition-colors hover:text-bronze-600 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
                      {l("Anterior", "Previous")}
                    </button>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-espresso-500/55">
                      {active + 1} / {total}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActive((value) => Math.min(total - 1, value + 1))}
                      disabled={active === total - 1}
                      className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-700 transition-colors hover:text-bronze-600 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      {l("Siguiente", "Next")}
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="lg:hidden">
            <div className="mt-10 border-l border-espresso-900/15 pl-6">
              {processSteps.map((item) => (
                <article key={item.n} className="relative pb-12 last:pb-0">
                  <span
                    className="absolute -left-[31px] top-2 flex h-3 w-3 items-center justify-center rounded-full border border-bronze-500 bg-ivory-100"
                    aria-hidden="true"
                  >
                    <span className="h-1 w-1 rounded-full bg-bronze-500" />
                  </span>
                  <p className="font-serif text-2xl leading-none text-bronze-600">{item.n}</p>
                  <h3 className="display mt-2 text-2xl text-espresso-800">{item.title}</h3>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">{item.subtitle}</p>
                  <div className="relative mt-4 overflow-hidden">
                    <Artwork variant={item.art} className="aspect-[16/10] w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 to-transparent" />
                    <span className="absolute bottom-3 right-4 font-serif text-4xl leading-none text-ivory-100/30">
                      {item.n}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-espresso-600/85">{item.description}</p>
                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-espresso-900/10 pt-3">
                    <span className="text-[9px] uppercase leading-relaxed tracking-[0.14em] text-espresso-500/55">
                      {item.detail}
                    </span>
                    <span className="shrink-0 font-serif text-base text-bronze-700">{item.metric}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality control */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={l("Control de calidad", "Quality control")}
              title={
                <>
                  {l("La taza es el único juez", "The cup is the only judge")}
                  <br />
                  <span className="display-italic text-bronze-700">
                    {l("que no negocia.", "that does not negotiate.")}
                  </span>
                </>
              }
              intro={l(
                "Antes de tostar o embarcar, cada lote pasa por análisis físico y catación. Si el perfil no coincide con la ficha, el lote se separa: no se corrige con marketing.",
                "Before roasting or shipping, every lot goes through physical analysis and cupping. If the profile does not match the spec sheet, the lot is set aside: it is not corrected with marketing.",
              )}
            />

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {qualityMetrics.slice(0, 4).map((metric) => (
                <div key={metric.label} className="border-t border-espresso-900/15 pt-4">
                  <p className="font-serif text-2xl text-espresso-800">{metric.value}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-bronze-700">{metric.label}</p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-600/65">{metric.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/calidad" variant="dark" size="sm" icon={<ArrowUpRight size={13} />}>
                {l("Ver protocolo completo", "See full protocol")}
              </Button>
              <TextLink href="/origen">{l("Conocer los orígenes", "Meet the origins")}</TextLink>
            </div>
          </div>

          <Reveal className="relative">
            <div className="relative overflow-hidden">
              <Artwork variant="cupping" className="aspect-[4/3] w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="eyebrow-light">{l("Mesa de catación · Cali", "Cupping table · Cali")}</p>
                <p className="mt-3 max-w-sm font-serif text-2xl italic leading-snug text-ivory-100">
                  {l(
                    "«Un lote se aprueba con la cuchara, no con la etiqueta.»",
                    "“A lot is approved with the spoon, not with the label.”",
                  )}
                </p>
              </div>
            </div>
            <span
              className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-bronze-500/50"
              aria-hidden="true"
            />
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow={l("Profundizar", "Go deeper")}
        title={
          <>
            {l("El proceso explica", "The process explains")}
            <br />
            {l("lo que la taza confirma.", "what the cup confirms.")}
          </>
        }
        text={l(
          "Revisa el protocolo de calidad o recorre los territorios donde empieza cada lote. Ambos caminos llevan al mismo lugar: un café que se puede verificar.",
          "Review the quality protocol or walk the territories where every lot begins. Both paths lead to the same place: coffee that can be verified.",
        )}
        primary={{ href: "/calidad", label: l("Ver calidad", "See quality") }}
        secondary={{ href: "/origen", label: l("Explorar orígenes", "Explore origins") }}
        art="contour"
      />
    </>
  );
}
