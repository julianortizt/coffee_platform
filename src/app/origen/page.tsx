import type { Metadata } from "next";
import { OriginView } from "./origin-view";

export const metadata: Metadata = {
  title: "Origen y trazabilidad",
  description:
    "Seis regiones cafeteras de Colombia, 150 familias productoras y un pasaporte digital para cada lote. La tierra antes que la taza.",
};

export default function OriginPage() {
  return <OriginView />;
}
