"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Button, CTABand, PageHero, Stat, TextLink } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { products } from "@/data/products";
import { regions } from "@/data/origin";
import { cn } from "@/lib/utils";
import {
  ActiveFilterChips,
  CatalogFilterPanel,
  buildFilterOptions,
  countActiveFilters,
  createDefaultFilters,
  filterCatalog,
  sortCatalog,
  type CatalogFilters,
  type CatalogSort,
  type FilterOptions,
} from "@/components/commerce/catalog-filter";
import type { ProductFamily } from "@/data/types";

const OPTIONS = buildFilterOptions(products);
const ORIGIN_COUNT = regions.length;

function fold(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function readList(raw: string | null) {
  return (raw ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

/**
 * The header links (and any deep link) arrive as /cafes?familia=…&region=…
 * This keeps the catalogue in sync with the address bar so those shortcuts
 * actually open a filtered view instead of reloading the full list.
 */
function CatalogQuerySync({
  options,
  onApply,
  selfUpdateRef,
}: {
  options: FilterOptions;
  onApply: (next: CatalogFilters, query: string) => void;
  selfUpdateRef: { current: boolean };
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (selfUpdateRef.current) {
      selfUpdateRef.current = false;
      return;
    }
    const families = readList(searchParams.get("familia"))
      .map(fold)
      .filter((value): value is ProductFamily =>
        options.families.some((family) => fold(family.value) === value),
      );

    const pick = (param: string, candidates: Array<{ value: string }>) => {
      const requested = readList(searchParams.get(param)).map(fold);
      return candidates
        .filter((candidate) => requested.includes(fold(candidate.value)))
        .map((candidate) => candidate.value);
    };

    onApply(
      {
        ...createDefaultFilters(options),
        families,
        regions: pick("region", options.regions),
        processes: pick("proceso", options.processes),
        roasts: pick("tostion", options.roasts),
        notes: pick("nota", options.notes),
      },
      searchParams.get("q") ?? "",
    );
  }, [searchParams, options, onApply, selfUpdateRef]);

  return null;
}

export function CatalogView() {
  const { l, locale } = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState<CatalogFilters>(() => createDefaultFilters(OPTIONS));
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<CatalogSort>("featured");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selfUpdateRef = useRef(false);
  const isFirstRender = useRef(true);

  const applyQuery = useCallback((next: CatalogFilters, nextQuery: string) => {
    setFilters(next);
    setQuery(nextQuery);
  }, []);

  // Keep the address bar in sync with the active filters so a filtered view
  // can be shared or bookmarked. Self-initiated writes are flagged so the
  // read-side (CatalogQuerySync) does not re-apply and clobber local state.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams();
    if (filters.families.length) params.set("familia", filters.families.join(","));
    if (filters.regions.length) params.set("region", filters.regions.join(","));
    if (filters.processes.length) params.set("proceso", filters.processes.join(","));
    if (filters.roasts.length) params.set("tostion", filters.roasts.join(","));
    if (filters.notes.length) params.set("nota", filters.notes.join(","));
    if (query.trim()) params.set("q", query.trim());

    const target = params.toString() ? `${pathname}?${params.toString()}` : pathname;
    if (typeof window !== "undefined" && target === `${window.location.pathname}${window.location.search}`) {
      return;
    }

    selfUpdateRef.current = true;
    router.replace(target, { scroll: false });
    window.setTimeout(() => {
      selfUpdateRef.current = false;
    }, 0);
  }, [filters, query, pathname, router]);

  const results = useMemo(
    () => sortCatalog(filterCatalog(products, filters, query), sort),
    [filters, query, sort],
  );
  const activeCount = countActiveFilters(filters, OPTIONS);
  const clearAll = () => {
    setFilters(createDefaultFilters(OPTIONS));
    setQuery("");
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sortOptions: Array<{ value: CatalogSort; es: string; en: string }> = [
    { value: "featured", es: "Destacados", en: "Featured" },
    { value: "price-asc", es: "Precio: menor a mayor", en: "Price: low to high" },
    { value: "price-desc", es: "Precio: mayor a menor", en: "Price: high to low" },
    { value: "score", es: "Puntaje SCA", en: "SCA score" },
  ];

  const definitions = [
    {
      n: "01",
      title: l("Origen", "Single origin"),
      text: l(
        "Un solo territorio, una finca y una cosecha. La taza cuenta el lugar donde creció el café.",
        "A single territory, farm and harvest. The cup tells the story of where the coffee grew.",
      ),
    },
    {
      n: "02",
      title: l("Especialidad", "Specialty"),
      text: l(
        "Lotes de 85 puntos o más, seleccionados por perfil, proceso y transparencia.",
        "Lots scoring 85 points or more, selected for profile, process and transparency.",
      ),
    },
    {
      n: "03",
      title: l("Mezcla", "Blend"),
      text: l(
        "Varios orígenes combinados para un perfil estable, pensado para el consumo diario.",
        "Several origins combined for a stable profile, designed for everyday drinking.",
      ),
    },
  ];

  return (
    <div className="bg-ivory-100">
      <Suspense fallback={null}>
        <CatalogQuerySync options={OPTIONS} onApply={applyQuery} selfUpdateRef={selfUpdateRef} />
      </Suspense>
      <PageHero
        eyebrow={l("Catálogo", "Catalogue")}
        title={
          <>
            {l("Nuestros", "Our")}{" "}
            <span className="display-italic text-bronze-300">{l("cafés", "coffees")}</span>
          </>
        }
        intro={l(
          "Ocho cafés colombianos de especialidad, seis orígenes y una misma obsesión: la trazabilidad. Filtra por familia, región, proceso o perfil de taza.",
          "Eight Colombian specialty coffees, six origins and the same obsession: traceability. Filter by family, region, process or cup profile.",
        )}
        breadcrumbs={[{ label: l("Cafés", "Coffees") }]}
        art="cherries"
        size="md"
      >
        <div className="flex flex-wrap gap-8 sm:gap-14">
          <Stat value={String(products.length)} label={l("Cafés", "Coffees")} />
          <Stat value={String(ORIGIN_COUNT)} label={l("Orígenes", "Origins")} />
          <Stat value={l("88–90,5", "88–90.5")} label={l("Puntos SCA", "SCA points")} />
        </div>
      </PageHero>

      <section className="container-x py-12 sm:py-16">
        <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="no-scrollbar sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
              <div className="flex items-center justify-between gap-4 border-b border-espresso-900/15 pb-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso-800">
                  {l("Filtros", "Filters")}
                  {activeCount > 0 ? <span className="ml-1.5 text-bronze-700">({activeCount})</span> : null}
                </p>
                {activeCount > 0 ? (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/70 underline underline-offset-4 transition-colors hover:text-espresso-800"
                  >
                    {l("Limpiar", "Clear")}
                  </button>
                ) : null}
              </div>
              <div className="pt-5">
                <CatalogFilterPanel filters={filters} options={OPTIONS} onChange={setFilters} />
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-[300px]">
                  <Search
                    size={14}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso-500/50"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={l("Buscar café, región o nota…", "Search coffee, region or note…")}
                    aria-label={l("Buscar en el catálogo", "Search the catalogue")}
                    className="field py-2.5 pl-9 pr-9 text-xs"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label={l("Borrar búsqueda", "Clear search")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-500/50 transition-colors hover:text-espresso-800"
                    >
                      <X size={12} />
                    </button>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="flex items-center gap-2 border border-espresso-900/20 px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso-700 transition-colors hover:border-espresso-800 lg:hidden"
                  >
                    <SlidersHorizontal size={13} />
                    {l("Filtros", "Filters")}
                    {activeCount > 0 ? (
                      <span className="flex h-4 min-w-4 items-center justify-center bg-bronze-500 px-1 text-[8px] text-espresso-950">
                        {activeCount}
                      </span>
                    ) : null}
                  </button>

                  <label className="flex min-w-0 items-center gap-2">
                    <span className="hidden text-[9px] uppercase tracking-[0.16em] text-espresso-500/60 sm:inline">
                      {l("Ordenar", "Sort")}
                    </span>
                    <select
                      value={sort}
                      onChange={(event) => setSort(event.target.value as CatalogSort)}
                      className="min-w-0 max-w-[190px] cursor-pointer border-0 border-b border-espresso-900/20 bg-transparent py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-espresso-800 outline-none transition-colors focus:border-bronze-500"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {locale === "en" ? option.en : option.es}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-espresso-900/10 pt-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-espresso-500/65">
                  {results.length} {l("de", "of")} {products.length} {l("cafés", "coffees")}
                </p>
                <p className="text-[9px] uppercase tracking-[0.12em] text-espresso-500/40">
                  {l("Tostado a pedido · Envío nacional", "Roasted to order · National shipping")}
                </p>
              </div>
            </div>

            <ActiveFilterChips
              filters={filters}
              options={OPTIONS}
              onChange={setFilters}
              onClear={clearAll}
            />

            {results.length > 0 ? (
              <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((product, index) => (
                  <Reveal key={product.slug} delay={(index % 3) * 70}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mt-8 border border-dashed border-espresso-900/15 bg-ivory-50 px-6 py-14 text-center sm:px-12 sm:py-20">
                <div className="mx-auto h-32 w-44 overflow-hidden opacity-25">
                  <Artwork variant="beans" className="h-full w-full" />
                </div>
                <p className="eyebrow mt-6 justify-center">{l("Sin coincidencias", "No matches")}</p>
                <h2 className="display mt-3 text-3xl text-espresso-800 sm:text-4xl">
                  {l("Ningún café coincide con estos filtros", "No coffee matches these filters")}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-espresso-600/75">
                  {l(
                    "Prueba a ampliar el precio, quitar una nota de cata o buscar por región. El catálogo completo siempre está a un clic.",
                    "Try widening the price, removing a tasting note or searching by region. The full catalogue is always one click away.",
                  )}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <Button onClick={clearAll} variant="dark" size="sm">
                    {l("Limpiar filtros", "Clear filters")}
                  </Button>
                  <Button href="/tienda" variant="outline" size="sm">
                    {l("Ir a la tienda", "Go to the shop")}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
        <Artwork variant="contour" className="absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/88 to-espresso-950/45" />
        <div className="container-x relative py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
            <Reveal>
              <p className="eyebrow-light">{l("Cómo leer la etiqueta", "How to read the label")}</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                {l("Origen, especialidad y mezcla", "Origin, specialty and blend")}
              </h2>
              <p className="lead-light mt-5 max-w-md">
                {l(
                  "No son categorías intercambiables. Cada una responde a una decisión distinta sobre el café que llega a tu taza.",
                  "They are not interchangeable categories. Each responds to a different decision about the coffee that reaches your cup.",
                )}
              </p>
              <TextLink href="/origen" tone="light" className="mt-7">
                {l("Explorar el mapa de origen", "Explore the map of origin")}
              </TextLink>
            </Reveal>

            <div className="grid gap-px bg-ivory-100/10 sm:grid-cols-3">
              {definitions.map((definition, index) => (
                <Reveal key={definition.n} delay={index * 70} className="bg-espresso-900 p-6">
                  <p className="font-serif text-2xl text-bronze-400">{definition.n}</p>
                  <h3 className="mt-4 font-serif text-2xl text-ivory-100">{definition.title}</h3>
                  <p className="mt-3 text-[12px] leading-relaxed text-ivory-300/65">{definition.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Suscripciones & mayoristas", "Subscriptions & wholesale")}
        title={l("Recibe tu café cada mes", "Receive your coffee every month")}
        text={l(
          "Elige entrega mensual o quincenal con un 10 % de descuento, o consulta condiciones de suministro para tu negocio.",
          "Choose monthly or biweekly delivery with 10% off, or ask about supply terms for your business.",
        )}
        primary={{ href: "/tienda#suscripciones", label: l("Ver suscripciones", "View subscriptions") }}
        secondary={{ href: "/distribuidores", label: l("Portal mayorista", "Wholesale portal") }}
        art="warehouse"
      />

      <div
        className={cn("fixed inset-0 z-[85] lg:hidden", drawerOpen ? "pointer-events-auto" : "pointer-events-none")}
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-espresso-950/60 backdrop-blur-sm transition-opacity duration-300",
            drawerOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={l("Filtros del catálogo", "Catalogue filters")}
          className={cn(
            "absolute inset-y-0 left-0 flex w-[90%] max-w-sm flex-col bg-ivory-100 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            drawerOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <header className="flex items-center justify-between border-b border-espresso-900/10 px-5 py-4">
            <div>
              <p className="eyebrow">{l("Catálogo", "Catalogue")}</p>
              <h2 className="mt-1 font-serif text-2xl text-espresso-800">{l("Filtros", "Filters")}</h2>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={l("Cerrar filtros", "Close filters")}
              className="flex h-9 w-9 items-center justify-center border border-espresso-900/15 text-espresso-700 transition-colors hover:bg-espresso-800 hover:text-ivory-100"
            >
              <X size={16} />
            </button>
          </header>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <CatalogFilterPanel filters={filters} options={OPTIONS} onChange={setFilters} />
          </div>
          <footer className="border-t border-espresso-900/10 bg-ivory-50 px-5 py-4">
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn btn-primary w-full">
              {l(`Ver ${results.length} cafés`, `View ${results.length} coffees`)}
            </button>
            {activeCount > 0 ? (
              <button
                type="button"
                onClick={clearAll}
                className="mt-3 block w-full text-center text-[9px] uppercase tracking-[0.16em] text-espresso-500/70 underline-offset-4 hover:underline"
              >
                {l("Limpiar filtros", "Clear filters")}
              </button>
            ) : null}
          </footer>
        </div>
      </div>
    </div>
  );
}
