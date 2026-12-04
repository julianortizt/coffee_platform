import type { Metadata } from "next";
import { AccountView } from "./account-view";

export const metadata: Metadata = {
  title: "Mi cuenta",
  description:
    "Tu cuenta 444 CAFÉ: pedidos, suscripciones, cotizaciones B2B, perfil y facturación en un solo lugar.",
};

export default function AccountPage() {
  return <AccountView />;
}
