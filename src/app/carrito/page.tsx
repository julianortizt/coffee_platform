import type { Metadata } from "next";
import { CartView } from "./cart-view";

export const metadata: Metadata = {
  title: "Tu selección",
  description:
    "Revisa tu carrito 444 CAFÉ: ajusta cantidades, elige la frecuencia de tu suscripción y calcula el envío nacional.",
};

export default function CartPage() {
  return <CartView />;
}
