import type { Metadata } from "next";
import { ExportLandingView } from "@/components/trade/export-landing-view";

export const metadata: Metadata = {
  title: "Exportación",
  description:
    "Café de especialidad colombiano para importadores, tostadores y distribuidores. Catálogo de exportación, Incoterms 2020, trazabilidad por lote y solicitud de cotización.",
};

export default function ExportPage() {
  return <ExportLandingView />;
}
