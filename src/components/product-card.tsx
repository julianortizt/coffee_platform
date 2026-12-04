"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { BagPack } from "@/components/bag-pack";
import { Glyph444 } from "@/components/identity";
import { Price } from "@/components/price";
import { useCommerce } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import type { Product } from "@/data/types";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
  compact = false,
}: {
  product: Product;
  className?: string;
  compact?: boolean;
}) {
  const { addItem } = useCommerce();
  const { l, locale } = useLocale();
  const weight = product.weights[0];
  const notes = locale === "en" ? product.notesEn : product.notes;

  const quickAdd = () => {
    addItem({
      slug: product.slug,
      name: product.shortName,
      tone: product.tone,
      weight: weight.label,
      grams: weight.grams,
      grind: product.grinds[0],
      unitPriceCOP: weight.price,
      qty: 1,
      subscription: "none",
    });
  };

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <Link
        href={`/cafes/${product.slug}`}
        className="relative block overflow-hidden bg-gradient-to-b from-ivory-200 via-ivory-100 to-ivory-300/70"
      >
        <Artwork
          variant={product.art}
          className="absolute inset-0 opacity-[0.09] transition-transform duration-700 group-hover:scale-105"
        />
        <Glyph444 className="pointer-events-none absolute left-1/2 top-1/2 w-[145%] -translate-x-1/2 -translate-y-1/2 text-espresso-900/[0.07]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.65),transparent_65%)]" />
        <div className={cn("relative flex items-center justify-center px-8", compact ? "py-7" : "py-9")}>
          <BagPack
            tone={product.tone}
            name={product.shortName}
            meta={product.familyLabel}
            weight={weight.label}
            size="sm"
            className="max-w-[190px] transition-transform duration-700 group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
          />
        </div>
        <span className="absolute left-4 top-4 border border-bronze-500/50 bg-ivory-50/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze-800 backdrop-blur">
          {product.badge ?? product.familyLabel}
        </span>
        <span className="absolute right-4 top-4 flex items-baseline gap-1 text-espresso-700">
          <span className="font-serif text-xl">{product.score}</span>
          <span className="text-[9px] uppercase tracking-[0.14em] opacity-70">pts</span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bronze-700">
          {product.familyLabel}
        </p>
        <h3 className="mt-2 font-serif text-[1.35rem] leading-tight text-espresso-800">
          <Link href={`/cafes/${product.slug}`} className="transition-colors hover:text-bronze-700">
            {product.name}
          </Link>
        </h3>
        {!compact ? (
          <p className="mt-2 line-clamp-2 text-[13px] leading-[1.6] text-espresso-600">
            {notes.slice(0, 3).join(" · ")} — {product.origin.region}
          </p>
        ) : null}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-espresso-900/10 pt-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-espresso-600">{l("Desde", "From")}</p>
            <Price amountCOP={weight.price} className="mt-0.5 block font-serif text-lg text-espresso-800" />
          </div>
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`${l("Añadir", "Add")} ${product.name}`}
            className="flex h-10 w-10 items-center justify-center border border-espresso-900/20 text-espresso-700 transition-all hover:border-bronze-500 hover:bg-bronze-500 hover:text-espresso-950"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
