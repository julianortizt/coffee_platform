import type { Metadata } from "next";
import { TiendaView } from "./tienda-view";

export const metadata: Metadata = {
  title: "Tienda",
  description:
    "Compra café colombiano de especialidad tostado a pedido. Suscripciones con 10 % de descuento, envío nacional y trazabilidad completa.",
  alternates: { canonical: "/tienda" },
  openGraph: {
    title: "Tienda · 444 CAFÉ",
    description:
      "Café colombiano de especialidad tostado a pedido. Elige por familia, ocasión o suscripción.",
    url: "/tienda",
  },
};

export default function TiendaPage() {
  return <TiendaView />;
}
