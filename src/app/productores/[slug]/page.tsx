import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { farms, getFarm } from "@/data/origin";
import { FarmView } from "./farm-view";

export function generateStaticParams() {
  return farms.map((farm) => ({ slug: farm.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const farm = getFarm(slug);
  if (!farm) return { title: "Finca no encontrada" };
  return {
    title: `${farm.name} — ${farm.producer}`,
    description: farm.story,
  };
}

export default async function FarmPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const farm = getFarm(slug);
  if (!farm) notFound();
  return <FarmView farm={farm} />;
}
