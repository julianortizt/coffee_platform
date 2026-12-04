import { cn } from "@/lib/utils";

const DEFAULT_LABELS = ["Aroma", "Acidez", "Cuerpo", "Dulzor", "Balance", "Retrogusto"];

export function SensoryRadar({
  values,
  labels = DEFAULT_LABELS,
  size = 280,
  tone = "light",
  className,
  showValues = false,
}: {
  values: number[];
  labels?: string[];
  size?: number;
  tone?: "light" | "dark";
  className?: string;
  showValues?: boolean;
}) {
  const cx = 140;
  const cy = 132;
  const maxR = 84;
  const n = Math.max(values.length, 3);
  const point = (value: number, index: number, radius = maxR) => {
    const angle = (-Math.PI / 2) + (index * 2 * Math.PI) / n;
    const r = (Math.max(0, Math.min(10, value)) / 10) * radius;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
  };
  const polygon = (radius: number) =>
    Array.from({ length: n }, (_, i) => {
      const [x, y] = point(10, i, radius);
      return `${x},${y}`;
    }).join(" ");
  const dataPoints = values.map((v, i) => point(v, i).join(",")).join(" ");
  const grid = tone === "light" ? "rgba(36,22,15,0.14)" : "rgba(233,223,201,0.16)";
  const textColor = tone === "light" ? "#5A3622" : "#DED0B4";
  const fill = tone === "light" ? "rgba(184,137,77,0.28)" : "rgba(184,137,77,0.34)";
  const stroke = tone === "light" ? "#A0723B" : "#D2B07B";

  return (
    <svg
      viewBox="0 0 280 280"
      width="100%"
      height="100%"
      style={{ maxWidth: size }}
      className={cn("mx-auto overflow-visible", className)}
      role="img"
      aria-label="Perfil sensorial"
    >
      <defs>
        <radialGradient id="radar-fill" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.45" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.12" />
        </radialGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((level) => (
        <polygon
          key={level}
          points={polygon(maxR * level)}
          fill="none"
          stroke={grid}
          strokeWidth={level === 1 ? 1.1 : 0.7}
        />
      ))}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = point(10, i);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={grid} strokeWidth="0.7" />;
      })}
      <polygon points={dataPoints} fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
      {values.map((v, i) => {
        const [x, y] = point(v, i);
        return <circle key={i} cx={x} cy={y} r="2.6" fill={stroke} />;
      })}
      {labels.map((label, i) => {
        const [x, y] = point(10, i, maxR + 22);
        const anchor = Math.abs(x - cx) < 12 ? "middle" : x > cx ? "start" : "end";
        return (
          <g key={label}>
            <text
              x={x}
              y={y + 3}
              textAnchor={anchor}
              fill={textColor}
              fontSize="8.4"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.08em"
            >
              {label.toUpperCase()}
            </text>
            {showValues ? (
              <text
                x={x}
                y={y + 14}
                textAnchor={anchor}
                fill={textColor}
                opacity="0.5"
                fontSize="7.5"
                fontFamily="Inter, sans-serif"
              >
                {values[i].toFixed(1)}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
