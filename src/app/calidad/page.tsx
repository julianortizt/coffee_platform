import type { Metadata } from "next";
import { QualityView } from "./quality-view";

export const metadata: Metadata = {
  title: "Calidad",
  description:
    "Protocolo de calidad 444: control físico, análisis sensorial y certificaciones reales por lote. Estándares documentados de humedad, defectos y puntaje SCA.",
};

export default function QualityPage() {
  return <QualityView />;
}