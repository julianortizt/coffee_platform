/**
 * Single source of truth for public site metadata.
 * NEXT_PUBLIC_SITE_URL can be overridden per environment; the fallback is
 * the illustrative brand domain used across the demo.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://444cafe.com"
).replace(/\/$/, "");

export const siteName = "444 CAFÉ";
export const siteTagline = "More than coffee. A legacy of origin.";
export const siteDescription =
  "Café de especialidad colombiano con trazabilidad completa. Compra café de origen, conoce a los productores y solicita cotizaciones de exportación.";

export const contactChannels = [
  { label: "Ventas nacionales", email: "hola@444cafe.com", detail: "Pedidos, suscripciones y tienda." },
  { label: "Exportaciones", email: "export@444cafe.com", detail: "RFQ, muestras y operaciones internacionales." },
  { label: "Prensa y alianzas", email: "prensa@444cafe.com", detail: "Journal, colaboraciones y marca." },
];

export const demoNotice =
  "Plataforma de demostración: datos, precios, inventarios y certificaciones son ilustrativos y no constituyen oferta vinculante.";
