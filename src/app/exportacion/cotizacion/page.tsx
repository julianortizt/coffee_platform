import type { Metadata } from "next";
import { ExportQuoteView } from "@/components/trade/quote-view";

export const metadata: Metadata = {
  title: "Solicitud de cotización",
  description:
    "Solicita una cotización de exportación de café colombiano. Producto, volumen, Incoterm y destino en cuatro pasos. Respuesta en 48 horas hábiles.",
};

export default function ExportQuotePage() {
  return <ExportQuoteView />;
}
