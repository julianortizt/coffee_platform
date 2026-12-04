import { cn } from "@/lib/utils";

/**
 * Deterministic QR-style plate for a lot code.
 * The pattern is derived only from the code so the server and the client
 * render the exact same matrix. It is a visual identity device, not a
 * scannable payload.
 */

const SIZE = 25;
const QUIET = 2;

function hashString(value: string) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finderCell(x: number, y: number, originX: number, originY: number): boolean | null {
  const dx = x - originX;
  const dy = y - originY;
  if (dx < -1 || dx > 7 || dy < -1 || dy > 7) return null;
  if (dx === -1 || dx === 7 || dy === -1 || dy === 7) return false;
  const border = dx === 0 || dx === 6 || dy === 0 || dy === 6;
  const centre = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
  return border || centre;
}

function alignmentCell(x: number, y: number): boolean | null {
  const dx = x - 16;
  const dy = y - 16;
  if (dx < -1 || dx > 5 || dy < -1 || dy > 5) return null;
  if (dx === -1 || dx === 5 || dy === -1 || dy === 5) return false;
  return dx === 0 || dx === 4 || dy === 0 || dy === 4 || (dx === 2 && dy === 2);
}

function buildMatrix(code: string) {
  const grid: Array<Array<boolean | null>> = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => null),
  );

  const finders: Array<[number, number]> = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ];

  for (const [originX, originY] of finders) {
    for (let y = 0; y < SIZE; y += 1) {
      for (let x = 0; x < SIZE; x += 1) {
        const value = finderCell(x, y, originX, originY);
        if (value !== null) grid[y][x] = value;
      }
    }
  }

  for (let i = 8; i < SIZE - 8; i += 1) {
    if (grid[6][i] === null) grid[6][i] = i % 2 === 0;
    if (grid[i][6] === null) grid[i][6] = i % 2 === 0;
  }

  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      const value = alignmentCell(x, y);
      if (value !== null && grid[y][x] === null) grid[y][x] = value;
    }
  }

  const random = mulberry32(hashString(code.toUpperCase()));
  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      if (grid[y][x] === null) grid[y][x] = random() > 0.53;
    }
  }

  return grid as boolean[][];
}

export function LotQr({
  code,
  size = 180,
  tone = "light",
  className,
  label,
}: {
  code: string;
  size?: number;
  tone?: "light" | "dark";
  className?: string;
  label?: string;
}) {
  const matrix = buildMatrix(code);
  const total = SIZE + QUIET * 2;
  const background = tone === "light" ? "#FBF7EE" : "#140B06";
  const foreground = tone === "light" ? "#24160F" : "#E9DFC9";

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      width={size}
      height={size}
      role="img"
      aria-label={label ?? `Código QR del lote ${code}`}
      className={cn("block", className)}
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill={background} />
      <g fill={foreground}>
        {matrix.map((row, y) =>
          row.map((cell, x) =>
            cell ? (
              <rect
                key={`${x}-${y}`}
                x={x + QUIET}
                y={y + QUIET}
                width={1}
                height={1}
              />
            ) : null,
          ),
        )}
      </g>
    </svg>
  );
}
