"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Globe2 } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { incoterms, markets } from "@/data/export";
import { Reveal } from "@/components/reveal";
import { DemoNote } from "@/components/trade/shared";
import { SectionHeading, Tag } from "@/components/ui";
import { cn } from "@/lib/utils";

const regionOrder = ["Todas", "Norteamérica", "Unión Europea", "Asia"];

export function MarketRequirements() {
  const { l } = useLocale();
  const [region, setRegion] = useState("Todas");
  const [country, setCountry] = useState("Alemania");

  const filtered = useMemo(
    () => (region === "Todas" ? markets : markets.filter((market) => market.region === region)),
    [region],
  );
  const selected = markets.find((market) => market.country === country) ?? filtered[0] ?? markets[0];

  const handleRegion = (next: string) => {
    setRegion(next);
    const pool = next === "Todas" ? markets : markets.filter((market) => market.region === next);
    if (pool.length > 0 && !pool.some((market) => market.country === country)) {
      setCountry(pool[0].country);
    }
  };

  return (
    <section className="section-y bg-ivory-50">
      <div className="container-x">
        <SectionHeading
          eyebrow={l("Mercados", "Markets")}
          title={
            <>
              {l("Destinos donde el café colombiano", "Destinations where Colombian coffee")}{" "}
              <span className="italic text-bronze-600">{l("encuentra su lugar.", "finds its place.")}</span>
            </>
          }
          intro={l(
            "Trabajamos con importadores, tostadores y distribuidores en América, Europa y Asia. Cada mercado tiene su propio marco regulatorio: lo revisamos contigo antes de embarcar.",
            "We work with importers, roasters and distributors across the Americas, Europe and Asia. Each market has its own regulatory framework: we review it with you before shipping.",
          )}
          action={{ href: "/exportacion/cotizacion", label: l("Consultar por destino", "Ask about a destination") }}
        />

        <Reveal className="mt-10">
          <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-espresso-900/10 pb-4">
            {regionOrder.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleRegion(item)}
                aria-pressed={region === item}
                className={cn(
                  "shrink-0 border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                  region === item
                    ? "border-espresso-900 bg-espresso-900 text-ivory-100"
                    : "border-espresso-900/15 text-espresso-600 hover:border-bronze-500 hover:text-bronze-700",
                )}
              >
                {item === "Todas" ? l("Todas las regiones", "All regions") : item}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((market, index) => {
              const active = selected.country === market.country;
              return (
                <Reveal key={market.country} delay={index * 40}>
                  <button
                    type="button"
                    onClick={() => setCountry(market.country)}
                    aria-pressed={active}
                    className={cn(
                      "group flex h-full w-full flex-col justify-between border p-5 text-left transition-all duration-300",
                      active
                        ? "border-espresso-900 bg-espresso-900 text-ivory-100"
                        : "border-espresso-900/12 bg-ivory-100 text-espresso-800 hover:border-bronze-500",
                    )}
                  >
                    <span className="flex w-full items-center justify-between">
                      <span
                        className={cn(
                          "font-serif text-xs tracking-[0.2em]",
                          active ? "text-bronze-300" : "text-bronze-600",
                        )}
                      >
                        {market.flag}
                      </span>
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                          active ? "text-bronze-300" : "text-espresso-500/50",
                        )}
                      />
                    </span>
                    <span className="mt-8 block">
                      <span className="block font-serif text-2xl leading-tight">{market.country}</span>
                      <span
                        className={cn(
                          "mt-2 block text-[9px] uppercase tracking-[0.18em]",
                          active ? "text-ivory-300/60" : "text-espresso-500/60",
                        )}
                      >
                        {market.region} · {market.requirements.length} {l("requisitos", "requirements")}
                      </span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <article className="card sticky top-24 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-espresso-900/10 pb-5">
                <div>
                  <p className="eyebrow">{l("Mercado seleccionado", "Selected market")}</p>
                  <h3 className="mt-3 font-serif text-3xl leading-none text-espresso-800">{selected.country}</h3>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-espresso-500/60">
                    {selected.region}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-bronze-500/40 font-serif text-sm tracking-[0.14em] text-bronze-700">
                  {selected.flag}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-espresso-600">{selected.opportunity}</p>

              <div className="mt-6">
                <p className="label">{l("Requisitos indicativos", "Indicative requirements")}</p>
                <ul className="space-y-2.5">
                  {selected.requirements.map((requirement) => (
                    <li key={requirement} className="flex items-start gap-2.5 text-[13px] leading-snug text-espresso-600">
                      <Check size={13} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze-600" />
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="label">{l("Idiomas de etiquetado", "Labelling languages")}</p>
                <div className="flex flex-wrap gap-2">
                  {selected.languages.map((language) => (
                    <Tag key={language}>{language}</Tag>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-espresso-900/10 pt-4">
                <DemoNote>
                  {l(
                    "Requisitos indicativos; se verifican por operación y pueden cambiar según la regulación vigente del destino.",
                    "Indicative requirements; verified per shipment and subject to the destination's current regulation.",
                  )}
                </DemoNote>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-8 flex items-start gap-3 border border-bronze-500/25 bg-bronze-500/[0.06] px-5 py-4">
          <Globe2 size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze-600" />
          <p className="text-[12px] leading-relaxed text-espresso-600">
            {l(
              "La evaluación de requisitos como el Reglamento de la UE sobre deforestación (EUDR) o el registro FDA se realiza caso por caso. 444 CAFÉ no garantiza la admisión aduanera ni certificaciones del destino.",
              "Assessment of requirements such as the EU Deforestation Regulation (EUDR) or FDA registration is handled case by case. 444 CAFÉ does not guarantee customs admission or destination certifications.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

export function IncotermGuide() {
  const { l } = useLocale();

  return (
    <section className="section-y bg-espresso-950 text-ivory-100">
      <div className="container-x">
        <SectionHeading
          eyebrow="Incoterms 2020"
          title={
            <>
              {l("Reglas claras desde el primer", "Clear rules from the first")}{" "}
              <span className="italic text-bronze-300">{l("correo.", "email.")}</span>
            </>
          }
          intro={l(
            "Los diez Incoterms que gestionamos, con el punto exacto en el que se transfiere el riesgo. La regla elegida se confirma siempre con un lugar nombrado en la cotización.",
            "The ten Incoterms we manage, with the exact point where risk transfers. The chosen rule is always confirmed with a named place in the quotation.",
          )}
          tone="light"
          action={{ href: "/exportacion/cotizacion", label: l("Elegir en una cotización", "Choose in a quote") }}
        />

        <div className="mt-10 hidden overflow-hidden border border-ivory-100/12 md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-ivory-100/[0.04]">
                {[
                  l("Código", "Code"),
                  l("Nombre", "Name"),
                  l("Transferencia de riesgo", "Risk transfer"),
                  l("Transporte", "Transport"),
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-5 py-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory-300/55"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {incoterms.map((term) => (
                <tr key={term.code} className="border-t border-ivory-100/10 transition-colors hover:bg-ivory-100/[0.03]">
                  <td className="w-24 px-5 py-4 align-top">
                    <span className="font-serif text-xl tracking-[0.08em] text-bronze-300">{term.code}</span>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <span className="text-sm text-ivory-100">{term.name}</span>
                    <span className="mt-1 block max-w-md text-[11px] leading-relaxed text-ivory-300/50">
                      {term.description}
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top text-[12px] leading-relaxed text-ivory-300/75">{term.risk}</td>
                  <td className="px-5 py-4 align-top">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-ivory-300/55">{term.transport}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-3 md:hidden">
          {incoterms.map((term) => (
            <article key={term.code} className="border border-ivory-100/12 p-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-2xl tracking-[0.08em] text-bronze-300">{term.code}</span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-ivory-300/45">{term.transport}</span>
              </div>
              <p className="mt-1 text-sm text-ivory-100">{term.name}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-ivory-300/55">{term.description}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.12em] text-bronze-300/85">
                {l("Riesgo", "Risk")}: <span className="text-ivory-300/70">{term.risk}</span>
              </p>
            </article>
          ))}
        </div>

        <DemoNote tone="dark" className="mt-8 max-w-3xl">
          {l(
            "Un Incoterm no es un contrato de compraventa completo: debe acompañarse siempre de un lugar nombrado (por ejemplo, «CIF Buenaventura»). Costos, seguro, despacho y responsabilidades se confirman por operación.",
            "An Incoterm is not a complete sales contract: it must always be paired with a named place (for example, “CIF Buenaventura”). Costs, insurance, clearance and responsibilities are confirmed per shipment.",
          )}
        </DemoNote>
      </div>
    </section>
  );
}
