import type { Metadata } from "next";
import { CheckoutView } from "./checkout-view";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Finaliza tu compra demo en 444 CAFÉ: contacto, envío nacional y pago simulado con confirmación inmediata.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
