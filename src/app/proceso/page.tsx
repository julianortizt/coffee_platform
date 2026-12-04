import type { Metadata } from "next";
import { ProcesoJourney } from "@/components/home/proceso-journey";

export const metadata: Metadata = {
  title: "Proceso",
  description:
    "Del cultivo a la taza: las ocho etapas del café 444, de la recolección selectiva al secado, la tostión y la distribución. Un recorrido interactivo por cada decisión y su métrica.",
};

export default function ProcesoPage() {
  return <ProcesoJourney />;
}
