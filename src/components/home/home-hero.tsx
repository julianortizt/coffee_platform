"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Emblem } from "@/components/emblem";
import { Glyph444, LotSeal, PaperTexture } from "@/components/identity";
import { Button, Eyebrow, Stat } from "@/components/ui";
import { useLocale } from "@/lib/i18n";

const stats = [
  { value: "1.600–2.200", labelEs: "msnm · altitud de cultivo", labelEn: "masl · growing altitude" },
  { value: "6", labelEs: "orígenes colombianos", labelEn: "Colombian origins" },
  { value: "88–90,5", labelEs: "puntos SCA", labelEn: "SCA points" },
  { value: "8", labelEs: "mercados objetivo", labelEn: "target markets" },
];

export function HomeHero() {
  const { l } = useLocale();

  return (
    <section className="grain relative isolate flex min-h-[60svh] flex-col justify-between overflow-hidden bg-espresso-950 text-ivory-100 lg:min-h-[60vh]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Artwork variant="beans" className="absolute inset-0 h-full w-full opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_26%_16%,rgba(184,137,77,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/88 to-espresso-950/40" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-espresso-950 via-espresso-950/70 to-transparent" />
        <div className="absolute -left-40 top-1/3 h-px w-[70%] rotate-[-12deg] bg-gradient-to-r from-transparent via-bronze-500/35 to-transparent" />
        <Glyph444 className="absolute -left-20 top-1/2 w-[600px] max-w-[70vw] -translate-y-1/2 text-bronze-300/[0.06]" />
        <PaperTexture className="opacity-[0.09] mix-blend-soft-light" />
      </div>

      <div className="container-x relative z-10 grid flex-1 items-center gap-10 py-8 sm:py-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 lg:py-12">
        <div>
          <div className="mb-4 hidden items-center gap-4 sm:flex lg:hidden">
            <Emblem className="h-16 w-16" priority />
            <div>
              <p className="font-serif text-2xl tracking-[0.2em] text-ivory-100">444</p>
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-bronze-300">
                {l("Café de origen", "Single-origin coffee")}
              </p>
            </div>
          </div>

          <Eyebrow tone="light">
            {l(
              "Origen · Tradición · Carácter · Excelencia",
              "Origin · Tradition · Character · Excellence",
            )}
          </Eyebrow>

          <h1 className="display mt-5 text-[2.7rem] leading-[0.94] text-ivory-50 sm:text-5xl lg:text-[3.9rem] xl:text-[4.4rem]">
            {l("Más que café.", "More than coffee.")}
            <br />
            <span className="display-italic text-bronze-300">{l("Un legado", "A legacy")}</span>{" "}
            {l("de origen.", "of origin.")}
          </h1>

          <p className="lead-light mt-5 max-w-xl text-[15px] leading-relaxed">
            {l(
              "Café de especialidad colombiano con trazabilidad completa: del lote y el productor hasta la taza, la tienda y el puerto de destino. Seleccionamos poco, tostamos con intención y documentamos todo.",
              "Colombian specialty coffee with full traceability: from the lot and the producer to the cup, the shop and the port of destination. We select little, roast with intention and document everything.",
            )}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/cafes" variant="primary" size="lg" icon={<ArrowUpRight size={14} />}>
              {l("Descubrir nuestros cafés", "Explore our coffees")}
            </Button>
            <Button href="/historia" variant="outline-light" size="lg" icon={<ArrowRight size={14} />}>
              {l("Conocer nuestra historia", "Discover our story")}
            </Button>
          </div>

          <div className="mt-6 hidden items-start gap-3 sm:flex">
            <span className="mt-2.5 h-px w-8 shrink-0 bg-bronze-500/60" aria-hidden="true" />
            <p className="max-w-sm -rotate-1 font-serif text-lg italic leading-snug text-ivory-200/90">
              {l(
                "«El origen no se declara: se demuestra lote a lote.»",
                "“Origin is not declared: it is proven lot by lot.”",
              )}
            </p>
          </div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-[270px] lg:block xl:max-w-[320px]">
          <div className="relative aspect-[4/5] overflow-hidden border border-bronze-500/30 shadow-[0_50px_110px_-45px_rgba(0,0,0,0.85)]">
            <Artwork variant="mountains" className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/12 to-transparent" />
            <span className="pointer-events-none absolute left-3 top-3 h-6 w-6 border-l border-t border-bronze-300/70" aria-hidden="true" />
            <span className="pointer-events-none absolute right-3 top-3 h-6 w-6 border-r border-t border-bronze-300/70" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 border-b border-l border-bronze-300/70" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-bronze-300/70" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <Eyebrow tone="light">{l("Origen Colombia", "Origin Colombia")}</Eyebrow>
              <p className="mt-2 font-serif text-xl leading-[1.15] text-ivory-50">
                {l("Laderas de 1.600 a 2.200 metros.", "Slopes from 1,600 to 2,200 metres.")}
              </p>
              <div className="mt-3 flex items-end justify-between gap-2 border-t border-ivory-100/20 pt-3">
                <span className="min-w-0 text-[9.5px] leading-tight uppercase tracking-[0.1em] text-ivory-200/80">
                  {l("Seis territorios · lote a lote", "Six territories · lot by lot")}
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-bronze-300" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="absolute -left-6 -top-6 flex h-20 w-20 items-center justify-center rounded-full border border-bronze-400/40 bg-espresso-950/85 shadow-[0_0_40px_rgba(184,137,77,0.18)] backdrop-blur">
            <Emblem className="h-12 w-12" ring={false} priority />
          </div>
          <LotSeal
            code="444-HUI-2026"
            className="absolute -bottom-20 -left-16 h-20 w-20 rounded-full bg-espresso-950/70 p-1.5 text-bronze-300/80 backdrop-blur-sm"
          />
          <p className="absolute -bottom-7 right-0 text-[10.5px] uppercase tracking-[0.18em] text-bronze-300/90">
            {l("Est. 2019 · Cali", "Est. 2019 · Cali")}
          </p>
        </div>
      </div>

      <div className="relative z-10 border-t border-ivory-100/10 bg-espresso-950/45">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-5 py-5 sm:grid-cols-4 sm:py-6">
          {stats.map((stat) => (
            <Stat key={stat.value} value={stat.value} label={l(stat.labelEs, stat.labelEn)} />
          ))}
        </div>
      </div>
    </section>
  );
}
