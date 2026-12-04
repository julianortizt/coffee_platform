"use client";

import { ArrowUpRight, Check, ClipboardCheck, FlaskConical, ShieldCheck } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import {
  Button,
  CTABand,
  PageHero,
  SectionHeading,
  Tag,
  TextLink,
} from "@/components/ui";
import { certifications, qualityMetrics } from "@/data/origin";
import { useLocale } from "@/lib/i18n";

export function QualityView() {
  const { l } = useLocale();

  const pillars = [
    {
      icon: FlaskConical,
      title: l("Control físico", "Physical control"),
      text: l(
        "Humedad, actividad de agua, tamaño, densidad y defectos se miden por lote antes de aprobar su salida.",
        "Moisture, water activity, size, density and defects are measured per lot before release.",
      ),
    },
    {
      icon: ClipboardCheck,
      title: l("Análisis sensorial", "Sensory analysis"),
      text: l(
        "Catación documentada por un panel interno calibrado: aroma, acidez, cuerpo, dulzor, balance y retrogusto.",
        "Documented cupping by a calibrated internal panel: aroma, acidity, body, sweetness, balance and finish.",
      ),
    },
    {
      icon: ShieldCheck,
      title: l("Documentación verificable", "Verifiable documentation"),
      text: l(
        "Cada lote conserva su expediente: ficha técnica, análisis físico, informe de catación y certificados aplicables.",
        "Every lot keeps its record: technical sheet, physical analysis, cupping report and applicable certificates.",
      ),
    },
  ];

  const steps = [
    { n: "02", title: l("Recolección", "Harvest"), metric: l("3 pasadas por cosecha", "3 passes per harvest"), text: l("Solo la cereza madura entra al lote.", "Only ripe cherries enter the lot.") },
    { n: "03", title: l("Beneficio", "Processing"), metric: l("16 – 36 horas", "16 – 36 hours"), text: l("Fermentación y lavado documentados.", "Documented fermentation and washing.") },
    { n: "04", title: l("Secado", "Drying"), metric: l("10 – 11 % humedad", "10 – 11 % moisture"), text: l("Secado lento hasta una humedad estable.", "Slow drying to stable moisture.") },
    { n: "05", title: l("Selección", "Sorting"), metric: l("≤ 5 defectos / 300 g", "≤ 5 defects / 300 g"), text: l("Clasificación por tamaño, densidad y color.", "Sorted by size, density and colour.") },
    { n: "06", title: l("Tostión", "Roasting"), metric: l("8 – 14 min por lote", "8 – 14 min per lot"), text: l("Curvas registradas para repetibilidad.", "Recorded curves for repeatability.") },
  ];

  return (
    <div>
      <PageHero
        eyebrow={l("Calidad y laboratorio", "Quality & laboratory")}
        title={l("La calidad no se declara: se mide", "Quality is not declared: it is measured")}
        intro={l(
          "Un café de especialidad se sostiene en datos. Antes de llegar a tu taza, cada lote atraviesa controles físicos, sensoriales y documentales que registramos y podemos mostrar. Estos son nuestros estándares.",
          "A specialty coffee is sustained by data. Before reaching your cup, every lot passes physical, sensory and documentary controls that we record and can show. These are our standards.",
        )}
        art="cupping"
        size="lg"
        breadcrumbs={[{ label: l("Calidad", "Quality") }]}
      >
        <div className="grid max-w-3xl grid-cols-2 gap-6 border-t border-ivory-100/15 pt-7 sm:grid-cols-4 sm:gap-8">
          {[
            { value: "85–90,5", label: l("Puntaje SCA", "SCA score") },
            { value: "≤ 5", label: l("defectos / 300 g", "defects / 300 g") },
            { value: "10–11 %", label: l("humedad", "moisture") },
            { value: "100 %", label: l("lotes con expediente", "lots with a record") },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl text-ivory-100 sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ivory-300/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Tres frentes de control", "Three control fronts")}
              title={l("Físico, sensorial y documental", "Physical, sensory and documentary")}
              intro={l(
                "La calidad se construye en tres frentes que se complementan. Ninguno por sí solo garantiza una buena taza; juntos permiten repetir un resultado lote tras lote.",
                "Quality is built on three complementary fronts. None alone guarantees a good cup; together they make a result repeatable lot after lot.",
              )}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 60}>
                  <article className="h-full border border-espresso-900/12 bg-ivory-50 p-6">
                    <span className="flex h-11 w-11 items-center justify-center border border-bronze-500/30 bg-bronze-500/[0.06] text-bronze-600">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl text-espresso-800">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso-600/80">{pillar.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow={l("Estándares medibles", "Measurable standards")}
                title={l("Los números que revisamos", "The numbers we review")}
                intro={l(
                  "Cada métrica tiene un rango objetivo y un método. Cuando un lote queda fuera, se corrige o se separa de la selección comercial.",
                  "Every metric has a target range and a method. When a lot falls outside, it is corrected or removed from the commercial selection.",
                )}
                action={{ href: "/trazabilidad", label: l("Ver pasaportes de lote", "View lot passports") }}
              />
            </Reveal>

            <Reveal delay={80}>
              <dl className="divide-y divide-espresso-900/10 border-y border-espresso-900/10">
                {qualityMetrics.map((metric) => (
                  <div key={metric.label} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-700">
                        {metric.label}
                      </dt>
                      <p className="mt-1 text-[11px] leading-relaxed text-espresso-500/65">{metric.detail}</p>
                    </div>
                    <dd className="font-serif text-2xl text-bronze-700 sm:text-right">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-espresso-950 section-y text-ivory-100">
        <Artwork variant="cupping" className="absolute inset-0 opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/40 via-transparent to-espresso-950" />
        <div className="container-x relative z-10">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow={l("Certificaciones", "Certifications")}
              title={l("Solo lo que podemos comprobar", "Only what we can prove")}
              intro={l(
                "No publicamos sellos que el producto no posea. Distinguimos entre controles internos, certificaciones del productor y certificaciones en evaluación, cada una con su alcance real.",
                "We do not publish seals the product does not hold. We distinguish internal controls, producer certifications and certifications under review, each with its real scope.",
              )}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, index) => (
              <Reveal key={cert.name} delay={index * 40}>
                <article className="h-full border border-ivory-100/12 bg-ivory-100/[0.04] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg leading-tight text-ivory-100">{cert.name}</h3>
                    <Check size={14} aria-hidden="true" className="mt-1 shrink-0 text-bronze-300" />
                  </div>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-bronze-300/80">{cert.status}</p>
                  <p className="mt-3 text-[12px] leading-relaxed text-ivory-300/70">{cert.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-2xl text-[10px] uppercase tracking-[0.16em] text-ivory-300/35">
            {l(
              "Las certificaciones se verifican por titular, alcance, vigencia, producto e instalación antes de publicarse.",
              "Certifications are verified by holder, scope, validity, product and facility before being published.",
            )}
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Del grano a la taza", "From bean to cup")}
              title={l("Dónde se controla la calidad", "Where quality is controlled")}
              intro={l(
                "El control empieza en la recolección y termina en el empaque. Estas son las etapas del proceso donde la calidad se define y se documenta.",
                "Control begins at harvest and ends at packaging. These are the process stages where quality is defined and documented.",
              )}
              action={{ href: "/proceso", label: l("Ver el proceso completo", "See the full process") }}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <Reveal key={step.n} delay={index * 50}>
                <div className="h-full border-t border-espresso-900/15 pt-5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-bronze-600/70">{step.n}</p>
                  <h3 className="mt-1.5 font-serif text-lg text-espresso-800">{step.title}</h3>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-espresso-500/55">{step.metric}</p>
                  <p className="mt-3 text-[12px] leading-relaxed text-espresso-600/80">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-espresso-900/10 pt-6">
            <Button href="/trazabilidad" variant="dark" icon={<ArrowUpRight size={14} />}>
              {l("Consultar un lote", "Look up a lot")}
            </Button>
            <TextLink href="/exportacion" arrow={false}>
              {l("Requisitos de exportación", "Export requirements")}
            </TextLink>
            <Tag>{l("Datos de demostración", "Demo data")}</Tag>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Calidad verificable", "Verifiable quality")}
        title={l("Cada lote tiene su historia", "Every lot has its story")}
        text={l(
          "Abre el pasaporte de un lote para ver fechas, proceso, puntaje y documentos. La transparencia también es parte de la calidad.",
          "Open a lot passport to see dates, process, score and documents. Transparency is part of quality too.",
        )}
        primary={{ href: "/trazabilidad", label: l("Explorar lotes", "Explore lots") }}
        secondary={{ href: "/cafes", label: l("Comprar café", "Buy coffee") }}
        art="beans"
      />
    </div>
  );
}