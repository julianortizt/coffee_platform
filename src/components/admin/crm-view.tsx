"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { AdminPanel, AdminShell, AdminStat, FilterChip, StatusPill } from "@/components/admin/admin-ui";
import { crmOpportunities } from "@/data/admin";
import type { CrmOpportunity } from "@/data/types";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";

const STORAGE_KEY = "444-admin-crm";

const stages: CrmOpportunity["stage"][] = ["Nueva", "Validación", "Cotización", "Negociación", "Ganada"];

export function AdminCrmView() {
  const [items, setItems] = usePersistentState<CrmOpportunity[]>(STORAGE_KEY, crmOpportunities);
  const [view, setView] = useState<"board" | "table">("board");

  const pipeline = items.reduce((a, i) => a + i.valueUSD, 0);
  const won = items.filter((i) => i.stage === "Ganada").length;
  const winRate = Math.round((won / items.length) * 100);

  const move = (id: string, stage: CrmOpportunity["stage"]) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, stage, updated: "2026-12-02" } : i)));
  };

  const byStage = useMemo(() => stages.map((s) => ({ stage: s, items: items.filter((i) => i.stage === s) })), [items]);

  return (
    <AdminShell title="CRM" subtitle="Pipeline comercial B2B y oportunidades de exportación.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Pipeline" value={`USD ${pipeline.toLocaleString("en-US")}`} detail="Valor total en oportunidades" />
        <AdminStat label="Oportunidades" value={String(items.length)} detail="Registros activos" />
        <AdminStat label="Win rate" value={`${winRate}%`} detail="Ganadas / total (ilustrativo)" tone="up" />
        <AdminStat label="En negociación" value={String(items.filter((i) => i.stage === "Negociación").length)} detail="Requieren seguimiento" />
      </div>

      <div className="mt-6">
        <AdminPanel
          title="Pipeline comercial"
          subtitle="Mueve oportunidades entre etapas para simular avance"
          action={
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetStoredValue(STORAGE_KEY);
                  setItems(crmOpportunities);
                }}
                className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
              >
                <RotateCcw size={12} /> Restablecer
              </button>
              <FilterChip active={view === "board"} onClick={() => setView("board")}>Tablero</FilterChip>
              <FilterChip active={view === "table"} onClick={() => setView("table")}>Tabla</FilterChip>
            </div>
          }
          bodyClassName="p-4 sm:p-5"
        >
          {view === "board" ? (
            <div className="grid gap-4 xl:grid-cols-5">
              {byStage.map(({ stage, items: stageItems }) => {
                const total = stageItems.reduce((a, i) => a + i.valueUSD, 0);
                return (
                  <div key={stage} className="border border-espresso-900/10 bg-ivory-100/35">
                    <div className="border-b border-espresso-900/10 px-3 py-3">
                      <div className="flex items-center justify-between gap-2"><span className="text-[10px] uppercase tracking-[0.16em] text-espresso-700">{stage}</span><span className="text-[10px] tabular-nums text-espresso-500/55">{stageItems.length}</span></div>
                      <p className="mt-1 font-mono text-[11px] text-bronze-700">USD {total.toLocaleString("en-US")}</p>
                    </div>
                    <div className="space-y-3 p-3">
                      {stageItems.map((opp) => (
                        <div key={opp.id} className="border border-espresso-900/10 bg-ivory-50 p-3">
                          <p className="text-sm font-medium text-espresso-800">{opp.company}</p>
                          <p className="mt-0.5 text-xs text-espresso-500/65">{opp.country} · {opp.product}</p>
                          <div className="mt-3 flex items-center justify-between text-[11px]"><span className="tabular-nums text-espresso-700">USD {opp.valueUSD.toLocaleString("en-US")}</span><span className="text-espresso-500/55">{opp.owner}</span></div>
                          <label className="mt-3 block">
                            <span className="sr-only">Mover etapa</span>
                            <select value={opp.stage} onChange={(e) => move(opp.id, e.target.value as CrmOpportunity["stage"])} className="w-full border border-espresso-900/10 bg-ivory-100 px-2 py-1.5 text-[10px] uppercase tracking-[0.12em] text-espresso-600 outline-none">
                              {stages.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </label>
                        </div>
                      ))}
                      {stageItems.length === 0 ? <p className="px-1 py-4 text-center text-xs text-espresso-500/45">Sin oportunidades</p> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead><tr className="border-b border-espresso-900/10 text-[9px] uppercase tracking-[0.18em] text-espresso-500/60"><th className="px-3 py-3">Empresa</th><th className="px-3 py-3">País</th><th className="px-3 py-3">Producto</th><th className="px-3 py-3">Valor</th><th className="px-3 py-3">Etapa</th><th className="px-3 py-3">Owner</th></tr></thead>
                <tbody>
                  {items.map((o) => (
                    <tr key={o.id} className="border-b border-espresso-900/8 text-sm">
                      <td className="px-3 py-3"><div className="text-espresso-800">{o.company}</div><div className="font-mono text-[11px] text-espresso-500/55">{o.id}</div></td>
                      <td className="px-3 py-3">{o.country}</td>
                      <td className="px-3 py-3 text-espresso-600/80">{o.product}</td>
                      <td className="px-3 py-3 tabular-nums">USD {o.valueUSD.toLocaleString("en-US")}</td>
                      <td className="px-3 py-3"><StatusPill status={o.stage} /></td>
                      <td className="px-3 py-3 text-xs text-espresso-500/70">{o.owner} · {o.updated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </AdminPanel>
      </div>
    </AdminShell>
  );
}
