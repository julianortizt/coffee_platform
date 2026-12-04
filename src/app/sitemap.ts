import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { farms, lots, regions } from "@/data/origin";
import { journalPosts } from "@/data/journal";
import { siteUrl } from "@/lib/site";

const staticPaths: Array<{ path: string; priority: number; frequency: "weekly" | "monthly" | "yearly" }> = [
  { path: "/", priority: 1, frequency: "weekly" },
  { path: "/cafes", priority: 0.95, frequency: "weekly" },
  { path: "/origen", priority: 0.9, frequency: "monthly" },
  { path: "/trazabilidad", priority: 0.85, frequency: "monthly" },
  { path: "/exportacion", priority: 0.9, frequency: "monthly" },
  { path: "/exportacion/catalogo", priority: 0.85, frequency: "monthly" },
  { path: "/exportacion/cotizacion", priority: 0.8, frequency: "monthly" },
  { path: "/exportacion/calculadora", priority: 0.7, frequency: "monthly" },
  { path: "/distribuidores", priority: 0.8, frequency: "monthly" },
  { path: "/historia", priority: 0.75, frequency: "yearly" },
  { path: "/proceso", priority: 0.75, frequency: "yearly" },
  { path: "/calidad", priority: 0.75, frequency: "yearly" },
  { path: "/tienda", priority: 0.85, frequency: "weekly" },
  { path: "/journal", priority: 0.8, frequency: "weekly" },
  { path: "/contacto", priority: 0.6, frequency: "yearly" },
  { path: "/legal/privacidad", priority: 0.3, frequency: "yearly" },
  { path: "/legal/terminos", priority: 0.3, frequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((entry) => ({
    url: `${siteUrl}${entry.path}`,
    lastModified,
    changeFrequency: entry.frequency,
    priority: entry.priority,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/cafes/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const regionEntries: MetadataRoute.Sitemap = regions.map((region) => ({
    url: `${siteUrl}/origen/${region.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const farmEntries: MetadataRoute.Sitemap = farms.map((farm) => ({
    url: `${siteUrl}/productores/${farm.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const journalEntries: MetadataRoute.Sitemap = journalPosts.map((post) => ({
    url: `${siteUrl}/journal/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const lotEntries: MetadataRoute.Sitemap = lots.map((lot) => ({
    url: `${siteUrl}/trazabilidad/${lot.code}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.55,
  }));

  return [...staticEntries, ...productEntries, ...regionEntries, ...farmEntries, ...journalEntries, ...lotEntries];
}
