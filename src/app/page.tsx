import type { Metadata } from "next";
import { HomeView } from "@/components/home/home-view";

export const metadata: Metadata = {
  title: { absolute: "444 CAFÉ — Más que café. Un legado de origen." },
  description:
    "Café de especialidad colombiano con trazabilidad completa. Seis orígenes, lotes documentados y una filosofía de marca construida desde 2019: origen, transformación y experiencia.",
};

export default function HomePage() {
  return <HomeView />;
}
