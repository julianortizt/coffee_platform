"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  LayoutGrid,
  Package,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  Table2,
  X,
} from "lucide-react";
import type { ExportProduct } from "@/data/types";
import { exportProducts } from "@/data/export";
import { useLocale } from "@/lib/i18n";
import { Button, CTABand, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import {
  DemoNote,
  formatNumber,
  formatUSD,
  readRfqDraft,
  writeRfqDraft,
} from "@/components/trade/shared";
import { cn } from "@/lib/utils";

const typeOptions = [
  { value: "todos", label: "Todos los tipos", labelEn: "All types" },
  { value: "verde", label: "Café verde", labelEn: "Green coffee" },
  { value: "tostado", label: "Café tostado", labelEn: "Roasted coffee" },
  { value: "molido", label: "Café molido", labelEn: "Ground coffee" },
  { value: "microlote", label: "Microlotes", labelEn: "Micro-lots" },
  { value: "marca-privada", label: "Marca privada", labelEn: "Private label" },
];

const sortOptions = [
  { value: "relevancia", label: "Relevancia", labelEn: "Relevance" },
  { value: "precio-asc", label: "Precio: menor a mayor", labelEn: "Price: low to high" },
  { value: "precio-desc", label: "Precio: mayor a menor", labelEn: "Price: high to low" },
  { value: "disponibilidad", label: "Mayor disponibilidad", labelEn: "Most available" },
  { value: "nombre", label: "Nombre A–Z", labelEn: "Name A–Z" },
];

const specTerms = [
  {
    term: "Código",
    termEn: "Code",
    text: "Identificador único de la referencia. Se usa en la solicitud, la factura y los documentos de lote.",
    textEn: "Unique reference identifier. Used in the request, invoice and lot documents.",
  },
  {
    term: "MOQ",
    termEn: "MOQ",
    text: "Cantidad mínima de orden expresada en kilogramos. Varía por referencia y empaque.",
    textEn: "Minimum order quantity in kilograms. Varies by reference and packaging.",
  },
  {
    term: "Disponible",
    termEn: "Available",
    text: "Inventario aproximado al momento de la consulta. Se reserva al confirmar la orden.",
    textEn: "Approximate inventory at the time of enquiry. Reserved upon order confirmation.",
  },
  {
    term: "HS code",
    termEn: "HS code",
    text: "Clasificación arancelaria de referencia. La partida final se valida con el agente aduanero del destino.",
    textEn: "Reference tariff classification. The final heading is validated with the destination customs broker.",
  },
  {
    term: "USD/kg",
    termEn: "USD/kg",
    text: "Precio indicativo por kilogramo, sin flete ni seguro. No es una oferta vinculante.",
    textEn: "Indicative price per kilogram, excluding freight and insurance. Not a binding offer.",
  },
  {
    term: "Incoterms",
    termEn: "Incoterms",
    text: "Reglas de comercio disponibles para la referencia. Siempre se acuerdan con un lugar nombrado.",
    textEn: "Trade rules available for the reference. Always agreed with a named place.",
  },
  {
    term: "Certificaciones",
    termEn: "Certifications",
    text: "Soportes y análisis asociados al lote. Su aceptación depende de los requisitos del destino.",
    textEn: "Supports and analyses associated with the lot. Acceptance depends on destination requirements.",
  },
  {
    term: "Presentación",
    termEn: "Presentation",
    text: "Formato de empaque primario y máster. Puede adaptarse a marca privada según volumen.",
    textEn: "Primary and master packaging format. Can be adapted for private label depending on volume.",
  },
];

function productBucket(product: ExportProduct) {
  const type = product.type.toLowerCase();
  if (type.includes("microlote")) return "microlote";
  if (type.includes("marca privada")) return "marca-privada";
  if (type.includes("molido")) return "molido";
  if (type.includes("tostado")) return "tostado";
  return "verde";
}

const certificationOptions = Array.from(
  new Set(exportProducts.flatMap((product) => product.certifications)),
).sort((a, b) => a.localeCompare(b, "es"));

const incotermOptions = Array.from(new Set(exportProducts.flatMap((product) => product.incoterms))).sort();

const targetOptions = Array.from(new Set(exportProducts.flatMap((product) => product.target))).sort((a, b) =>
  a.localeCompare(b, "es"),
);

export function ExportCatalogueView() {
  const { l } = useLocale();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("todos");
  const [incoterm, setIncoterm] = useState("todos");
  const [certification, setCertification] = useState("todas");
  const [target, setTarget] = useState("todos");
  const [sort, setSort] = useState("relevancia");
  const [view, setView] = useState<"table" | "cards">("table");
  const [openCode, setOpenCode] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    const stored = readRfqDraft().filter((code) => exportProducts.some((product) => product.code === code));
    setSelected(stored);
  }, []);

  const toggleSelected = (code: string) => {
    setSelected((previous) => {
      const next = previous.includes(code) ? previous.filter((item) => item !== code) : [...previous, code];
      writeRfqDraft(next);
      return next;
    });
  };

  const clearSelected = () => {
    setSelected([]);
    writeRfqDraft([]);
  };

  const resetFilters = () => {
    setQuery("");
    setType("todos");
    setIncoterm("todos");
    setCertification("todas");
    setTarget("todos");
    setSort("relevancia");
  };

  const filtersActive =
    query.trim().length > 0 || type !== "todos" || incoterm !== "todos" || certification !== "todas" || target !== "todos";

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = exportProducts.filter((product) => {
      const matchesQuery =
        term.length === 0 ||
        [product.code, product.name, product.type, product.presentation, product.packaging]
          .join(" ")
          .toLowerCase()
          .includes(term);
      const matchesType = type === "todos" || productBucket(product) === type;
      const matchesIncoterm = incoterm === "todos" || product.incoterms.includes(incoterm);
      const matchesCertification = certification === "todas" || product.certifications.includes(certification);
      const matchesTarget = target === "todos" || product.target.includes(target);
      return matchesQuery && matchesType && matchesIncoterm && matchesCertification && matchesTarget;
    });

    return [...list].sort((a, b) => {
      if (sort === "precio-asc") return a.indicativeUSD - b.indicativeUSD;
      if (sort === "precio-desc") return b.indicativeUSD - a.indicativeUSD;
      if (sort === "disponibilidad") return b.availableKg - a.availableKg;
      if (sort === "nombre") return a.name.localeCompare(b.name, "es");
      return 0;
    });
  }, [query, type, incoterm, certification, target, sort]);

  return (
    <>
      <PageHero
        eyebrow={l("Catálogo de exportación", "Export catalogue")}
        title={
          <>
            {l("Fichas técnicas para", "Spec sheets for")}{" "}
            <span className="italic text-bronze-300">{l("compradores profesionales.", "professional buyers.")}</span>
          </>
        }
        intro={l(
          "Seis referencias con presentación, MOQ, disponibilidad, partida arancelaria e Incoterms. Compara, selecciona y envía tu solicitud en una sola sesión.",
          "Six references with presentation, MOQ, availability, tariff code and Incoterms. Compare, select and send your request in one session.",
        )}
        art="beans"
        breadcrumbs={[
          { label: l("Exportación", "Export"), href: "/exportacion" },
          { label: l("Catálogo", "Catalogue") },
        ]}
      >
        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory-100/15 pt-5">
          {[
            l("Precios USD/kg indicativos", "Indicative USD/kg prices"),
            l("MOQ por referencia", "MOQ per reference"),
            "Incoterms 2020",
            l("HS code de referencia", "Reference HS code"),
          ].map((item) => (
            <span key={item} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-ivory-300/60">
              <span className="h-1 w-1 rotate-45 bg-bronze-400" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="border-b border-espresso-900/10 bg-ivory-50">
        <div className="container-x py-8 sm:py-10">
          <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="block sm:col-span-2 lg:col-span-1">
              <span className="label">{l("Buscar", "Search")}</span>
              <span className="relative block">
                <Search
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso-500/50"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={l("Código o nombre", "Code or name")}
                  className="field pl-10"
                />
              </span>
            </label>

            <label className="block">
              <span className="label">{l("Tipo", "Type")}</span>
              <select value={type} onChange={(event) => setType(event.target.value)} className="field">
                {typeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {l(option.label, option.labelEn)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="label">Incoterm</span>
              <select value={incoterm} onChange={(event) => setIncoterm(event.target.value)} className="field">
                <option value="todos">{l("Todos", "All")}</option>
                {incotermOptions.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="label">{l("Certificación", "Certification")}</span>
              <select
                value={certification}
                onChange={(event) => setCertification(event.target.value)}
                className="field"
              >
                <option value="todas">{l("Todas", "All")}</option>
                {certificationOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="label">{l("Comprador", "Buyer")}</span>
              <select value={target} onChange={(event) => setTarget(event.target.value)} className="field">
                <option value="todos">{l("Todos", "All")}</option>
                {targetOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-espresso-900/10 pt-4">
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-[11px] text-espresso-600/75">
                <span className="font-semibold text-espresso-800">{filtered.length}</span>{" "}
                {filtered.length === 1 ? l("referencia", "reference") : l("referencias", "references")}
              </p>
              {filtersActive ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-bronze-700 transition-colors hover:text-espresso-800"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  {l("Limpiar filtros", "Clear filters")}
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2">
                <span className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">
                  {l("Ordenar", "Sort")}
                </span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="border-0 border-b border-espresso-900/20 bg-transparent py-1 pr-6 text-[11px] text-espresso-700 outline-none focus:border-bronze-500"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {l(option.label, option.labelEn)}
                    </option>
                  ))}
                </select>
              </label>

              <div className="hidden items-center border border-espresso-900/15 md:flex" role="group" aria-label={l("Vista", "View")}>
                <button
                  type="button"
                  onClick={() => setView("table")}
                  aria-pressed={view === "table"}
                  title={l("Vista de tabla", "Table view")}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-[9px] uppercase tracking-[0.12em] transition-colors",
                    view === "table" ? "bg-espresso-900 text-ivory-100" : "text-espresso-600 hover:bg-ivory-200",
                  )}
                >
                  <Table2 size={13} aria-hidden="true" />
                  {l("Tabla", "Table")}
                </button>
                <button
                  type="button"
                  onClick={() => setView("cards")}
                  aria-pressed={view === "cards"}
                  title={l("Vista de tarjetas", "Card view")}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-[9px] uppercase tracking-[0.12em] transition-colors",
                    view === "cards" ? "bg-espresso-900 text-ivory-100" : "text-espresso-600 hover:bg-ivory-200",
                  )}
                >
                  <LayoutGrid size={13} aria-hidden="true" />
                  {l("Tarjetas", "Cards")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={cn("section-y bg-ivory-100", selected.length > 0 && "pb-40")}>
        <div className="container-x">
          {exportProducts.map((product) => (
            <span
              key={product.code}
              id={product.code.toLowerCase()}
              className="block scroll-mt-28"
              aria-hidden="true"
            />
          ))}

          {filtered.length === 0 ? (
            <div className="border border-espresso-900/12 bg-ivory-50 px-6 py-16 text-center">
              <SearchX size={26} aria-hidden="true" className="mx-auto text-bronze-600" />
              <h2 className="mt-4 font-serif text-2xl text-espresso-800">
                {l("Sin referencias con esos filtros.", "No references match those filters.")}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-espresso-600/75">
                {l(
                  "Prueba con otro tipo de café, un Incoterm distinto o borra la búsqueda para ver las seis referencias.",
                  "Try another coffee type, a different Incoterm, or clear the search to see all six references.",
                )}
              </p>
              <Button onClick={resetFilters} variant="outline" size="sm" className="mt-6" icon={<RotateCcw size={12} />}>
                {l("Limpiar filtros", "Clear filters")}
              </Button>
            </div>
          ) : (
            <>
              <div
                className={cn(
                  "hidden overflow-x-auto border border-espresso-900/12 bg-ivory-50",
                  view === "table" && "md:block",
                )}
              >
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead className="bg-espresso-900 text-ivory-100">
                    <tr>
                      {[
                        l("Código / Referencia", "Code / Reference"),
                        l("Presentación", "Presentation"),
                        "MOQ",
                        l("Disponible", "Available"),
                        "HS",
                        "USD / kg",
                        "Incoterms",
                        "",
                      ].map((heading, index) => (
                        <th
                          key={`${heading}-${index}`}
                          scope="col"
                          className={cn(
                            "px-3 py-3 text-[8px] font-semibold uppercase tracking-[0.14em] text-ivory-300/60 first:pl-4 last:pr-4",
                            (index === 1 || index === 4) && "hidden lg:table-cell",
                          )}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((product) => {
                      const isOpen = openCode === product.code;
                      const isSelected = selected.includes(product.code);
                      return (
                        <Fragment key={product.code}>
                          <tr
                            className={cn(
                              "border-t border-espresso-900/10 align-top transition-colors",
                              isOpen ? "bg-ivory-200/40" : "hover:bg-ivory-100/70",
                            )}
                          >
                            <td className="max-w-[280px] px-3 py-4 pl-4">
                              <button
                                type="button"
                                onClick={() => setOpenCode(isOpen ? null : product.code)}
                                aria-expanded={isOpen}
                                aria-controls={`spec-${product.code}`}
                                className="group block text-left"
                              >
                                <span className="block text-[9px] uppercase tracking-[0.14em] text-bronze-700">
                                  {product.code}
                                </span>
                                <span className="mt-1 block font-serif text-lg leading-tight text-espresso-800 transition-colors group-hover:text-bronze-700">
                                  {product.name}
                                </span>
                                <span className="mt-1 block text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                                  {product.type}
                                </span>
                              </button>
                            </td>
                            <td className="hidden max-w-[190px] px-3 py-4 text-[11px] leading-snug text-espresso-600/80 lg:table-cell">
                              {product.presentation}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-[11px] text-espresso-700">{product.moq}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-[11px] text-espresso-700">
                              {formatNumber(product.availableKg)} kg
                            </td>
                            <td className="hidden whitespace-nowrap px-3 py-4 font-serif text-[12px] text-espresso-600 lg:table-cell">
                              {product.hsCode}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4">
                              <span className="font-serif text-lg text-bronze-700">
                                {formatUSD(product.indicativeUSD, 2)}
                              </span>
                              <span className="block text-[8px] uppercase tracking-[0.1em] text-espresso-500/50">
                                {l("Indicativo", "Indicative")}
                              </span>
                            </td>
                            <td className="px-3 py-4">
                              <span className="flex max-w-[100px] flex-wrap gap-1">
                                {product.incoterms.slice(0, 4).map((code) => (
                                  <span
                                    key={code}
                                    className="border border-espresso-900/15 px-1.5 py-0.5 text-[8px] font-medium tracking-[0.06em] text-espresso-600"
                                  >
                                    {code}
                                  </span>
                                ))}
                              </span>
                            </td>
                            <td className="px-3 py-4 pr-4">
                              <div className="flex flex-col items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => toggleSelected(product.code)}
                                  aria-label={
                                    isSelected
                                      ? l(`Quitar ${product.code} de la solicitud`, `Remove ${product.code} from the request`)
                                      : l(`Añadir ${product.code} a la solicitud`, `Add ${product.code} to the request`)
                                  }
                                  aria-pressed={isSelected}
                                  className={cn(
                                    "flex h-7 w-7 items-center justify-center border transition-colors",
                                    isSelected
                                      ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                                      : "border-espresso-900/20 text-espresso-600 hover:border-bronze-500 hover:text-bronze-700",
                                  )}
                                >
                                  {isSelected ? <Check size={13} aria-hidden="true" /> : <Plus size={13} aria-hidden="true" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setOpenCode(isOpen ? null : product.code)}
                                  aria-label={l("Ver especificaciones", "View specifications")}
                                  aria-expanded={isOpen}
                                  aria-controls={`spec-${product.code}`}
                                  className="flex h-6 w-7 items-center justify-center text-espresso-500/60 transition-colors hover:text-bronze-700"
                                >
                                  <ChevronDown
                                    size={14}
                                    aria-hidden="true"
                                    className={cn("transition-transform duration-300", isOpen && "rotate-180")}
                                  />
                                </button>
                              </div>
                            </td>
                          </tr>

                          {isOpen ? (
                            <tr id={`spec-${product.code}`} className="border-t border-bronze-500/25 bg-ivory-100">
                              <td colSpan={8} className="px-4 py-6">
                                <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                                  <div>
                                    <p className="eyebrow">{l("Especificaciones del lote", "Lot specifications")}</p>
                                    <dl className="mt-3 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
                                      {product.specs.map((spec) => (
                                        <div key={spec.label} className="border-t border-espresso-900/10 py-2.5">
                                          <dt className="text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                                            {spec.label}
                                          </dt>
                                          <dd className="mt-0.5 text-[12px] text-espresso-700">{spec.value}</dd>
                                        </div>
                                      ))}
                                    </dl>
                                  </div>
                                  <div className="border-t border-espresso-900/10 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                                    <p className="eyebrow">{l("Empaque y compradores", "Packaging and buyers")}</p>
                                    <p className="mt-2.5 text-[12px] leading-relaxed text-espresso-600">
                                      {product.packaging}
                                    </p>
                                    <p className="mt-3 text-[11px] leading-relaxed text-espresso-500/70">
                                      {product.target.join(" · ")}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                      {product.certifications.map((item) => (
                                        <span
                                          key={item}
                                          className="border border-bronze-500/25 px-2 py-0.5 text-[8px] uppercase tracking-[0.08em] text-bronze-700"
                                        >
                                          {item}
                                        </span>
                                      ))}
                                    </div>
                                    <Button
                                      onClick={() => toggleSelected(product.code)}
                                      variant={isSelected ? "outline" : "primary"}
                                      size="sm"
                                      className="mt-5"
                                      icon={isSelected ? <Check size={12} /> : <Plus size={12} />}
                                    >
                                      {isSelected
                                        ? l("En tu solicitud", "In your request")
                                        : l("Añadir a solicitud", "Add to request")}
                                    </Button>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ) : null}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className={cn("mt-8 grid gap-4 sm:grid-cols-2", view === "table" ? "md:hidden" : "")}>
                {filtered.map((product) => {
                  const isOpen = openCode === product.code;
                  const isSelected = selected.includes(product.code);
                  return (
                    <article
                      key={product.code}
                      className={cn(
                        "flex flex-col border bg-ivory-50 p-5 transition-colors",
                        isSelected ? "border-bronze-500" : "border-espresso-900/12",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[9px] uppercase tracking-[0.14em] text-bronze-700">{product.code}</p>
                          <h2 className="mt-2 font-serif text-xl leading-tight text-espresso-800">{product.name}</h2>
                          <p className="mt-1 text-[9px] uppercase tracking-[0.1em] text-espresso-500/55">{product.type}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSelected(product.code)}
                          aria-label={
                            isSelected
                              ? l(`Quitar ${product.code} de la solicitud`, `Remove ${product.code} from the request`)
                              : l(`Añadir ${product.code} a la solicitud`, `Add ${product.code} to the request`)
                          }
                          aria-pressed={isSelected}
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center border transition-colors",
                            isSelected
                              ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                              : "border-espresso-900/20 text-espresso-600",
                          )}
                        >
                          {isSelected ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                        </button>
                      </div>

                      <p className="mt-3 text-[11px] leading-relaxed text-espresso-500/70">{product.presentation}</p>

                      <div className="mt-4 grid grid-cols-2 gap-4 border-y border-espresso-900/10 py-4">
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">MOQ</p>
                          <p className="mt-1 text-[12px] text-espresso-700">{product.moq}</p>
                        </div>
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                            {l("Precio indicativo", "Indicative price")}
                          </p>
                          <p className="mt-1 font-serif text-xl text-bronze-700">
                            {formatUSD(product.indicativeUSD, 2)}
                            <span className="ml-1 text-[9px] font-sans text-espresso-500/55">/kg</span>
                          </p>
                        </div>
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                            {l("Disponible", "Available")}
                          </p>
                          <p className="mt-1 text-[12px] text-espresso-700">{formatNumber(product.availableKg)} kg</p>
                        </div>
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">HS</p>
                          <p className="mt-1 text-[12px] text-espresso-700">{product.hsCode}</p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {product.incoterms.map((code) => (
                          <span
                            key={code}
                            className="border border-espresso-900/15 px-1.5 py-0.5 text-[8px] tracking-[0.06em] text-espresso-600"
                          >
                            {code}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setOpenCode(isOpen ? null : product.code)}
                        aria-expanded={isOpen}
                        aria-controls={`card-spec-${product.code}`}
                        className="mt-4 flex items-center justify-between border-t border-espresso-900/10 pt-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:text-bronze-700"
                      >
                        {isOpen ? l("Ocultar ficha", "Hide spec sheet") : l("Ver ficha técnica", "View spec sheet")}
                        <ChevronDown
                          size={13}
                          aria-hidden="true"
                          className={cn("transition-transform duration-300", isOpen && "rotate-180")}
                        />
                      </button>

                      {isOpen ? (
                        <div id={`card-spec-${product.code}`} className="mt-3">
                          <dl className="grid grid-cols-2 gap-x-4">
                            {product.specs.map((spec) => (
                              <div key={spec.label} className="border-t border-espresso-900/10 py-2">
                                <dt className="text-[8px] uppercase tracking-[0.1em] text-espresso-500/55">{spec.label}</dt>
                                <dd className="mt-0.5 text-[11px] text-espresso-700">{spec.value}</dd>
                              </div>
                            ))}
                          </dl>
                          <p className="mt-3 text-[11px] leading-relaxed text-espresso-500/70">{product.packaging}</p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {product.certifications.map((item) => (
                              <span
                                key={item}
                                className="border border-bronze-500/25 px-2 py-0.5 text-[8px] uppercase tracking-[0.08em] text-bronze-700"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <Button
                            onClick={() => toggleSelected(product.code)}
                            variant={isSelected ? "outline" : "primary"}
                            size="sm"
                            className="mt-4 w-full"
                            icon={isSelected ? <Check size={12} /> : <Plus size={12} />}
                          >
                            {isSelected ? l("En tu solicitud", "In your request") : l("Añadir a solicitud", "Add to request")}
                          </Button>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>

              <DemoNote className="mt-8">
                {l(
                  "Precios y disponibilidad indicativos. La reserva de lote, el empaque y el Incoterm se confirman en la cotización formal.",
                  "Indicative prices and availability. Lot reservation, packaging and Incoterm are confirmed in the formal quotation.",
                )}
              </DemoNote>
            </>
          )}
        </div>
      </section>

      <section className="section-y bg-ivory-50">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Cómo leer la ficha", "How to read the sheet")}
            title={
              <>
                {l("Cada campo,", "Every field,")}{" "}
                <span className="italic text-bronze-600">{l("sin ambigüedad.", "without ambiguity.")}</span>
              </>
            }
            intro={l(
              "Un catálogo técnico sirve para comparar y decidir. Esto significa cada columna antes de enviar tu solicitud.",
              "A technical catalogue is meant for comparing and deciding. Here is what each column means before you send your request.",
            )}
          />

          <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {specTerms.map((item, index) => (
              <Reveal key={item.term} delay={index * 35}>
                <div className="border-t border-espresso-900/15 pt-4">
                  <p className="font-serif text-lg text-espresso-800">{l(item.term, item.termEn)}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-espresso-600/80">{l(item.text, item.textEn)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Package size={18} aria-hidden="true" className="text-bronze-600" />
                <Eyebrow>{l("Opciones de empaque", "Packaging options")}</Eyebrow>
              </div>
              <ul className="mt-5 divide-y divide-espresso-900/10">
                {[
                  ["Yute con liner", "Sacos de 60 kg o 70 kg con liner de grado alimenticio. Opción estándar para café verde."],
                  ["Caja con vacío", "Cajas de 24 kg o 30 kg con bolsa de vacío. Para microlotes y cafés de especialidad."],
                  ["Bolsa con válvula", "Bolsas de 250 g o 500 g en caja máster. Para tostado y molido con etiqueta de destino."],
                  ["Marca privada", "Diseño, empaque y etiquetado según especificación del cliente desde 500 kg."],
                ].map(([title, text]) => (
                  <li key={title} className="py-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-800">{title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-espresso-500/75">{text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Check size={18} aria-hidden="true" className="text-bronze-600" />
                <Eyebrow>{l("Parámetros de calidad", "Quality parameters")}</Eyebrow>
              </div>
              <dl className="mt-5 divide-y divide-espresso-900/10">
                {[
                  ["Humedad", "10,2 – 11,5 %"],
                  ["Puntaje SCA", "85 – 90 puntos según referencia"],
                  ["Defectos", "Menos de 5 por 300 g"],
                  ["Taza", "Limpia, sin defectos primarios"],
                  ["Trazabilidad", "Código único por lote y ficha de finca"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[10px] uppercase tracking-[0.12em] text-espresso-500/65">{label}</dt>
                    <dd className="text-right text-[12px] text-espresso-700">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[10px] leading-relaxed text-espresso-500/55">
                {l(
                  "Valores de referencia. Los parámetros finales se confirman con el análisis del lote reservado.",
                  "Reference values. Final parameters are confirmed with the reserved lot's analysis.",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-espresso-900/10 pt-6">
            <DemoNote className="max-w-xl">
              {l(
                "La descarga del catálogo PDF es una demostración. En producción se enviaría un archivo con fichas y precios actualizados.",
                "The PDF catalogue download is a demonstration. In production it would send a file with updated sheets and prices.",
              )}
            </DemoNote>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setNotice((value) => !value)}
              icon={notice ? <X size={12} /> : <Download size={12} />}
            >
              {notice ? l("Cerrar aviso", "Close notice") : l("Descargar catálogo", "Download catalogue")}
            </Button>
          </div>

          {notice ? (
            <div role="status" className="mt-4 flex items-start gap-3 border border-bronze-500/35 bg-bronze-500/[0.08] px-5 py-4">
              <Download size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze-700" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso-800">
                  {l("Catálogo no disponible en la demo", "Catalogue not available in the demo")}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-espresso-600/80">
                  {l(
                    "Para recibir fichas técnicas y precios actualizados, solicita una cotización o escribe a exportaciones@444cafe.com.",
                    "To receive updated spec sheets and prices, request a quote or write to exportaciones@444cafe.com.",
                  )}
                </p>
                <Link
                  href="/exportacion/cotizacion"
                  className="mt-2 inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-bronze-700 hover:text-espresso-800"
                >
                  {l("Ir a la solicitud", "Go to the request")}
                  <ArrowUpRight size={11} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CTABand
        eyebrow={l("Solicitud de cotización", "Request a quotation")}
        title={
          <>
            {l("Tu selección,", "Your selection,")}{" "}
            <span className="italic text-bronze-300">{l("en una sola solicitud.", "in a single request.")}</span>
          </>
        }
        text={l(
          "Añade referencias al comparar y envíanos volumen, destino e Incoterm. Respondemos en 48 horas hábiles.",
          "Add references as you compare and send us volume, destination and Incoterm. We reply within 48 business hours.",
        )}
        primary={{ href: "/exportacion/cotizacion", label: l("Solicitar cotización", "Request a quote") }}
        secondary={{ href: "/distribuidores", label: l("Ver programa de distribuidores", "See the wholesale programme") }}
        art="beans"
      />

      {selected.length > 0 ? <div className="h-20" aria-hidden="true" /> : null}

      {selected.length > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bronze-500/40 bg-espresso-950/95 text-ivory-100 backdrop-blur">
          <div className="container-x flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-bronze-300">
                {selected.length} {selected.length === 1 ? l("referencia", "reference") : l("referencias", "references")}{" "}
                {l("en tu solicitud", "in your request")}
              </p>
              <p className="mt-1 truncate text-[10px] text-ivory-300/55">{selected.join(" · ")}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearSelected}
                className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ivory-300/60 transition-colors hover:text-ivory-100"
              >
                {l("Limpiar", "Clear")}
              </button>
              <Button
                href="/exportacion/cotizacion"
                variant="primary"
                size="sm"
                icon={<ArrowRight size={12} aria-hidden="true" />}
              >
                {l("Solicitar cotización", "Request a quote")}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
