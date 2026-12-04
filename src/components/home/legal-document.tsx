import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

export function LegalDocument({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  crossLink,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  updated: string;
  sections: LegalSection[];
  crossLink: { href: string; label: string };
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        art="contour"
        size="md"
        breadcrumbs={[{ label: "Legal" }]}
      />

      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-12 lg:grid-cols-[0.3fr_0.7fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">En esta página</p>
            <nav aria-label="Contenido del documento" className="mt-4 border-t border-espresso-900/15">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-baseline gap-3 border-b border-espresso-900/10 py-2.5 text-[11px] leading-snug text-espresso-600/75 transition-colors hover:text-bronze-700"
                >
                  <span className="w-5 shrink-0 font-serif text-sm text-bronze-600/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </a>
              ))}
            </nav>

            <div className="mt-6 border border-espresso-900/10 bg-ivory-50 p-4">
              <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/55">
                Última actualización
              </p>
              <p className="mt-1 font-serif text-base text-espresso-800">{updated}</p>
              <p className="mt-2 text-[10px] leading-relaxed text-espresso-500/60">
                Documento redactado conforme a la normativa colombiana vigente.
              </p>
            </div>

            <Link
              href={crossLink.href}
              className="group mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-700 transition-colors hover:text-bronze-600"
            >
              <span className="border-b border-current pb-1">{crossLink.label}</span>
              <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </aside>

          <div className="max-w-2xl">
            <div className="prose-444">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2>{section.title}</h2>
                  {section.body}
                </section>
              ))}
            </div>

            <div className="mt-14 border-t border-espresso-900/15 pt-6">
              <p className="text-[10px] uppercase leading-relaxed tracking-[0.16em] text-espresso-500/55">
                Última actualización: {updated} · 444 CAFÉ S.A.S. · Cali, Colombia
              </p>
              <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-espresso-500/60">
                Este documento forma parte de una plataforma de demostración. Los datos
                comerciales, precios, inventarios y certificaciones son ilustrativos y no
                constituyen una oferta vinculante. Para consultas jurídicas o comerciales
                escribe a{" "}
                <a
                  href="mailto:hola@444cafe.com"
                  className="underline decoration-bronze-500/60 underline-offset-2 hover:text-bronze-700"
                >
                  hola@444cafe.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
