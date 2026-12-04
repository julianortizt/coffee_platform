/**
 * Market requirements matrix (Documento Maestro §11 / §20).
 *
 * Every row is DEMO data. Status is intentionally "Por verificar" because the
 * platform must never claim that a product is cleared for a destination until
 * the owner validates the requirement with the competent authority and a
 * customs/legal advisor.
 */

export type ComplianceStatus = "Por verificar" | "Documentado (demo)" | "No aplica";

export type ComplianceRequirement = {
  id: string;
  country: string;
  marketRegion: "Colombia" | "Norteamérica" | "Unión Europea" | "Asia";
  product: string;
  requirement: string;
  authority: string;
  source: string;
  status: ComplianceStatus;
  reviewed: string;
  owner: string;
  note: string;
};

export const complianceRequirements: ComplianceRequirement[] = [
  {
    id: "CO-ROAST-LABEL",
    country: "Colombia",
    marketRegion: "Colombia",
    product: "Café tostado y molido",
    requirement: "Rotulado de alimentos y requisitos sanitarios aplicables al producto empacado.",
    authority: "INVIMA",
    source: "Normativa sanitaria colombiana vigente",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de calidad",
    note: "Validar registro, rotulado y vida útil antes de producir empaques definitivos.",
  },
  {
    id: "US-GREEN-FDA",
    country: "Estados Unidos",
    marketRegion: "Norteamérica",
    product: "Café verde",
    requirement: "Registro del establecimiento exportador ante la FDA y cumplimiento FSVP del importador.",
    authority: "U.S. Food and Drug Administration (FDA)",
    source: "Food Safety Modernization Act / FSVP",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de exportaciones",
    note: "El importador estadounidense asume obligaciones específicas; confirmar por operación.",
  },
  {
    id: "US-ROAST-LABEL",
    country: "Estados Unidos",
    marketRegion: "Norteamérica",
    product: "Café tostado",
    requirement: "Etiquetado FDA, información nutricional y aviso previo de importación (Prior Notice).",
    authority: "U.S. Food and Drug Administration (FDA)",
    source: "21 CFR / Prior Notice",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de calidad",
    note: "El arte final del empaque debe revisarse con el importador antes de imprimir.",
  },
  {
    id: "CA-ROAST-LABEL",
    country: "Canadá",
    marketRegion: "Norteamérica",
    product: "Café tostado",
    requirement: "Etiquetado bilingüe (inglés/francés) y requisitos de importación de la CFIA.",
    authority: "Canadian Food Inspection Agency (CFIA)",
    source: "Safe Food for Canadians Regulations",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de exportaciones",
    note: "Confirmar requisitos de etiqueta y registro del importador.",
  },
  {
    id: "EU-FOOD-SAFETY",
    country: "Unión Europea",
    marketRegion: "Unión Europea",
    product: "Café verde y tostado",
    requirement: "Seguridad alimentaria, trazabilidad y obligaciones del operador de empresa alimentaria.",
    authority: "Comisión Europea / autoridad nacional",
    source: "Reglamento (CE) 178/2002",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de calidad",
    note: "Cada Estado miembro puede añadir requisitos nacionales de etiquetado.",
  },
  {
    id: "EU-EUDR",
    country: "Unión Europea",
    marketRegion: "Unión Europea",
    product: "Café verde",
    requirement: "Evaluación de productos libres de deforestación (EUDR) y geolocalización de parcelas.",
    authority: "Comisión Europea",
    source: "Reglamento (UE) 2023/1115 (EUDR)",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de origen",
    note: "Requiere expediente de parcelas y evaluación de riesgo; no asumir aplicabilidad sin revisión.",
  },
  {
    id: "DE-ROAST-LABEL",
    country: "Alemania",
    marketRegion: "Unión Europea",
    product: "Café tostado",
    requirement: "Etiquetado en alemán y requisitos alimentarios nacionales.",
    authority: "Bundesamt für Verbraucherschutz (BVL)",
    source: "Normativa alimentaria alemana",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de exportaciones",
    note: "Validar arte de empaque con el importador alemán.",
  },
  {
    id: "NL-GREEN-IMPORT",
    country: "Países Bajos",
    marketRegion: "Unión Europea",
    product: "Café verde",
    requirement: "Requisitos de importación portuaria y evaluación EUDR.",
    authority: "Nederlandse Voedsel- en Warenautoriteit (NVWA)",
    source: "Normativa neerlandesa / UE",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de exportaciones",
    note: "Róterdam y Ámsterdam pueden exigir documentación adicional del importador.",
  },
  {
    id: "FR-ROAST-LABEL",
    country: "Francia",
    marketRegion: "Unión Europea",
    product: "Café tostado",
    requirement: "Etiquetado en francés y declaraciones obligatorias de alimento.",
    authority: "DGCCRF",
    source: "Code de la consommation",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de calidad",
    note: "Revisar menciones de origen y alegaciones antes de publicar.",
  },
  {
    id: "ES-ROAST-LABEL",
    country: "España",
    marketRegion: "Unión Europea",
    product: "Café tostado y molido",
    requirement: "Etiquetado en español y requisitos de información al consumidor.",
    authority: "AESAN",
    source: "Reglamento (UE) 1169/2011",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de calidad",
    note: "Confirmar formato de etiqueta para retail y hostelería.",
  },
  {
    id: "JP-ROAST-IMPORT",
    country: "Japón",
    marketRegion: "Asia",
    product: "Café tostado",
    requirement: "Notificación de importación y etiquetado en japonés.",
    authority: "Ministry of Health, Labour and Welfare (MHLW)",
    source: "Food Sanitation Act",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de exportaciones",
    note: "Puede requerir análisis de residuos según el lote y el importador.",
  },
  {
    id: "KR-GREEN-IMPORT",
    country: "Corea del Sur",
    marketRegion: "Asia",
    product: "Café verde",
    requirement: "Registro del importador y requisitos sanitarios aplicables.",
    authority: "Ministry of Food and Drug Safety (MFDS)",
    source: "Import Food Special Act",
    status: "Por verificar",
    reviewed: "2026-12-01",
    owner: "Dirección de exportaciones",
    note: "Validar con el importador coreano antes de cotizar una operación.",
  },
];

export const complianceDisclaimer =
  "Matriz de demostración. Los requisitos, autoridades y fechas son referencias de trabajo y no implican habilitación de mercado. Deben validarse con la autoridad competente, el importador y asesoría aduanera/legal antes de cualquier embarque.";
