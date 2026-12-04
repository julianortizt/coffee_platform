"use client";

import { FileQuestion } from "lucide-react";
import { LotLookup } from "@/components/origin/lot-lookup";
import { Button, Eyebrow } from "@/components/ui";
import { useLocale } from "@/lib/i18n";

export function LotNotFound({ code }: { code: string }) {
  const { l } = useLocale();

  return (
    <section className="bg-ivory-100 section-y">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>{l("Pasaporte de lote", "Lot passport")}</Eyebrow>
            <h1 className="display mt-5 text-4xl text-espresso-800 sm:text-6xl">
              {l("No encontramos", "We couldn't find")}
              <br />
              <span className="italic">{l("ese lote", "that lot")}</span>
            </h1>
            <p className="lead mt-6 max-w-md">
              {l(
                "El código no corresponde a un expediente publicado. Revisa los caracteres o consulta uno de los lotes de ejemplo.",
                "The code does not match a published record. Check the characters or try one of the sample lots.",
              )}
            </p>
            <div className="mt-7 inline-flex items-center gap-3 border border-espresso-900/15 bg-ivory-50 px-4 py-3">
              <FileQuestion size={15} className="text-bronze-600" aria-hidden="true" />
              <span className="break-all font-mono text-sm tracking-[0.08em] text-espresso-700">
                {code.toUpperCase()}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/trazabilidad" variant="dark">
                {l("Volver al buscador", "Back to the lookup")}
              </Button>
              <Button href="/origen" variant="outline">
                {l("Explorar orígenes", "Explore origins")}
              </Button>
            </div>
          </div>

          <div className="card p-6 sm:p-9">
            <p className="eyebrow">{l("Consulta pública", "Public lookup")}</p>
            <h2 className="mt-3 font-serif text-3xl text-espresso-800">
              {l("Prueba con otro código", "Try another code")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-espresso-600/75">
              {l(
                "Los códigos tienen el formato 444-REG-AÑO-NÚMERO.",
                "Codes follow the format 444-REG-YEAR-NUMBER.",
              )}
            </p>
            <LotLookup className="mt-7" />
            <p className="mt-6 border-t border-espresso-900/10 pt-5 text-[11px] leading-relaxed text-espresso-500/65">
              {l(
                "Si el código aparece impreso en tu empaque y no lo encontramos, escríbenos desde la página de contacto.",
                "If the code is printed on your bag and we can't find it, write to us from the contact page.",
              )}
            </p>
            <Button href="/contacto" variant="ghost" className="mt-3 px-0">
              {l("Ir a contacto", "Go to contact")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
