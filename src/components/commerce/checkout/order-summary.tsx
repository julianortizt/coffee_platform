"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { BagPack } from "@/components/bag-pack";
import { Price } from "@/components/price";
import type { CartItem } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function CheckoutOrderSummary({
  items,
  subtotalCOP,
  shippingCOP,
  totalCOP,
  shippingLabel,
  showCouponNote = true,
  className,
}: {
  items: CartItem[];
  subtotalCOP: number;
  shippingCOP: number;
  totalCOP: number;
  shippingLabel: string;
  showCouponNote?: boolean;
  className?: string;
}) {
  const { l } = useLocale();
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className={cn("card p-6 sm:p-7", className)}>
      <div className="flex items-baseline justify-between gap-4 border-b border-espresso-900/10 pb-4">
        <h2 className="font-serif text-2xl leading-none text-espresso-800">
          {l("Resumen del pedido", "Order summary")}
        </h2>
        <span className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/60">
          {itemCount} {l(itemCount === 1 ? "artículo" : "artículos", itemCount === 1 ? "item" : "items")}
        </span>
      </div>

      <ul className="divide-y divide-espresso-900/10">
        {items.map((item) => (
          <li key={item.key} className="flex gap-3.5 py-4">
            <div className="w-12 shrink-0 bg-ivory-200/60 p-1">
              <BagPack
                tone={item.tone}
                name={item.name}
                meta={item.subscription !== "none" ? "Suscripción 444" : "Café 444"}
                weight={item.weight}
                size="sm"
                className="[&>div:last-child]:hidden"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-serif text-sm leading-tight text-espresso-800">{item.name}</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-espresso-500/60">
                {item.weight} · {item.grind} · ×{item.qty}
              </p>
              {item.subscription !== "none" ? (
                <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-bronze-700">
                  {item.subscription === "monthly"
                    ? l("Entrega mensual", "Monthly delivery")
                    : l("Entrega quincenal", "Fortnightly delivery")}
                </p>
              ) : null}
            </div>
            <Price
              amountCOP={item.unitPriceCOP * item.qty}
              className="shrink-0 text-xs text-espresso-700"
            />
          </li>
        ))}
      </ul>

      <dl className="space-y-2.5 border-t border-espresso-900/10 pt-4 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-espresso-500/75">{l("Subtotal", "Subtotal")}</dt>
          <dd>
            <Price amountCOP={subtotalCOP} className="text-espresso-800" />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-espresso-500/75">{shippingLabel}</dt>
          <dd>
            {shippingCOP === 0 ? (
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                {l("Gratis", "Free")}
              </span>
            ) : (
              <Price amountCOP={shippingCOP} className="text-espresso-800" />
            )}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-3">
          <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-600">
            {l("Total", "Total")}
          </dt>
          <dd>
            <Price amountCOP={totalCOP} className="font-serif text-2xl text-espresso-800" />
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-[10px] leading-relaxed text-espresso-500/55">
        {l("Impuestos incluidos · Envío calculado según el método elegido", "Taxes included · Shipping based on the selected method")}
      </p>

      {showCouponNote ? (
        <p className="mt-3 border-t border-espresso-900/10 pt-3 text-[10px] leading-relaxed text-espresso-500/60">
          {l("¿Tienes un cupón? Se aplica desde el ", "Have a coupon? Apply it from the ")}
          <Link href="/carrito" className="text-bronze-700 underline-offset-4 hover:underline">
            {l("carrito", "cart")}
          </Link>
          .
        </p>
      ) : null}

      <p className="mt-4 flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
        <Lock size={11} className="text-bronze-600" aria-hidden="true" />
        {l("Pago seguro · demostración", "Secure payment · demo")}
      </p>
    </div>
  );
}
