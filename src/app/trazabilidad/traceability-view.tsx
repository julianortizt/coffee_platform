"use client";

import Link from "next/link";
import { ArrowUpRight, Check, FileText, Lock, QrCode, ScanLine } from "lucide-react";
import { BagPack } from "@/components/bag-pack";
import { LotLookup } from "@/components/origin/lot-lookup";
import { LotQr } from "@/components/origin/lot-qr";
import { Reveal } from "@/components/reveal";
import { CTABand, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { getFarm, lots } from "@/data/origin";
import { getProduct } from "@/data/products";
import { useLocale } from "@/lib/i18n";

export function TraceabilityView() {
  const { l } = useLocale();
  const sample = lots[0];
  const sampleProduct = getProduct(sample.productSlug);
  const sampleFarm = getFarm(sample.farmSlug);

  const publicFacts = [
    l("Origen, finca y productor", "Origin, farm and producer"),
    l("Variedad, proceso y fechas", "Variety, process and dates"),
    l("Altitud, humedad, puntaje y disponibilidad", "Altitude, moisture, score and availability"),
    l("Perfil sensorial y notas de cata", "Sensory profile and tasting notes"),
    l("Documentos técnicos del lote", "Technical lot documents"),
    l("Certificaciones declaradas en el expediente", "Certifications declared in the record"),
  ];

  const statusLabel = (status: (typeof lots)[number]["status"]) => {
    if (status === "Disponible") return l("Disponible", "Available");
    if (status === "Reservado") return l("Reservado", "Reserved");
    return l("Agotado", "Sold out");
  };

  return (
    <div>
      <PageHero
        eyebrow={l("Trazabilidad", "Traceability")}
        title={l("Cada lote tiene un pasaporte", "Every lot has a passport")}
        intro={l(
          "Un código conecta la taza con la finca. Introduce el código del empaque para abrir el expediente digital: origen, proceso, fechas, perfil sensorial y documentos.",
          "One code connects the cup to the farm. Enter the code on the bag to open the digital record: origin, process, dates, sensory profile and documents.",
        )}
        art="contour"
        size="lg"
        breadcrumbs={[{ label: l("Trazabilidad", "Traceability") }]}
      >
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[9px] uppercase tracking-[0.18em] text-ivory-300/55">
          <span className="flex items-center gap-2">
            <QrCode size={13} className="text-bronze-300" aria-hidden="true" />
            {l("100 % lotes documentados", "100% lots documented")}
          </span>
          <span className="flex items-center gap-2">
            <ScanLine size={13} className="text-bronze-300" aria-hidden="true" />
            {l("3 pasos del QR al expediente", "3 steps from QR to record")}
          </span>
          <span className="flex items-center gap-2">
            <Lock size={13} className="text-bronze-300" aria-hidden="true" />
            {l("Documentos públicos y privados", "Public and private documents")}
          </span>
        </div>
      </PageHero>

      <section className="bg-ivory-100 section-y">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <Reveal>
              <div className="card p-6 sm:p-9">
                <p className="eyebrow">{l("Consulta pública", "Public lookup")}</p>
                <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
                  {l("Introduce tu código", "Enter your code")}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-espresso-600/80">
                  {l(
                    "El código aparece en la contraetiqueta del empaque, junto a la fecha de tostión. No distingue mayúsculas ni espacios.",
                    "The code appears on the back label of the bag, next to the roast date. It is not case or space sensitive.",
                  )}
                </p>
                <LotLookup className="mt-8" />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="grain relative flex h-full flex-col overflow-hidden bg-espresso-900 p-6 text-ivory-100 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow-light">{l("En el empaque", "On the bag")}</p>
                    <h3 className="mt-3 font-serif text-2xl leading-snug">
                      {l("¿Dónde encuentro mi código?", "Where do I find my code?")}
                    </h3>
                  </div>
                  <QrCode size={18} className="mt-1 shrink-0 text-bronze-300" aria-hidden="true" />
                </div>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory-300/65">
                  {l(
                    "En la base o en el reverso de la bolsa. Escanea el QR con la cámara o escribe el código tal como aparece: origen, año y consecutivo.",
                    "On the base or back of the bag. Scan the QR with your camera or type the code exactly as it appears: origin, year and sequence.",
                  )}
                </p>

                <div className="mt-7 flex flex-1 items-end gap-6">
                  <div className="w-[44%] max-w-[190px] shrink-0">
                    <BagPack
                      tone="bronze"
                      name="Origin Huila"
                      meta={l("Café de origen", "Single origin")}
                      weight="250 g"
                      size="sm"
                      lot={sample.code}
                    />
                  </div>
                  <div className="min-w-0 flex-1 pb-2">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/40">
                      {l("Escanea en el empaque", "Scan on the bag")}
                    </p>
                    <div className="mt-2 inline-block border border-ivory-100/15 bg-ivory-50 p-2">
                      <LotQr code={sample.code} size={104} />
                    </div>
                    <p className="mt-3 break-all font-mono text-[10px] tracking-[0.08em] text-bronze-200">{sample.code}</p>
                    <p className="mt-1 text-[10px] text-ivory-300/55">
                      {sampleProduct ? sampleProduct.shortName : sample.productSlug}
                      {sampleFarm ? ` · ${sampleFarm.name}` : ""}
                    </p>
                    <Link
                      href={`/trazabilidad/${sample.code}`}
                      className="mt-4 inline-flex items-center gap-1.5 border-b border-bronze-400/50 pb-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-bronze-200 transition-colors hover:text-ivory-100"
                    >
                      {l("Ver ejemplo", "See example")}
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={l("Transparencia", "Transparency")}
              title={l("Qué puedes ver y qué protegemos", "What you can see and what we protect")}
              intro={l(
                "El pasaporte público responde a las preguntas del comprador. Los documentos comerciales se comparten solo con autorización.",
                "The public passport answers the buyer's questions. Commercial documents are shared only with authorisation.",
              )}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card h-full p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">{l("Expediente público", "Public record")}</p>
                    <h3 className="mt-3 font-serif text-2xl text-espresso-800">
                      {l("Lo que puedes consultar", "What you can look up")}
                    </h3>
                  </div>
                  <FileText size={18} className="mt-1 shrink-0 text-bronze-600" aria-hidden="true" />
                </div>
                <ul className="mt-6 space-y-3">
                  {publicFacts.map((fact) => (
                    <li key={fact} className="flex items-start gap-3 text-sm leading-relaxed text-espresso-700">
                      <Check size={14} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                      {fact}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-espresso-900/10 pt-5 text-[11px] leading-relaxed text-espresso-500/65">
                  {l(
                    "El expediente público se actualiza con cada etapa registrada del lote.",
                    "The public record is updated with every recorded stage of the lot.",
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-dark grain relative h-full overflow-hidden p-6 text-ivory-100 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow-light">{l("Acceso restringido", "Restricted access")}</p>
                    <h3 className="mt-3 font-serif text-2xl">
                      {l("Lo que protegemos", "What we protect")}
                    </h3>
                  </div>
                  <Lock size={18} className="mt-1 shrink-0 text-bronze-300" aria-hidden="true" />
                </div>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ivory-300/70">
                  <li className="flex items-start gap-3">
                    <Lock size={13} className="mt-0.5 shrink-0 text-bronze-300/60" aria-hidden="true" />
                    {l("Certificado de origen y documentos aduaneros.", "Certificate of origin and customs documents.")}
                  </li>
                  <li className="flex items-start gap-3">
                    <Lock size={13} className="mt-0.5 shrink-0 text-bronze-300/60" aria-hidden="true" />
                    {l("Lista de empaque y documentos comerciales.", "Packing list and commercial documents.")}
                  </li>
                  <li className="flex items-start gap-3">
                    <Lock size={13} className="mt-0.5 shrink-0 text-bronze-300/60" aria-hidden="true" />
                    {l("Información sujeta a acuerdo con el comprador.", "Information subject to agreement with the buyer.")}
                  </li>
                </ul>
                <p className="mt-6 border-t border-ivory-100/10 pt-5 text-[11px] leading-relaxed text-ivory-300/55">
                  {l(
                    "No mostramos accesos simulados. Cada solicitud se revisa con el equipo de calidad y se responde al correo indicado.",
                    "We do not simulate access. Every request is reviewed by the quality team and answered by email.",
                  )}
                </p>
                <TextLink href={`/trazabilidad/${sample.code}`} tone="light" className="mt-6">
                  {l("Solicitar en un pasaporte", "Request from a passport")}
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
              eyebrow={l("Lotes recientes", "Recent lots")}
              title={l("Expedientes abiertos", "Open records")}
              intro={l(
                "Una muestra de los lotes publicados en la plataforma. Cada fila abre su pasaporte digital.",
                "A sample of the lots published on the platform. Every row opens its digital passport.",
              )}
              action={{ href: "/origen", label: l("Conocer los orígenes", "Meet the origins") }}
            />
          </Reveal>

          <div className="mt-9 border-t border-espresso-900/10">
            <div className="hidden border-b border-espresso-900/10 py-3 md:grid md:grid-cols-[1.15fr_1.5fr_1.1fr_0.7fr_auto] md:gap-4">
              {[
                l("Código", "Code"),
                l("Café", "Coffee"),
                l("Finca", "Farm"),
                l("Estado", "Status"),
                "",
              ].map((heading) => (
                <span
                  key={heading || "action"}
                  className="text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/50"
                >
                  {heading}
                </span>
              ))}
            </div>

            <div className="divide-y divide-espresso-900/10">
              {lots.map((lot) => {
                const product = getProduct(lot.productSlug);
                const farm = getFarm(lot.farmSlug);
                return (
                  <Link
                    key={lot.code}
                    href={`/trazabilidad/${lot.code}`}
                    className="group grid gap-2 py-5 transition-colors hover:bg-bronze-500/[0.04] md:grid-cols-[1.15fr_1.5fr_1.1fr_0.7fr_auto] md:items-center md:gap-4 md:px-1"
                  >
                    <span className="font-mono text-[11px] tracking-[0.08em] text-espresso-700">{lot.code}</span>
                    <span>
                      <span className="block font-serif text-lg leading-tight text-espresso-800 transition-colors group-hover:text-bronze-700">
                        {product ? product.name : lot.productSlug}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-espresso-500/60">{lot.region}</span>
                    </span>
                    <span className="text-xs text-espresso-600/75">{farm ? farm.name : lot.farmSlug}</span>
                    <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-espresso-600/70">
                      <span
                        className={
                          lot.status === "Disponible"
                            ? "h-1.5 w-1.5 rounded-full bg-forest-700"
                            : lot.status === "Reservado"
                              ? "h-1.5 w-1.5 rounded-full bg-bronze-500"
                              : "h-1.5 w-1.5 rounded-full bg-espresso-500"
                        }
                        aria-hidden="true"
                      />
                      {statusLabel(lot.status)}
                    </span>
                    <span className="flex items-center justify-between gap-3 md:justify-end">
                      <span className="hidden text-[9px] uppercase tracking-[0.16em] text-bronze-600/70 md:inline">
                        {l("Abrir", "Open")}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-bronze-600/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze-700"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Del origen al mundo", "From origin to the world")}
        title={l("La trazabilidad no termina en la taza", "Traceability does not end in the cup")}
        text={l(
          "Conoce las regiones que hacen posible cada lote o solicita el expediente completo para tu operación de exportación.",
          "Meet the regions behind every lot or request the full record for your export operation.",
        )}
        primary={{ href: "/origen", label: l("Explorar orígenes", "Explore origins") }}
        secondary={{ href: "/exportacion", label: l("Portal de exportación", "Export portal") }}
        art="contour"
      />
    </div>
  );
}
