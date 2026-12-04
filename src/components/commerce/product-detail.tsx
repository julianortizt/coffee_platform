"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import { SensoryRadar } from "@/components/sensory-radar";
import { SectionHeading, Tag } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import type { Farm, Lot, Product, Region } from "@/data/types";
import {
  SENSORY_LABELS,
  formatScore,
  localizeAltitude,
  localizeCertification,
  localizeGrind,
  localizeMethod,
  localizeProcess,
  localizeRoast,
} from "@/components/commerce/product-copy";

export function StorySection({ product }: { product: Product }) {
  const { l, locale } = useLocale();
  const notes = locale === "en" ? product.notesEn : product.notes;
  const description = locale === "en" ? product.descriptionEn : product.description;
  const story = locale === "en" ? product.storyEn : product.story;

  return (
    <section id="descripcion" className="scroll-mt-24 bg-ivory-100">
      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">01 — {l("Descripción", "Description")}</p>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Descripción & historia", "Description & story")}
            </h2>
            <p className="lead mt-6 max-w-xl">{description}</p>
            <blockquote className="mt-8 border-l border-bronze-500 pl-6 font-serif text-xl leading-snug text-espresso-700 sm:text-2xl">
              {story}
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-2">
              {notes.map((note) => (
                <Tag key={note}>{note}</Tag>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative isolate h-full min-h-[340px] overflow-hidden bg-espresso-900 text-ivory-100">
              <Artwork variant={product.art} className="absolute inset-0 opacity-85" label={product.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/55 to-espresso-950/35" />
              <div className="relative flex h-full flex-col justify-between p-7 sm:p-9">
                <p className="eyebrow-light">{l("Ficha de origen", "Origin record")}</p>
                <div>
                  <p className="display text-4xl sm:text-5xl">{product.origin.region}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory-300/70">
                    {product.origin.farm} · {localizeAltitude(product.origin.altitude, locale)}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-ivory-100/15 pt-5">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">
                        {l("Variedad", "Variety")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">{product.origin.variety}</p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">
                        {l("Proceso", "Process")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">
                        {localizeProcess(product.origin.process, locale)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">
                        {l("Cosecha", "Harvest")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">{product.origin.harvest}</p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">
                        {l("Tostión", "Roast")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">{localizeRoast(product.roast, locale)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SpecsSection({
  product,
  lot,
  farm,
  region,
}: {
  product: Product;
  lot?: Lot;
  farm?: Farm;
  region?: Region;
}) {
  const { l, locale } = useLocale();
  const notes = locale === "en" ? product.notesEn : product.notes;
  const linkedClass =
    "inline-flex items-center gap-1 border-b border-bronze-400/40 pb-0.5 text-bronze-300 transition-colors hover:text-bronze-200";

  const rows: Array<{ key: string; label: string; value: ReactNode }> = [
    { key: "species", label: l("Especie", "Species"), value: l("Arábica", "Arabica") },
    { key: "variety", label: l("Variedad", "Variety"), value: product.origin.variety },
    { key: "origin", label: l("Origen", "Origin"), value: product.origin.country },
    {
      key: "region",
      label: l("Región", "Region"),
      // Only link when the region exists in the origin fixtures; foreign origins have no profile page yet.
      value: region ? (
        <Link href={`/origen/${region.slug}`} className={linkedClass}>
          {product.origin.region}
          <ArrowUpRight size={10} />
        </Link>
      ) : (
        product.origin.region
      ),
    },
    {
      key: "farm",
      label: l("Finca", "Farm"),
      value: farm ? (
        <Link href={`/productores/${farm.slug}`} className={linkedClass}>
          {product.origin.farm}
          <ArrowUpRight size={10} />
        </Link>
      ) : (
        product.origin.farm
      ),
    },
    { key: "altitude", label: l("Altitud", "Altitude"), value: localizeAltitude(product.origin.altitude, locale) },
    { key: "process", label: l("Proceso", "Process"), value: localizeProcess(product.origin.process, locale) },
    { key: "roast", label: l("Tostión", "Roast"), value: localizeRoast(product.roast, locale) },
    {
      key: "moisture",
      label: l("Humedad", "Moisture"),
      value: lot?.moisture ?? l("No disponible", "Not available"),
    },
    {
      key: "score",
      label: l("Puntaje SCA", "SCA score"),
      value: `${formatScore(product.score, locale)} / 100`,
    },
    { key: "harvest", label: l("Cosecha", "Harvest"), value: product.origin.harvest },
    { key: "notes", label: l("Notas de cata", "Tasting notes"), value: notes.join(" · ") },
    {
      key: "presentation",
      label: l("Presentación", "Format"),
      value: product.weights.map((weight) => weight.label).join(" · "),
    },
    { key: "sku", label: "SKU", value: product.sku },
  ];

  return (
    <section id="tecnica" className="scroll-mt-24 bg-espresso-950 text-ivory-100">
      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow-light">02 — {l("Ficha técnica", "Technical sheet")}</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              {l("Características técnicas", "Technical characteristics")}
            </h2>
            <p className="lead-light mt-5 max-w-md">
              {l(
                "Cada dato proviene del expediente del lote: cultivo, beneficio, análisis físico y catación.",
                "Every data point comes from the lot record: cultivation, processing, physical analysis and cupping.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {product.certifications.map((certification) => (
                <Tag key={certification} tone="light">
                  {localizeCertification(certification, locale)}
                </Tag>
              ))}
            </div>
          </div>

          <dl className="border-t border-ivory-100/15">
            {rows.map((row) => (
              <div
                key={row.key}
                className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] gap-4 border-b border-ivory-100/10 py-3.5 text-sm"
              >
                <dt className="text-[9px] uppercase tracking-[0.18em] text-ivory-300/45">{row.label}</dt>
                <dd className="text-right text-[13px] leading-relaxed text-ivory-100/90 sm:text-left">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function SensorySection({ product }: { product: Product }) {
  const { l, locale } = useLocale();
  const values = SENSORY_LABELS.map((entry) => product.sensory[entry.key]);
  const labels = SENSORY_LABELS.map((entry) => (locale === "en" ? entry.en : entry.es));

  return (
    <section id="sensorial" className="scroll-mt-24 bg-ivory-100">
      <div className="container-x py-14 sm:py-16">
        <SectionHeading
          eyebrow={`03 — ${l("Experiencia sensorial", "Sensory experience")}`}
          title={l("Experiencia sensorial", "Sensory experience")}
          intro={l(
            "Perfil de taza evaluado por el panel interno de 444 con metodología SCA.",
            "Cup profile evaluated by the 444 internal panel using SCA methodology.",
          )}
          align="left"
        />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="border border-espresso-900/10 bg-ivory-50 px-5 py-8 sm:px-10 sm:py-10">
              <SensoryRadar
                values={values}
                labels={labels}
                tone="light"
                size={340}
                showValues
                className="mx-auto"
              />
              <div className="mt-6 flex items-center justify-center gap-3 border-t border-espresso-900/10 pt-5 text-center">
                <span className="font-serif text-4xl text-espresso-800">{formatScore(product.score, locale)}</span>
                <span className="max-w-[110px] text-left text-[9px] uppercase leading-relaxed tracking-[0.16em] text-espresso-500/60">
                  {l("puntaje SCA del lote", "SCA lot score")}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-5">
              {SENSORY_LABELS.map((entry) => {
                const value = product.sensory[entry.key];
                return (
                  <div key={entry.key}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-700">
                        {locale === "en" ? entry.en : entry.es}
                      </p>
                      <p className="font-serif text-lg text-bronze-700">{formatScore(value, locale)}</p>
                    </div>
                    <div className="mt-2 h-px w-full bg-espresso-900/10">
                      <div
                        className="h-px bg-bronze-500 transition-all duration-700"
                        style={{ width: `${value * 10}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              <p className="border-t border-espresso-900/10 pt-5 text-sm leading-relaxed text-espresso-600/80">
                {l(
                  "Intensidad percibida",
                  "Perceived intensity",
                )}
                : <span className="text-espresso-800">{product.intensity}/10</span>.{" "}
                {l(
                  "El perfil se mantiene estable entre lotes con una variación máxima de ±0,4 puntos.",
                  "The profile stays stable between lots with a maximum variation of ±0.4 points.",
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function BrewSection({ product }: { product: Product }) {
  const { l, locale } = useLocale();

  return (
    <section id="preparacion" className="scroll-mt-24 bg-ivory-50">
      <div className="container-x py-14 sm:py-16">
        <SectionHeading
          eyebrow={`04 — ${l("Preparación", "Brewing")}`}
          title={l("Preparación recomendada", "Recommended brewing")}
          intro={l(
            "Puntos de partida probados en nuestra barra. Ajusta la molienda y el tiempo según tu equipo y tu gusto.",
            "Tested starting points from our bar. Adjust grind and time to your equipment and taste.",
          )}
        />

        <div className="mt-10 hidden overflow-hidden border border-espresso-900/10 sm:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-ivory-200/70">
                {[
                  l("Método", "Method"),
                  l("Proporción", "Ratio"),
                  l("Temperatura", "Temperature"),
                  l("Molienda", "Grind"),
                  l("Tiempo", "Time"),
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso-600/70"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {product.brew.map((brew, index) => (
                <tr
                  key={`${brew.method}-${index}`}
                  className="border-t border-espresso-900/10 bg-ivory-50 transition-colors hover:bg-ivory-100"
                >
                  <th scope="row" className="px-5 py-4 font-serif text-lg font-normal text-espresso-800">
                    {localizeMethod(brew.method, locale)}
                  </th>
                  <td className="px-5 py-4 text-sm text-espresso-600">{brew.ratio}</td>
                  <td className="px-5 py-4 text-sm text-espresso-600">{brew.temp}</td>
                  <td className="px-5 py-4 text-sm text-espresso-600">{localizeGrind(brew.grind, locale)}</td>
                  <td className="px-5 py-4 text-sm text-espresso-600">{brew.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-3 sm:hidden">
          {product.brew.map((brew, index) => (
            <article key={`${brew.method}-${index}`} className="border border-espresso-900/10 bg-ivory-100 p-5">
              <div className="flex items-baseline justify-between gap-4 border-b border-espresso-900/10 pb-3">
                <h3 className="font-serif text-2xl text-espresso-800">{localizeMethod(brew.method, locale)}</h3>
                <span className="text-[9px] uppercase tracking-[0.18em] text-bronze-700">{brew.time}</span>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div>
                  <dt className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                    {l("Proporción", "Ratio")}
                  </dt>
                  <dd className="mt-1 text-xs text-espresso-700">{brew.ratio}</dd>
                </div>
                <div>
                  <dt className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                    {l("Temp.", "Temp.")}
                  </dt>
                  <dd className="mt-1 text-xs text-espresso-700">{brew.temp}</dd>
                </div>
                <div>
                  <dt className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                    {l("Molienda", "Grind")}
                  </dt>
                  <dd className="mt-1 text-xs text-espresso-700">{localizeGrind(brew.grind, locale)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-l border-bronze-500 pl-5 text-sm leading-relaxed text-espresso-600/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">
            {l(
              "Compra el café en grano y muele justo antes de preparar: el aroma se conserva mejor. Si prefieres molido, selecciona tu método al añadir al carrito.",
              "Buy whole bean and grind just before brewing to preserve aroma. If you prefer ground coffee, select your method when adding to cart.",
            )}
          </p>
          <span className="shrink-0 text-[9px] uppercase tracking-[0.18em] text-bronze-700">
            {l("Molienda sin costo", "Grinding at no cost")}
          </span>
        </div>
      </div>
    </section>
  );
}
