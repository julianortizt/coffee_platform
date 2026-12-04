"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Flag,
  Handshake,
  PackageCheck,
  Ship,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { exportOrders, exportProcessSteps } from "@/data/export";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import { formatNumber, formatUSD } from "@/components/trade/shared";
import { SectionHeading, Tag } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

const phases = [
  {
    start: 0,
    end: 3,
    label: "Comercial",
    labelEn: "Commercial",
    note: "Del primer contacto a la orden confirmada.",
    noteEn: "From first contact to a confirmed order.",
    icon: Handshake,
  },
  {
    start: 3,
    end: 7,
    label: "Preparación",
    labelEn: "Preparation",
    note: "Lote, calidad, empaque y documentación.",
    noteEn: "Lot, quality, packaging and documents.",
    icon: ClipboardCheck,
  },
  {
    start: 7,
    end: 11,
    label: "Logística",
    labelEn: "Logistics",
    note: "Reserva, aduana y salida del país.",
    noteEn: "Booking, customs and departure.",
    icon: Ship,
  },
  {
    start: 11,
    end: 14,
    label: "Cierre",
    labelEn: "Closing",
    note: "Seguimiento, recepción y recompra.",
    noteEn: "Tracking, reception and repeat order.",
    icon: Flag,
  },
] as const;

export function ExportJourney() {
  const { l } = useLocale();

  return (
    <section className="section-y bg-ivory-100">
      <div className="container-x">
        <SectionHeading
          eyebrow={l("El proceso", "The process")}
          title={
            <>
              {l("Catorce etapas, una sola", "Fourteen stages, one")}{" "}
              <span className="italic text-bronze-600">{l("conversación.", "conversation.")}</span>
            </>
          }
          intro={l(
            "Cada embarque recorre el mismo camino documentado. Tú ves el avance; nosotros respondemos por cada hito.",
            "Every shipment follows the same documented path. You see the progress; we are accountable for each milestone.",
          )}
          action={{ href: "/exportacion/cotizacion", label: l("Iniciar una operación", "Start a shipment") }}
        />

        <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {phases.map((phase, phaseIndex) => {
            const Icon = phase.icon;
            const steps = exportProcessSteps.slice(phase.start, phase.end);
            return (
              <Reveal key={phase.label} delay={phaseIndex * 80}>
                <div className="relative border-t border-espresso-900/15 pt-5">
                  <span className="absolute -top-px left-0 h-px w-12 bg-bronze-500" aria-hidden="true" />
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow">{l("Fase", "Phase")} {String(phaseIndex + 1).padStart(2, "0")}</p>
                    <Icon size={17} aria-hidden="true" className="text-bronze-600" />
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-none text-espresso-800">
                    {l(phase.label, phase.labelEn)}
                  </h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-espresso-500/70">
                    {l(phase.note, phase.noteEn)}
                  </p>
                  <ol className="mt-5 space-y-3.5">
                    {steps.map((step, stepIndex) => (
                      <li key={step} className="flex gap-3">
                        <span className="mt-px shrink-0 font-serif text-sm text-bronze-600">
                          {String(phase.start + stepIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[13px] leading-snug text-espresso-600">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-espresso-500/55">
          <PackageCheck size={14} aria-hidden="true" className="text-bronze-600" />
          {l(
            "Plazos y secuencia se ajustan al Incoterm, el destino y la disponibilidad del lote.",
            "Timelines and sequence adapt to the Incoterm, destination and lot availability.",
          )}
        </p>
      </div>
    </section>
  );
}

function stageState(stage: number, l: (es: string, en: string) => string) {
  if (stage >= 14) return l("Entregado", "Delivered");
  if (stage >= 12) return l("En destino", "At destination");
  if (stage >= 9) return l("En tránsito", "In transit");
  if (stage >= 6) return l("Documentación", "Documentation");
  if (stage >= 3) return l("Preparación", "Preparation");
  return l("Confirmado", "Confirmed");
}

export function ShipmentTracker() {
  const { l } = useLocale();
  const [openId, setOpenId] = useState<string | null>(exportOrders[0]?.id ?? null);

  return (
    <section className="grain relative isolate overflow-hidden bg-espresso-950 text-ivory-100">
      <Artwork variant="contour" className="absolute inset-0 opacity-[0.14]" />
      <div className="absolute inset-0 bg-gradient-to-br from-espresso-950 via-espresso-950/85 to-espresso-900/60" />
      <div className="container-x relative z-10 section-y">
        <SectionHeading
          eyebrow={l("Seguimiento", "Tracking")}
          title={
            <>
              {l("Cada saco, en su", "Every bag, at its")}{" "}
              <span className="italic text-bronze-300">{l("etapa exacta.", "exact stage.")}</span>
            </>
          }
          intro={l(
            "Una vista de la operación: etapas, documentos y fecha estimada de llegada. Este panel es una demostración con embarques ilustrativos.",
            "An operations view: stages, documents and estimated arrival. This panel is a demonstration with illustrative shipments.",
          )}
          tone="light"
        />

        <div className="mt-10 grid items-start gap-4 md:grid-cols-2">
          {exportOrders.map((order, index) => {
            const isOpen = openId === order.id;
            const stage = Math.min(14, Math.max(1, order.stage));
            const currentStep = exportProcessSteps[stage - 1];
            const nextStep = stage < 14 ? exportProcessSteps[stage] : null;
            const docsReady = order.documents.filter((doc) => doc.status === "Listo").length;

            return (
              <Reveal key={order.id} delay={index * 70}>
                <article
                  className={cn(
                    "h-full border transition-colors duration-300",
                    isOpen
                      ? "border-bronze-500/55 bg-espresso-900/80"
                      : "border-ivory-100/12 bg-espresso-900/35 hover:border-ivory-100/25",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : order.id)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="flex items-center gap-2 font-serif text-[11px] tracking-[0.18em] text-bronze-300/80">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-bronze-400" aria-hidden="true" />
                          {order.id}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl leading-tight text-ivory-100">{order.buyer}</h3>
                        <p className="mt-1 text-[11px] text-ivory-300/55">
                          {order.country} · {order.product}
                        </p>
                      </div>
                      <Tag tone="light" className="shrink-0">{stageState(stage, l)}</Tag>
                    </div>

                    <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-ivory-100/10 py-4 sm:grid-cols-4">
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">{l("Volumen", "Volume")}</dt>
                        <dd className="mt-1 text-[12px] text-ivory-200">{formatNumber(order.kg)} kg</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">Incoterm</dt>
                        <dd className="mt-1 text-[12px] text-ivory-200">{order.incoterm}</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">{l("Ruta", "Route")}</dt>
                        <dd className="mt-1 text-[12px] leading-snug text-ivory-200">{order.port}</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">ETA</dt>
                        <dd className="mt-1 text-[12px] text-ivory-200">{formatDate(order.eta)}</dd>
                      </div>
                    </dl>

                    <div
                      className="mt-4 flex gap-1"
                      role="img"
                      aria-label={`${l("Progreso", "Progress")}: ${l("etapa", "stage")} ${stage} / 14`}
                    >
                      {Array.from({ length: 14 }).map((_, segment) => (
                        <span
                          key={segment}
                          title={`${String(segment + 1).padStart(2, "0")} · ${exportProcessSteps[segment]}`}
                          className={cn(
                            "h-1 flex-1",
                            segment < stage ? "bg-bronze-500" : "bg-ivory-100/12",
                          )}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[9px] uppercase tracking-[0.14em] text-ivory-300/55">
                        {l("Etapa", "Stage")} {stage} / 14 · {currentStep}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-bronze-300">
                        {isOpen ? l("Ocultar detalle", "Hide detail") : l("Ver detalle", "View detail")}
                        <ChevronDown
                          size={12}
                          aria-hidden="true"
                          className={cn("transition-transform duration-300", isOpen && "rotate-180")}
                        />
                      </span>
                    </div>
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-500",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-ivory-100/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory-300/55">
                            {l("Documentos", "Documents")} · {docsReady}/{order.documents.length}
                          </p>
                          <p className="text-[10px] text-ivory-300/45">{formatUSD(order.valueUSD)}</p>
                        </div>
                        <ul className="mt-3 space-y-2.5">
                          {order.documents.map((doc) => (
                            <li key={doc.name} className="flex items-center justify-between gap-3 text-[12px]">
                              <span className="flex items-center gap-2 text-ivory-200/85">
                                {doc.status === "Listo" ? (
                                  <CheckCircle2 size={13} aria-hidden="true" className="text-bronze-300" />
                                ) : doc.status === "En revisión" ? (
                                  <Clock3 size={13} aria-hidden="true" className="text-ivory-300/60" />
                                ) : (
                                  <span className="h-3 w-3 rounded-full border border-ivory-300/30" aria-hidden="true" />
                                )}
                                {doc.name}
                              </span>
                              <span
                                className={cn(
                                  "shrink-0 text-[9px] uppercase tracking-[0.12em]",
                                  doc.status === "Listo"
                                    ? "text-bronze-300/85"
                                    : doc.status === "En revisión"
                                      ? "text-ivory-300/55"
                                      : "text-ivory-300/35",
                                )}
                              >
                                {doc.status}
                              </span>
                            </li>
                          ))}
                        </ul>
                        {nextStep ? (
                          <p className="mt-4 border-t border-ivory-100/10 pt-3 text-[10px] leading-relaxed text-ivory-300/45">
                            <span className="uppercase tracking-[0.14em] text-bronze-300/75">{l("Siguiente", "Next")}:</span>{" "}
                            {nextStep}
                          </p>
                        ) : (
                          <p className="mt-4 border-t border-ivory-100/10 pt-3 text-[10px] uppercase tracking-[0.14em] text-bronze-300/75">
                            {l("Operación cerrada", "Shipment closed")}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-ivory-300/45">
          <Ship size={13} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze-300/60" />
          {l(
            "Seguimiento demostrativo. Los identificadores, compradores, valores y fechas son ilustrativos y no corresponden a operaciones reales.",
            "Demonstration tracking. Identifiers, buyers, values and dates are illustrative and do not correspond to real shipments.",
          )}
        </p>
      </div>
    </section>
  );
}
