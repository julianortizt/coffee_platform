"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Banknote, Landmark, ReceiptText, Wallet } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  FilterChip,
  MiniBars,
  ProgressBar,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import { financeSummary, profitability } from "@/data/admin";
import { usePersistentState } from "@/lib/use-persistent-state";

const monthlyCash = [8.1, 9.4, 10.8, 9.9, 11.6, 12.9, 12.2, 14.1, 14.8, 16.2, 17.4, 19.2];
const monthLabels = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const periods = ["3 meses", "6 meses", "12 meses"];

export function AdminFinanceView() {
  const marginCOP = financeSummary.revenueCOP - financeSummary.costCOP;
  const [period, setPeriod] = useState("12 meses");
  const [reconciled, setReconciled] = usePersistentState<number>("444-admin-finance-reconciled", 0);
  const months = period === "3 meses" ? 3 : period === "6 meses" ? 6 : 12;
  const series = monthlyCash.slice(-months);
  const labels = monthLabels.slice(-months);
  const pendingInvoices = Math.max(0, financeSummary.pendingInvoices - reconciled);

  return (
    <AdminShell
      title="Finanzas"
      subtitle="Ingresos, costos, márgenes y cartera de la operación (demostración)."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat
          label="Ingresos del mes"
          value={`$${(financeSummary.revenueCOP / 1000000).toLocaleString("es-CO", { maximumFractionDigits: 1 })} M`}
          detail="COP · periodo actual"
          delta="+12,4 %"
          tone="up"
          icon={<Banknote size={16} />}
        />
        <AdminStat
          label="Margen bruto"
          value={`${financeSummary.grossMarginPct} %`}
          detail={`$${(marginCOP / 1000000).toLocaleString("es-CO", { maximumFractionDigits: 1 })} M COP`}
          delta="+1,8 pts"
          tone="up"
          icon={<Landmark size={16} />}
        />
        <AdminStat
          label="Valor exportado"
          value={`USD ${financeSummary.exportValueUSD.toLocaleString("en-US")}`}
          detail="Expedientes activos (demo)"
          icon={<Wallet size={16} />}
        />
        <AdminStat
          label="Cartera pendiente"
          value={`USD ${financeSummary.receivablesUSD.toLocaleString("en-US")}`}
          detail={`${pendingInvoices} facturas por conciliar`}
          tone="down"
          icon={<ReceiptText size={16} />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel
          title="Flujo de caja simulado"
          subtitle={`COP millones · ${period}`}
          className="xl:col-span-7"
          action={
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-forest-700">
                <ArrowUpRight size={12} /> +18,2 % anual
              </span>
              {periods.map((option) => (
                <FilterChip key={option} active={period === option} onClick={() => setPeriod(option)}>
                  {option}
                </FilterChip>
              ))}
            </div>
          }
        >
          <MiniBars values={series} color="#8f6432" />
          <div className="mt-3 flex items-center justify-between border-t border-espresso-900/8 pt-3 text-[11px] text-espresso-500/75">
            <span>{labels[0]}</span>
            <span>{labels[labels.length - 1]}</span>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-espresso-500/75">
            Serie ilustrativa. La plataforma no calcula impuestos, depreciación, nómina ni obligaciones contables
            reales; esos datos deben venir de un sistema financiero validado.
          </p>
        </AdminPanel>

        <AdminPanel title="Estructura de costos" subtitle="Participación estimada" className="xl:col-span-5">
          <div className="space-y-4">
            {[
              { label: "Café y materia prima", value: 46, tone: "bronze" as const },
              { label: "Tostión y empaque", value: 21, tone: "dark" as const },
              { label: "Logística nacional", value: 16, tone: "forest" as const },
              { label: "Operación y equipo", value: 11, tone: "bronze" as const },
              { label: "Comisión y pasarela", value: 6, tone: "dark" as const },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-espresso-600/80">{item.label}</span>
                  <span className="tabular-nums text-espresso-800">{item.value}%</span>
                </div>
                <ProgressBar value={item.value} max={50} tone={item.tone} />
              </div>
            ))}
          </div>
          <div className="mt-5 border border-bronze-500/15 bg-bronze-500/[0.04] p-4">
            <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Nota</p>
            <p className="mt-2 text-xs leading-relaxed text-espresso-600/75">{financeSummary.note}</p>
          </div>
        </AdminPanel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel title="Rentabilidad por canal" subtitle="Ingresos, costos y margen relativo" className="xl:col-span-8" bodyClassName="p-4 sm:p-5">
          <AdminTable>
            <thead>
              <tr>
                <Th>Canal</Th>
                <Th>Ingresos</Th>
                <Th>Costo</Th>
                <Th>Margen</Th>
                <Th>Tendencia</Th>
              </tr>
            </thead>
            <tbody>
              {profitability.map((row, index) => (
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
                    {index % 2 === 0 ? (
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-forest-700">
                        <ArrowUpRight size={11} /> Estable
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-bronze-700">
                        <ArrowDownRight size={11} /> Revisar
                      </span>
                    )}
                  </Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        </AdminPanel>

        <AdminPanel title="Cartera y conciliación" subtitle="Estado operativo (demo)" className="xl:col-span-4">
          <div className="space-y-4">
            <div className="border border-espresso-900/8 bg-ivory-100/35 p-4">
              <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/55">Posición de caja</p>
              <p className="mt-2 font-serif text-3xl text-espresso-800">
                ${(financeSummary.cashPositionCOP / 1000000).toLocaleString("es-CO", { maximumFractionDigits: 1 })} M
              </p>
              <p className="mt-1 text-[11px] text-espresso-500/60">COP · saldo ilustrativo</p>
            </div>
            <div className="border border-espresso-900/8 bg-ivory-100/35 p-4">
              <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Facturas pendientes</p>
              <p className="mt-2 font-serif text-3xl text-espresso-800">{pendingInvoices}</p>
              <p className="mt-1 text-[11px] text-espresso-500/70">
                {pendingInvoices === 0
                  ? "Cartera conciliada por completo."
                  : `${reconciled} conciliadas en esta sesión.`}
              </p>
              <button
                type="button"
                onClick={() => setReconciled((value) => Math.min(financeSummary.pendingInvoices, value + 1))}
                disabled={pendingInvoices === 0}
                className="btn-outline btn-sm mt-3 disabled:opacity-40"
              >
                Conciliar factura
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-espresso-500/70">
              No hay pasarela de pagos conectada en esta demostración. Los pedidos y cotizaciones se registran
              localmente en el navegador.
            </p>
          </div>
        </AdminPanel>
      </div>
    </AdminShell>
  );
}
