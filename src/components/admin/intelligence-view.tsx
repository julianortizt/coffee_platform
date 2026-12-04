"use client";

import { useState } from "react";
import { AlertTriangle, ArrowUpRight, Brain, CheckCheck, Globe2, Sparkles } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  FilterChip,
  ProgressBar,
  StatusPill,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import {
  aiInsights,
  auditLog,
  crmOpportunities,
  demandForecast,
  financeSummary,
  inventoryAlerts,
  profitability,
} from "@/data/admin";
import { usePersistentState } from "@/lib/use-persistent-state";

const scenarios = ["Conservador", "Base", "Optimista"] as const;
type Scenario = (typeof scenarios)[number];
const scenarioFactor: Record<Scenario, number> = { Conservador: 0.89, Base: 1, Optimista: 1.12 };

function ForecastChart({ factor }: { factor: number }) {
  const width = 720;
  const height = 240;
  const padX = 34;
  const padTop = 18;
  const padBottom = 30;
  const maxValue = 45;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;
  const step = innerW / demandForecast.length;
  const barWidth = step * 0.42;

  const x = (index: number) => padX + step * index + step / 2;
  const y = (value: number) => padTop + innerH - (value / maxValue) * innerH;

  const forecastPoints = demandForecast
    .filter((point) => point.forecast !== null)
    .map((point, index) => `${x(index)},${y((point.forecast as number) * factor)}`)
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-[230px] w-full" role="img" aria-label="Pronóstico de demanda mensual">
      {[0, 10, 20, 30, 40].map((value) => (
        <g key={value}>
          <line x1={padX} y1={y(value)} x2={width - padX} y2={y(value)} stroke="rgba(36,22,15,0.08)" strokeWidth="1" />
          <text x={6} y={y(value) + 3} fontSize="8" fill="rgba(36,22,15,0.45)">
            {value}
          </text>
        </g>
      ))}

      {demandForecast.map((point, index) => {
        const value = point.actual ?? (point.forecast ?? 0) * factor;
        return (
          <g key={point.month}>
            <rect
              x={x(index) - barWidth / 2}
              y={y(value)}
              width={barWidth}
              height={padTop + innerH - y(value)}
              fill={point.actual === null ? "rgba(184,137,77,0.22)" : "#B8894D"}
            />
            <text x={x(index)} y={height - 10} textAnchor="middle" fontSize="8" fill="rgba(36,22,15,0.5)">
              {point.month}
            </text>
          </g>
        );
      })}

      <polyline
        points={forecastPoints}
        fill="none"
        stroke="#283B2C"
        strokeWidth="1.6"
        strokeDasharray="5 4"
        strokeLinejoin="round"
      />
      <circle cx={x(11)} cy={y(41 * factor)} r="3" fill="#283B2C" />
    </svg>
  );
}

export function AdminIntelligenceView() {
  const [scenario, setScenario] = useState<Scenario>("Base");
  const [reviewed, setReviewed] = usePersistentState<string[]>("444-admin-insights-reviewed", []);
  const [attended, setAttended] = usePersistentState<string[]>("444-admin-alerts-attended", []);
  const factor = scenarioFactor[scenario];
  const opportunityValue = crmOpportunities.reduce((total, item) => total + item.valueUSD, 0);
  const highAlerts = inventoryAlerts.filter((alert) => alert.severity === "Alta" && !attended.includes(alert.code)).length;

  const toggleReviewed = (title: string) => {
    setReviewed((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]));
  };

  const toggleAttended = (code: string) => {
    setAttended((prev) => (prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]));
  };

  return (
    <AdminShell
      title="Inteligencia comercial"
      subtitle="Analítica, pronóstico de demanda, alertas y oportunidades con revisión humana."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat
          label="Pronóstico próximo mes"
          value={`$${(33.4 * factor).toLocaleString("es-CO", { maximumFractionDigits: 1 })} M`}
          detail={`COP · escenario ${scenario.toLowerCase()}`}
          delta={scenario === "Optimista" ? "+26,4 %" : scenario === "Conservador" ? "+19,3 %" : "+22,7 %"}
          tone="up"
          icon={<Sparkles size={16} />}
        />
        <AdminStat
          label="Margen bruto"
          value={`${financeSummary.grossMarginPct} %`}
          detail="Mezcla de canales (demo)"
          delta="+1,8 pts"
          tone="up"
        />
        <AdminStat
          label="Alertas de stock"
          value={String(inventoryAlerts.length - attended.length)}
          detail={`${highAlerts} de severidad alta`}
          tone="down"
          icon={<AlertTriangle size={16} />}
        />
        <AdminStat
          label="Oportunidades abiertas"
          value={`USD ${opportunityValue.toLocaleString("en-US")}`}
          detail="Pipeline CRM (demo)"
          icon={<Globe2 size={16} />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel
          title="Pronóstico de demanda"
          subtitle={`Ventas mensuales en COP millones · escenario ${scenario.toLowerCase()}`}
          className="xl:col-span-8"
          action={
            <div className="flex flex-wrap gap-2">
              {scenarios.map((item) => (
                <FilterChip key={item} active={scenario === item} onClick={() => setScenario(item)}>
                  {item}
                </FilterChip>
              ))}
            </div>
          }
        >
          <ForecastChart factor={factor} />
          <div className="mt-3 flex flex-wrap items-center gap-5 text-[10px] uppercase tracking-[0.14em] text-espresso-500/60">
            <span className="flex items-center gap-2"><span className="h-2 w-4 bg-bronze-500" /> Histórico</span>
            <span className="flex items-center gap-2"><span className="h-2 w-4 bg-[#B8894D]/25" /> Proyección</span>
            <span className="flex items-center gap-2"><span className="h-px w-5 border-t border-dashed border-forest-700" /> Tendencia</span>
          </div>
          <p className="mt-4 border-t border-espresso-900/8 pt-3 text-[11px] leading-relaxed text-espresso-500/65">
            Pronóstico ilustrativo calculado a partir de los datos de demostración. No debe usarse para comprometer
            inventario, precios ni fechas de entrega sin validación del equipo comercial.
          </p>
        </AdminPanel>

        <AdminPanel
          title="Radar de oportunidades"
          subtitle="Señales que requieren decisión humana"
          className="xl:col-span-4"
        >
          <div className="space-y-4">
            {crmOpportunities.slice(0, 4).map((item) => (
              <div key={item.id} className="border border-espresso-900/8 bg-ivory-100/35 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-espresso-800">{item.company}</p>
                    <p className="mt-0.5 text-[11px] text-espresso-500/65">{item.country} · {item.product}</p>
                  </div>
                  <StatusPill status={item.stage} />
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-espresso-500/55">
                  <span>USD {item.valueUSD.toLocaleString("en-US")}</span>
                  <span>{item.owner}</span>
                </div>
              </div>
            ))}
          </div>
        </AdminPanel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel
          title="Recomendaciones asistidas"
          subtitle="Concepto de IA comercial · toda acción requiere revisión humana"
          className="xl:col-span-7"
          action={<span className="inline-flex items-center gap-2 border border-bronze-500/25 bg-bronze-500/[0.06] px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-bronze-700"><Brain size={11} /> Demo</span>}
        >
          <div className="space-y-4">
            {aiInsights.map((insight) => {
              const isReviewed = reviewed.includes(insight.title);
              return (
              <article
                key={insight.title}
                className={`border p-4 transition-colors ${isReviewed ? "border-forest-700/25 bg-forest-700/[0.04]" : "border-espresso-900/10 bg-ivory-100/35"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-sm font-medium text-espresso-800">{insight.title}</h3>
                  <span className="border border-bronze-500/25 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-bronze-700">
                    Confianza {insight.confidence}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-espresso-600/80">{insight.detail}</p>
                <div className="mt-3 grid gap-2 border-t border-espresso-900/8 pt-3 text-[11px] sm:grid-cols-2">
                  <p><span className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/65">Impacto</span><br />{insight.impact}</p>
                  <p><span className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/65">Acción sugerida</span><br />{insight.action}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleReviewed(insight.title)}
                  className={`mt-3 inline-flex items-center gap-2 border px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] transition-colors ${isReviewed ? "border-forest-700/30 bg-forest-700/10 text-forest-800" : "border-espresso-900/12 text-espresso-500/75 hover:border-bronze-500/35 hover:text-bronze-700"}`}
                >
                  <CheckCheck size={11} /> {isReviewed ? "Revisada" : "Marcar revisada"}
                </button>
              </article>
              );
            })}
          </div>
        </AdminPanel>

        <div className="space-y-6 xl:col-span-5">
          <AdminPanel title="Alertas de inventario" subtitle="Cobertura y riesgo de quiebre">
            <div className="space-y-3">
              {inventoryAlerts.map((alert) => {
                const isAttended = attended.includes(alert.code);
                return (
                <div key={alert.code} className={`border p-3 ${isAttended ? "border-forest-700/25 bg-forest-700/[0.04]" : "border-espresso-900/8 bg-ivory-100/35"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-espresso-800">{alert.product}</p>
                    <span className={`border px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] ${alert.severity === "Alta" ? "border-[#8E3B2C]/25 bg-[#8E3B2C]/10 text-[#8E3B2C]" : "border-bronze-500/30 bg-bronze-500/10 text-bronze-700"}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-espresso-500/65">{alert.code}</p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-espresso-500/75">
                    <span>{alert.available} kg disp.</span>
                    <span>·</span>
                    <span>reorden {alert.reorder} kg</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-500/75">{alert.note}</p>
                  <div className="mt-2">
                    <ProgressBar value={alert.available} max={alert.reorder} tone={alert.severity === "Alta" ? "dark" : "bronze"} />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAttended(alert.code)}
                    className={`mt-2.5 inline-flex items-center gap-2 border px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] transition-colors ${isAttended ? "border-forest-700/30 bg-forest-700/10 text-forest-800" : "border-espresso-900/12 text-espresso-500/75 hover:border-bronze-500/35 hover:text-bronze-700"}`}
                  >
                    <CheckCheck size={11} /> {isAttended ? "Atendida" : "Atender alerta"}
                  </button>
                </div>
                );
              })}
            </div>
          </AdminPanel>

          <AdminPanel title="Registro de auditoría" subtitle="Trazabilidad de acciones críticas (demo)">
            <div className="space-y-3">
              {auditLog.map((entry) => (
                <div key={`${entry.time}-${entry.action}`} className="border-b border-espresso-900/8 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-bronze-700">{entry.module}</span>
                    <span className="font-mono text-[10px] text-espresso-500/50">{entry.time}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-espresso-600/80">{entry.action}</p>
                  <p className="mt-0.5 text-[10px] text-espresso-500/50">{entry.actor}</p>
                </div>
              ))}
            </div>
          </AdminPanel>
        </div>
      </div>

      <div className="mt-6">
        <AdminPanel title="Rentabilidad por canal" subtitle="Participación de ingresos, costo y margen (datos ilustrativos)" bodyClassName="p-4 sm:p-5">
          <AdminTable>
            <thead>
              <tr>
                <Th>Canal</Th>
                <Th>Ingresos</Th>
                <Th>Costo</Th>
                <Th>Margen</Th>
                <Th>Lectura</Th>
              </tr>
            </thead>
            <tbody>
              {profitability.map((row) => (
                <tr key={row.channel}>
                  <Td>
                    <div className="text-espresso-800">{row.channel}</div>
                    <div className="text-[10px] text-espresso-500/55">{row.note}</div>
                  </Td>
                  <Td className="tabular-nums">{row.revenue}%</Td>
                  <Td className="tabular-nums">{row.cost}%</Td>
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="w-12 tabular-nums text-espresso-800">{row.margin}%</span>
                      <div className="w-24"><ProgressBar value={row.margin} max={100} tone="forest" /></div>
                    </div>
                  </Td>
                  <Td>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-bronze-700">
                      Revisar <ArrowUpRight size={11} />
                    </span>
                  </Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
          <p className="mt-4 text-[11px] leading-relaxed text-espresso-500/60">
            {financeSummary.note}
          </p>
        </AdminPanel>
      </div>
    </AdminShell>
  );
}
