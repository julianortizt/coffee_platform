"use client";

import { Check, X } from "lucide-react";
import type { Product, ProductFamily } from "@/data/types";
import { featuredSlugs } from "@/data/products";
import { regions as originRegions } from "@/data/origin";
import { useLocale } from "@/lib/i18n";
import { useMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { localizeCertification, localizeRoast } from "@/components/commerce/product-copy";

export type CatalogFilters = {
  families: ProductFamily[];
  regions: string[];
  processes: string[];
  roasts: string[];
  notes: string[];
  certifications: string[];
  maxIntensity: number;
  maxPrice: number;
  inStockOnly: boolean;
};

export type CatalogSort = "featured" | "price-asc" | "price-desc" | "score";

type FamilyOption = {
  value: ProductFamily;
  labelEs: string;
  labelEn: string;
  count: number;
};

type Option = { value: string; labelEs: string; labelEn: string; count: number };

export type FilterOptions = {
  families: FamilyOption[];
  regions: Option[];
  processes: Option[];
  roasts: Option[];
  notes: Option[];
  certifications: Option[];
  intensity: { min: number; max: number };
  price: { min: number; max: number; step: number };
  total: number;
  inStock: number;
};

const REGION_NAMES = new Set(originRegions.map((region) => region.name));

const FAMILY_DEFS: Array<{ value: ProductFamily; labelEs: string; labelEn: string }> = [
  { value: "grano", labelEs: "Grano entero", labelEn: "Whole bean" },
  { value: "molido", labelEs: "Molido", labelEn: "Ground" },
  { value: "especialidad", labelEs: "Especialidad", labelEn: "Specialty" },
  { value: "origen", labelEs: "Origen", labelEn: "Single origin" },
  { value: "edicion", labelEs: "Ediciones", labelEn: "Editions" },
  { value: "empresas", labelEs: "Empresas", labelEn: "Business" },
];

const PROCESS_DEFS: Array<{ value: string; labelEs: string; labelEn: string }> = [
  { value: "Lavado", labelEs: "Lavado", labelEn: "Washed" },
  { value: "Honey", labelEs: "Honey", labelEn: "Honey" },
  { value: "Fermentación controlada", labelEs: "Fermentación controlada", labelEn: "Controlled fermentation" },
  { value: "Natural", labelEs: "Natural", labelEn: "Natural" },
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function regionTokens(region: string) {
  return region
    .split("·")
    .map((token) => token.trim())
    .filter(Boolean);
}

function matchesFamily(product: Product, family: ProductFamily) {
  return family === "grano" ? product.grinds.includes("Grano entero") : product.family === family;
}

function entryPrice(product: Product) {
  return product.weights[0]?.price ?? 0;
}

export function buildFilterOptions(products: Product[]): FilterOptions {
  const familyCounts = new Map<ProductFamily, number>();
  const regionCounts = new Map<string, number>();
  const processCounts = new Map<string, Option>();
  const noteMap = new Map<string, Option>();
  const roastMap = new Map<string, Option>();
  const certificationMap = new Map<string, Option>();
  const entryPrices: number[] = [];
  const intensities: number[] = [];

  FAMILY_DEFS.forEach((family) => familyCounts.set(family.value, 0));
  PROCESS_DEFS.forEach((process) => {
    if (products.some((product) => product.origin.process.includes(process.value))) {
      processCounts.set(process.value, { ...process, count: 0 });
    }
  });

  products.forEach((product) => {
    FAMILY_DEFS.forEach((family) => {
      if (matchesFamily(product, family.value)) {
        familyCounts.set(family.value, (familyCounts.get(family.value) ?? 0) + 1);
      }
    });

    regionTokens(product.origin.region).forEach((region) => {
      if (!REGION_NAMES.has(region)) return;
      regionCounts.set(region, (regionCounts.get(region) ?? 0) + 1);
    });

    processCounts.forEach((entry, value) => {
      if (product.origin.process.includes(value)) {
        processCounts.set(value, { ...entry, count: entry.count + 1 });
      }
    });

    const roast = roastMap.get(product.roast);
    roastMap.set(product.roast, {
      value: product.roast,
      labelEs: product.roast,
      labelEn: localizeRoast(product.roast, "en"),
      count: (roast?.count ?? 0) + 1,
    });

    product.notes.forEach((note, index) => {
      const existing = noteMap.get(note);
      noteMap.set(note, {
        value: note,
        labelEs: note,
        labelEn: product.notesEn[index] ?? note,
        count: (existing?.count ?? 0) + 1,
      });
    });

    product.certifications.forEach((certification) => {
      const existing = certificationMap.get(certification);
      certificationMap.set(certification, {
        value: certification,
        labelEs: certification,
        labelEn: localizeCertification(certification, "en"),
        count: (existing?.count ?? 0) + 1,
      });
    });

    entryPrices.push(entryPrice(product));
    intensities.push(product.intensity);
  });

  const sortedNotes = Array.from(noteMap.values()).sort((a, b) => a.labelEs.localeCompare(b.labelEs, "es"));
  const sortedCertifications = Array.from(certificationMap.values()).sort((a, b) =>
    a.labelEs.localeCompare(b.labelEs, "es"),
  );
  const minPrice = entryPrices.length ? Math.min(...entryPrices) : 0;
  const maxPrice = entryPrices.length ? Math.max(...entryPrices) : 1;
  const minIntensity = intensities.length ? Math.min(...intensities) : 1;
  const maxIntensity = intensities.length ? Math.max(...intensities) : 10;

  return {
    families: FAMILY_DEFS.map((family) => ({
      ...family,
      count: familyCounts.get(family.value) ?? 0,
    })).filter((family) => family.count > 0 || family.value !== "grano"),
    regions: originRegions
      .filter((region) => regionCounts.has(region.name))
      .map((region) => ({
        value: region.name,
        labelEs: region.name,
        labelEn: region.name,
        count: regionCounts.get(region.name) ?? 0,
      })),
    processes: Array.from(processCounts.values()),
    roasts: Array.from(roastMap.values()),
    notes: sortedNotes,
    certifications: sortedCertifications,
    intensity: { min: minIntensity, max: maxIntensity },
    price: { min: minPrice, max: maxPrice, step: 1000 },
    total: products.length,
    inStock: products.filter((product) => product.stock > 0).length,
  };
}

export function createDefaultFilters(options: FilterOptions): CatalogFilters {
  return {
    families: [],
    regions: [],
    processes: [],
    roasts: [],
    notes: [],
    certifications: [],
    maxIntensity: options.intensity.max,
    maxPrice: options.price.max,
    inStockOnly: false,
  };
}

export function filterCatalog(products: Product[], filters: CatalogFilters, query: string) {
  const search = normalize(query.trim());

  return products.filter((product) => {
    if (filters.families.length && !filters.families.some((family) => matchesFamily(product, family))) {
      return false;
    }

    if (filters.regions.length) {
      const productRegions = regionTokens(product.origin.region);
      if (!filters.regions.some((region) => productRegions.includes(region))) return false;
    }

    if (filters.processes.length && !filters.processes.some((process) => product.origin.process.includes(process))) {
      return false;
    }

    if (filters.roasts.length && !filters.roasts.includes(product.roast)) return false;

    if (filters.notes.length && !filters.notes.some((note) => product.notes.includes(note))) return false;

    if (
      filters.certifications.length &&
      !filters.certifications.some((certification) => product.certifications.includes(certification))
    ) {
      return false;
    }

    if (product.intensity > filters.maxIntensity) return false;
    if (entryPrice(product) > filters.maxPrice) return false;
    if (filters.inStockOnly && product.stock <= 0) return false;

    if (search) {
      const haystack = normalize(
        [
          product.name,
          product.shortName,
          product.familyLabel,
          product.tagline,
          product.description,
          product.descriptionEn,
          product.origin.region,
          product.origin.farm,
          product.origin.process,
          product.origin.variety,
          product.roast,
          product.sku,
          ...product.notes,
          ...product.notesEn,
          ...product.certifications,
        ].join(" "),
      );
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

export function sortCatalog(products: Product[], sort: CatalogSort) {
  if (sort === "featured") {
    const rank = new Map(featuredSlugs.map((slug, index) => [slug, index]));
    return [...products].sort((a, b) => {
      const aRank = rank.get(a.slug) ?? 100;
      const bRank = rank.get(b.slug) ?? 100;
      return aRank - bRank;
    });
  }

  if (sort === "score") {
    return [...products].sort((a, b) => b.score - a.score);
  }

  return [...products].sort((a, b) =>
    sort === "price-asc" ? entryPrice(a) - entryPrice(b) : entryPrice(b) - entryPrice(a),
  );
}

export function countActiveFilters(filters: CatalogFilters, options: FilterOptions) {
  return (
    filters.families.length +
    filters.regions.length +
    filters.processes.length +
    filters.roasts.length +
    filters.notes.length +
    filters.certifications.length +
    (filters.maxIntensity < options.intensity.max ? 1 : 0) +
    (filters.maxPrice < options.price.max ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0)
  );
}

function toggleValue<T extends string>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value];
}

function FacetTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-espresso-500/70">{children}</p>
  );
}

function CheckRow({
  active,
  label,
  count,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group flex w-full items-center justify-between gap-3 py-[5px] text-left"
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          className={cn(
            "flex h-3.5 w-3.5 shrink-0 items-center justify-center border transition-colors",
            active
              ? "border-bronze-500 bg-bronze-500 text-espresso-950"
              : "border-espresso-900/25 text-transparent group-hover:border-bronze-500",
          )}
        >
          <Check size={9} strokeWidth={3} />
        </span>
        <span
          className={cn(
            "truncate text-[11px] leading-snug transition-colors",
            active ? "text-espresso-800" : "text-espresso-600/80 group-hover:text-espresso-800",
          )}
        >
          {label}
        </span>
      </span>
      <span className="shrink-0 text-[9px] tabular-nums text-espresso-500/45">{count}</span>
    </button>
  );
}

export function CatalogFilterPanel({
  filters,
  options,
  onChange,
}: {
  filters: CatalogFilters;
  options: FilterOptions;
  onChange: (next: CatalogFilters) => void;
}) {
  const { l, locale } = useLocale();
  const { format } = useMoney();

  return (
    <div className="divide-y divide-espresso-900/10">
      <div className="pb-6">
        <FacetTitle>{l("Familia", "Family")}</FacetTitle>
        <div className="space-y-0.5">
          {options.families.map((family) => (
            <CheckRow
              key={family.value}
              active={filters.families.includes(family.value)}
              label={locale === "en" ? family.labelEn : family.labelEs}
              count={family.count}
              onClick={() => onChange({ ...filters, families: toggleValue(filters.families, family.value) })}
            />
          ))}
        </div>
      </div>

      <div className="py-6">
        <FacetTitle>{l("Región", "Region")}</FacetTitle>
        <div className="space-y-0.5">
          {options.regions.map((region) => (
            <CheckRow
              key={region.value}
              active={filters.regions.includes(region.value)}
              label={locale === "en" ? region.labelEn : region.labelEs}
              count={region.count}
              onClick={() => onChange({ ...filters, regions: toggleValue(filters.regions, region.value) })}
            />
          ))}
        </div>
      </div>

      <div className="py-6">
        <FacetTitle>{l("Proceso", "Process")}</FacetTitle>
        <div className="space-y-0.5">
          {options.processes.map((process) => (
            <CheckRow
              key={process.value}
              active={filters.processes.includes(process.value)}
              label={locale === "en" ? process.labelEn : process.labelEs}
              count={process.count}
              onClick={() => onChange({ ...filters, processes: toggleValue(filters.processes, process.value) })}
            />
          ))}
        </div>
      </div>

      <div className="py-6">
        <FacetTitle>{l("Tostión", "Roast")}</FacetTitle>
        <div className="flex flex-wrap gap-2">
          {options.roasts.map((roast) => {
            const active = filters.roasts.includes(roast.value);
            return (
              <button
                key={roast.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ ...filters, roasts: toggleValue(filters.roasts, roast.value) })}
                className={cn(
                  "border px-2.5 py-1.5 text-[9px] uppercase tracking-[0.14em] transition-colors",
                  active
                    ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                    : "border-espresso-900/15 text-espresso-600/80 hover:border-bronze-500 hover:text-espresso-800",
                )}
              >
                {locale === "en" ? roast.labelEn : roast.labelEs}
              </button>
            );
          })}
        </div>
      </div>

      <div className="py-6">
        <FacetTitle>{l("Notas de cata", "Tasting notes")}</FacetTitle>
        <div className="flex flex-wrap gap-1.5">
          {options.notes.map((note) => {
            const active = filters.notes.includes(note.value);
            return (
              <button
                key={note.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ ...filters, notes: toggleValue(filters.notes, note.value) })}
                className={cn(
                  "border px-2 py-1 text-[9px] leading-none transition-colors",
                  active
                    ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                    : "border-espresso-900/12 text-espresso-600/75 hover:border-bronze-500 hover:text-espresso-800",
                )}
              >
                {locale === "en" ? note.labelEn : note.labelEs}
              </button>
            );
          })}
        </div>
      </div>

      <div className="py-6">
        <div className="mb-3 flex items-baseline justify-between">
          <FacetTitle>{l("Intensidad máxima", "Max intensity")}</FacetTitle>
          <span className="text-[10px] tabular-nums text-espresso-600">{filters.maxIntensity}/10</span>
        </div>
        <input
          type="range"
          min={options.intensity.min}
          max={options.intensity.max}
          step={1}
          value={filters.maxIntensity}
          onChange={(event) => onChange({ ...filters, maxIntensity: Number(event.target.value) })}
          aria-label={l("Intensidad máxima", "Max intensity")}
          className="w-full"
        />
        <div className="mt-1 flex justify-between text-[8px] uppercase tracking-[0.12em] text-espresso-500/50">
          <span>{options.intensity.min}</span>
          <span>{options.intensity.max}</span>
        </div>
      </div>

      <div className="py-6">
        <div className="mb-3 flex items-baseline justify-between">
          <FacetTitle>{l("Precio máximo", "Max price")}</FacetTitle>
          <span className="text-[10px] tabular-nums text-espresso-600">{format(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min={options.price.min}
          max={options.price.max}
          step={options.price.step}
          value={filters.maxPrice}
          onChange={(event) => onChange({ ...filters, maxPrice: Number(event.target.value) })}
          aria-label={l("Precio máximo", "Max price")}
          className="w-full"
        />
        <div className="mt-1 flex justify-between text-[8px] uppercase tracking-[0.12em] text-espresso-500/50">
          <span>{format(options.price.min)}</span>
          <span>{format(options.price.max)}</span>
        </div>
      </div>

      <div className="py-6">
        <FacetTitle>{l("Disponibilidad", "Availability")}</FacetTitle>
        <CheckRow
          active={filters.inStockOnly}
          label={l("Solo cafés disponibles", "In-stock coffees only")}
          count={options.inStock}
          onClick={() => onChange({ ...filters, inStockOnly: !filters.inStockOnly })}
        />
      </div>

      <div className="pt-6">
        <FacetTitle>{l("Certificaciones", "Certifications")}</FacetTitle>
        <div className="space-y-0.5">
          {options.certifications.map((certification) => (
            <CheckRow
              key={certification.value}
              active={filters.certifications.includes(certification.value)}
              label={locale === "en" ? certification.labelEn : certification.labelEs}
              count={certification.count}
              onClick={() =>
                onChange({ ...filters, certifications: toggleValue(filters.certifications, certification.value) })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ActiveFilterChips({
  filters,
  options,
  onChange,
  onClear,
}: {
  filters: CatalogFilters;
  options: FilterOptions;
  onChange: (next: CatalogFilters) => void;
  onClear: () => void;
}) {
  const { l, locale } = useLocale();
  const { format } = useMoney();

  const chips: Array<{ key: string; label: string; remove: () => void }> = [];

  filters.families.forEach((family) => {
    const option = options.families.find((entry) => entry.value === family);
    chips.push({
      key: `family-${family}`,
      label: option ? (locale === "en" ? option.labelEn : option.labelEs) : family,
      remove: () => onChange({ ...filters, families: filters.families.filter((entry) => entry !== family) }),
    });
  });

  filters.regions.forEach((region) => {
    chips.push({
      key: `region-${region}`,
      label: region,
      remove: () => onChange({ ...filters, regions: filters.regions.filter((entry) => entry !== region) }),
    });
  });

  filters.processes.forEach((process) => {
    const option = options.processes.find((entry) => entry.value === process);
    chips.push({
      key: `process-${process}`,
      label: option ? (locale === "en" ? option.labelEn : option.labelEs) : process,
      remove: () => onChange({ ...filters, processes: filters.processes.filter((entry) => entry !== process) }),
    });
  });

  filters.roasts.forEach((roast) => {
    const option = options.roasts.find((entry) => entry.value === roast);
    chips.push({
      key: `roast-${roast}`,
      label: option ? (locale === "en" ? option.labelEn : option.labelEs) : roast,
      remove: () => onChange({ ...filters, roasts: filters.roasts.filter((entry) => entry !== roast) }),
    });
  });

  filters.notes.forEach((note) => {
    const option = options.notes.find((entry) => entry.value === note);
    chips.push({
      key: `note-${note}`,
      label: option ? (locale === "en" ? option.labelEn : option.labelEs) : note,
      remove: () => onChange({ ...filters, notes: filters.notes.filter((entry) => entry !== note) }),
    });
  });

  filters.certifications.forEach((certification) => {
    const option = options.certifications.find((entry) => entry.value === certification);
    chips.push({
      key: `cert-${certification}`,
      label: option ? (locale === "en" ? option.labelEn : option.labelEs) : certification,
      remove: () =>
        onChange({
          ...filters,
          certifications: filters.certifications.filter((entry) => entry !== certification),
        }),
    });
  });

  if (filters.maxIntensity < options.intensity.max) {
    chips.push({
      key: "intensity",
      label: `${l("Intensidad", "Intensity")} ≤ ${filters.maxIntensity}`,
      remove: () => onChange({ ...filters, maxIntensity: options.intensity.max }),
    });
  }

  if (filters.maxPrice < options.price.max) {
    chips.push({
      key: "price",
      label: `${l("Hasta", "Up to")} ${format(filters.maxPrice)}`,
      remove: () => onChange({ ...filters, maxPrice: options.price.max }),
    });
  }

  if (filters.inStockOnly) {
    chips.push({
      key: "stock",
      label: l("Disponibles", "In stock"),
      remove: () => onChange({ ...filters, inStockOnly: false }),
    });
  }

  if (!chips.length) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.remove}
          className="group inline-flex items-center gap-1.5 border border-bronze-500/35 bg-bronze-500/[0.07] px-2.5 py-1.5 text-[9px] uppercase tracking-[0.12em] text-bronze-700 transition-colors hover:border-bronze-600"
        >
          {chip.label}
          <X size={10} className="opacity-60 transition-opacity group-hover:opacity-100" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="ml-1 text-[9px] uppercase tracking-[0.14em] text-espresso-500/70 underline underline-offset-4 transition-colors hover:text-espresso-800"
      >
        {l("Limpiar todo", "Clear all")}
      </button>
    </div>
  );
}
