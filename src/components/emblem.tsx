import Link from "next/link";
import { cn } from "@/lib/utils";

export function Emblem({
  className,
  ring = true,
  priority = false,
}: {
  className?: string;
  ring?: boolean;
  priority?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-espresso-900",
        ring && "ring-1 ring-bronze-500/50 ring-offset-2 ring-offset-espresso-900",
        className ?? "h-12 w-12",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/444-emblem.png"
        alt="Emblema 444 CAFÉ"
        className="h-full w-full object-cover"
        loading={priority ? "eager" : "lazy"}
      />
    </span>
  );
}

export function Logo({
  tone = "light",
  compact = false,
  className,
  onClick,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      aria-label="444 CAFÉ — Inicio"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Emblem
        priority
        className={cn(
          "transition-transform duration-500 group-hover:scale-[1.04]",
          compact ? "h-9 w-9" : "h-11 w-11",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif tracking-[0.28em]",
            compact ? "text-lg" : "text-xl",
            tone === "light" ? "text-ivory-100" : "text-espresso-800",
          )}
        >
          444
        </span>
        <span
          className={cn(
            "mt-1 text-[8px] font-medium uppercase tracking-[0.5em]",
            tone === "light" ? "text-bronze-300" : "text-bronze-600",
          )}
        >
          Café
        </span>
      </span>
    </Link>
  );
}
