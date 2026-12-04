"use client";

import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin, Star } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import { SectionHeading, Tag } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import type { Farm, Lot, Product, Region } from "@/data/types";
import { formatDate } from "@/lib/utils";
import { formatScore, localizeLotStatus } from "@/components/commerce/product-copy";

export function OriginSection({
  product,
  lot,
  farm,
  region,
}: {
  product: Product;
  lot?: Lot;
  farm?: Farm;
  region?: Region;
}) {
  const { l, locale } = useLocale();
  const dateLocale = locale === "en" ? "en-GB" : "es-CO";
  const regionDescription = region ? (locale === "en" ? region.descriptionEn : region.description) : null;

  return (
    <section id="origen" className="relative isolate scroll-mt-24 overflow-hidden bg-espresso-950 text-ivory-100">
      <Artwork variant="contour" className="absolute inset-0 opacity-[0.14]" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/92 to-espresso-950/55" />

      <div className="container-x relative py-14 sm:py-16">
        <SectionHeading
          tone="light"
          eyebrow={`05 — ${l("Origen & trazabilidad", "Origin & traceability")}`}
          title={l("Del lote a tu taza", "From the lot to your cup")}
          intro={l(
            "Cada bolsa pertenece a un lote identificable. Puedes seguir su recorrido desde la finca hasta la fecha de tostión.",
            "Every bag belongs to an identifiable lot. Follow its journey from the farm to the roast date.",
          )}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            {farm ? (
              <Link
                href={`/productores/${farm.slug}`}
                className="group relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden border border-ivory-100/12 p-7 transition-colors hover:border-bronze-400/45 sm:p-9"
              >
                <Artwork
                  variant={farm.art}
                  className="absolute inset-0 opacity-45 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/55 to-espresso-950/10" />
                <div className="relative">
                  <p className="eyebrow-light">{l("Finca & productor", "Farm & producer")}</p>
                  <div className="mt-3 flex items-end justify-between gap-6">
                    <div>
                      <h3 className="display text-3xl sm:text-4xl">{farm.name}</h3>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-ivory-300/70">
                        <MapPin size={12} className="text-bronze-400" />
                        {farm.municipality}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="mb-1 shrink-0 text-bronze-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <div className="mt-5 grid gap-4 border-t border-ivory-100/15 pt-4 sm:grid-cols-3">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                        {l("Productor", "Producer")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">{farm.producer}</p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                        {l("Altitud", "Altitude")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">{farm.altitude}</p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.18em] text-ivory-300/40">
                        {l("Desde", "Since")}
                      </p>
                      <p className="mt-1 text-xs text-ivory-100">{farm.since}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden border border-ivory-100/12 p-7 sm:p-9">
                <Artwork variant={product.art} className="absolute inset-0 opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/60 to-transparent" />
                <div className="relative">
                  <p className="eyebrow-light">{l("Origen", "Origin")}</p>
                  <h3 className="display mt-3 text-3xl">{product.origin.farm}</h3>
                  <p className="mt-2 text-xs text-ivory-300/70">{product.origin.region}</p>
                </div>
              </div>
            )}
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={80}>
              <div className="border border-ivory-100/12 bg-ivory-100/[0.03] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.22em] text-bronze-300/80">
                      {l("Región", "Region")}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-ivory-100">{product.origin.region}</h3>
                  </div>
                  {region ? (
                    <Link
                      href={`/origen/${region.slug}`}
                      className="inline-flex items-center gap-1.5 border-b border-bronze-400/40 pb-1 text-[9px] uppercase tracking-[0.16em] text-bronze-300 transition-colors hover:text-bronze-200"
                    >
                      {l("Explorar", "Explore")}
                      <ArrowUpRight size={11} />
                    </Link>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ivory-300/65">
                  {regionDescription ??
                    l(
                      "Un territorio de laderas, altura y tradición cafetera.",
                      "A territory of slopes, altitude and coffee tradition.",
                    )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Tag tone="light">{product.origin.variety}</Tag>
                  <Tag tone="light">{product.origin.altitude}</Tag>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="border border-bronze-400/30 bg-espresso-900 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.22em] text-bronze-300/80">
                      {l("Expediente del lote", "Lot record")}
                    </p>
                    <p className="mt-2 font-serif text-2xl text-ivory-100">{product.origin.lot}</p>
                  </div>
                  {lot ? <Tag tone="light">{localizeLotStatus(lot.status, locale)}</Tag> : null}
                </div>

                {lot ? (
                  <>
                    <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-ivory-100/12 pt-4">
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">
                          {l("Cosecha", "Harvest")}
                        </dt>
                        <dd className="mt-1 text-[11px] text-ivory-100/90">{formatDate(lot.harvestDate, dateLocale)}</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">
                          {l("Tostión", "Roast")}
                        </dt>
                        <dd className="mt-1 text-[11px] text-ivory-100/90">{formatDate(lot.roastDate, dateLocale)}</dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">
                          {l("Disponible", "Available")}
                        </dt>
                        <dd className="mt-1 text-[11px] text-ivory-100/90">
                          {lot.availableKg} / {lot.quantityKg} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[8px] uppercase tracking-[0.16em] text-ivory-300/40">
                          {l("Puntaje", "Score")}
                        </dt>
                        <dd className="mt-1 text-[11px] text-ivory-100/90">
                          {formatScore(lot.score, locale)} pts
                        </dd>
                      </div>
                    </dl>
                    <Link
                      href={`/trazabilidad/${lot.code}`}
                      className="mt-5 flex items-center justify-between border-t border-ivory-100/12 pt-4 text-[9px] uppercase tracking-[0.18em] text-bronze-300 transition-colors hover:text-bronze-200"
                    >
                      {l("Ver trazabilidad completa", "View full traceability")}
                      <ArrowUpRight size={13} />
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-sm leading-relaxed text-ivory-300/65">
                      {l(
                        "Este producto se compone de una selección de lotes trazables. Consulta el expediente completo por código de lote.",
                        "This product is made from a selection of traceable lots. Look up the full record by lot code.",
                      )}
                    </p>
                    <Link
                      href={`/trazabilidad/${product.origin.lot}`}
                      className="mt-5 flex items-center justify-between border-t border-ivory-100/12 pt-4 text-[9px] uppercase tracking-[0.18em] text-bronze-300 transition-colors hover:text-bronze-200"
                    >
                      {l("Consultar trazabilidad", "Check traceability")}
                      <ArrowUpRight size={13} />
                    </Link>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    name: "Camila Restrepo",
    city: "Bogotá",
    date: "2026-04-18",
    rating: 5,
    verified: true,
    titleEs: "Una taza que se recuerda",
    titleEn: "A cup worth remembering",
    bodyEs:
      "Lo preparé en V60 y el perfil floral apareció desde el primer sorbo. La trazabilidad del lote le da otra dimensión a la compra.",
    bodyEn:
      "I brewed it on a V60 and the floral profile appeared from the first sip. The lot traceability gives the purchase another dimension.",
  },
  {
    name: "Andrés Villalba",
    city: "Medellín",
    date: "2026-03-02",
    rating: 5,
    verified: true,
    titleEs: "Dulzor limpio y final largo",
    titleEn: "Clean sweetness and a long finish",
    bodyEs:
      "Es un café muy equilibrado. El dulzor no se vuelve empalagoso y el retrogusto dura varios minutos. El empaque llegó impecable.",
    bodyEn:
      "A very balanced coffee. The sweetness never becomes cloying and the finish lasts for minutes. The packaging arrived impeccable.",
  },
  {
    name: "Sophie Marchand",
    city: "Lyon",
    date: "2026-02-11",
    rating: 4,
    verified: true,
    titleEs: "Excelente para explorar origen colombiano",
    titleEn: "Excellent for exploring Colombian origin",
    bodyEs:
      "Compré la caja de degustación y terminé pidiendo dos bolsas más. La guía de cata ayuda mucho a entender las diferencias entre regiones.",
    bodyEn:
      "I bought the tasting box and ended up ordering two more bags. The tasting guide really helps to understand the differences between regions.",
  },
];

export function ReviewsSection() {
  const { l, locale } = useLocale();
  const average = REVIEWS.reduce((sum, review) => sum + review.rating, 0) / REVIEWS.length;

  return (
    <section id="resenas" className="scroll-mt-24 bg-ivory-100">
      <div className="container-x py-14 sm:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={`06 — ${l("Reseñas", "Reviews")}`}
            title={l("Lo que dicen quienes ya lo probaron", "What those who tried it say")}
            intro={l(
              "Reseñas verificadas de compras realizadas en la tienda 444.",
              "Verified reviews from purchases made in the 444 shop.",
            )}
          />
          <div className="flex items-center gap-4 border-l border-bronze-500/30 pl-5">
            <p className="font-serif text-4xl text-espresso-800">
              {locale === "en" ? average.toFixed(1) : average.toFixed(1).replace(".", ",")}
            </p>
            <div>
              <div className="flex gap-0.5 text-bronze-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={12}
                    className={index < Math.round(average) ? "fill-bronze-500" : "fill-transparent"}
                  />
                ))}
              </div>
              <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-espresso-500/60">
                {REVIEWS.length} {l("reseñas verificadas", "verified reviews")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.name} delay={index * 70}>
              <article className="flex h-full flex-col border border-espresso-900/10 bg-ivory-50 p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-0.5 text-bronze-500">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        size={11}
                        className={starIndex < review.rating ? "fill-bronze-500" : "fill-transparent opacity-35"}
                      />
                    ))}
                  </div>
                  {review.verified ? (
                    <span className="inline-flex items-center gap-1 text-[8px] uppercase tracking-[0.14em] text-forest-700">
                      <BadgeCheck size={12} />
                      {l("Verificada", "Verified")}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-serif text-xl leading-snug text-espresso-800">
                  {locale === "en" ? review.titleEn : review.titleEs}
                </h3>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-espresso-600/80">
                  {locale === "en" ? review.bodyEn : review.bodyEs}
                </p>
                <div className="mt-5 border-t border-espresso-900/10 pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-700">
                    {review.name}
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-espresso-500/50">
                    {review.city} · {formatDate(review.date, locale === "en" ? "en-GB" : "es-CO")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
