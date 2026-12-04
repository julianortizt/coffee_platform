"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Check, Clock, Copy, Mail, User } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import { Breadcrumbs, CTABand, SectionHeading, Tag } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import type { JournalPost } from "@/data/types";

function themeLabels(title: string, locale: "es" | "en") {
  const base = locale === "en"
    ? ["Context", "Craft & decisions", "What it means"]
    : ["Contexto", "Oficio y decisiones", "Lo que significa"];
  // Keep deterministic and editorial; avoid overfitting to content.
  if (/export|comercio|international/i.test(title)) return locale === "en" ? ["Operation", "Documents & risk", "Closing the cycle"] : ["Operación", "Documentos y riesgo", "Cerrar el ciclo"];
  if (/v60|prepar|brew/i.test(title)) return locale === "en" ? ["Recipe", "Variables", "Practice"] : ["Receta", "Variables", "Práctica"];
  if (/puntaje|score|sca/i.test(title)) return locale === "en" ? ["What it measures", "Limits", "Useful context"] : ["Qué mide", "Límites", "Contexto útil"];
  return base;
}

export function JournalArticleView({ post, related }: { post: JournalPost; related: JournalPost[] }) {
  const { locale, l } = useLocale();
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const body = useMemo(() => {
    if (locale === "en" && post.bodyEn?.length) return post.bodyEn;
    return post.body;
  }, [locale, post]);

  const title = locale === "en" ? post.titleEn : post.title;
  const excerpt = locale === "en" ? post.excerptEn : post.excerpt;
  const themes = themeLabels(post.title, locale);
  const pullQuote = body[Math.min(1, body.length - 1)] ?? excerpt;
  const url = typeof window !== "undefined" ? window.location.href : `https://444.cafe/journal/${post.slug}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[90] h-[2px] bg-transparent">
        <div className="h-full bg-bronze-500 transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <article className="bg-ivory-100">
        <header className="border-b border-espresso-900/10 bg-ivory-50">
          <div className="container-x py-10 sm:py-14">
            <Breadcrumbs items={[{ label: "Journal", href: "/journal" }, { label: title }]} tone="dark" />
            <div className="max-w-4xl">
              <Tag>{post.category}</Tag>
              <h1 className="display mt-5 text-4xl text-espresso-800 sm:text-6xl lg:text-7xl">{title}</h1>
              <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-espresso-700/85 sm:text-[2rem]">{excerpt}</p>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-espresso-900/10 pt-5 text-[10px] uppercase tracking-[0.16em] text-espresso-500/60">
                <span className="inline-flex items-center gap-2"><User size={12} className="text-bronze-600" />{post.author}</span>
                <span className="inline-flex items-center gap-2"><Calendar size={12} className="text-bronze-600" />{formatDate(post.date, locale === "en" ? "en-US" : "es-CO")}</span>
                <span className="inline-flex items-center gap-2"><Clock size={12} className="text-bronze-600" />{post.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container-x py-10 sm:py-14">
          <Reveal>
            <div className="relative overflow-hidden border border-espresso-900/10">
              <div className="aspect-[16/7] min-h-[260px]">
                <Artwork variant={post.art} className="absolute inset-0" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/25 via-transparent to-transparent" />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <div className="prose-444 max-w-none">
                {body.map((paragraph, i) => (
                  <div key={i}>
                    {i === 0 ? (
                      <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-bronze-600 sm:first-letter:text-7xl">
                        {paragraph}
                      </p>
                    ) : (
                      <p>{paragraph}</p>
                    )}
                    {i === 1 && body.length > 2 ? (
                      <blockquote>{pullQuote}</blockquote>
                    ) : null}
                  </div>
                ))}
                {locale === "en" && !post.bodyEn?.length ? (
                  <p className="mt-8 border border-bronze-500/20 bg-bronze-500/[0.04] px-4 py-3 text-xs text-espresso-500/70">
                    {l("", "Full English translation is being prepared for this article. Showing the original Spanish text.")}
                  </p>
                ) : null}
              </div>

              <div className="mt-12 border-t border-espresso-900/10 pt-8">
                <Link href="/journal" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-700 transition-colors hover:text-bronze-700">
                  <ArrowLeft size={13} /> {l("Volver al Journal", "Back to Journal")}
                </Link>
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="border border-espresso-900/10 bg-ivory-50 p-5">
                <p className="text-[9px] uppercase tracking-[0.22em] text-bronze-700">{l("Compartir", "Share")}</p>
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={copy} className="flex h-10 flex-1 items-center justify-center gap-2 border border-espresso-900/10 text-[10px] uppercase tracking-[0.14em] text-espresso-700 hover:border-bronze-500/30 hover:text-bronze-700">
                    {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? l("Copiado", "Copied") : l("Copiar enlace", "Copy link")}
                  </button>
                  <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`} className="flex h-10 w-10 items-center justify-center border border-espresso-900/10 text-espresso-700 hover:border-bronze-500/30 hover:text-bronze-700" aria-label="Compartir por correo">
                    <Mail size={14} />
                  </a>
                </div>
              </div>

              <div className="border border-espresso-900/10 bg-ivory-50 p-5">
                <p className="text-[9px] uppercase tracking-[0.22em] text-bronze-700">{l("En este artículo", "In this article")}</p>
                <ul className="mt-4 space-y-3">
                  {themes.map((theme, i) => (
                    <li key={theme} className="flex gap-3 text-sm text-espresso-700">
                      <span className="font-serif text-lg leading-none text-bronze-500">0{i + 1}</span>
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-espresso-900/10 bg-ivory-50 p-5">
                <p className="text-[9px] uppercase tracking-[0.22em] text-bronze-700">{l("Autor", "Author")}</p>
                <p className="mt-3 font-serif text-2xl text-espresso-800">{post.author}</p>
                <p className="mt-2 text-sm leading-relaxed text-espresso-600/75">{l("Equipo editorial y técnico de 444 Café. Documentamos origen, proceso y comercio con criterio.", "444 Café's editorial and technical team. We document origin, process and trade with care.")}</p>
              </div>

              <div className="border border-espresso-900/10 bg-espresso-900 p-5 text-ivory-100">
                <p className="text-[9px] uppercase tracking-[0.22em] text-bronze-300">{l("Newsletter", "Newsletter")}</p>
                <p className="mt-3 font-serif text-2xl">Historias de origen.</p>
                <p className="mt-2 text-sm text-ivory-300/65">{l("Una nota al mes, directa y útil.", "One note a month, direct and useful.")}</p>
                <form className="mt-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" className="field-dark" placeholder="tu@correo.com" aria-label="Correo electrónico" />
                  <button type="submit" className="btn-primary w-full btn-sm">Suscribirme</button>
                </form>
              </div>
            </aside>
          </div>
        </div>

        <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
          <div className="container-x">
            <SectionHeading
              eyebrow={l("Seguir leyendo", "Keep reading")}
              title={l("Más historias del Journal", "More stories from the Journal")}
              intro={l("Artículos relacionados por tema, origen o práctica cafetera.", "Articles related by theme, origin or coffee practice.")}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Reveal key={item.slug}>
                  <Link href={`/journal/${item.slug}`} className="group block border border-espresso-900/10 bg-ivory-100/50">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Artwork variant={item.art} className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]" />
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-bronze-700">{item.category}</p>
                      <h3 className="mt-3 font-serif text-2xl leading-tight text-espresso-800">{locale === "en" ? item.titleEn : item.title}</h3>
                      <p className="mt-2 text-sm text-espresso-600/75">{formatDate(item.date, locale === "en" ? "en-US" : "es-CO")} · {item.readTime}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CTABand
          eyebrow={l("Origen y trazabilidad", "Origin and traceability")}
          title={l("Cada historia tiene un lote detrás.", "Every story has a lot behind it.")}
          text={l("Sigue el recorrido desde la finca hasta la taza, con datos, productores y expedientes de trazabilidad.", "Follow the journey from farm to cup, with data, producers and traceability records.")}
          primary={{ href: "/trazabilidad", label: l("Ver trazabilidad", "View traceability") }}
          secondary={{ href: "/cafes", label: l("Explorar cafés", "Explore coffees") }}
          art="contour"
        />
      </article>
    </>
  );
}
