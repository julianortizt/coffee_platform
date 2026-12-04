"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  label,
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex h-[46px] items-stretch border border-espresso-900/20", className)}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`${label}: −1`}
        className="flex w-11 items-center justify-center text-espresso-600 transition-colors hover:bg-espresso-800 hover:text-ivory-100 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-espresso-600"
      >
        <Minus size={13} />
      </button>
      <span
        aria-live="polite"
        className="flex w-11 items-center justify-center border-x border-espresso-900/15 text-[12px] tabular-nums text-espresso-800"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`${label}: +1`}
        className="flex w-11 items-center justify-center text-espresso-600 transition-colors hover:bg-espresso-800 hover:text-ivory-100 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-espresso-600"
      >
        <Plus size={13} />
      </button>
    </div>
  );
}
