"use client";

import { useId, useState, type FormEvent } from "react";
import { Check, Download, FileText, Lock, ShieldCheck } from "lucide-react";
import type { Lot } from "@/data/types";
import { useLocale } from "@/lib/i18n";
import { uid } from "@/lib/utils";

const documentNamesEn: Record<string, string> = {
  "Ficha técnica del lote": "Lot technical sheet",
  "Análisis físico y humedad": "Physical analysis & moisture",
  "Informe de catación": "Cupping report",
  "Certificado de origen": "Certificate of origin",
  "Lista de empaque": "Packing list",
};

export function LotDocuments({ lot }: { lot: Lot }) {
  const { l } = useLocale();
  const [notice, setNotice] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const nameId = useId();
  const emailId = useId();
  const companyId = useId();
  const errorId = useId();

  const publicDocs = lot.documents.filter((document) => document.visibility === "public");
  const privateDocs = lot.documents.filter((document) => document.visibility === "private");

  function handleRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    if (!name || !email || !company) {
      setFormError(
        l("Completa los tres campos para enviar la solicitud.", "Complete all three fields to send the request."),
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError(l("Revisa el correo electrónico.", "Check the email address."));
      return;
    }
    setFormError(null);
    setReference(uid("ACC"));
    form.reset();
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="card p-6 sm:p-8" aria-labelledby="documentos-publicos">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{l("Expediente público", "Public record")}</p>
            <h3 id="documentos-publicos" className="mt-3 font-serif text-2xl text-espresso-800">
              {l("Documentos del lote", "Lot documents")}
            </h3>
          </div>
          <FileText size={18} className="mt-1 shrink-0 text-bronze-600" aria-hidden="true" />
        </div>

        <ul className="mt-6 divide-y divide-espresso-900/10 border-y border-espresso-900/10">
          {publicDocs.map((document) => {
            const translated = l(document.name, documentNamesEn[document.name] ?? document.name);
            return (
              <li key={`${document.name}-${document.type}`} className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-espresso-900/12 text-bronze-600">
                    <FileText size={14} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm text-espresso-700">{translated}</p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-espresso-500/50">
                      {document.type} · {l("Público", "Public")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      l(
                        `«${translated}» es una vista de demostración. El PDF completo se comparte desde el expediente del lote.`,
                        `“${translated}” is a demo preview. The full PDF is shared from the lot record.`,
                      ),
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 border border-espresso-900/15 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500 hover:text-bronze-700"
                >
                  <Download size={11} aria-hidden="true" />
                  {l("Descargar", "Download")}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 min-h-[38px]" aria-live="polite">
          {notice ? (
            <p className="border-l border-bronze-500/50 pl-3 text-[11px] leading-relaxed text-espresso-500/75">
              {notice}
            </p>
          ) : (
            <p className="text-[11px] leading-relaxed text-espresso-500/55">
              {l(
                "Los documentos públicos se comparten con el comprador y el importador.",
                "Public documents are shared with the buyer and the importer.",
              )}
            </p>
          )}
        </div>
      </section>

      <section className="card-dark grain relative overflow-hidden p-6 text-ivory-100 sm:p-8" aria-labelledby="documentos-privados">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow-light">{l("Acceso restringido", "Restricted access")}</p>
            <h3 id="documentos-privados" className="mt-3 font-serif text-2xl">
              {l("Documentos privados", "Private documents")}
            </h3>
          </div>
          <Lock size={18} className="mt-1 shrink-0 text-bronze-300" aria-hidden="true" />
        </div>

        <ul className="mt-5 space-y-2.5">
          {privateDocs.map((document) => (
            <li
              key={`${document.name}-${document.type}`}
              className="flex items-center justify-between gap-3 border border-ivory-100/12 px-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Lock size={12} className="shrink-0 text-bronze-300/70" aria-hidden="true" />
                <span className="truncate text-xs text-ivory-200/85">
                  {l(document.name, documentNamesEn[document.name] ?? document.name)}
                </span>
              </div>
              <span className="shrink-0 text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">{document.type}</span>
            </li>
          ))}
        </ul>

        {reference ? (
          <div className="mt-6 border border-bronze-400/30 bg-bronze-500/[0.07] p-5" role="status">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-200">
              <ShieldCheck size={14} aria-hidden="true" />
              {l("Solicitud registrada", "Request received")}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ivory-200/75">
              {l(
                "El equipo de calidad revisará la solicitud y responderá al correo indicado. No mostramos acceso simulado a documentos privados.",
                "The quality team will review the request and reply to the email provided. We do not simulate access to private documents.",
              )}
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-300">
              {l("Referencia", "Reference")}: {reference}
            </p>
          </div>
        ) : (
          <form onSubmit={handleRequest} className="mt-6" noValidate>
            <p className="text-xs leading-relaxed text-ivory-300/60">
              {l(
                "Solicita acceso con los datos de tu empresa. La autorización se gestiona con el importador o el comprador del lote.",
                "Request access with your company details. Authorisation is handled with the lot's importer or buyer.",
              )}
            </p>
            <div className="mt-5 grid gap-3">
              <div>
                <label htmlFor={nameId} className="label-dark">
                  {l("Nombre", "Name")}
                </label>
                <input id={nameId} name="name" className="field-dark" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor={emailId} className="label-dark">
                  {l("Correo", "Email")}
                </label>
                <input id={emailId} name="email" type="email" className="field-dark" autoComplete="email" required />
              </div>
              <div>
                <label htmlFor={companyId} className="label-dark">
                  {l("Empresa", "Company")}
                </label>
                <input id={companyId} name="company" className="field-dark" autoComplete="organization" required />
              </div>
            </div>
            {formError ? (
              <p id={errorId} role="alert" className="mt-3 text-[11px] leading-relaxed text-bronze-200">
                {formError}
              </p>
            ) : null}
            <button
              type="submit"
              className="btn btn-primary mt-5 w-full"
              aria-describedby={formError ? errorId : undefined}
            >
              <Check size={13} aria-hidden="true" />
              {l("Solicitar acceso", "Request access")}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
