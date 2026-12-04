"use client";

import { Artwork } from "@/components/artwork";
import { BagPack } from "@/components/bag-pack";
import { useLocale } from "@/lib/i18n";
import type { Product } from "@/data/types";
import { formatScore, productFamilyLabel } from "@/components/commerce/product-copy";

export function ProductStage({ product, weightLabel }: { product: Product; weightLabel: string }) {
  const { l, locale } = useLocale();
  const notes = locale === "en" ? product.notesEn : product.notes;
  const family = productFamilyLabel(product, locale);

  return (
    <div className="lg:sticky lg:top-24">
      <div className="grain relative overflow-hidden border border-espresso-900/12 bg-gradient-to-b from-ivory-200 via-ivory-100 to-ivory-300/70">
        <Artwork variant={product.art} className="absolute inset-0 opacity-[0.08]" label={product.name} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(255,255,255,0.78),transparent_66%)]" />

        <div className="relative flex items-start justify-between gap-4 px-5 pt-5 sm:px-7">
          <span className="border border-bronze-500/35 bg-ivory-50/75 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-bronze-700 backdrop-blur-sm">
            {family}
          </span>
          <div className="text-right leading-none">
            <p className="font-serif text-[2.6rem] text-espresso-800">{formatScore(product.score, locale)}</p>
            <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-espresso-500/60">
              {l("puntos SCA", "SCA points")}
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center px-10 pb-4 pt-0 sm:px-16 sm:pb-6">
          <BagPack
            tone={product.tone}
            name={product.shortName}
            meta={family}
            weight={weightLabel}
            size="lg"
            lot={product.origin.lot}
            className="max-w-[280px]"
          />
        </div>

        <div className="relative border-t border-espresso-900/10 bg-ivory-50/60 px-5 py-4 backdrop-blur-sm sm:px-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-espresso-500/60">
              {l("Notas", "Notes")}
            </span>
            {notes.map((note) => (
              <span
                key={note}
                className="border-b border-bronze-500/40 pb-0.5 font-serif text-[13px] italic leading-none text-espresso-700"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[8px] uppercase tracking-[0.18em] text-espresso-500/55">
        <span>
          {l("Lote", "Lot")} {product.origin.lot}
        </span>
        <span>
          {product.origin.farm} · {product.origin.region}
        </span>
      </div>
    </div>
  );
}
