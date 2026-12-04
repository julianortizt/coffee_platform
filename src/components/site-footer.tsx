"use client";

import Link from "next/link";
import { Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { Logo } from "@/components/emblem";
import { NewsletterForm } from "@/components/newsletter-form";
import { useLocale } from "@/lib/i18n";

export function SiteFooter() {
  const { l } = useLocale();

  const columns = [
    {
      title: l("Explorar", "Explore"),
      links: [
        { label: l("Nuestra historia", "Our history"), href: "/historia" },
        { label: l("Nuestros cafés", "Our coffees"), href: "/cafes" },
        { label: l("Origen y trazabilidad", "Origin & traceability"), href: "/origen" },
        { label: l("Del cultivo a la taza", "From crop to cup"), href: "/proceso" },
        { label: l("Calidad", "Quality"), href: "/calidad" },
        { label: "Journal", href: "/journal" },
      ],
    },
    {
      title: l("Comercio", "Trade"),
      links: [
        { label: l("Tienda", "Shop"), href: "/tienda" },
        { label: l("Exportación", "Export"), href: "/exportacion" },
        { label: l("Catálogo de exportación", "Export catalogue"), href: "/exportacion/catalogo" },
        { label: l("Solicitar cotización", "Request a quote"), href: "/exportacion/cotizacion" },
        { label: l("Calculadora comercial", "Trade calculator"), href: "/exportacion/calculadora" },
        { label: l("Distribuidores", "Wholesale"), href: "/distribuidores" },
      ],
    },
    {
      title: l("Compañía", "Company"),
      links: [
        { label: l("Contacto", "Contact"), href: "/contacto" },
        { label: l("Mi cuenta", "My account"), href: "/cuenta" },
        { label: l("Trazabilidad QR", "QR traceability"), href: "/trazabilidad" },
        { label: "Business Center", href: "/admin" },
        { label: l("Privacidad", "Privacy"), href: "/legal/privacidad" },
        { label: l("Términos y cookies", "Terms & cookies"), href: "/legal/terminos" },
      ],
    },
  ];

  return (
    <footer className="relative bg-espresso-950 text-ivory-300">
      <div className="border-b border-ivory-100/10">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:py-16">
          <div>
            <p className="eyebrow-light">444 Journal</p>
            <h2 className="display mt-3 text-3xl text-ivory-100 sm:text-4xl">
              {l("Historias de origen, cada mes.", "Stories of origin, every month.")}
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-ivory-200/80">
              {l(
                "Cosechas, productores, procesos y cultura cafetera. Sin ruido, solo lo que importa.",
                "Harvests, producers, processes and coffee culture. No noise, only what matters.",
              )}
            </p>
          </div>
          <div className="lg:justify-self-end">
            <NewsletterForm />
            <p className="mt-4 text-[10.5px] uppercase tracking-[0.12em] text-ivory-200/60">
              {l("Sin spam. Cancela cuando quieras.", "No spam. Unsubscribe anytime.")}
            </p>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <Logo />
          <p className="mt-5 max-w-xs font-serif text-xl leading-snug text-ivory-200/85">
            {l("Más que café. Un legado de origen.", "More than coffee. A legacy of origin.")}
          </p>
          <p className="mt-4 max-w-sm text-[13.5px] leading-[1.7] text-ivory-200/75">
            {l(
              "Café de especialidad colombiano con trazabilidad completa: del productor y el lote hasta la taza y el puerto de destino.",
              "Colombian specialty coffee with full traceability: from the producer and the lot to the cup and the port of destination.",
            )}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: Instagram, label: "Instagram", href: "#" },
              { icon: Linkedin, label: "LinkedIn", href: "#" },
              { icon: Youtube, label: "YouTube", href: "#" },
              { icon: Mail, label: "Email", href: "mailto:hola@444cafe.com" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center border border-ivory-100/20 text-ivory-200/80 transition-colors hover:border-bronze-400 hover:text-bronze-300"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-[10.5px] uppercase tracking-[0.12em] text-ivory-200/65">
            <span className="h-1 w-1 rounded-full bg-bronze-400" />
            {l("Cali · Colombia · Origen y exportación", "Cali · Colombia · Origin and export")}
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze-300">{column.title}</p>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-[12.5px] leading-[1.7] text-ivory-200/80 transition-colors hover:text-ivory-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-ivory-100/10">
        <div className="container-x flex flex-col gap-3 py-5 text-[10.5px] uppercase tracking-[0.1em] text-ivory-200/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 444 CAFÉ. {l("Todos los derechos reservados.", "All rights reserved.")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{l("Plataforma de demostración · Datos ilustrativos", "Demo platform · Illustrative data")}</span>
            <span className="hidden h-3 w-px bg-ivory-100/15 sm:block" />
            <span>{l("Diseñado en Colombia", "Designed in Colombia")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
