import type { Metadata } from "next";
import { ContactoView } from "@/components/home/contacto-view";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Habla con 444 CAFÉ: ventas nacionales, exportaciones, muestras y visitas a la casa de origen en Cali. Escríbenos a hola@444cafe.com o export@444cafe.com.",
};

export default function ContactoPage() {
  return <ContactoView />;
}
