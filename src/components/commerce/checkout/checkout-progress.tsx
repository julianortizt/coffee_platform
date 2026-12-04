import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckoutProgress({
  current,
  labels,
}: {
  current: number;
  labels: string[];
}) {
  return (
    <nav aria-label="Progreso del checkout">
      <ol className="flex items-center">
        {labels.map((label, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={label}
              className={cn("flex items-center", index < labels.length - 1 && "flex-1")}
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold tabular-nums transition-colors duration-300",
                    done && "border-bronze-500 bg-bronze-500 text-espresso-950",
                    active && "border-bronze-500 bg-bronze-500/[0.08] text-bronze-700",
                    !done && !active && "border-espresso-900/15 text-espresso-500/50",
                  )}
                >
                  {done ? <Check size={13} /> : `0${index + 1}`}
                </span>
                <span
                  className={cn(
                    "hidden text-[9px] font-semibold uppercase tracking-[0.18em] sm:block",
                    active ? "text-espresso-800" : done ? "text-espresso-600/80" : "text-espresso-500/50",
                  )}
                >
                  {label}
                </span>
              </div>
              {index < labels.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-3 h-px flex-1 sm:mx-4",
                    done ? "bg-bronze-500/60" : "bg-espresso-900/10",
                  )}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-[9px] uppercase tracking-[0.18em] text-espresso-500/60 sm:hidden">
        {labels[current] ?? labels[labels.length - 1]} · 0{current + 1} / 0{labels.length}
      </p>
    </nav>
  );
}
