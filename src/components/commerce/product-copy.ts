import type { Locale } from "@/lib/i18n";
import type { Product, ProductFamily } from "@/data/types";

/**
 * Local copy helpers for the commerce area.
 * Product data is Spanish-first, so English display strings live here
 * rather than duplicating (or mutating) the shared fixtures.
 */

export const FAMILY_LABEL_EN: Record<ProductFamily, string> = {
  grano: "Whole bean",
  molido: "Ground coffee",
  especialidad: "Specialty coffee",
  origen: "Single origin",
  edicion: "Special editions",
  empresas: "Business coffee",
};

const TAGLINE_EN: Record<string, string> = {
  "444-origin-huila":
    "Panela, passion fruit and cacao. The classic expression of southern Colombia.",
  "444-origin-narino":
    "Red fruits, orange blossom and caramel at 2,050 metres.",
  "444-origin-cauca":
    "Citrus, honey and almond. A clean mountain profile from Cauca.",
  "444-ground-daily":
    "Everyday coffee: chocolate, walnut and orange.",
  "444-reserve-tolima":
    "Jasmine, peach and honey. A 180-kilogram microlot.",
  "444-reserve-sierra-nevada":
    "Mango, cacao and panela from the mountains that meet the sea.",
  "444-collection-discovery":
    "Four origins. A single cupping table.",
  "444-business-supply":
    "Recurring supply for offices, hotels and cafés.",
};

export function productFamilyLabel(product: Product, locale: Locale) {
  return locale === "en" ? FAMILY_LABEL_EN[product.family] : product.familyLabel;
}

export function productTagline(product: Product, locale: Locale) {
  return locale === "en" ? (TAGLINE_EN[product.slug] ?? product.tagline) : product.tagline;
}

const ROAST_EN: Record<string, string> = {
  Clara: "Light",
  Media: "Medium",
  "Media-clara": "Medium-light",
  "Media-oscura": "Medium-dark",
};

export function localizeRoast(value: string, locale: Locale) {
  return locale === "en" ? (ROAST_EN[value] ?? value) : value;
}

const GRIND_EN: Record<string, string> = {
  "Grano entero": "Whole bean",
  Molido: "Ground",
  Espresso: "Espresso",
  V60: "V60",
  "Prensa francesa": "French press",
  Chemex: "Chemex",
  Aeropress: "Aeropress",
  Moka: "Moka",
  Goteo: "Drip",
  Fina: "Fine",
  "Media-fina": "Medium-fine",
  Media: "Medium",
  Gruesa: "Coarse",
};

export function localizeGrind(value: string, locale: Locale) {
  return locale === "en" ? (GRIND_EN[value] ?? value) : value;
}

const METHOD_EN: Record<string, string> = {
  Espresso: "Espresso",
  V60: "V60",
  "Prensa francesa": "French press",
  Aeropress: "Aeropress",
  Goteo: "Drip",
  Moka: "Moka",
  Chemex: "Chemex",
};

export function localizeMethod(value: string, locale: Locale) {
  return locale === "en" ? (METHOD_EN[value] ?? value) : value;
}

const PROCESS_EN: Record<string, string> = {
  Lavado: "Washed",
  "Honey · Fermentación controlada": "Honey · Controlled fermentation",
  "Lavado · Honey": "Washed · Honey",
};

export function localizeProcess(value: string, locale: Locale) {
  if (locale !== "en") return value;
  return (
    PROCESS_EN[value] ??
    value
      .replace(/Lavado/g, "Washed")
      .replace(/Fermentación controlada/g, "Controlled fermentation")
      .replace(/Fermentación/g, "Fermentation")
  );
}

const CERTIFICATION_EN: Record<string, string> = {
  "Trazabilidad 444": "444 Traceability",
  "Análisis sensorial": "Sensory analysis",
  "Comercio directo": "Direct trade",
  Asociatividad: "Associativity",
  "Microlote numerado": "Numbered microlot",
  "Guía de cata incluida": "Tasting guide included",
  "Cultivo bajo sombra": "Shade-grown",
  "Facturación empresarial": "Business invoicing",
};

export function localizeCertification(value: string, locale: Locale) {
  return locale === "en" ? (CERTIFICATION_EN[value] ?? value) : value;
}

const LOT_STATUS_EN: Record<string, string> = {
  Disponible: "Available",
  Reservado: "Reserved",
  Agotado: "Sold out",
};

export function localizeLotStatus(value: string, locale: Locale) {
  return locale === "en" ? (LOT_STATUS_EN[value] ?? value) : value;
}

export function localizeAltitude(value: string, locale: Locale) {
  return locale === "en" ? value.replace(/msnm/g, "masl") : value;
}

export function formatScore(value: number, locale: Locale) {
  const fixed = value.toFixed(1).replace(/\.0$/, "");
  return locale === "en" ? fixed : fixed.replace(".", ",");
}

export const SENSORY_LABELS: Array<{ key: keyof Product["sensory"]; es: string; en: string }> = [
  { key: "aroma", es: "Aroma", en: "Aroma" },
  { key: "acidez", es: "Acidez", en: "Acidity" },
  { key: "cuerpo", es: "Cuerpo", en: "Body" },
  { key: "dulzor", es: "Dulzor", en: "Sweetness" },
  { key: "balance", es: "Balance", en: "Balance" },
  { key: "retrogusto", es: "Retrogusto", en: "Aftertaste" },
];
