"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { SectionHeading, Button, TextLink } from "@/components/ui";

export function DistributorsView() {
  const { l } = useLocale();

  return (
    <section className="section-y bg-ivory-50">
      <div className="container-x">
        <SectionHeading
          eyebrow={l("Portal B2B", "B2B Portal")}
          title={l("Comercio mayorista e importadores", "Wholesale and importers")}
          intro={l(
            "Accede a condiciones comerciales, precios por volumen, Incoterms y soporte dedicado para distribuidores y mayoristas.",
            "Access wholesale prices, Incoterms and dedicated support for distributors and importers."
          )}
          action={{ href: "/exportacion/catalogo", label: l("Ver catálogo", "View catalogue") }}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-serif text-2xl text-espresso-800">{l("Mercados principales", "Main Markets")}</h3>
            <ul className="mt-4 space-y-3 text-espresso-600/80">
              <li>{l("Europa", "Europe")}</li>
              <li>{l("Estados Unidos", "United States")}</li>
              <li>{l("Asia", "Asia")}</li>
              <li>{l("América Latina", "Latin America")}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-espresso-800">{l("Productos para B2B", "B2B Products")}</h3>
            <ul className="mt-4 space-y-3 text-espresso-600/80">
              <li>{l("Café verde en grano", "Green coffee in grain")}</li>
              <li>{l("Café tostado", "Roasted coffee")}</li>
              <li>{l("Café molido", "Ground coffee")}</li>
              <li>{l("Microlotes", "Microlots")}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-espresso-800">{l("Condiciones comerciales", "Commercial Terms")}</h3>
            <ul className="mt-4 space-y-3 text-espresso-600/80">
              <li>{l("FOB, CFR, CIF", "FOB, CFR, CIF")}</li>
              <li>{l("MOQ por presentación", "MOQ per presentation")}</li>
              <li>{l("Incoterms 2020", "Incoterms 2020")}</li>
              <li>{l("País destino", "Destination country")}</li>
            </ul>
          </div>
        </div>

        <section className="mt-12 border-t border-espresso-900/10 pt-10">
          <h3 className="font-serif text-xl text-espresso-800 mb-4">{l("Soporte dedicado", "Dedicated Support")}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-espresso-600/80">{l("Asignación de ejecutivo comercial", "Commercial executive assignment")}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-espresso-500/60">Tu contacto directo para consultas, cotizaciones y seguimiento de pedidos.</p>
            </div>
            <div>
              <p className="text-espresso-600/80">{l("Documentación técnica", "Technical Documentation")}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-espresso-500/60">Fichas de producto, análisis sensorial, certificaciones y lotes disponibles.</p>
            </div>
          </div>
        </section>

        <div className="mt-12 border-t border-espresso-900/10 pt-10">
          <h3 className="font-serif text-xl text-espresso-800 mb-4">{l("Solicitud de cotización B2B", "B2B Quotation Request")}</h3>
          <p className="text-espresso-600/80 mb-4">{l("Completa el formulario para solicitar una cotización personalizada. Nuestro equipo responderá en un plazo de 48 horas hábiles.", "Fill out the form to request a customized quotation. Our team will reply within 48 business hours.")}</p>
          <Button href="/exportacion/cotizacion" variant="primary">
            {l("Solicitar cotización", "Request quotation")}
            <ArrowRight size={13} aria-hidden="true" className="ml-2"/>
          </Button>
          <TextLink href="/contacto" arrow={false}>
            {l("Contactar directamente", "Contact directly")}
          </TextLink>
        </div>
      </div>
    </section>
  );
}