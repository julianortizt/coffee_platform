import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { getFarm, getLot, getRegion } from "@/data/origin";
import { ProductView } from "./product-view";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return {
      title: "Café no encontrado",
      description: "El café que buscas no está disponible en el catálogo de 444 CAFÉ.",
    };
  }

  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/cafes/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} · 444 CAFÉ`,
      description: product.description,
      url: `/cafes/${product.slug}`,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const lot = getLot(product.origin.lot);
  const farm = getFarm(product.origin.farmSlug);
  const regionRecord = getRegion(product.origin.regionSlug);
  // Blends and boxes carry a composite origin, so only use the region record when it matches exactly.
  const region = regionRecord && regionRecord.name === product.origin.region ? regionRecord : undefined;
  const related = getRelatedProducts(product.slug, 3);

  return <ProductView product={product} related={related} lot={lot} farm={farm} region={region} />;
}
