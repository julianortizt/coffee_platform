"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Fingerprint,
  MapPin,
  Package,
  QrCode,
  Ship,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { exportObjectives, exportProducts } from "@/data/export";
import { Accordion } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { Button, CTABand, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { DemoNote, formatNumber, formatUSD } from "@/components/trade/shared";
import { ExportJourney, ShipmentTracker } from "@/components/trade/export-process";
import { IncotermGuide, MarketRequirements } from "@/components/trade/export-markets";

const values = [
  {
    icon: QrCode,
    title: "Trazabilidad de lote a taza",
    titleEn: "Lot-to-cup traceability",
    text: "Cada saco conserva código de lote, finca, variedad, proceso y fecha de cosecha. La información viaja con la mercancía.",
    textEn: "Every bag keeps its lot code, farm, variety, process and harvest date. The information travels with the goods.",
  },
  {
    icon: SlidersHorizontal,
    title: "Consistencia de perfil",
    titleEn: "Profile consistency",
    text: "Catación y análisis físico por lote. Definimos el perfil con tu equipo y lo replicamos dentro de tolerancias acordadas.",
    textEn: "Cupping and physical analysis per lot. We define the profile with your team and replicate it within agreed tolerances.",
  },
  {
    icon: FileText,
    title: "Documentación preparada",
    titleEn: "Prepared documentation",
    text: "Factura, empaque, origen, fitosanitario y transporte se revisan antes del despacho. Los requisitos finales dependen del destino.",
    textEn: "Invoice, packing, origin, phytosanitary and transport documents are reviewed before dispatch. Final requirements depend on the destination.",
  },
  {
    icon: Package,
    title: "Flexibilidad de empaque",
    titleEn: "Packaging flexibility",
    text: "Yute con liner, cajas con vacío, bolsas con válvula o marca privada. Adaptamos la presentación al canal y al mercado.",
    textEn: "Jute with liner, vacuum boxes, valve bags or private label. We adapt the presentation to the channel and market.",
  },
  {
    icon: ShieldCheck,
    title: "Cumplimiento con criterio",
    titleEn: "Compliance with judgement",
    text: "Revisamos requisitos sanitarios, de etiquetado y de origen caso por caso. Nunca prometemos una certificación que no esté verificada.",
    textEn: "We review sanitary, labelling and origin requirements case by case. We never promise a certification that has not been verified.",
  },
  {
    icon: Ship,
    title: "Logística desde Buenaventura",
    titleEn: "Logistics from Buenaventura",
    text: "Coordinamos transporte interno, reserva naviera y agente aduanero. Salidas por Buenaventura y conexiones multimodales.",
    textEn: "We coordinate inland transport, carrier booking and customs broker. Departures from Buenaventura and multimodal connections.",
  },
];

const documents = [
  {
    name: "Factura comercial",
    note: "Emitida por 444 CAFÉ. Debe coincidir con la lista de empaque, el Incoterm y la forma de pago pactada.",
  },
  {
    name: "Lista de empaque",
    note: "Detalla bultos, pesos netos y brutos, presentación y códigos de lote. Se ajusta al empaque final.",
  },
  {
    name: "Certificado de origen",
    note: "Se tramita ante la autoridad competente cuando el destino o el acuerdo comercial lo exigen. Requiere verificación.",
  },
  {
    name: "Certificado fitosanitario",
    note: "Sujeto a los requisitos del país de destino ya la inspección de la autoridad local. No se presume su emisión.",
  },
  {
    name: "Conocimiento de embarque",
    note: "Emitido por el transportista. Su forma final depende del Incoterm, la naviera y la ruta reservada.",
  },
  {
    name: "Certificados de calidad",
    note: "Resultados de análisis físico y catación del lote. Son soporte técnico, no una certificación oficial del destino.",
  },
];

const faqs = [
  {
    question: "¿Cuál es el pedido mínimo de exportación?",
    questionEn: "What is the minimum export order?",
    answer:
      "Depende del producto: desde 120 kg en microlotes numerados, 300 kg en cafés verdes de especialidad y 1.000 kg en café verde de volumen. El MOQ de cada referencia aparece en el catálogo y se confirma en la cotización.",
    answerEn:
      "It depends on the product: from 120 kg for numbered micro-lots, 300 kg for specialty green coffees and 1,000 kg for volume green coffee. Each reference's MOQ appears in the catalogue and is confirmed in the quotation.",
  },
  {
    question: "¿Puedo solicitar muestras antes de comprar?",
    questionEn: "Can I request samples before buying?",
    answer:
      "Sí. Preparamos muestras de 100 a 300 g según la referencia, con ficha de lote y fecha de catación. El envío de muestras tiene un costo logístico que se conversa en la cotización y puede abonarse a la primera orden.",
    answerEn:
      "Yes. We prepare 100–300 g samples depending on the reference, with a lot sheet and cupping date. Sample shipping has a logistics cost discussed in the quotation and can be credited against the first order.",
  },
  {
    question: "¿Qué Incoterm conviene para mi operación?",
    questionEn: "Which Incoterm suits my shipment?",
    answer:
      "FOB es habitual para compradores con logística propia; CIF simplifica el flete y el seguro; DAP acerca la entrega al destino. La elección depende de tu experiencia importadora, el volumen y el riesgo que quieras asumir. Siempre se escribe con un lugar nombrado.",
    answerEn:
      "FOB is common for buyers with their own logistics; CIF simplifies freight and insurance; DAP brings delivery closer to destination. The choice depends on your importing experience, volume and risk appetite. It is always written with a named place.",
  },
  {
    question: "¿Los precios del catálogo son definitivos?",
    questionEn: "Are catalogue prices final?",
    answer:
      "No. Son precios indicativos en USD por kg, sujetos a volumen, empaque, Incoterm, flete, seguro y disponibilidad del lote. La cotización formal tiene vigencia limitada y no constituye una oferta vinculante hasta la confirmación de la orden.",
    answerEn:
      "No. They are indicative USD/kg prices subject to volume, packaging, Incoterm, freight, insurance and lot availability. A formal quotation has limited validity and is not a binding offer until the order is confirmed.",
  },
  {
    question: "¿Cómo se verifica la trazabilidad?",
    questionEn: "How is traceability verified?",
    answer:
      "Cada lote tiene un código único que enlaza finca, productor, variedad, proceso, altitud y fechas. Los documentos de lote y los análisis se comparten con el comprador; la verificación en destino depende de sus propios protocolos.",
    answerEn:
      "Each lot has a unique code linking farm, producer, variety, process, altitude and dates. Lot documents and analyses are shared with the buyer; verification at destination depends on their own protocols.",
  },
  {
    question: "¿Qué requisitos necesito para importar?",
    questionEn: "What do I need in order to import?",
    answer:
      "Varía por país: registro de importador, etiquetado, notificaciones sanitarias, evaluación EUDR en la Unión Europea o registro FDA en Estados Unidos, entre otros. Enviamos la documentación disponible y recomendamos validar cada requisito con tu agente aduanero. 444 CAFÉ no garantiza la admisión aduanera.",
    answerEn:
      "It varies by country: importer registration, labelling, sanitary notifications, EUDR assessment in the European Union or FDA registration in the United States, among others. We provide available documentation and recommend validating each requirement with your customs broker. 444 CAFÉ does not guarantee customs admission.",
  },
];

const tools = [
  { href: "/exportacion/catalogo", label: "Catálogo técnico", labelEn: "Technical catalogue", detail: "Fichas, MOQ e Incoterms", detailEn: "Spec sheets, MOQ and Incoterms" },
  { href: "/exportacion/cotizacion", label: "Solicitud de cotización", labelEn: "Request a quotation", detail: "Respuesta en 48 h hábiles", detailEn: "Reply within 48 business hours" },
  { href: "/exportacion/calculadora", label: "Calculadora de comercio", labelEn: "Trade calculator", detail: "FOB, CIF y costo aterrizado", detailEn: "FOB, CIF and landed cost" },
  { href: "/distribuidores", label: "Distribuidores", labelEn: "Wholesale", detail: "Programas para tu negocio", detailEn: "Programmes for your business" },
];

export function ExportLandingView() {
  const { l } = useLocale();

  return (
    <>
      <PageHero
        eyebrow={l("Exportación", "Export")}
        title={
          <>
            {l("Café colombiano,", "Colombian coffee,")}
            <br />
            <span className="italic text-bronze-300">{l("listo para el mundo.", "ready for the world.")}</span>
          </>
        }
        intro={l(
          "Café de especialidad con origen verificable, documentación preparada y una operación pensada para compradores profesionales. Desde un microlote de 120 kg hasta contenedores completos.",
          "Specialty coffee with verifiable origin, prepared documentation and an operation built for professional buyers. From a 120 kg micro-lot to full containers.",
        )}
        art="warehouse"
        size="lg"
      >
        <div className="flex flex-wrap gap-3">
          <Button
            href="/exportacion/cotizacion"
            variant="primary"
            size="lg"
            icon={<ArrowUpRight size={14} aria-hidden="true" />}
          >
            {l("Solicitar cotización", "Request a quote")}
          </Button>
          <Button
            href="/exportacion/catalogo"
            variant="outline-light"
            size="lg"
            icon={<ArrowRight size={14} aria-hidden="true" />}
          >
            {l("Ver catálogo de exportación", "View export catalogue")}
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ivory-100/15 pt-6 lg:grid-cols-4">
          {[
            { icon: MapPin, label: l("Origen", "Origin"), value: l("Único · Colombia", "Single origin · Colombia") },
            { icon: Fingerprint, label: l("Trazabilidad", "Traceability"), value: l("Por lote", "By lot") },
            { icon: Package, label: l("Capacidad", "Capacity"), value: "19,5 t" },
            { icon: Ship, label: l("Comercio", "Trade"), value: "Incoterms 2020" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3">
                <Icon size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze-300" />
                <div>
                  <p className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">{item.label}</p>
                  <p className="mt-1 text-[13px] text-ivory-100">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </PageHero>

      <div className="border-b border-espresso-900/10 bg-ivory-100">
        <div className="container-x grid divide-y divide-espresso-900/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex items-center justify-between gap-4 px-0 py-5 transition-colors hover:text-bronze-700 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-800 transition-colors group-hover:text-bronze-700">
                  {l(tool.label, tool.labelEn)}
                </span>
                <span className="mt-1 block text-[11px] text-espresso-500/65">{l(tool.detail, tool.detailEn)}</span>
              </span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="shrink-0 text-espresso-500/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze-600"
              />
            </Link>
          ))}
        </div>
      </div>

      <section className="section-y bg-ivory-50">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Por qué 444", "Why 444")}
            title={
              <>
                {l("Un proveedor que entiende", "A supplier that understands")}{" "}
                <span className="italic text-bronze-600">{l("la operación.", "the operation.")}</span>
              </>
            }
            intro={l(
              "No vendemos solo café. Entregamos un sistema de origen, calidad y logística que hace predecible tu próxima importación.",
              "We do not just sell coffee. We deliver an origin, quality and logistics system that makes your next import predictable.",
            )}
            action={{ href: "/origen", label: l("Conocer el origen", "Explore the origin") }}
          />

          <div className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 50}>
                  <article className="border-t border-espresso-900/12 py-6">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xs tracking-[0.18em] text-bronze-600">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon size={18} aria-hidden="true" className="text-bronze-600" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl leading-snug text-espresso-800">
                      {l(value.title, value.titleEn)}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-espresso-600/85">
                      {l(value.text, value.textEn)}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-bronze-500/20 bg-espresso-900 text-ivory-100">
        <div className="container-x py-14 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow tone="light">{l("Capacidad de exportación", "Export capability")}</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                {l("Una operación a escala", "An operation with scale")}{" "}
                <span className="italic text-bronze-300">{l("humana.", "and humanity.")}</span>
              </h2>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed text-ivory-300/55">
              {l(
                "Cifras ilustrativas de la operación demo. La disponibilidad se confirma lote por lote.",
                "Illustrative figures from the demo operation. Availability is confirmed lot by lot.",
              )}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-y-8 border-t border-ivory-100/15 pt-8 lg:grid-cols-4 lg:gap-x-8">
            {exportObjectives.map((objective, index) => (
              <div key={objective.label} className={index > 0 ? "lg:border-l lg:border-ivory-100/15 lg:pl-8" : ""}>
                <p className="font-serif text-4xl text-ivory-100 sm:text-5xl">{objective.value}</p>
                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-bronze-300/85">
                  {objective.label}
                </p>
                <p className="mt-1.5 max-w-[180px] text-[11px] leading-relaxed text-ivory-300/45">
                  {objective.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Portafolio", "Portfolio")}
            title={
              <>
                {l("Seis formas de", "Six ways to")}{" "}
                <span className="italic text-bronze-600">{l("llegar al mundo.", "reach the world.")}</span>
              </>
            }
            intro={l(
              "Café verde, microlotes, tostado, molido y marca privada. Cada referencia con su ficha técnica, MOQ e Incoterms disponibles.",
              "Green coffee, micro-lots, roasted, ground and private label. Every reference with its spec sheet, MOQ and available Incoterms.",
            )}
            action={{ href: "/exportacion/catalogo", label: l("Ver catálogo completo", "View the full catalogue") }}
          />

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {exportProducts.map((product, index) => (
              <Reveal key={product.code} delay={index * 45}>
                <article className="group flex h-full flex-col border-t border-espresso-900/15 pt-5 transition-colors duration-300 hover:border-bronze-500">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-bronze-700">{product.code}</span>
                    <span className="text-right text-[8px] uppercase tracking-[0.14em] text-espresso-500/55">
                      {product.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-tight text-espresso-800">{product.name}</h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-espresso-500/70">{product.presentation}</p>

                  <div className="mt-5 flex items-end justify-between gap-4 border-t border-espresso-900/10 pt-4">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">MOQ</p>
                      <p className="mt-1 text-[13px] text-espresso-700">{product.moq}</p>
                      <p className="mt-1 text-[10px] text-espresso-500/55">
                        {formatNumber(product.availableKg)} kg {l("disponibles", "available")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                        {l("Indicativo", "Indicative")}
                      </p>
                      <p className="mt-0.5 font-serif text-2xl text-bronze-700">
                        {formatUSD(product.indicativeUSD, 2)}
                        <span className="ml-1 text-[9px] font-sans tracking-normal text-espresso-500/55">/kg</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.certifications.slice(0, 2).map((certification) => (
                      <span
                        key={certification}
                        className="border border-bronze-500/25 px-2 py-1 text-[8px] uppercase tracking-[0.1em] text-bronze-700"
                      >
                        {certification}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <span className="text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                      {product.incoterms.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/exportacion/catalogo#${product.code.toLowerCase()}`}
                      className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-700 transition-colors hover:text-bronze-700"
                    >
                      {l("Ficha", "Spec sheet")}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <DemoNote className="mt-10">
            {l(
              "Precios indicativos en USD por kg, sin flete ni seguro. La cotización formal se emite después de validar volumen, empaque, Incoterm y destino.",
              "Indicative USD/kg prices, excluding freight and insurance. A formal quotation is issued after validating volume, packaging, Incoterm and destination.",
            )}
          </DemoNote>
        </div>
      </section>

      <MarketRequirements />
      <IncotermGuide />
      <ExportJourney />
      <ShipmentTracker />

      <section className="section-y bg-ivory-50">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Eyebrow>{l("Documentación y cumplimiento", "Documentation and compliance")}</Eyebrow>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Los papeles que", "The papers that")}{" "}
              <span className="italic text-bronze-600">{l("hacen posible el café.", "make coffee possible.")}</span>
            </h2>
            <p className="lead mt-5">
              {l(
                "Una exportación impecable se decide antes del puerto. Preparamos el expediente con anticipación y lo revisamos contigo.",
                "A flawless export is decided before the port. We prepare the file in advance and review it with you.",
              )}
            </p>
            <div className="mt-7 border-l border-bronze-500 pl-5">
              <p className="font-serif text-lg italic leading-relaxed text-espresso-700">
                {l(
                  "«La documentación no garantiza la admisión: reduce la incertidumbre y deja todo por escrito.»",
                  "“Documentation does not guarantee admission: it reduces uncertainty and puts everything in writing.”",
                )}
              </p>
            </div>
            <div className="mt-6">
              <DemoNote>
                {l(
                  "La documentación definitiva se confirma por operación y destino. 444 CAFÉ no promete certificaciones ni aprobaciones aduaneras.",
                  "Final documentation is confirmed per shipment and destination. 444 CAFÉ does not promise certifications or customs approvals.",
                )}
              </DemoNote>
            </div>
          </div>

          <div className="divide-y divide-espresso-900/10 border-y border-espresso-900/10">
            {documents.map((document) => (
              <article key={document.name} className="grid gap-3 py-5 sm:grid-cols-[auto_1fr] sm:gap-5">
                <span className="flex h-9 w-9 items-center justify-center border border-bronze-500/30 text-bronze-600">
                  <FileText size={15} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso-800">
                    {document.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-espresso-600/80">{document.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow={l("Preguntas de exportación", "Export questions")}
            title={
              <>
                {l("Lo que suele", "What usually")}{" "}
                <span className="italic text-bronze-600">{l("preguntar un comprador.", "gets asked by buyers.")}</span>
              </>
            }
            intro={l(
              "Si tu pregunta no está aquí, escríbenos y la respondemos con datos concretos.",
              "If your question is not here, write to us and we will answer with specifics.",
            )}
            action={{ href: "/contacto", label: l("Hablar con el equipo", "Talk to the team") }}
          />
          <div>
            <Accordion
              defaultOpen={0}
              items={faqs.map((faq) => ({
                title: l(faq.question, faq.questionEn),
                content: <p>{l(faq.answer, faq.answerEn)}</p>,
              }))}
            />
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Siguiente paso", "Next step")}
        title={
          <>
            {l("Conversemos sobre tu", "Let us talk about your")}{" "}
            <span className="italic text-bronze-300">{l("próxima importación.", "next import.")}</span>
          </>
        }
        text={l(
          "Cuéntanos producto, volumen, destino e Incoterm. Recibirás una respuesta con disponibilidad y precio indicativo en 48 horas hábiles.",
          "Tell us your product, volume, destination and Incoterm. You will receive availability and an indicative price within 48 business hours.",
        )}
        primary={{ href: "/exportacion/cotizacion", label: l("Solicitar cotización", "Request a quote") }}
        secondary={{ href: "/exportacion/catalogo", label: l("Explorar catálogo", "Explore the catalogue") }}
        art="warehouse"
      />
    </>
  );
}
