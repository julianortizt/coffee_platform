import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRegion, regions } from "@/data/origin";
import { RegionView } from "./region-view";

export function generateStaticParams() {
  return regions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return { title: "Región no encontrada" };
  return {
    title: `${region.name} — Origen`,
    description: region.description,
  };
}

export default async function RegionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();
  return <RegionView region={region} />;
}
