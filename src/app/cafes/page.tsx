import type { Metadata } from "next";
import { CatalogView } from "./catalog-view";

export const metadata: Metadata = {
  title: "Nuestros cafés",
  description:
    "Catálogo de cafés de especialidad colombianos de 444 CAFÉ. Filtra por familia, región, proceso, tostión y notas de cata.",
  alternates: { canonical: "/cafes" },
  openGraph: {
    title: "Nuestros cafés · 444 CAFÉ",
    description:
      "Ocho cafés colombianos de especialidad, seis orígenes y trazabilidad completa. Encuentra tu perfil de taza.",
    url: "/cafes",
  },
};

export default function CafesPage() {
  return <CatalogView />;
}
