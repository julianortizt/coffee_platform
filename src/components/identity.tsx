import { cn } from "@/lib/utils";

/**
 * 444 CAFÉ — identity primitives (doc §17).
 * Paper grain, botanical engravings, origin cartography, lot seals and the
 * 444 glyph as recurring geometry. All vector, no external assets.
 */

const PAPER_NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='0.55'/%3E%3C/svg%3E\")";

export function PaperTexture({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 opacity-[0.055] mix-blend-multiply", className)}
      style={{ backgroundImage: PAPER_NOISE, backgroundSize: "180px 180px" }}
    />
  );
}

export function Glyph444({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 240" className={cn("h-auto", className)} aria-hidden="true" focusable="false">
      <text
        x="320"
        y="186"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="230"
        fontWeight="300"
        letterSpacing="26"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
      >
        444
      </text>
    </svg>
  );
}

function Leaf({ x, y, r, s }: { x: number; y: number; r: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C16 -24 48 -30 72 -12 C62 12 30 24 0 0 Z" />
      <path d="M4 -1 C24 -9 48 -13 68 -12" />
      <path d="M18 -3 L14 -18 M30 -6 L28 -22 M42 -8 L42 -22 M54 -10 L56 -20" strokeWidth="0.5" />
    </g>
  );
}

export function Engraving({
  kind = "branch",
  className,
}: {
  kind?: "branch" | "map";
  className?: string;
}) {
  if (kind === "map") {
    return (
      <svg
        viewBox="0 0 600 640"
        className={cn("block", className)}
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="14" y="14" width="572" height="612" strokeWidth="0.8" opacity="0.5" />
        <rect x="26" y="26" width="548" height="588" strokeWidth="0.4" opacity="0.35" />
        {Array.from({ length: 11 }).map((_, i) => (
          <g key={i} strokeWidth="0.5" opacity="0.28">
            <path d={`M40 ${70 + i * 50} H110`} />
            <path d={`M490 ${70 + i * 50} H560`} />
          </g>
        ))}
        <g strokeWidth="0.6" opacity="0.55">
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse
              key={i}
              cx="300"
              cy="310"
              rx={54 + i * 15}
              ry={38 + i * 10}
              transform={`rotate(${-22 + i * 2.4} 300 310)`}
              opacity={0.45 - i * 0.012}
            />
          ))}
        </g>
        <g strokeWidth="0.45" opacity="0.3">
          <path d="M60 470 C150 430 210 470 280 440 C360 405 430 455 540 410" strokeDasharray="2 5" />
          <path d="M70 500 C160 465 235 505 300 475 C380 440 450 490 535 450" strokeDasharray="2 5" />
        </g>
        {[
          { x: 196, y: 214, n: "01", label: "HUILA" },
          { x: 344, y: 172, n: "02", label: "TOLIMA" },
          { x: 258, y: 330, n: "03", label: "CAUCA" },
          { x: 400, y: 300, n: "04", label: "NARIÑO" },
          { x: 168, y: 392, n: "05", label: "SANTANDER" },
          { x: 352, y: 438, n: "06", label: "SIERRA" },
        ].map((p) => (
          <g key={p.n} transform={`translate(${p.x} ${p.y})`}>
            <circle r="5" strokeWidth="0.8" fill="none" />
            <circle r="1.4" strokeWidth="0" fill="currentColor" />
            <path d="M-10 0 H10 M0 -10 V10" strokeWidth="0.4" opacity="0.5" />
            <text
              x="10"
              y="-7"
              fontSize="7"
              letterSpacing="1.6"
              strokeWidth="0"
              fill="currentColor"
              opacity="0.75"
            >
              {p.n} · {p.label}
            </text>
          </g>
        ))}
        <g strokeWidth="0.5" opacity="0.5">
          <path d="M60 60 L72 60 M60 60 L60 72" />
          <path d="M540 60 L528 60 M540 60 L540 72" />
          <path d="M60 580 L72 580 M60 580 L60 568" />
          <path d="M540 580 L528 580 M540 580 L540 568" />
        </g>
        <text
          x="300"
          y="600"
          textAnchor="middle"
          fontSize="8"
          letterSpacing="6"
          strokeWidth="0"
          fill="currentColor"
          opacity="0.6"
        >
          COLOMBIA · MAPA DE ORIGEN
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 640"
      className={cn("block", className)}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <g strokeWidth="1.3">
        <path d="M46 622 C118 528 138 438 208 352 C278 266 322 196 356 58" />
        <path d="M208 352 C232 366 258 372 286 366" strokeWidth="0.9" />
      </g>
      <Leaf x={126} y={470} r={-42} s={1.05} />
      <Leaf x={188} y={372} r={148} s={0.95} />
      <Leaf x={236} y={300} r={-36} s={1.1} />
      <Leaf x={292} y={228} r={156} s={0.9} />
      <Leaf x={318} y={166} r={-30} s={1} />
      <Leaf x={344} y={104} r={162} s={0.82} />
      <g strokeWidth="0.9">
        {[
          { x: 172, y: 512, r: -10 },
          { x: 214, y: 420, r: 14 },
          { x: 268, y: 320, r: -8 },
          { x: 306, y: 240, r: 12 },
        ].map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
            <circle r="17" />
            <path d="M-9 -13 L9 13 M-13 -4 L13 4" strokeWidth="0.45" opacity="0.6" />
            <path d="M0 17 C1 24 6 28 12 30" strokeWidth="1" />
          </g>
        ))}
      </g>
      <g strokeWidth="0.4" opacity="0.4">
        <path d="M40 90 H120 M40 96 H96" />
        <path d="M44 84 V102" />
      </g>
      <text
        x="48"
        y="118"
        fontSize="8"
        letterSpacing="4.5"
        strokeWidth="0"
        fill="currentColor"
        opacity="0.65"
      >
        Coffea arabica
      </text>
      <text
        x="300"
        y="614"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="26"
        letterSpacing="8"
        strokeWidth="0.4"
        fill="none"
        opacity="0.7"
      >
        444
      </text>
    </svg>
  );
}

export function LotSeal({
  code = "444-HUI-001",
  className,
}: {
  code?: string;
  className?: string;
}) {
  const arcId = `seal-arc-${code.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 200 200" className={cn("h-28 w-28", className)} aria-hidden="true" focusable="false">
      <defs>
        <path id={arcId} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
      <text
        fill="currentColor"
        fontSize="8.5"
        fontFamily="Inter, sans-serif"
        letterSpacing="2.6"
        opacity="0.85"
      >
        <textPath href={`#${arcId}`} startOffset="0">
          444 CAFÉ · CAFÉ DE ORIGEN · LOTE {code} ·
        </textPath>
      </text>
      <g fill="currentColor" opacity="0.75">
        {[0, 90, 180, 270].map((deg) => (
          <rect
            key={deg}
            x="99"
            y="4"
            width="2"
            height="8"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </g>
      <text
        x="100"
        y="112"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="38"
        letterSpacing="2"
        fill="currentColor"
      >
        444
      </text>
      <text
        x="100"
        y="130"
        textAnchor="middle"
        fontSize="5.5"
        fontFamily="Inter, sans-serif"
        letterSpacing="2.6"
        fill="currentColor"
        opacity="0.75"
      >
        CAFÉ DE ORIGEN
      </text>
    </svg>
  );
}
