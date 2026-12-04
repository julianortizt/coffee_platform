"use client";

import { useState } from "react";
import { ArrowUpRight, Download, FileText, X } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import { SensoryRadar } from "@/components/sensory-radar";
import {
  Button,
  CTABand,
  Eyebrow,
  PageHero,
  SectionHeading,
  Tag,
  TextLink,
} from "@/components/ui";
import { certifications, qualityMetrics } from "@/data/origin";
import { getProduct } from "@/data/products";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const librarySlugs = [
  "444-origin-huila",
  "444-origin-narino",
  "444-reserve-tolima",
  "444-reserve-sierra-nevada",
];

const documents = [
  { nameEs: "Ficha técnica de lote", nameEn: "Lot technical sheet", meta: "PDF · ES / EN", accessEs: "Público", accessEn: "Public" },
  { nameEs: "Análisis físico y humedad", nameEn: "Physical analysis & moisture", meta: "PDF · ES", accessEs: "Público", accessEn: "Public" },
  { nameEs: "Informe de catación", nameEn: "Cupping report", meta: "PDF · ES / EN", accessEs: "Público", accessEn: "Public" },
  { nameEs: "Certificado de origen", nameEn: "Certificate of origin", meta: "PDF · ES", accessEs: "Bajo solicitud", accessEn: "On request" },
  { nameEs: "Lista de empaque", nameEn: "Packing list", meta: "PDF · ES / EN", accessEs: "Bajo solicitud", accessEn: "On request" },
  { nameEs: "Ficha de exportación", nameEn: "Export data sheet", meta: "PDF · EN", accessEs: "Público", accessEn: "Public" },
];

const method = [
  {
    titleEs: "Muestra",
    titleEn: "Sample",
    textEs:
      "Pesamos una muestra representativa, verificamos humedad y registramos la fecha de tostión. Nada se cata sin trazabilidad.",
    textEn:
      "We weigh a representative sample, verify moisture and record the roast date. Nothing is cupped without traceability.",
  },
  {
    titleEs: "En seco",
    titleEn: "Dry",
    textEs:
      "Evaluamos fragancia y aroma del café molido. Es la primera señal de limpieza y del estado real del lote.",
    textEn:
      "We evaluate the fragrance and aroma of the ground coffee. It is the first signal of cleanliness and the true condition of the lot.",
  },
  {
    titleEs: "En taza",
    titleEn: "In the cup",
    textEs:
      "Extraemos con agua a 93 °C y evaluamos acidez, cuerpo, dulzor, balance y retrogusto con una rúbrica SCA.",
    textEn:
      "We extract with water at 93 °C and assess acidity, body, sweetness, balance and aftertaste using an SCA rubric.",
  },
  {
    titleEs: "Registro",
    titleEn: "Record",
    textEs:
      "Calibramos el panel, comparamos contra lotes anteriores y dejamos el informe firmado en el expediente.",
    textEn:
      "We calibrate the panel, compare against previous lots and file the signed report in the record.",
  },
];

export function CalidadView() {
  const { l, locale } = useLocale();
  const [activeProduct, setActiveProduct] = useState(0);
  const [demoNotice, setDemoNotice] = useState(false);

  const library = librarySlugs.flatMap((slug) => {
    const product = getProduct(slug);
    return product ? [product] : [];
  });
  const product = library[activeProduct] ?? library[0];

  const notes = locale === "en" ? product.notesEn : product.notes;
  const values = [
    product.sensory.aroma,
    product.sensory.acidez,
    product.sensory.cuerpo,
    product.sensory.dulzor,
    product.sensory.balance,
    product.sensory.retrogusto,
  ];
  const attributes = [
    { labelEs: "Aroma", labelEn: "Aroma", value: product.sensory.aroma },
    { labelEs: "Acidez", labelEn: "Acidity", value: product.sensory.acidez },
    { labelEs: "Cuerpo", labelEn: "Body", value: product.sensory.cuerpo },
    { labelEs: "Dulzor", labelEn: "Sweetness", value: product.sensory.dulzor },
    { labelEs: "Balance", labelEn: "Balance", value: product.sensory.balance },
    { labelEs: "Retrogusto", labelEn: "Aftertaste", value: product.sensory.retrogusto },
  ];

  return (
    <>
      <PageHero
        eyebrow={l("Calidad · Protocolo 444", "Quality · 444 protocol")}
        title={
          <>
            {l("La calidad se demuestra", "Quality is proven")}
            <br />
            <span className="display-italic text-bronze-300">
              {l("con método.", "through method.")}
            </span>
          </>
        }
        intro={l(
          "Medimos humedad, defectos y perfil sensorial. Publicamos el puntaje junto a su contexto y distinguimos lo que es un protocolo interno de lo que es una certificación verificable.",
          "We measure moisture, defects and sensory profile. We publish the score with its context and distinguish an internal protocol from a verifiable certification.",
        )}
        art="cupping"
        size="lg"
        breadcrumbs={[{ label: l("Calidad", "Quality") }]}
      />

      {/* Metrics */}
      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Lo que medimos", "What we measure")}
            title={
              <>
                {l("Números con", "Numbers with")}
                <br />
                <span className="display-italic text-bronze-700">{l("contexto.", "context.")}</span>
              </>
            }
            intro={l(
              "Un puntaje aislado no dice nada. Estas son las variables que acompañan cada lote antes de convertirse en una promesa de taza.",
              "An isolated score says nothing. These are the variables that accompany every lot before it becomes a promise in the cup.",
            )}
          />

          <div className="mt-12 grid gap-px border-y border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {qualityMetrics.map((metric, index) => (
              <Reveal key={metric.label} delay={index * 60} className="bg-ivory-100 p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-serif text-sm text-bronze-600">0{index + 1}</span>
                  <span className="text-[8px] uppercase tracking-[0.18em] text-espresso-500/40">
                    {l("Protocolo 444", "444 protocol")}
                  </span>
                </div>
                <p className="mt-6 font-serif text-3xl text-espresso-800 sm:text-4xl">{metric.value}</p>
                <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.18em] text-bronze-700">
                  {metric.label}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-espresso-600/70">{metric.detail}</p>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-[10px] leading-relaxed text-espresso-500/55">
            {l(
              "Los rangos corresponden a los lotes actuales de la plataforma de demostración. Cada cosecha puede ajustar sus valores; el expediente del lote es la fuente final.",
              "Ranges correspond to the current lots on the demo platform. Each harvest may adjust its values; the lot record is the final source.",
            )}
          </p>
        </div>
      </section>

      {/* Sensory library */}
      <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100 section-y">
        <div className="absolute inset-0 opacity-[0.12]" aria-hidden="true">
          <Artwork variant="contour" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/85 via-espresso-950/75 to-espresso-950/90" />
        <div className="container-x relative z-10">
          <SectionHeading
            tone="light"
            eyebrow={l("Biblioteca sensorial", "Sensory library")}
            title={
              <>
                {l("Cuatro perfiles,", "Four profiles,")}
                <br />
                <span className="display-italic text-bronze-300">
                  {l("cuatro formas de leer.", "four ways to read.")}
                </span>
              </>
            }
            intro={l(
              "Compara los cafés de la selección actual. Los valores son ilustrativos y provienen de la ficha interna de cada producto.",
              "Compare the coffees in the current selection. Values are illustrative and come from each product's internal spec sheet.",
            )}
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
            <div className="border-t border-ivory-100/12">
              {library.map((item, index) => {
                const isActive = activeProduct === index;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveProduct(index)}
                    aria-pressed={isActive}
                    className={cn(
                      "flex w-full items-center gap-4 border-b border-ivory-100/12 py-4 text-left transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-90",
                    )}
                  >
                    <span className="w-6 shrink-0 font-serif text-base text-bronze-300/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-xl leading-tight text-ivory-100">{item.shortName}</span>
                      <span className="mt-0.5 block text-[9px] uppercase tracking-[0.14em] text-ivory-300/45">
                        {item.origin.region} · {item.familyLabel}
                      </span>
                    </span>
                    <span className="shrink-0 font-serif text-xl text-bronze-300">{item.score}</span>
                  </button>
                );
              })}
              <p className="mt-5 text-[10px] leading-relaxed text-ivory-300/40">
                {l(
                  "Puntajes SCA de referencia. La calibración del panel y la fecha de catación están documentadas en el expediente.",
                  "Reference SCA scores. Panel calibration and cupping date are documented in the record.",
                )}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-center">
              <div className="border border-ivory-100/12 bg-espresso-950/55 p-4 sm:p-5">
                <SensoryRadar values={values} tone="dark" size={280} />
                <p className="mt-3 border-t border-ivory-100/10 pt-3 text-center text-[8px] uppercase tracking-[0.16em] text-ivory-300/35">
                  {l("Perfil ilustrativo · catación interna", "Illustrative profile · in-house cupping")}
                </p>
              </div>

              <div>
                <Eyebrow tone="light">{product.familyLabel}</Eyebrow>
                <h3 className="display mt-3 text-3xl text-ivory-50 sm:text-4xl">{product.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {notes.map((note) => (
                    <Tag key={note} tone="light">
                      {note}
                    </Tag>
                  ))}
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ivory-100/12 pt-5">
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                      {l("Origen", "Origin")}
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-ivory-100">{product.origin.region}</dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                      {l("Proceso", "Process")}
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-ivory-100">{product.origin.process}</dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                      {l("Altitud", "Altitude")}
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-ivory-100">{product.origin.altitude}</dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                      {l("Puntaje SCA", "SCA score")}
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-bronze-300">{product.score}</dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5">
                  {attributes.map((attribute) => (
                    <div key={attribute.labelEs} className="grid grid-cols-[5.5rem_1fr_2.2rem] items-center gap-3">
                      <span className="text-[8px] uppercase tracking-[0.14em] text-ivory-300/50">
                        {l(attribute.labelEs, attribute.labelEn)}
                      </span>
                      <span className="h-1 bg-ivory-100/10">
                        <span
                          className="block h-full bg-bronze-400"
                          style={{ width: `${attribute.value * 10}%` }}
                        />
                      </span>
                      <span className="text-right font-serif text-sm text-ivory-200">
                        {attribute.value.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>

                <TextLink href={`/cafes/${product.slug}`} tone="light" className="mt-7">
                  {l("Ver ficha del café", "See coffee profile")}
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we cup */}
      <section className="section-y bg-ivory-50">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Cómo catamos", "How we cup")}
            title={
              <>
                {l("Un método repetible,", "A repeatable method,")}
                <br />
                <span className="display-italic text-bronze-700">{l("no una opinión.", "not an opinion.")}</span>
              </>
            }
            intro={l(
              "La catación no es un ritual misterioso: es un protocolo con muestras, variables y registro. Estos son los cuatro momentos que seguimos.",
              "Cupping is not a mysterious ritual: it is a protocol with samples, variables and records. These are the four moments we follow.",
            )}
          />

          <div className="mt-12 grid gap-px border-y border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((item, index) => (
              <Reveal key={item.titleEs} delay={index * 70} className="bg-ivory-50 p-7">
                <span className="font-serif text-4xl leading-none text-bronze-500/35">0{index + 1}</span>
                <h3 className="display mt-6 text-2xl text-espresso-800">{l(item.titleEs, item.titleEn)}</h3>
                <div className="mt-4 h-px w-8 bg-bronze-500/50" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-espresso-600/85">{l(item.textEs, item.textEn)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="border-t border-espresso-900/10 bg-ivory-100 section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Certificaciones", "Certifications")}
            title={
              <>
                {l("Lo que podemos", "What we can")}
                <br />
                <span className="display-italic text-bronze-700">{l("sostener.", "support.")}</span>
              </>
            }
            intro={l(
              "Esta tabla separa protocolos internos, certificaciones de terceros y estados pendientes. Ningún sello se muestra como vigente si no lo está.",
              "This table separates internal protocols, third-party certifications and pending statuses. No seal is shown as active unless it is.",
            )}
          />

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">
                {l("Estado de certificaciones y protocolos de 444 CAFÉ", "Status of 444 CAFÉ certifications and protocols")}
              </caption>
              <thead>
                <tr className="border-y border-espresso-900/15">
                  <th scope="col" className="py-3 pr-6 text-[8px] font-semibold uppercase tracking-[0.2em] text-espresso-500/60">
                    {l("Certificación o protocolo", "Certification or protocol")}
                  </th>
                  <th scope="col" className="py-3 pr-6 text-[8px] font-semibold uppercase tracking-[0.2em] text-espresso-500/60">
                    {l("Alcance", "Scope")}
                  </th>
                  <th scope="col" className="py-3 pr-6 text-[8px] font-semibold uppercase tracking-[0.2em] text-espresso-500/60">
                    {l("Estado", "Status")}
                  </th>
                  <th scope="col" className="py-3 text-[8px] font-semibold uppercase tracking-[0.2em] text-espresso-500/60">
                    {l("Detalle", "Detail")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {certifications.map((cert) => {
                  const isEvaluation = cert.status.toLowerCase().includes("evaluación");
                  const isNotApplicable = cert.status.toLowerCase().includes("no aplica");
                  const stateLabel = isEvaluation
                    ? l("En evaluación", "Under evaluation")
                    : isNotApplicable
                      ? l("No aplica", "Not applicable")
                      : l("Aplicable", "Applicable");
                  const statusClass = isEvaluation
                    ? "border-bronze-500/35 bg-bronze-500/10 text-bronze-700"
                    : isNotApplicable
                      ? "border-espresso-900/15 bg-espresso-900/[0.03] text-espresso-500/65"
                      : "border-forest-700/25 bg-forest-700/[0.06] text-forest-700";
                  return (
                    <tr key={cert.name} className="border-b border-espresso-900/10 align-top">
                      <th scope="row" className="py-5 pr-6 font-serif text-base font-normal text-espresso-800">
                        {cert.name}
                      </th>
                      <td className="py-5 pr-6 text-xs leading-relaxed text-espresso-600/75">
                        {isEvaluation || isNotApplicable ? "—" : cert.status}
                      </td>
                      <td className="py-5 pr-6">
                        <span
                          className={cn(
                            "inline-flex whitespace-nowrap border px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.14em]",
                            statusClass,
                          )}
                        >
                          {stateLabel}
                        </span>
                      </td>
                      <td className="py-5 text-xs leading-relaxed text-espresso-600/70">{cert.detail}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-6 max-w-3xl border-l border-bronze-500/40 pl-4 text-[10px] leading-relaxed text-espresso-500/55">
            {l(
              "Trazabilidad 444 y Análisis sensorial interno son protocolos propios de la marca, no certificaciones de terceros. Fairtrade, Rainforest Alliance y las certificaciones orgánicas se publicarán únicamente cuando exista un documento vigente verificable.",
              "Trazabilidad 444 and internal sensory analysis are the brand's own protocols, not third-party certifications. Fairtrade, Rainforest Alliance and organic certifications will only be published once a valid, verifiable document exists.",
            )}
          </p>
        </div>
      </section>

      {/* Documentation */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
          <div>
            <Eyebrow>{l("Documentación", "Documentation")}</Eyebrow>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Para compradores", "For buyers")}
              <br />
              <span className="display-italic text-bronze-700">{l("que verifican.", "who verify.")}</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-espresso-600/80">
              {l(
                "El expediente de un lote incluye ficha técnica, análisis físico, informe de catación y documentos de exportación. Algunos son públicos; otros se comparten bajo solicitud.",
                "A lot record includes a technical sheet, physical analysis, cupping report and export documents. Some are public; others are shared on request.",
              )}
            </p>
            <div className="mt-7">
              <Button href="/contacto" variant="outline" size="sm" icon={<ArrowUpRight size={13} />}>
                {l("Solicitar expediente completo", "Request full record")}
              </Button>
            </div>
            <p className="mt-5 text-[10px] leading-relaxed text-espresso-500/55">
              {l(
                "Plataforma de demostración: los botones de descarga muestran un aviso y no entregan archivos reales.",
                "Demo platform: download buttons show a notice and do not deliver real files.",
              )}
            </p>
          </div>

          <div>
            <div className="border-t border-espresso-900/15">
              {documents.map((doc) => (
                <div
                  key={doc.nameEs}
                  className="grid items-center gap-4 border-b border-espresso-900/10 py-4 sm:grid-cols-[auto_1fr_auto_auto]"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-espresso-900/15 text-bronze-600">
                    <FileText size={15} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-base leading-snug text-espresso-800">
                      {l(doc.nameEs, doc.nameEn)}
                    </p>
                    <p className="mt-0.5 text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">{doc.meta}</p>
                  </div>
                  <span className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/55">
                    {l(doc.accessEs, doc.accessEn)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDemoNotice(true)}
                    className="inline-flex items-center justify-center gap-2 border border-espresso-900/20 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-espresso-700 transition-colors hover:border-bronze-500 hover:bg-bronze-500 hover:text-espresso-950"
                  >
                    <Download size={12} aria-hidden="true" />
                    {l("Descargar", "Download")}
                  </button>
                </div>
              ))}
            </div>

            {demoNotice ? (
              <div
                role="status"
                className="mt-6 flex items-start justify-between gap-4 border border-bronze-500/35 bg-bronze-500/[0.08] p-4"
              >
                <p className="text-xs leading-relaxed text-espresso-700">
                  {l(
                    "Entorno de demostración: los documentos no están disponibles para descarga. Solicita el expediente a ",
                    "Demo environment: documents are not available for download. Request the record at ",
                  )}
                  <a href="mailto:export@444cafe.com" className="underline decoration-bronze-500 underline-offset-2">
                    export@444cafe.com
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setDemoNotice(false)}
                  aria-label={l("Cerrar aviso", "Close notice")}
                  className="shrink-0 text-espresso-500/60 transition-colors hover:text-espresso-800"
                >
                  <X size={14} />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Traceability */}
      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden">
              <Artwork variant="warehouse" className="aspect-[4/3] w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="eyebrow-light">{l("Expediente digital", "Digital record")}</p>
                <p className="mt-2 font-serif text-3xl tracking-wide text-ivory-100">444-HUI-2026-001</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ivory-300/50">
                  {l("Lote · Finca La Esperanza · Huila", "Lot · La Esperanza Farm · Huila")}
                </p>
              </div>
            </div>
            <span
              className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 border-r border-t border-bronze-500/50"
              aria-hidden="true"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow={l("Trazabilidad", "Traceability")}
              title={
                <>
                  {l("Cada bolsa tiene", "Every bag has")}
                  <br />
                  <span className="display-italic text-bronze-700">{l("una ruta.", "a route.")}</span>
                </>
              }
              intro={l(
                "Un código único conecta la bolsa con la finca, el proceso, la fecha de tostión y los controles de calidad. La trazabilidad no es un adorno: es la posibilidad de verificar.",
                "A unique code connects the bag to the farm, the process, the roast date and quality controls. Traceability is not decoration: it is the possibility of verification.",
              )}
            />
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-espresso-900/10 py-6">
              <div>
                <p className="font-serif text-2xl text-espresso-800">1</p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-espresso-500/55">
                  {l("código por bolsa", "code per bag")}
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-espresso-800">5</p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-espresso-500/55">
                  {l("hitos registrados", "recorded milestones")}
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-espresso-800">100 %</p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-espresso-500/55">
                  {l("lotes documentados", "documented lots")}
                </p>
              </div>
            </div>
            <TextLink href="/trazabilidad" className="mt-7">
              {l("Consultar un lote por código", "Look up a lot by code")}
            </TextLink>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Compradores", "Buyers")}
        title={
          <>
            {l("La ficha técnica", "The spec sheet")}
            <br />
            {l("está a un correo.", "is one email away.")}
          </>
        }
        text={l(
          "Si necesitas muestras, análisis o una cotización de exportación, el equipo comercial responde con el expediente del lote y los requisitos de tu destino.",
          "If you need samples, analysis or an export quote, the commercial team replies with the lot record and the requirements for your destination.",
        )}
        primary={{ href: "/exportacion/cotizacion", label: l("Solicitar cotización", "Request a quote") }}
        secondary={{ href: "/exportacion", label: l("Portal de exportación", "Export portal") }}
        art="warehouse"
      />
    </>
  );
}
