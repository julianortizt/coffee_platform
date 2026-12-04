import type { Metadata } from "next";
import { getFarm, getLot, lots } from "@/data/origin";
import { LotNotFound } from "@/components/origin/lot-not-found";
import { PassportView } from "./passport-view";

export function generateStaticParams() {
  return lots.map((lot) => ({ code: lot.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const lot = getLot(code);
  if (!lot) {
    return {
      title: "Lote no encontrado",
      description: "El código consultado no corresponde a un lote publicado de 444 CAFÉ.",
    };
  }
  const farm = getFarm(lot.farmSlug);
  return {
    title: `Pasaporte ${lot.code}`,
    description: `Pasaporte digital del lote ${lot.code}${farm ? ` de ${farm.name}` : ""}: origen, proceso, perfil sensorial y documentos.`,
  };
}

export default async function PassportPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const lot = getLot(code);
  if (!lot) return <LotNotFound code={code} />;
  return <PassportView lot={lot} />;
}
