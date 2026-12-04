import { cn } from "@/lib/utils";
import type { BagTone } from "@/data/types";

const tones: Record<
  BagTone,
  { bg: string; ink: string; sub: string; accent: string; labelBg: string; labelBorder: string }
> = {
  espresso: {
    bg: "linear-gradient(150deg,#3A2418 0%,#24160F 48%,#120A05 100%)",
    ink: "#F6F0E2",
    sub: "#D2B07B",
    accent: "#B8894D",
    labelBg: "rgba(16,9,4,0.55)",
    labelBorder: "rgba(184,137,77,0.45)",
  },
  bronze: {
    bg: "linear-gradient(150deg,#D2B07B 0%,#B8894D 42%,#7E5930 100%)",
    ink: "#1B110A",
    sub: "#3D2A19",
    accent: "#F6F0E2",
    labelBg: "rgba(233,223,201,0.85)",
    labelBorder: "rgba(61,42,25,0.35)",
  },
  forest: {
    bg: "linear-gradient(150deg,#3F5C45 0%,#283B2C 50%,#122016 100%)",
    ink: "#F6F0E2",
    sub: "#C9D3B9",
    accent: "#B8894D",
    labelBg: "rgba(10,20,13,0.55)",
    labelBorder: "rgba(233,223,201,0.25)",
  },
  ivory: {
    bg: "linear-gradient(150deg,#FBF7EE 0%,#EFE6D3 55%,#DED0B4 100%)",
    ink: "#24160F",
    sub: "#7E5930",
    accent: "#B8894D",
    labelBg: "rgba(251,247,238,0.7)",
    labelBorder: "rgba(36,22,15,0.18)",
  },
  noir: {
    bg: "linear-gradient(150deg,#2B1A10 0%,#140B06 55%,#050302 100%)",
    ink: "#F6F0E2",
    sub: "#C39B60",
    accent: "#D8B27C",
    labelBg: "rgba(5,3,2,0.5)",
    labelBorder: "rgba(216,178,124,0.45)",
  },
};

export function BagPack({
  tone = "espresso",
  name,
  meta = "Café de origen · Grano entero",
  weight = "250 g",
  size = "md",
  lot,
  className,
}: {
  tone?: BagTone;
  name: string;
  meta?: string;
  weight?: string;
  size?: "sm" | "md" | "lg";
  lot?: string;
  className?: string;
}) {
  const t = tones[tone];
  const scale = {
    sm: { label: "text-[13px]", brand: "text-[6px]", meta: "text-[5.5px]", emblem: "h-8 w-8", pad: "inset-x-[11%] top-[21%] bottom-[19%]" },
    md: { label: "text-lg sm:text-xl", brand: "text-[7px]", meta: "text-[6px]", emblem: "h-11 w-11", pad: "inset-x-[10%] top-[22%] bottom-[18%]" },
    lg: { label: "text-2xl sm:text-3xl", brand: "text-[9px]", meta: "text-[7px]", emblem: "h-16 w-16", pad: "inset-x-[9%] top-[22%] bottom-[17%]" },
  }[size];

  return (
    <div className={cn("relative w-full select-none", className)}>
      <div className="relative mx-auto aspect-[3/4.05] w-[84%] drop-shadow-[0_30px_50px_rgba(10,5,2,0.45)]">
        <div
          className="absolute inset-0 overflow-hidden rounded-t-[6px] rounded-b-[10px]"
          style={{ background: t.bg }}
        >
          {/* crimp */}
          <div
            className="absolute inset-x-0 top-0 h-[3.5%]"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, ${t.accent} 0 2px, transparent 2px 5px)`,
              opacity: 0.55,
            }}
          />
          <div className="absolute inset-x-0 top-[3.5%] h-px" style={{ background: t.accent, opacity: 0.4 }} />
          {/* side shading */}
          <div className="absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-black/25 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[16%] bg-gradient-to-l from-black/35 to-transparent" />
          <div className="absolute inset-y-0 left-[18%] w-px bg-white/10" />
          <div className="absolute inset-y-0 right-[16%] w-px bg-black/20" />
          {/* sheen */}
          <div className="absolute inset-y-0 left-[20%] w-[26%] bg-gradient-to-r from-white/[0.07] to-transparent" />
          {/* label */}
          <div
            className={cn(
              "absolute flex flex-col items-center justify-center border px-3 text-center backdrop-blur-[1px]",
              scale.pad,
            )}
            style={{ borderColor: t.labelBorder, background: t.labelBg }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/444-emblem.png"
              alt=""
              aria-hidden="true"
              className={cn("rounded-full object-cover opacity-95", scale.emblem)}
            />
            <p className={cn("mt-2 font-medium uppercase tracking-[0.42em]", scale.brand)} style={{ color: t.sub }}>
              444 Café
            </p>
            <div className="my-2 h-px w-7" style={{ background: t.accent, opacity: 0.7 }} />
            <p className={cn("font-serif leading-[1.05]", scale.label)} style={{ color: t.ink }}>
              {name}
            </p>
            <p className={cn("mt-1.5 uppercase tracking-[0.22em]", scale.meta)} style={{ color: t.sub }}>
              {meta}
            </p>
            <p className={cn("mt-2 uppercase tracking-[0.3em]", scale.meta)} style={{ color: t.ink, opacity: 0.8 }}>
              {weight}
            </p>
          </div>
          {/* bottom */}
          <p
            className="absolute inset-x-0 bottom-[4%] text-center text-[5.5px] uppercase tracking-[0.3em]"
            style={{ color: t.sub, opacity: 0.8 }}
          >
            {lot ?? "Trazabilidad · Origen Colombia"}
          </p>
          <div className="absolute inset-x-0 bottom-0 h-[2.5%]" style={{ background: t.accent, opacity: 0.25 }} />
        </div>
      </div>
      <div className="mx-auto mt-4 h-2.5 w-[64%] rounded-full bg-espresso-900/20 blur-md" />
    </div>
  );
}
