import type { Metadata } from "next";
import { HistoriaView } from "@/components/home/historia-view";

export const metadata: Metadata = {
  title: "Historia",
  description:
    "444 CAFÉ nació en Cali en 2019 para que la historia de un café no se pierda entre la finca y la taza. Conoce la filosofía del nombre, los principios y el equipo detrás del origen.",
};

export default function HistoriaPage() {
  return <HistoriaView />;
}
