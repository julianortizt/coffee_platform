import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/lib/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartDrawer } from "@/components/cart-drawer";

export const metadata: Metadata = {
  metadataBase: new URL("https://444cafe.com"),
  title: {
    default: "444 CAFÉ — More than coffee. A legacy of origin.",
    template: "%s · 444 CAFÉ",
  },
  description:
    "Café de especialidad colombiano con trazabilidad completa. Compra café de origen, conoce a los productores y solicita cotizaciones de exportación.",
  keywords: [
    "444 café",
    "café colombiano",
    "café de especialidad",
    "specialty coffee",
    "Colombian coffee exporter",
    "café verde",
    "green coffee supplier",
    "trazabilidad café",
  ],
  authors: [{ name: "444 CAFÉ" }],
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["en_US"],
    url: "https://444cafe.com",
    siteName: "444 CAFÉ",
    title: "444 CAFÉ — More than coffee. A legacy of origin.",
    description:
      "Origen, tradición, carácter y excelencia. Café de especialidad colombiano para consumidores, distribuidores e importadores.",
  },
  twitter: {
    card: "summary_large_image",
    title: "444 CAFÉ",
    description: "More than coffee. A legacy of origin.",
  },
  icons: {
    icon: "/brand/444-emblem.png",
    apple: "/brand/444-emblem.png",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#24160F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          <SiteHeader />
          <main id="contenido">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
