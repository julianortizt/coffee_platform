"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Clock, Mail, Search, User } from "lucide-react";
import { useMemo, useState } from "react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import { Button, CTABand, Eyebrow, PageHero, Tag } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { journalCategories } from "@/data/journal";
import type { JournalPost } from "@/data/types";

export function JournalIndexView({ posts }: { posts: JournalPost[] }) {
  const { l, locale } = useLocale();
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");

  const featured = posts.find((p) => p.featured) ?? posts[0];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (p.slug === featured.slug) return false;
      const matchesCategory = category === "Todos" || p.category === category;
      const title = (locale === "en" ? p.titleEn : p.title).toLowerCase();
      const excerpt = (locale === "en" ? p.excerptEn : p.excerpt).toLowerCase();
      const matchesQuery = !q || title.includes(q) || excerpt.includes(q) || p.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, featured.slug, category, query, locale]);

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={<>Historias de <span className="display-italic">origen.</span></>}
        intro={l(
          "Cultura cafetera, oficio, territorio y comercio internacional. Un archivo editorial para entender lo que hay detrás de cada taza y de cada operación.",
          "Coffee culture, craft, territory and international trade. An editorial archive to understand what lies behind every cup and every operation.",
        )}
        art="cupping"
        breadcrumbs={[{ label: "Journal" }]}
      />

      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <Reveal>
            <Link href={`/journal/${featured.slug}`} className="group grid overflow-hidden border border-espresso-900/10 bg-ivory-50 lg:grid-cols-[1.05fr_.95fr]">
              <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
                <Artwork variant={featured.art} className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/45 via-transparent to-transparent" />
                <div className="absolute left-5 top-5"><Tag tone="light">{featured.category}</Tag></div>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <p className="text-[10px] uppercase tracking-[0.22em] text-bronze-700">{l("Artículo destacado", "Featured article")}</p>
                <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">{locale === "en" ? featured.titleEn : featured.title}</h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-espresso-600/85 sm:text-base">{locale === "en" ? featured.excerptEn : featured.excerpt}</p>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-espresso-500/60">
                  <span className="inline-flex items-center gap-2"><User size={12} className="text-bronze-600" />{featured.author}</span>
                  <span className="inline-flex items-center gap-2"><Calendar size={12} className="text-bronze-600" />{formatDate(featured.date, locale === "en" ? "en-US" : "es-CO")}</span>
                  <span className="inline-flex items-center gap-2"><Clock size={12} className="text-bronze-600" />{featured.readTime}</span>
                </div>
                <div className="mt-8">
                  <span className="link-underline text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso-800">{l("Leer artículo", "Read article")}</span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-ivory-50 pt-0">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-espresso-900/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>{l("Archivo editorial", "Editorial archive")}</Eyebrow>
                <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">{l("Explorar el Journal", "Explore the Journal")}</h2>
              </div>
              <label className="flex h-11 w-full max-w-sm items-center gap-2 border border-espresso-900/10 bg-ivory-100 px-3">
                <Search size={14} className="text-bronze-600" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={l("Buscar por título, tema o categoría", "Search by title, topic or category")}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-espresso-500/45"
                />
              </label>
            </div>
          </Reveal>

          <div className="mt-6 flex flex-wrap gap-2">
            {journalCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`border px-3 py-2 text-[10px] uppercase tracking-[0.16em] transition-colors ${category === cat ? "border-bronze-500/40 bg-bronze-500/10 text-bronze-700" : "border-espresso-900/10 text-espresso-500/70 hover:border-bronze-500/30 hover:text-espresso-800"}`}
              >
                {cat === "Todos" ? l("Todos", "All") : cat}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-espresso-500/55">{filtered.length} {l("artículos", "articles")}</p>

          {filtered.length === 0 ? (
            <div className="mt-10 border border-dashed border-espresso-900/15 bg-ivory-100/40 px-6 py-14 text-center">
              <p className="font-serif text-3xl text-espresso-800">{l("No hay artículos para esta búsqueda", "No articles match this search")}</p>
              <p className="mt-3 text-sm text-espresso-500/70">{l("Prueba otra categoría o ajusta el término de búsqueda.", "Try another category or adjust your search term.")}</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-12">
              {filtered.map((post, i) => {
                const large = i < 2;
                return (
                  <Reveal key={post.slug} delay={i * 60} className={large ? "xl:col-span-6" : "xl:col-span-4"}>
                    <Link href={`/journal/${post.slug}`} className="group flex h-full flex-col border border-espresso-900/10 bg-ivory-100/60 transition-colors hover:bg-ivory-50">
                      <div className={large ? "relative aspect-[16/10] overflow-hidden" : "relative aspect-[4/3] overflow-hidden"}>
                        <Artwork variant={post.art} className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/30 to-transparent" />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-espresso-500/55">
                          <span className="text-bronze-700">{post.category}</span>
                          <span>{formatDate(post.date, locale === "en" ? "en-US" : "es-CO")}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className={`mt-4 font-serif leading-tight text-espresso-800 ${large ? "text-3xl sm:text-[2rem]" : "text-2xl"}`}>{locale === "en" ? post.titleEn : post.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso-600/75">{locale === "en" ? post.excerptEn : post.excerpt}</p>
                        <div className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-700 transition-colors group-hover:text-bronze-700">
                          {l("Leer artículo", "Read article")} <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-espresso-900 py-20 text-ivory-100">
        <Artwork variant="contour" className="absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/90 to-espresso-950/50" />
        <div className="container-x relative z-10 grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-end">
          <div>
            <Eyebrow tone="light">{l("Newsletter", "Newsletter")}</Eyebrow>
            <h2 className="display mt-4 text-4xl sm:text-5xl">{l("Historias de origen, cada mes.", "Stories of origin, every month.")}</h2>
            <p className="lead-light mt-5 max-w-xl">{l("Cosechas, procesos, cultura cafetera y comercio internacional. Sin ruido, solo contenido útil.", "Harvests, processes, coffee culture and international trade. No noise, only useful content.")}</p>
          </div>
          <form className="border border-ivory-100/10 bg-ivory-100/[0.03] p-5 sm:p-6" onSubmit={(e) => e.preventDefault()}>
            <label className="label-dark" htmlFor="journal-newsletter">Correo electrónico</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input id="journal-newsletter" type="email" className="field-dark" placeholder="tu@correo.com" />
              <Button type="submit" variant="primary" icon={<Mail size={14} />} className="sm:shrink-0">{l("Suscribirme", "Subscribe")}</Button>
            </div>
            <p className="mt-3 text-xs text-ivory-300/45">{l("Demostración. No se envían correos reales.", "Demo. No real emails are sent.")}</p>
          </form>
        </div>
      </section>

      <CTABand
        eyebrow={l("Del artículo a la taza", "From article to cup")}
        title={l("Conoce el origen detrás de las historias.", "Know the origin behind the stories.")}
        text={l("Explora los cafés, las regiones y la trazabilidad que dan contexto a cada publicación del Journal.", "Explore the coffees, regions and traceability that give context to every Journal publication.")}
        primary={{ href: "/cafes", label: l("Explorar cafés", "Explore coffees") }}
        secondary={{ href: "/origen", label: l("Ver origen", "See origin") }}
        art="mountains"
      />
    </>
  );
}
