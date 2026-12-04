import type { Metadata } from "next";
import { DistributorsView } from "@/components/trade/distributors-view";

export const metadata: Metadata = {
  title: "Distribuidores",
  description:
    "Portal B2B para distribuidores y mayoristas de café de especialidad colombiano. Condiciones comerciales, precios por volumen y soporte dedicado.",
};

export default function DistributorsPage() {
  return <DistributorsView />;
}