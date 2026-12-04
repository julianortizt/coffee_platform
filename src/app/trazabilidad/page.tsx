import type { Metadata } from "next";
import { TraceabilityView } from "./traceability-view";

export const metadata: Metadata = {
  title: "Trazabilidad de lote",
  description:
    "Consulta el pasaporte digital de un lote 444 CAFÉ con su código. Origen, finca, proceso, perfil sensorial y documentos del expediente.",
};

export default function TraceabilityPage() {
  return <TraceabilityView />;
}
