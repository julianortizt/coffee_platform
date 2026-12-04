import type { ArtVariant } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * 444 CAFÉ — editorial artwork system.
 * Custom vector plates used across the platform instead of stock photography.
 * Every piece shares the same palette: espresso, bronze, ivory and forest.
 */

type Props = {
  variant: ArtVariant;
  className?: string;
  label?: string;
};

/** Editorial photography layer. Every variant has a photographic plate that
 * renders above the vector illustration; the vector remains as a fallback and
 * keeps the composition coherent if an image cannot load. */
const photos: Record<ArtVariant, string> = {
  mountains: "/images/art/mountains.jpg",
  beans: "/images/art/beans.jpg",
  cherries: "/images/art/cherries.jpg",
  roast: "/images/art/roast.jpg",
  cupping: "/images/art/cupping.jpg",
  warehouse: "/images/art/warehouse.jpg",
  espresso: "/images/art/espresso.jpg",
  interior: "/images/art/interior.jpg",
  portrait: "/images/art/portrait.jpg",
  contour: "/images/art/contour.jpg",
};

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

export function Artwork({ variant, className, label }: Props) {
  const content = (() => {
    switch (variant) {
      case "mountains":
        return (
          <Frame label={label ?? "Paisaje cafetero de montaña"}>
            <defs>
              <linearGradient id="art-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3A2418" />
                <stop offset="55%" stopColor="#24160F" />
                <stop offset="100%" stopColor="#140B06" />
              </linearGradient>
              <radialGradient id="art-sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#E2CBA4" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#B8894D" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#B8894D" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="art-m1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4A3A2A" />
                <stop offset="100%" stopColor="#2A1B12" />
              </linearGradient>
              <linearGradient id="art-m2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E3A30" />
                <stop offset="100%" stopColor="#1B2A1E" />
              </linearGradient>
              <linearGradient id="art-m3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E2A22" />
                <stop offset="100%" stopColor="#101A14" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-sky)" />
            <circle cx="560" cy="190" r="180" fill="url(#art-sun)" />
            <circle cx="560" cy="190" r="56" fill="#D8B27C" opacity="0.55" />
            <path d="M0 330 L120 240 L210 300 L320 205 L420 285 L520 230 L640 310 L720 260 L800 320 V600 H0 Z" fill="url(#art-m1)" opacity="0.85" />
            <path d="M0 400 L90 330 L190 390 L300 300 L410 380 L520 320 L640 405 L740 350 L800 395 V600 H0 Z" fill="url(#art-m2)" />
            <path d="M0 480 L110 415 L230 470 L350 400 L480 480 L610 420 L740 490 L800 450 V600 H0 Z" fill="url(#art-m3)" />
            <g opacity="0.5" fill="#E9DFC9">
              {[
                [80, 120], [150, 78], [230, 150], [320, 96], [420, 140], [680, 110], [730, 170],
                [90, 200], [280, 60], [500, 70], [640, 60], [760, 220],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1} opacity={0.35 + (i % 4) * 0.12} />
              ))}
            </g>
            <g opacity="0.35">
              <path d="M0 500 C160 478 240 520 400 505 C560 490 660 525 800 500 V600 H0 Z" fill="#B8894D" opacity="0.18" />
              <path d="M0 540 C180 520 260 556 420 542 C580 528 680 560 800 540 V600 H0 Z" fill="#0E0905" opacity="0.5" />
            </g>
            <g stroke="#7E5930" strokeWidth="1" opacity="0.55">
              {Array.from({ length: 9 }).map((_, i) => (
                <path key={i} d={`M${40 + i * 90} 600 C${55 + i * 90} 570 ${60 + i * 90} 540 ${70 + i * 90} 520`} fill="none" />
              ))}
            </g>
            <g fill="#283B2C">
              {Array.from({ length: 12 }).map((_, i) => (
                <ellipse key={i} cx={40 + i * 70} cy={548 + (i % 3) * 8} rx="22" ry="9" />
              ))}
            </g>
          </Frame>
        );

      case "beans":
        return (
          <Frame label={label ?? "Granos de café"}>
            <defs>
              <linearGradient id="art-bean-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2B1A10" />
                <stop offset="100%" stopColor="#0F0804" />
              </linearGradient>
              <linearGradient id="art-bean" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8A5B34" />
                <stop offset="55%" stopColor="#5A3622" />
                <stop offset="100%" stopColor="#2E1A10" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-bean-bg)" />
            <g opacity="0.9">
              {Array.from({ length: 40 }).map((_, i) => {
                const x = 40 + ((i * 137) % 740);
                const y = 50 + ((i * 91) % 520);
                const r = -40 + ((i * 53) % 100);
                const s = 0.7 + (i % 5) * 0.16;
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={0.35 + (i % 6) * 0.1}>
                    <ellipse rx="30" ry="19" fill="url(#art-bean)" stroke="#B8894D" strokeOpacity="0.25" />
                    <path d="M-24 0 C-10 -9 10 9 24 0" stroke="#1A0F09" strokeWidth="2.6" fill="none" opacity="0.8" />
                    <ellipse cx="-7" cy="-7" rx="8" ry="3.5" fill="#D8B27C" opacity="0.12" />
                  </g>
                );
              })}
            </g>
            <rect width="800" height="600" fill="url(#art-vignette)" />
            <defs>
              <radialGradient id="art-vignette" cx="50%" cy="45%" r="72%">
                <stop offset="55%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
              </radialGradient>
            </defs>
          </Frame>
        );

      case "cherries":
        return (
          <Frame label={label ?? "Cerezas de café en la rama"}>
            <defs>
              <linearGradient id="art-cherry-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B2A1E" />
                <stop offset="100%" stopColor="#0E0905" />
              </linearGradient>
              <radialGradient id="art-cherry" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#C25A42" />
                <stop offset="55%" stopColor="#8E3B2C" />
                <stop offset="100%" stopColor="#4A1A14" />
              </radialGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-cherry-bg)" />
            <g opacity="0.25" stroke="#B8894D" fill="none" strokeWidth="1">
              <path d="M-20 470 C140 420 220 500 360 460 C500 420 600 500 820 440" />
              <path d="M-20 520 C160 470 240 550 380 510 C520 470 640 550 820 500" />
            </g>
            <path d="M-30 520 C120 470 180 380 260 300 C330 230 420 210 520 250" stroke="#7E5930" strokeWidth="10" fill="none" strokeLinecap="round" />
            <path d="M260 300 C290 250 330 220 400 200" stroke="#7E5930" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M400 200 C430 180 470 175 520 190" stroke="#7E5930" strokeWidth="5" fill="none" strokeLinecap="round" />
            {[
              { x: 210, y: 330, s: 1.4, r: -18 },
              { x: 300, y: 380, s: 1.15, r: 12 },
              { x: 360, y: 290, s: 1.5, r: -8 },
              { x: 460, y: 320, s: 1.2, r: 20 },
              { x: 530, y: 260, s: 1.05, r: -22 },
              { x: 240, y: 440, s: 1.3, r: 6 },
              { x: 430, y: 430, s: 1.05, r: -14 },
            ].map((c, i) => (
              <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r}) scale(${c.s})`}>
                <circle r="42" fill="#3B1712" opacity="0.6" cx="6" cy="10" />
                <circle r="40" fill="url(#art-cherry)" />
                <ellipse cx="-12" cy="-14" rx="13" ry="8" fill="#E9DFC9" opacity="0.22" />
                <path d="M0 -40 C2 -50 8 -58 18 -62" stroke="#7E5930" strokeWidth="4" fill="none" />
              </g>
            ))}
            <g fill="#3F5C45" opacity="0.9">
              <path d="M140 250 C200 210 280 215 320 260 C260 300 180 300 140 250 Z" />
              <path d="M560 380 C620 340 700 350 740 400 C680 440 600 430 560 380 Z" />
              <path d="M90 420 C150 390 210 400 235 445 C180 475 120 465 90 420 Z" opacity="0.75" />
            </g>
            <g stroke="#1B2A1E" strokeWidth="2" opacity="0.5">
              <path d="M150 260 C200 250 270 250 310 262" fill="none" />
              <path d="M570 390 C620 380 690 390 730 400" fill="none" />
            </g>
          </Frame>
        );

      case "roast":
        return (
          <Frame label={label ?? "Tostión de café"}>
            <defs>
              <linearGradient id="art-roast-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2A150C" />
                <stop offset="100%" stopColor="#0C0603" />
              </linearGradient>
              <radialGradient id="art-ember" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F0B45C" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#B8894D" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#B8894D" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-roast-bg)" />
            <circle cx="420" cy="320" r="300" fill="url(#art-ember)" />
            <g opacity="0.7">
              <circle cx="400" cy="320" r="200" fill="none" stroke="#B8894D" strokeWidth="1" opacity="0.4" />
              <circle cx="400" cy="320" r="150" fill="none" stroke="#B8894D" strokeWidth="1" opacity="0.3" />
              <circle cx="400" cy="320" r="100" fill="none" stroke="#B8894D" strokeWidth="1" opacity="0.25" />
            </g>
            <g transform="rotate(-18 400 320)">
              <rect x="250" y="290" width="300" height="60" rx="30" fill="#3A2418" stroke="#B8894D" strokeOpacity="0.4" />
              <rect x="300" y="300" width="200" height="40" rx="20" fill="#140B06" />
              <path d="M250 320 H550" stroke="#D8B27C" strokeWidth="2" opacity="0.5" />
            </g>
            <g>
              {Array.from({ length: 26 }).map((_, i) => {
                const x = 150 + ((i * 97) % 520);
                const y = 120 + ((i * 71) % 380);
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 37) % 180})`} opacity={0.4 + (i % 4) * 0.15}>
                    <ellipse rx="15" ry="10" fill="#5A3622" stroke="#B8894D" strokeOpacity="0.35" />
                    <path d="M-11 0 C-4 -4 4 4 11 0" stroke="#140B06" strokeWidth="1.6" fill="none" />
                  </g>
                );
              })}
            </g>
            <g fill="#F0B45C" opacity="0.7">
              {[
                [220, 180], [310, 120], [520, 170], [600, 260], [180, 420], [640, 460], [340, 500],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.4} opacity={0.4 + (i % 3) * 0.2} />
              ))}
            </g>
            <path d="M250 470 C300 430 340 450 380 420 C420 390 470 410 520 380" stroke="#E9DFC9" strokeWidth="1.2" fill="none" opacity="0.18" />
          </Frame>
        );

      case "cupping":
        return (
          <Frame label={label ?? "Mesa de catación"}>
            <defs>
              <linearGradient id="art-cup-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3A2418" />
                <stop offset="100%" stopColor="#140B06" />
              </linearGradient>
              <linearGradient id="art-cup" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F4EDDD" />
                <stop offset="55%" stopColor="#E9DFC9" />
                <stop offset="100%" stopColor="#C9B894" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-cup-bg)" />
            <g opacity="0.25" stroke="#B8894D">
              {Array.from({ length: 10 }).map((_, i) => (
                <path key={i} d={`M0 ${140 + i * 46} H800`} strokeWidth="0.6" opacity="0.4" />
              ))}
            </g>
            {[190, 340, 490, 640].map((x, i) => (
              <g key={x}>
                <ellipse cx={x} cy={430} rx="86" ry="22" fill="#0C0603" opacity="0.55" />
                <path d={`M${x - 70} 350 C${x - 78} 410 ${x - 50} 445 ${x} 445 C${x + 50} 445 ${x + 78} 410 ${x + 70} 350 Z`} fill="url(#art-cup)" />
                <ellipse cx={x} cy="350" rx="70" ry="18" fill="#140B06" />
                <ellipse cx={x} cy="350" rx="62" ry="14" fill="#3A2418" />
                <ellipse cx={x} cy="350" rx="52" ry="10" fill="#6B4226" opacity="0.85" />
                <path d={`M${x - 74} 362 C${x - 60} 384 ${x - 30} 392 ${x} 392 C${x + 30} 392 ${x + 60} 384 ${x + 74} 362`} stroke="#B8894D" strokeOpacity="0.35" fill="none" />
                <path d={`M${x + 30} 306 C${x + 10} 290 ${x + 40} 270 ${x + 22} 250`} stroke="#E9DFC9" strokeWidth="1.2" fill="none" opacity="0.22" />
                <path d={`M${x - 10} 300 C${x - 28} 282 ${x + 2} 264 ${x - 14} 244`} stroke="#E9DFC9" strokeWidth="1" fill="none" opacity="0.14" />
                <g transform={`rotate(${i % 2 === 0 ? -15 : 12} ${x} 480)`}>
                  <rect x={x - 8} y="470" width="110" height="7" rx="3.5" fill="#C9B894" opacity="0.8" />
                  <ellipse cx={x - 12} cy="473.5" rx="16" ry="9" fill="#D8B27C" />
                </g>
              </g>
            ))}
            <g fill="#5A3622" opacity="0.9">
              {[
                [120, 530], [160, 545], [610, 540], [660, 525], [710, 548],
              ].map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx="11" ry="7" transform={`rotate(${i * 40} ${x} ${y})`} />
              ))}
            </g>
            <rect width="800" height="600" fill="url(#art-cup-shade)" />
            <defs>
              <linearGradient id="art-cup-shade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000" stopOpacity="0.35" />
                <stop offset="45%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
              </linearGradient>
            </defs>
          </Frame>
        );

      case "warehouse":
        return (
          <Frame label={label ?? "Sacos de café en bodega"}>
            <defs>
              <linearGradient id="art-wh-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#24160F" />
                <stop offset="100%" stopColor="#0C0603" />
              </linearGradient>
              <linearGradient id="art-sack" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8A6B45" />
                <stop offset="60%" stopColor="#5C4024" />
                <stop offset="100%" stopColor="#332015" />
              </linearGradient>
              <linearGradient id="art-beam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E2CBA4" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#E2CBA4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-wh-bg)" />
            <path d="M420 0 L700 0 L300 600 L40 600 Z" fill="url(#art-beam)" />
            <g stroke="#B8894D" strokeOpacity="0.18">
              <path d="M0 80 H800" />
              <path d="M0 92 H800" />
              <path d="M0 500 H800" />
            </g>
            {[
              { x: 60, y: 300, s: 1 },
              { x: 230, y: 330, s: 0.95 },
              { x: 410, y: 315, s: 1.05 },
              { x: 590, y: 340, s: 0.9 },
              { x: 120, y: 445, s: 1.1 },
              { x: 330, y: 470, s: 1 },
              { x: 540, y: 455, s: 1.05 },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`} opacity={0.75 + (i % 3) * 0.08}>
                <path d="M0 0 C10 -14 30 -20 60 -20 C90 -20 110 -14 120 0 L128 150 C110 168 10 168 -8 150 Z" fill="url(#art-sack)" stroke="#B8894D" strokeOpacity="0.25" />
                <path d="M10 2 C30 -6 90 -6 110 2" stroke="#D8B27C" strokeOpacity="0.3" fill="none" />
                <path d="M24 34 C48 28 72 28 96 34" stroke="#E9DFC9" strokeOpacity="0.14" fill="none" />
                <text x="56" y="96" textAnchor="middle" fill="#E9DFC9" opacity="0.32" fontSize="18" fontFamily="Georgia, serif" letterSpacing="3">444</text>
                <path d="M28 120 H92" stroke="#140B06" strokeOpacity="0.4" />
              </g>
            ))}
            <g fill="#E9DFC9" opacity="0.09">
              <circle cx="700" cy="120" r="60" />
              <circle cx="700" cy="120" r="90" fill="none" stroke="#E9DFC9" strokeOpacity="0.15" />
            </g>
          </Frame>
        );

      case "espresso":
        return (
          <Frame label={label ?? "Extracción de espresso"}>
            <defs>
              <linearGradient id="art-esp-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2B1A10" />
                <stop offset="100%" stopColor="#0B0604" />
              </linearGradient>
              <linearGradient id="art-crema" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D8B27C" />
                <stop offset="45%" stopColor="#A0723B" />
                <stop offset="100%" stopColor="#5C4024" />
              </linearGradient>
              <radialGradient id="art-esp-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D8B27C" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#D8B27C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-esp-bg)" />
            <ellipse cx="400" cy="290" rx="300" ry="230" fill="url(#art-esp-glow)" />
            <g opacity="0.9">
              <path d="M300 180 L500 180 L470 210 L330 210 Z" fill="#4A2E1E" stroke="#B8894D" strokeOpacity="0.4" />
              <path d="M340 210 H460 L440 232 H360 Z" fill="#2B1A10" />
              <path d="M382 238 H418 V300 H382 Z" fill="#B8894D" opacity="0.5" />
              <path d="M392 244 H408 V302 H392 Z" fill="#E2CBA4" opacity="0.8" />
              <path d="M400 302 C398 330 402 344 400 360" stroke="#D8B27C" strokeWidth="4" fill="none" opacity="0.9" />
            </g>
            <g transform="translate(400 420)">
              <path d="M-150 -40 C-140 60 -100 96 0 96 C100 96 140 60 150 -40 Z" fill="#1B110A" stroke="#B8894D" strokeOpacity="0.4" />
              <ellipse cx="0" cy="-40" rx="150" ry="34" fill="#2B1A10" />
              <ellipse cx="0" cy="-40" rx="128" ry="26" fill="url(#art-crema)" />
              <ellipse cx="-30" cy="-46" rx="38" ry="9" fill="#E9DFC9" opacity="0.18" />
              <path d="M150 -20 C210 -10 210 40 150 44" stroke="#B8894D" strokeWidth="10" fill="none" opacity="0.5" />
              <ellipse cx="0" cy="104" rx="160" ry="20" fill="#000" opacity="0.5" />
            </g>
            <g stroke="#E9DFC9" fill="none" opacity="0.15">
              <path d="M370 160 C350 130 390 110 370 80" strokeWidth="1.4" />
              <path d="M430 150 C450 120 410 100 430 70" strokeWidth="1.2" />
              <path d="M400 140 C390 110 420 90 400 60" strokeWidth="1" />
            </g>
            <g fill="#B8894D" opacity="0.8">
              {[
                [180, 180], [220, 160], [620, 200], [650, 170], [160, 420], [640, 400],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 2 : 1.2} />
              ))}
            </g>
          </Frame>
        );

      case "interior":
        return (
          <Frame label={label ?? "Interior de cafetería"}>
            <defs>
              <linearGradient id="art-int-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B2A1E" />
                <stop offset="100%" stopColor="#0C0603" />
              </linearGradient>
              <linearGradient id="art-int-light" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E2CBA4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#E2CBA4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-int-bg)" />
            <g opacity="0.85">
              <path d="M80 420 V220 C80 150 150 100 220 100 C290 100 360 150 360 220 V420 Z" fill="#24160F" stroke="#B8894D" strokeOpacity="0.25" />
              <path d="M440 420 V220 C440 150 510 100 580 100 C650 100 720 150 720 220 V420 Z" fill="#24160F" stroke="#B8894D" strokeOpacity="0.25" />
              <rect x="110" y="160" width="200" height="200" fill="#140B06" opacity="0.6" />
              <rect x="470" y="160" width="200" height="200" fill="#140B06" opacity="0.6" />
            </g>
            <g stroke="#B8894D" strokeOpacity="0.35">
              <path d="M220 100 V40 H360" fill="none" />
              <path d="M580 100 V40 H720" fill="none" />
            </g>
            <g>
              <path d="M220 40 V90" stroke="#B8894D" strokeWidth="2" />
              <path d="M220 90 L270 90 L255 118 L185 118 L170 90 Z" fill="#B8894D" opacity="0.65" />
              <ellipse cx="220" cy="118" rx="42" ry="10" fill="#E2CBA4" opacity="0.5" />
              <path d="M220 118 C210 150 230 170 220 200" stroke="#E2CBA4" strokeWidth="1" opacity="0.2" />
              <path d="M580 40 V90" stroke="#B8894D" strokeWidth="2" />
              <path d="M580 90 L630 90 L615 118 L545 118 L530 90 Z" fill="#B8894D" opacity="0.65" />
              <ellipse cx="580" cy="118" rx="42" ry="10" fill="#E2CBA4" opacity="0.5" />
              <path d="M580 118 C570 150 590 170 580 200" stroke="#E2CBA4" strokeWidth="1" opacity="0.2" />
            </g>
            <rect y="300" width="800" height="300" fill="#0C0603" opacity="0.35" />
            <rect x="0" y="420" width="800" height="26" fill="#3A2418" />
            <rect x="0" y="446" width="800" height="154" fill="#22140C" />
            <g stroke="#B8894D" strokeOpacity="0.2">
              <path d="M0 470 H800" />
              <path d="M0 520 H800" />
            </g>
            <g>
              {[70, 130, 190, 610, 670, 730].map((x, i) => (
                <g key={x}>
                  <path d={`M${x} 300 L${x} 330`} stroke="#B8894D" strokeWidth="1.5" opacity="0.6" />
                  <rect x={x - 12} y="330" width="24" height="60" rx="4" fill={i % 2 === 0 ? "#5C4024" : "#B8894D"} opacity="0.7" />
                  <rect x={x - 7} y="340" width="14" height="30" fill="#E9DFC9" opacity="0.25" />
                </g>
              ))}
            </g>
            <g transform="translate(400 470)">
              <rect x="-150" y="0" width="300" height="12" fill="#5C4024" />
              <rect x="-120" y="-120" width="120" height="120" fill="#B8894D" opacity="0.9" />
              <rect x="-60" y="-60" width="60" height="60" fill="#24160F" />
              <rect x="40" y="-90" width="46" height="90" rx="6" fill="#E9DFC9" opacity="0.7" />
              <path d="M70 -90 C70 -120 96 -120 96 -90" stroke="#E9DFC9" strokeWidth="5" fill="none" opacity="0.7" />
            </g>
            <rect width="800" height="600" fill="url(#art-int-vignette)" />
            <defs>
              <radialGradient id="art-int-vignette" cx="50%" cy="45%" r="75%">
                <stop offset="55%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.6" />
              </radialGradient>
            </defs>
          </Frame>
        );

      case "portrait":
        return (
          <Frame label={label ?? "Retrato de productor de café"}>
            <defs>
              <linearGradient id="art-port-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E3A30" />
                <stop offset="100%" stopColor="#0C0603" />
              </linearGradient>
              <linearGradient id="art-port-figure" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4A2E1E" />
                <stop offset="100%" stopColor="#1B110A" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-port-bg)" />
            <circle cx="590" cy="170" r="120" fill="#B8894D" opacity="0.12" />
            <circle cx="590" cy="170" r="70" fill="#D8B27C" opacity="0.1" />
            <g opacity="0.7">
              <path d="M80 470 C140 380 200 360 260 400 C220 480 140 520 80 470 Z" fill="#283B2C" />
              <path d="M680 470 C640 380 600 340 540 370 C570 460 630 510 680 470 Z" fill="#283B2C" />
              <path d="M640 480 C700 420 740 430 770 480 C720 520 670 520 640 480 Z" fill="#35503A" opacity="0.7" />
            </g>
            <g transform="translate(400 210)">
              <path d="M-120 390 C-130 280 -90 230 0 220 C90 230 130 280 120 390 Z" fill="url(#art-port-figure)" />
              <path d="M-60 240 C-30 260 30 260 60 240 L70 390 H-70 Z" fill="#332015" opacity="0.8" />
              <rect x="-38" y="150" width="76" height="90" rx="30" fill="#6B4A2F" />
              <circle cx="0" cy="120" r="70" fill="#7A5236" />
              <path d="M-80 110 C-76 40 -40 10 0 10 C40 10 76 40 80 110 L60 100 C46 60 20 44 0 44 C-20 44 -46 60 -60 100 Z" fill="#3A2418" />
              <ellipse cx="0" cy="88" rx="96" ry="20" fill="#4A2E1E" />
              <path d="M-70 82 C-40 58 40 58 70 82 L70 96 C40 72 -40 72 -70 96 Z" fill="#8A6B45" />
              <g fill="#140B06" opacity="0.75">
                <circle cx="-25" cy="118" r="4.5" />
                <circle cx="25" cy="118" r="4.5" />
              </g>
              <path d="M-6 118 L0 140 L8 140" stroke="#4A2E1E" strokeWidth="3" fill="none" opacity="0.7" />
              <path d="M-22 160 C-8 170 8 170 22 160" stroke="#3A2418" strokeWidth="3" fill="none" opacity="0.8" />
            </g>
            <g fill="#B8894D" opacity="0.5">
              {[
                [120, 120], [160, 100], [700, 250], [740, 220], [90, 330], [680, 380],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 2 : 1.2} />
              ))}
            </g>
            <rect width="800" height="600" fill="url(#art-port-vignette)" />
            <defs>
              <radialGradient id="art-port-vignette" cx="50%" cy="40%" r="72%">
                <stop offset="50%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.65" />
              </radialGradient>
            </defs>
          </Frame>
        );

      case "contour":
      default:
        return (
          <Frame label={label ?? "Curvas topográficas"}>
            <defs>
              <linearGradient id="art-cont-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#283B2C" />
                <stop offset="100%" stopColor="#0C0603" />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#art-cont-bg)" />
            <g stroke="#B8894D" fill="none" opacity="0.65">
              {Array.from({ length: 22 }).map((_, i) => (
                <path
                  key={i}
                  d={`M${-120 + i * 8} ${620 - i * 6} C ${120 + i * 12} ${460 - i * 8} ${230 + i * 6} ${520 - i * 10} ${360 + i * 4} ${420 - i * 9} C ${500 + i * 3} ${320 - i * 7} ${600 + i * 2} ${400 - i * 8} 860 ${300 - i * 9}`}
                  strokeWidth={i % 6 === 0 ? 1.6 : 0.7}
                  strokeOpacity={0.15 + (i % 5) * 0.08}
                />
              ))}
            </g>
            <g stroke="#E9DFC9" fill="none" opacity="0.08">
              {Array.from({ length: 8 }).map((_, i) => (
                <ellipse key={i} cx={560} cy={200} rx={120 + i * 44} ry={80 + i * 30} transform={`rotate(-18 560 200)`} />
              ))}
            </g>
            <circle cx="560" cy="200" r="10" fill="#B8894D" opacity="0.9" />
            <circle cx="560" cy="200" r="24" fill="none" stroke="#B8894D" opacity="0.5" />
            <circle cx="560" cy="200" r="40" fill="none" stroke="#B8894D" opacity="0.3" />
          </Frame>
        );
    }
  })();

  // If the caller supplies a positioning class (absolute/fixed/sticky/relative), respect it.
  // "relative" is declared after "absolute" in the generated CSS, so emitting both would
  // silently win here and force the plate back into normal flow, inflating its container.
  const hasPosition = /(^|\s)(absolute|fixed|sticky|relative)(\s|$)/.test(className ?? "");

  return (
    <div className={cn(hasPosition ? null : "relative", "overflow-hidden bg-espresso-900", className)}>
      {content}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photos[variant]}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover [filter:sepia(.14)_saturate(.88)_contrast(1.06)_brightness(.95)]"
      />
    </div>
  );
}
