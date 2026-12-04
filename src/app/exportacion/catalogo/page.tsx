import type { Metadata } from "next";
import { ExportCatalogueView } from "@/components/trade/catalogue-view";

export const metadata: Metadata = {
  title: "Catálogo de exportación",
  description:
    "Catálogo técnico de café verde, tostado, molido, microlotes y marca privada. Precios indicativos USD/kg, MOQ, HS codes, certificaciones e Incoterms.",
};

export default function ExportCataloguePage() {
  return <ExportCatalogueView />;
}
