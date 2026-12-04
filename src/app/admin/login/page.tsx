import type { Metadata } from "next";
import { AdminLoginView } from "@/components/admin/admin-login-view";

export const metadata: Metadata = {
  title: "Business Center · Acceso restringido",
  description: "Acceso privado a la Casa de Operaciones de 444 Café.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <AdminLoginView />;
}
