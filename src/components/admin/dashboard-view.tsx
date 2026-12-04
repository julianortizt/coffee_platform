"use client";

import Link from "next/link";
import { ArrowUpRight, Boxes, Download, Globe2, Receipt, TrendingUp } from "lucide-react";
import { useState } from "react";
import { AdminPanel, AdminShell, AdminStat, AdminTable, DonutChart, MiniBars, StatusPill, Td, Th } from "@/components/admin/admin-ui";
import { Price } from "@/components/price";
import { activityFeed, adminKpis, adminOrders, categoryMix, monthlySales } from "@/data/admin";
import { exportOrders } from "@/data/export";
import { formatDate } from "@/lib/utils";

const periods = ["3 meses", "6 meses", "12 meses"];

export function AdminDashboardView() {
  const [period, setPeriod] = useState("12 meses");
  const recent = adminOrders.slice(0, 5);
  const exportSnapshot = exportOrders.slice(0, 3);
  const months = period === "3 meses" ? 3 : period === "6 meses" ? 6 : 12;
  const series = monthlySales.slice(-months);

  const exportSummary = () => {
    const lines = [
      "Indicador,Valor",
      ...adminKpis.map((kpi) => `"${kpi.label}","${kpi.value}"`),
      "",
      "Mes,COP millones",
      ...series.map((row) => `${row.month},${row.value}`),
      "",
      "Pedido,Cliente,Ciudad,Total COP,Estado",
      ...adminOrders.map((order) => `"${order.id}","${order.customer}","${order.city}",${order.totalCOP},"${order.status}"`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "444-resumen-operativo.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell title="Dashboard" subtitle="Vista general de ventas, operaciones y comercio internacional.">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {periods.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${period === p ? "border-bronze-500/45 bg-bronze-500/10 text-bronze-700" : "border-espresso-900/12 text-espresso-500/75 hover:border-bronze-500/35"}`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            onClick={exportSummary}
            className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
          >
            <Download size={12} /> Exportar CSV
          </button>
        </div>
        <p className="text-[10px] uppercase tracking-[0.16em] text-espresso-500/65">Última actualización: 02 dic 2026 · 08:42</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminKpis.map((kpi, i) => (
          <AdminStat
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            detail={kpi.detail}
            delta={kpi.delta}
            tone={kpi.tone}
            icon={[<TrendingUp key="t" size={16} />, <Receipt key="r" size={16} />, <Boxes key="b" size={16} />, <Globe2 key="g" size={16} />][i]}
          />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel title="Ventas mensuales" subtitle={`COP en millones · ${period}`} className="xl:col-span-8" action={<span className="text-[10px] uppercase tracking-[0.16em] text-bronze-700">+12,4% vs. periodo anterior</span>}>
          <MiniBars values={series.map((m) => m.value)} />
          <div className={`mt-3 grid gap-2 text-center text-[9px] uppercase tracking-[0.14em] text-espresso-500/65 ${months === 3 ? "grid-cols-3" : months === 6 ? "grid-cols-6" : "grid-cols-6 sm:grid-cols-12"}`}>
            {series.map((m) => <span key={m.month}>{m.month}</span>)}
          </div>
        </AdminPanel>

        <AdminPanel title="Mix de categoría" subtitle="Participación por familia de producto" className="xl:col-span-4">
          <DonutChart data={categoryMix} />
        </AdminPanel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel
          title="Pedidos recientes"
          subtitle="Últimos movimientos del canal directo"
          className="xl:col-span-7"
          action={<Link href="/admin/pedidos" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-bronze-700 hover:text-bronze-600">Ver pedidos <ArrowUpRight size={13} /></Link>}
          bodyClassName="p-0 sm:p-0"
        >
          <AdminTable>
            <thead><tr><Th>Pedido</Th><Th>Cliente</Th><Th>Fecha</Th><Th>Total</Th><Th>Estado</Th></tr></thead>
            <tbody>
              {recent.map((o) => (
                <tr key={o.id} className="hover:bg-ivory-100/70">
                  <Td className="font-mono text-xs text-espresso-600">{o.id}</Td>
                  <Td><div className="text-espresso-800">{o.customer}</div><div className="text-xs text-espresso-500/60">{o.city}</div></Td>
                  <Td className="text-xs text-espresso-500/70">{formatDate(o.date, "es-CO")}</Td>
                  <Td className="tabular-nums"><Price amountCOP={o.totalCOP} /></Td>
                  <Td><StatusPill status={o.status} /></Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        </AdminPanel>

        <AdminPanel title="Actividad" subtitle="Eventos recientes del sistema" className="xl:col-span-5">
          <div className="space-y-4">
            {activityFeed.map((item) => (
              <div key={item.text} className="border-b border-espresso-900/8 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] uppercase tracking-[0.16em] text-bronze-700">{item.tag}</span>
                  <span className="text-[10px] text-espresso-500/55">{item.time}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-espresso-700">{item.text}</p>
              </div>
            ))}
          </div>
        </AdminPanel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel title="Exportaciones activas" subtitle="Seguimiento de expedientes" className="xl:col-span-8">
          <div className="space-y-5">
            {exportSnapshot.map((o) => (
              <div key={o.id} className="border border-espresso-900/8 bg-ivory-100/40 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-bronze-700">{o.id}</p>
                    <p className="mt-1 text-sm text-espresso-800">{o.buyer} · {o.country}</p>
                    <p className="mt-1 text-xs text-espresso-500/65">{o.product}</p>
                  </div>
                  <div className="text-right">
                    <p className="tabular-nums text-sm text-espresso-800">USD {o.valueUSD.toLocaleString("en-US")}</p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-espresso-500/55">ETA {formatDate(o.eta, "es-CO")}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="mb-2 flex justify-between text-[10px] uppercase tracking-[0.14em] text-espresso-500/55"><span>Etapa {o.stage}/14</span><span>{Math.round((o.stage / 14) * 100)}%</span></div>
                  <div className="h-1.5 bg-espresso-900/8"><div className="h-full bg-bronze-500" style={{ width: `${(o.stage / 14) * 100}%` }} /></div>
                </div>
              </div>
            ))}
          </div>
        </AdminPanel>

        <AdminPanel title="Acciones rápidas" subtitle="Accesos operativos frecuentes">
          <div className="grid gap-2">
            {[
              { href: "/admin/pedidos", label: "Revisar pedidos pendientes" },
              { href: "/admin/exportaciones", label: "Actualizar expediente de exportación" },
              { href: "/admin/lotes", label: "Consultar lotes y trazabilidad" },
              { href: "/admin/requisitos", label: "Validar requisitos por mercado" },
              { href: "/admin/inteligencia", label: "Revisar alertas y pronóstico" },
              { href: "/admin/contenido", label: "Gestionar contenido del Journal" },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="flex items-center justify-between border border-espresso-900/10 px-4 py-3 text-sm text-espresso-700 transition-colors hover:border-bronze-500/30 hover:text-bronze-700">
                {a.label} <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
          <div className="mt-5 border border-bronze-500/15 bg-bronze-500/[0.04] p-4">
            <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Nota</p>
            <p className="mt-2 text-sm leading-relaxed text-espresso-600/80">Datos ilustrativos para demostración. Los cambios operativos se guardan en este navegador; no hay backend conectado.</p>
          </div>
        </AdminPanel>
      </div>
    </AdminShell>
  );
}
