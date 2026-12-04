"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { regions } from "@/data/origin";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LAND =
  "M33 9 C41 5.8 52 7.5 58 14 C63.5 20 61 28 66.5 33 C71.5 37.6 78 41 77 49 C76.2 56 69 59 66 65 C62.8 71.3 65 78 59 83 C53 88 45 85.5 39 89.5 C32.5 93.8 24 91 22 84 C20 77 26 72 25 65 C24 58 18 53 19 45 C20 37.5 26 33 27 26 C28 19 29 12 33 9 Z";

const CONTOURS = [
  "M36.5 15 C43 12.5 51 14.5 55.5 19.5 C60 24.5 58.5 30.5 63 35 C66.5 38.5 71.5 41.5 70.5 48 C69.7 53.5 64 56 61.5 60.5 C59 65 60.5 70.5 56 74.5 C51.5 78.5 45.5 76.5 41 79.5 C36 83 30 81 28.5 76 C27 71 31.5 67 31 61.5 C30.5 56 26 52 27 45.5 C28 39 32.5 35.5 33.2 30 C34 24.5 34.5 18.5 36.5 15 Z",
  "M40.5 21.5 C45.5 19.5 51 21 54 24.5 C57 28 56 32.5 59.5 36 C62.5 39 65.5 41.5 64.5 46 C63.5 50.5 59 52.5 57 56 C55 59.5 56 63.5 52.5 66.5 C49 69.5 44.5 68 41 70 C37.5 72.5 33.5 71 32.5 67 C31.5 63 34.5 60.5 34 56 C33.5 51.5 30.5 48.5 31.3 43.5 C32 38.5 35.5 35.5 36 31 C36.5 27 37.5 23 40.5 21.5 Z",
  "M44.5 28 C48 26.5 51.5 28 53.5 30.5 C55.5 33 55 36 57.5 38.5 C59.5 40.5 61 42.5 60 45.5 C59 48.5 56 49.5 54.5 52 C53 54.5 53.5 57.5 51 59.5 C48.5 61.5 45.5 60.5 43 62 C40.5 63.5 38 62 37.5 59 C37 56 39 54 38.5 51 C38 48 36.5 46 37 42.5 C37.5 39 39.5 37 40 33.5 C40.5 30.5 42 29 44.5 28 Z",
];

const ELEVATION_LINES = [82, 74, 66, 58, 50, 42, 34, 26, 18];

function MapPanel({
  current,
  compact,
  caption,
  legend,
  scale,
  onHover,
}: {
  current: string | null;
  compact: boolean;
  caption: string;
  legend: string;
  scale: string;
  onHover: (slug: string | null) => void;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-espresso-950",
        compact ? "aspect-square h-full" : "min-h-[460px] sm:min-h-[560px] lg:min-h-[620px]",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_48%_38%,#3A2418_0%,#23150D_46%,#0E0805_100%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#E9DFC9 1px, transparent 1px), linear-gradient(90deg, #E9DFC9 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="origin-map-land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4A2E1E" />
            <stop offset="52%" stopColor="#2C3B2E" />
            <stop offset="100%" stopColor="#16221A" />
          </linearGradient>
          <radialGradient id="origin-map-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B8894D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#B8894D" stopOpacity="0" />
          </radialGradient>
          <clipPath id="origin-map-clip">
            <path d={LAND} />
          </clipPath>
        </defs>

        <circle cx="58" cy="34" r="40" fill="url(#origin-map-glow)" />

        <g stroke="#B8894D" strokeWidth="0.12" opacity="0.14">
          {[18, 34, 50, 66, 82].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="100" />
          ))}
          {[16, 32, 48, 64, 80].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="100" y2={y} />
          ))}
        </g>

        <path d={LAND} fill="#000" opacity="0.55" transform="translate(0.8 1.1)" />
        <path
          d={LAND}
          fill="url(#origin-map-land)"
          stroke="#B8894D"
          strokeWidth="0.4"
          strokeOpacity="0.6"
        />

        <g clipPath="url(#origin-map-clip)">
          {CONTOURS.map((path, index) => (
            <path
              key={path}
              d={path}
              fill="none"
              stroke="#B8894D"
              strokeWidth={index === 0 ? 0.34 : 0.22}
              strokeOpacity={0.46 - index * 0.09}
            />
          ))}
          <g fill="none" stroke="#E9DFC9" strokeWidth="0.15" opacity="0.16">
            {ELEVATION_LINES.map((offset, index) => (
              <path
                key={offset}
                d={`M8 ${offset} C26 ${offset - 10} 38 ${offset + 6} 52 ${offset - 4} C64 ${offset - 12} 78 ${offset + 2} 96 ${offset - 7}`}
                strokeDasharray={index % 3 === 0 ? "0.6 1.4" : undefined}
              />
            ))}
          </g>
          <path
            d="M53 16 C57 27 49 35 52 45 C55 55 47 63 50 83"
            stroke="#E9DFC9"
            strokeWidth="0.3"
            fill="none"
            opacity="0.2"
          />
          <path
            d="M32 24 C38 34 34 43 39 51 C44 59 39 69 43 86"
            stroke="#E9DFC9"
            strokeWidth="0.22"
            fill="none"
            opacity="0.14"
          />
          <g fill="#D2B07B" opacity="0.55">
            {[
              [42, 36],
              [60, 26],
              [47, 58],
              [44, 64],
              [38, 74],
              [27, 86],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.38" />
            ))}
          </g>
          <g fill="#E9DFC9" opacity="0.1">
            {[
              [35, 43], [50, 31], [54, 48], [41, 55], [33, 62], [48, 70], [56, 39], [37, 32],
            ].map(([x, y]) => (
              <circle key={`tree-${x}-${y}`} cx={x} cy={y} r="0.55" />
            ))}
          </g>
        </g>

        <g stroke="#B8894D" strokeWidth="0.16" fill="none" opacity="0.28">
          <path d="M80 10 L86 13 L80 16" />
          <path d="M86 6 L86 16" />
        </g>
        <text
          x="86"
          y="21"
          textAnchor="middle"
          fill="#D2B07B"
          fontSize="2.1"
          fontFamily="Inter, sans-serif"
          letterSpacing="0.18em"
          opacity="0.65"
        >
          N
        </text>
      </svg>

      <div className="pointer-events-none absolute left-5 top-5 z-20 max-w-[52%]">
        <p className="text-[8px] font-medium uppercase tracking-[0.28em] text-bronze-300/80">{caption}</p>
        <p className="mt-1 text-[8px] uppercase tracking-[0.18em] text-ivory-300/35">{scale}</p>
      </div>

      <div className="absolute inset-0 z-10">
        {regions.map((region) => {
          const isCurrent = current === region.slug;
          const labelRight = region.map.x <= 55;
          const labelUp = region.map.y > 72;
          return (
            <Link
              key={region.slug}
              href={`/origen/${region.slug}`}
              aria-label={`${region.name} — ${region.altitude}`}
              onMouseEnter={() => onHover(region.slug)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(region.slug)}
              onBlur={() => onHover(null)}
              className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-bronze-300 focus-visible:ring-offset-2 focus-visible:ring-offset-espresso-950"
              style={{ left: `${region.map.x}%`, top: `${region.map.y}%` }}
            >
              <span
                className={cn(
                  "absolute h-8 w-8 rounded-full border transition-all duration-500",
                  isCurrent
                    ? "scale-100 border-bronze-300/60 bg-bronze-500/10 opacity-100"
                    : "scale-50 border-bronze-300/30 opacity-0",
                )}
              />
              <span
                className={cn(
                  "relative block rounded-full ring-2 ring-espresso-950/70 transition-all duration-500",
                  isCurrent
                    ? "h-2.5 w-2.5 bg-ivory-100 shadow-[0_0_16px_rgba(210,176,123,0.75)]"
                    : "h-2 w-2 bg-bronze-300/90 group-hover:bg-ivory-100",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute z-20 whitespace-nowrap border border-bronze-300/30 bg-espresso-950/95 px-2 py-1 text-[8px] uppercase tracking-[0.14em] text-ivory-100 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)] transition-all duration-300",
                  labelRight ? "left-full ml-1.5" : "right-full mr-1.5",
                  labelUp ? "bottom-1/2 mb-1.5" : "top-1/2 -translate-y-1/2",
                  isCurrent ? "translate-x-0 opacity-100" : "opacity-0",
                )}
              >
                <span className="text-ivory-100">{region.name}</span>
                <span className="ml-1.5 text-bronze-300/80">{region.altitude}</span>
              </span>
            </Link>
          );
        })}
      </div>

      {!compact ? (
        <div className="pointer-events-none absolute bottom-5 right-5 z-20 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-bronze-300" />
          <span className="text-[8px] uppercase tracking-[0.2em] text-ivory-300/45">{legend}</span>
        </div>
      ) : null}
    </div>
  );
}

export function OriginMap({
  activeSlug,
  compact = false,
  className,
}: {
  activeSlug?: string;
  compact?: boolean;
  className?: string;
}) {
  const { l } = useLocale();
  const [hovered, setHovered] = useState<string | null>(null);
  const current = hovered ?? activeSlug ?? null;

  const panel = (
    <MapPanel
      current={current}
      compact={compact}
      caption={l("Mapa de origen", "Map of origin")}
      legend={l("Región cafetera", "Coffee region")}
      scale={l("Esquema · no representa límites", "Schematic · not a boundary map")}
      onHover={setHovered}
    />
  );

  if (compact) {
    return (
      <div
        className={cn("relative overflow-hidden border border-espresso-900/10 bg-espresso-950", className)}
        aria-label={l("Ubicación relativa de la región", "Relative location of the region")}
      >
        {panel}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid overflow-hidden border border-espresso-900/10 bg-espresso-950 lg:grid-cols-[1.6fr_0.9fr]",
        className,
      )}
      aria-label={l("Mapa interactivo de regiones cafeteras", "Interactive map of coffee regions")}
    >
      {panel}
      <div className="flex flex-col border-t border-ivory-100/10 bg-ivory-100 text-espresso-800 lg:border-l lg:border-t-0">
        <div className="border-b border-espresso-900/10 px-5 py-5 sm:px-6">
          <p className="eyebrow">{l("Seis territorios", "Six territories")}</p>
          <p className="mt-2 font-serif text-2xl leading-tight">
            {l("Colombia, leída en altura", "Colombia, read in altitude")}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-espresso-500/75">
            {l(
              "Pasa el cursor o navega con el teclado. Cada punto abre el perfil de una región.",
              "Hover or navigate with the keyboard. Each point opens a region profile.",
            )}
          </p>
        </div>
        <ul className="divide-y divide-espresso-900/10">
          {regions.map((region, index) => {
            const isCurrent = current === region.slug;
            return (
              <li key={region.slug}>
                <Link
                  href={`/origen/${region.slug}`}
                  onMouseEnter={() => setHovered(region.slug)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(region.slug)}
                  onBlur={() => setHovered(null)}
                  className={cn(
                    "relative flex items-center gap-4 px-5 py-3.5 transition-colors duration-300 sm:px-6",
                    isCurrent
                      ? "bg-bronze-500/[0.1]"
                      : "hover:bg-bronze-500/[0.06] focus-visible:bg-bronze-500/[0.06]",
                  )}
                >
                  {isCurrent ? (
                    <span className="absolute inset-y-0 left-0 w-px bg-bronze-500" aria-hidden="true" />
                  ) : null}
                  <span className="font-mono text-[9px] tracking-[0.1em] text-bronze-600/75">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[1.05rem] leading-tight">{region.name}</span>
                    <span className="mt-0.5 block text-[9px] uppercase tracking-[0.16em] text-espresso-500/60">
                      {region.altitude}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className={cn(
                      "shrink-0 transition-all duration-300",
                      isCurrent
                        ? "translate-x-0 text-bronze-600 opacity-100"
                        : "-translate-x-1 text-espresso-500/40 opacity-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto border-t border-espresso-900/10 px-5 py-4 text-[9px] uppercase tracking-[0.16em] text-espresso-500/55 sm:px-6">
          {l("1.600 – 2.200 msnm · 150 familias", "1,600 – 2,200 m · 150 families")}
        </p>
      </div>
    </div>
  );
}
