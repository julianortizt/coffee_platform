"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Printer } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { LotDocuments } from "@/components/origin/lot-documents";
import { LotQr } from "@/components/origin/lot-qr";
import { SensoryRadar } from "@/components/sensory-radar";
import {
  Breadcrumbs,
  Button,
  CTABand,
  Eyebrow,
  SectionHeading,
  Tag,
  TextLink,
} from "@/components/ui";
import { getFarm, getRegion } from "@/data/origin";
import { getProduct } from "@/data/products";
import type { Lot } from "@/data/types";
import { useLocale } from "@/lib/i18n";
import { cn, formatDate } from "@/lib/utils";

export function PassportView({ lot }: { lot: Lot }) {
  const { l, locale } = useLocale();
  const dateLocale = locale === "en" ? "en-GB" : "es-CO";
  const product = getProduct(lot.productSlug);
  const farm = getFarm(lot.farmSlug);
  const region = farm ? getRegion(farm.regionSlug) : undefined;

  const productName = product ? product.name : lot.productSlug;
  const farmName = farm ? farm.name : lot.farmSlug;
  const regionName = region ? region.name : lot.region;
  const productLink = product ? `/cafes/${product.slug}` : "/cafes";
  const farmLink = farm ? `/productores/${farm.slug}` : "/origen#productores";
  const regionLink = region ? `/origen/${region.slug}` : "/origen";

  const statusLabel =
    lot.status === "Disponible"
      ? l("Disponible", "Available")
      : lot.status === "Reservado"
        ? l("Reservado", "Reserved")
        : l("Agotado", "Sold out");

  const statusDot =
    lot.status === "Disponible"
      ? "bg-forest-600"
      : lot.status === "Reservado"
        ? "bg-bronze-300"
        : "bg-espresso-500";

  const facts = [
    { label: l("Variedad", "Variety"), value: lot.variety, wide: false },
    { label: l("Proceso", "Process"), value: lot.process, wide: false },
    { label: l("Altitud", "Altitude"), value: farm ? farm.altitude : "—", wide: false },
    { label: l("Cosecha", "Harvest"), value: formatDate(lot.harvestDate, dateLocale), wide: false },
    { label: l("Procesamiento", "Processing"), value: formatDate(lot.processDate, dateLocale), wide: false },
    { label: l("Tostión", "Roast",), value: formatDate(lot.roastDate, dateLocale), wide: false },
    { label: l("Humedad", "Moisture"), value: lot.moisture, wide: false },
    { label: l("Puntaje", "Score"), value: `${lot.score} pts`, wide: false },
    {
      label: l("Certificaciones", "Certifications"),
      value: lot.certifications.join(" · "),
      wide: true,
    },
    {
      label: l("Disponibilidad", "Availability"),
      value: `${lot.availableKg} / ${lot.quantityKg} kg`,
      wide: false,
    },
  ];

  const sensoryValues = product
    ? [
        product.sensory.aroma,
        product.sensory.acidez,
        product.sensory.cuerpo,
        product.sensory.dulzor,
        product.sensory.balance,
        product.sensory.retrogusto,
      ]
    : [];
  const sensoryLabels =
    locale === "en"
      ? ["Aroma", "Acidity", "Body", "Sweetness", "Balance", "Aftertaste"]
      : ["Aroma", "Acidez", "Cuerpo", "Dulzor", "Balance", "Retrogusto"];
  const tastingNotes = locale === "en" && product ? product.notesEn : lot.notes;
  const availabilityPct = lot.quantityKg > 0 ? Math.min(100, (lot.availableKg / lot.quantityKg) * 100) : 0;

  return (
    <div>
      <section className="grain relative isolate overflow-hidden bg-espresso-950 text-ivory-100 print:bg-white print:text-espresso-900">
        <Artwork variant="contour" className="absolute inset-0 opacity-[0.12] print:hidden" />
        <div className="absolute inset-0 bg-gradient-to-br from-espresso-950 via-espresso-950/90 to-espresso-900/55 print:hidden" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05] print:hidden"
          style={{
            backgroundImage:
              "linear-gradient(#E9DFC9 1px, transparent 1px), linear-gradient(90deg, #E9DFC9 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="container-x relative z-10 py-10 sm:py-14 print:py-6">
          <Breadcrumbs
            items={[{ label: l("Trazabilidad", "Traceability"), href: "/trazabilidad" }, { label: lot.code }]}
            tone="light"
          />

          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
            <div>
              <Eyebrow tone="light">{l("Pasaporte de lote", "Lot passport")}</Eyebrow>
              <h1 className="display mt-4 text-4xl transition-colors sm:text-6xl print:text-espresso-900">
                {l("Pasaporte", "Lot")}{" "}
                <span className="italic text-bronze-200 print:text-espresso-700">{l("de lote", "passport")}</span>
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <p className="break-all font-mono text-base tracking-[0.1em] text-bronze-200 sm:text-xl print:text-espresso-800">
                  {lot.code}
                </p>
                <span className="inline-flex items-center gap-2 border border-ivory-100/20 px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-ivory-200 print:border-espresso-900/20 print:text-espresso-700">
                  <span className={cn("h-1.5 w-1.5 rounded-full", statusDot)} aria-hidden="true" />
                  {statusLabel}
                </span>
              </div>

              <div className="mt-7 border-t border-ivory-100/15 pt-6 print:border-espresso-900/15">
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40 print:text-espresso-500/60">
                      {l("Café", "Coffee")}
                    </p>
                    <Link
                      href={productLink}
                      className="mt-1.5 block font-serif text-xl leading-tight text-ivory-100 transition-colors hover:text-bronze-200 print:text-espresso-800"
                    >
                      {productName}
                    </Link>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40 print:text-espresso-500/60">
                      {l("Finca", "Farm")}
                    </p>
                    <Link
                      href={farmLink}
                      className="mt-1.5 block font-serif text-xl leading-tight text-ivory-100 transition-colors hover:text-bronze-200 print:text-espresso-800"
                    >
                      {farmName}
                    </Link>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40 print:text-espresso-500/60">
                      {l("Región", "Region")}
                    </p>
                    <Link
                      href={regionLink}
                      className="mt-1.5 block font-serif text-xl leading-tight text-ivory-100 transition-colors hover:text-bronze-200 print:text-espresso-800"
                    >
                      {regionName}
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {lot.certifications.map((certification) => (
                  <Tag key={certification} tone="light">
                    {certification}
                  </Tag>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 print:hidden">
                <Button href={productLink} variant="primary" icon={<ArrowUpRight size={14} />}>
                  {l("Comprar este café", "Buy this coffee")}
                </Button>
                <Button href="/exportacion/cotizacion" variant="outline-light">
                  {l("Solicitar cotización", "Request a quote")}
                </Button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-2 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory-300/60 transition-colors hover:text-bronze-200"
                >
                  <Printer size={14} aria-hidden="true" />
                  {l("Imprimir", "Print")}
                </button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[280px] lg:ml-auto lg:mr-0">
              <div className="relative border border-ivory-100/20 bg-ivory-50 p-4 text-espresso-900 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
                <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-bronze-600/60" aria-hidden="true" />
                <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-bronze-600/60" aria-hidden="true" />
                <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-bronze-600/60" aria-hidden="true" />
                <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-bronze-600/60" aria-hidden="true" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[7px] font-semibold uppercase tracking-[0.24em] text-espresso-600">444 CAFÉ</span>
                  <span className="text-[7px] uppercase tracking-[0.16em] text-bronze-600">
                    {l("Pasaporte digital", "Digital passport")}
                  </span>
                </div>
                <LotQr
                  code={lot.code}
                  size={200}
                  className="mx-auto mt-4 w-full"
                  label={l(`Código QR del lote ${lot.code}`, `Lot ${lot.code} QR code`)}
                />
                <p className="mt-3 break-all text-center font-mono text-[9px] tracking-[0.1em] text-espresso-700">
                  {lot.code}
                </p>
                <p className="mt-1 text-center text-[7px] uppercase tracking-[0.2em] text-espresso-500/60">
                  {l("Escanea en el empaque", "Scan on the bag")}
                </p>
              </div>
              <div
                className="absolute -bottom-5 -left-4 rotate-[-8deg] border-2 border-bronze-400/50 bg-espresso-950/70 px-3 py-1.5 text-center print:hidden"
                aria-hidden="true"
              >
                <p className="text-[7px] uppercase tracking-[0.2em] text-bronze-200">444 CAFÉ</p>
                <p className="font-serif text-sm text-bronze-200">{l("Lote identificado", "Lot identified")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100">
        <div className="container-x py-14 sm:py-16">
          <div className="flex flex-col gap-4 border-b border-espresso-900/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>{l("Ficha del lote", "Lot record")}</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl text-espresso-800 sm:text-4xl">
                {l("Datos verificables", "Verifiable data")}
              </h2>
            </div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/50">
              {l("Expediente público", "Public record")} · {lot.code}
            </p>
          </div>

          <dl className="grid grid-cols-2 border-l border-espresso-900/10 md:grid-cols-3 lg:grid-cols-5">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className={cn(
                  "border-b border-r border-espresso-900/10 px-4 py-5",
                  fact.wide && "sm:col-span-2",
                )}
              >
                <dt className="text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/50">
                  {fact.label}
                </dt>
                <dd
                  className={cn(
                    "mt-2 text-espresso-700",
                    fact.label === l("Certificaciones", "Certifications")
                      ? "text-[11px] leading-relaxed"
                      : "text-xs leading-relaxed",
                  )}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-espresso-900/10 bg-ivory-50">
        <div className="container-x py-14 sm:py-16">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Eyebrow>{l("Recorrido del lote", "Lot journey")}</Eyebrow>
              <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
                {l("La historia, fechada", "The story, dated")}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-espresso-600/80">
                {l(
                  "Cada evento del expediente corresponde a un registro de la finca o del equipo de calidad. El orden es el del café, no el del calendario.",
                  "Every event in the record corresponds to a farm or quality-team entry. The order is the coffee's, not the calendar's.",
                )}
              </p>

              <ol className="mt-9">
                {lot.events.map((event, index) => (
                  <li key={`${event.date}-${event.title}`} className="flex gap-5">
                    <div className="relative flex w-3 shrink-0 flex-col items-center">
                      <span
                        className="mt-1.5 h-2.5 w-2.5 rounded-full border border-bronze-600 bg-bronze-500/80 ring-4 ring-ivory-50"
                        aria-hidden="true"
                      />
                      {index < lot.events.length - 1 ? (
                        <span className="mt-1.5 w-px flex-1 bg-bronze-500/25" aria-hidden="true" />
                      ) : null}
                    </div>
                    <div className={cn("min-w-0", index < lot.events.length - 1 ? "pb-9" : "pb-0")}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-espresso-500/60">
                          {formatDate(event.date, dateLocale)}
                        </span>
                        <span className="h-px w-5 bg-bronze-500/30" aria-hidden="true" />
                        <span className="text-[8px] uppercase tracking-[0.16em] text-bronze-600/70">
                          {l("Evento", "Event")} {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl leading-tight text-espresso-800">{event.title}</h3>
                      <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-espresso-600/75">{event.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-6">
              {product ? (
                <div className="card p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">{l("Perfil sensorial", "Sensory profile")}</p>
                      <h3 className="mt-3 font-serif text-2xl text-espresso-800">{l("La taza", "The cup")}</h3>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-3xl text-bronze-600">{lot.score}</p>
                      <p className="text-[8px] uppercase tracking-[0.18em] text-espresso-500/50">pts SCA</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <SensoryRadar values={sensoryValues} labels={sensoryLabels} tone="light" size={300} showValues />
                  </div>
                  <div className="mt-5 border-t border-espresso-900/10 pt-5">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/50">
                      {l("Notas de cata", "Tasting notes")}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="border border-bronze-500/30 bg-bronze-500/[0.06] px-2.5 py-1 text-[11px] text-bronze-700"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="card p-6 sm:p-7">
                <p className="eyebrow">{l("Certificaciones del lote", "Lot certifications")}</p>
                <ul className="mt-4 space-y-3">
                  {lot.certifications.map((certification) => (
                    <li key={certification} className="flex items-start gap-3 text-sm text-espresso-700">
                      <Check size={14} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                      {certification}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[10px] leading-relaxed text-espresso-500/55">
                  {l(
                    "Solo declaramos certificaciones verificables. Las que están en evaluación no se presentan como vigentes.",
                    "We only declare verifiable certifications. Those under evaluation are not presented as active.",
                  )}
                </p>

                <div className="mt-6 border-t border-espresso-900/10 pt-5">
                  <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.14em] text-espresso-600/70">
                    <span>{l("Disponibilidad", "Availability")}</span>
                    <span className="font-mono text-[10px] tracking-[0.06em]">
                      {lot.availableKg} / {lot.quantityKg} kg
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full bg-espresso-900/10">
                    <div className="h-full bg-bronze-500" style={{ width: `${availabilityPct}%` }} />
                  </div>
                  <p className="mt-2 text-[10px] text-espresso-500/60">
                    {l(
                      `${statusLabel} · ${lot.availableKg} kg disponibles del lote`,
                      `${statusLabel} · ${lot.availableKg} kg available from the lot`,
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="documentos" className="bg-ivory-100">
        <div className="container-x py-14 sm:py-16">
          <SectionHeading
            eyebrow={l("Expediente", "Record")}
            title={l("Documentos del lote", "Lot documents")}
            intro={l(
              "El comprador accede a los documentos técnicos. Los documentos comerciales requieren autorización del lote.",
              "Buyers can access the technical documents. Commercial documents require authorisation for the lot.",
            )}
          />
          <div className="mt-9">
            <LotDocuments lot={lot} />
          </div>
        </div>
      </section>

      {farm ? (
        <section className="bg-forest-900 text-ivory-100">
          <div className="grid lg:grid-cols-[0.55fr_1fr]">
            <div className="relative min-h-[260px] overflow-hidden lg:min-h-[400px]">
              <Artwork variant={farm.art} className="absolute inset-0 opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent" />
              <span className="tag-light absolute left-5 top-5">{regionName}</span>
              <p className="absolute inset-x-5 bottom-5 text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">
                {l("Ilustración editorial", "Editorial illustration")}
              </p>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <Eyebrow tone="light">{l("Origen", "Origin")}</Eyebrow>
              <h2 className="display mt-4 text-3xl text-ivory-100 sm:text-4xl">{farm.name}</h2>
              <p className="mt-2 font-serif text-xl italic text-bronze-200">{farm.producer}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-300/65">{l(farm.story, farm.storyEn)}</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button href={farmLink} variant="outline-light">
                  {l("Conocer la finca", "Meet the farm")}
                </Button>
                <TextLink href={regionLink} tone="light">
                  {l("Ver la región", "See the region")}
                </TextLink>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <div className="print:hidden">
        <CTABand
          eyebrow={l("Del lote a la taza", "From lot to cup")}
          title={l("Lleva este lote a tu casa o a tu mercado", "Bring this lot home or to your market")}
          text={l(
            "Compra el café tostado de este lote o solicita una cotización de exportación con su expediente completo.",
            "Buy the roasted coffee from this lot or request an export quote with its full record.",
          )}
          primary={{ href: productLink, label: l("Comprar este café", "Buy this coffee") }}
          secondary={{
            href: "/exportacion/cotizacion",
            label: l("Solicitar cotización de exportación", "Request an export quote"),
          }}
          art="contour"
        />
      </div>
    </div>
  );
}
