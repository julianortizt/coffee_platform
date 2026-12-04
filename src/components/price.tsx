"use client";

import { useMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";

export function Price({
  amountCOP,
  className,
  suffix,
  showCode = false,
}: {
  amountCOP: number;
  className?: string;
  suffix?: string;
  showCode?: boolean;
}) {
  const { format, currency } = useMoney();
  return (
    <span className={cn("tabular-nums", className)}>
      {format(amountCOP)}
      {showCode ? <span className="ml-1.5 text-[9px] font-medium tracking-[0.14em] opacity-55">{currency}</span> : null}
      {suffix ? <span className="ml-1 text-[10px] font-normal tracking-normal opacity-60">{suffix}</span> : null}
    </span>
  );
}
