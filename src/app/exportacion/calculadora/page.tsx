import type { Metadata } from "next";
import { ExportCalculatorView } from "@/components/trade/calculator-view";

export const metadata: Metadata = {
  title: "Calculadora comercial",
  description:
    "Estima el costo aterrizado de una operación de exportación: valor FOB, flete, seguro, CIF y margen por kilogramo. Herramienta ilustrativa en USD, no vinculante.",
};

export default function ExportCalculatorPage() {
  return <ExportCalculatorView />;
}