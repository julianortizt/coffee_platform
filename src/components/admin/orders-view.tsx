"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { AdminPanel, AdminShell, AdminStat, AdminTable, AdminToolbar, Drawer, FilterChip, SearchInput, StatusPill, Td, Th } from "@/components/admin/admin-ui";
import { Price } from "@/components/price";
import { adminOrders } from "@/data/admin";
import type { AdminOrder } from "@/data/types";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";
import { formatDate } from "@/lib/utils";

const flow: AdminOrder["status"][] = ["Pendiente", "Preparando", "Enviado", "Entregado"];

const STORAGE_KEY = "444-admin-orders";

export function AdminOrdersView() {
  const [orders, setOrders] = usePersistentState<AdminOrder[]>(STORAGE_KEY, adminOrders);
  const [status, setStatus] = useState("Todos");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(adminOrders[0]?.id ?? null);
  const statuses = ["Todos", ...flow];

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return orders.filter((o) => (status === "Todos" || o.status === status) && (!q || [o.id, o.customer, o.city].join(" ").toLowerCase().includes(q)));
  }, [orders, status, query]);

  const selected = orders.find((o) => o.id === selectedId) ?? filtered[0] ?? null;

  const advance = (id: string) => {
    setOrders((prev) => prev.map((o) => {
      if (o.id !== id) return o;
      const idx = flow.indexOf(o.status);
      return { ...o, status: flow[Math.min(flow.length - 1, idx + 1)] };
    }));
  };

  return (
    <AdminShell title="Pedidos" subtitle="Gestión operativa de pedidos del canal directo.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {flow.map((s) => (
          <AdminStat key={s} label={s} value={String(orders.filter((o) => o.status === s).length)} detail="Pedidos en este estado" />
        ))}
      </div>

      <div className="mt-6">
        <AdminPanel
          title="Listado de pedidos"
          subtitle="Haz clic en una fila para ver el detalle"
          bodyClassName="p-4"
          action={
            <button
              type="button"
              onClick={() => {
                resetStoredValue(STORAGE_KEY);
                setOrders(adminOrders);
              }}
              className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
            >
              <RotateCcw size={12} /> Restablecer
            </button>
          }
        >
          <AdminToolbar>
            <div className="flex flex-wrap gap-2">{statuses.map((s) => <FilterChip key={s} active={status === s} onClick={() => setStatus(s)}>{s}</FilterChip>)}</div>
            <div className="w-full lg:w-80"><SearchInput value={query} onChange={setQuery} placeholder="Buscar por ID, cliente o ciudad" /></div>
          </AdminToolbar>
          <AdminTable>
            <thead><tr><Th>ID</Th><Th>Cliente</Th><Th>Ítems</Th><Th>Fecha</Th><Th>Total</Th><Th>Estado</Th></tr></thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className={`cursor-pointer hover:bg-ivory-100/70 ${selected?.id === o.id ? "bg-bronze-500/[0.05]" : ""}`} onClick={() => setSelectedId(o.id)}>
                  <Td className="font-mono text-xs text-espresso-600">{o.id}</Td>
                  <Td><div className="text-espresso-800">{o.customer}</div><div className="text-xs text-espresso-500/60">{o.city}</div></Td>
                  <Td className="tabular-nums">{o.items}</Td>
                  <Td className="text-xs text-espresso-500/70">{formatDate(o.date, "es-CO")}</Td>
                  <Td className="tabular-nums"><Price amountCOP={o.totalCOP} /></Td>
                  <Td><StatusPill status={o.status} /></Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        </AdminPanel>
      </div>

      <Drawer open={!!selected} title={selected ? `Pedido ${selected.id}` : "Pedido"} onClose={() => setSelectedId(null)}>
        {selected ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 border border-espresso-900/10 bg-ivory-100/40 p-4 text-sm">
              <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Cliente</p><p className="mt-1 text-espresso-800">{selected.customer}</p></div>
              <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Ciudad</p><p className="mt-1 text-espresso-800">{selected.city}</p></div>
              <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Fecha</p><p className="mt-1 text-espresso-800">{formatDate(selected.date, "es-CO")}</p></div>
              <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Total</p><p className="mt-1 tabular-nums text-espresso-800"><Price amountCOP={selected.totalCOP} /></p></div>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Resumen</p>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between border-b border-espresso-900/8 pb-2"><span className="text-espresso-500/70">Ítems</span><span className="tabular-nums">{selected.items}</span></div>
                <div className="flex justify-between border-b border-espresso-900/8 pb-2"><span className="text-espresso-500/70">Envío</span><span className="tabular-nums">Incluido (demo)</span></div>
                <div className="flex justify-between pt-1 font-medium text-espresso-800"><span>Total</span><span className="tabular-nums"><Price amountCOP={selected.totalCOP} /></span></div>
              </div>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Estado</p>
              <div className="mt-4 space-y-3">
                {flow.map((s, i) => {
                  const current = flow.indexOf(selected.status);
                  const done = i <= current;
                  return (
                    <div key={s} className="flex items-center gap-3">
                      <span className={`h-2.5 w-2.5 rounded-full ${done ? "bg-bronze-500" : "bg-espresso-900/15"}`} />
                      <span className={`text-sm ${done ? "text-espresso-800" : "text-espresso-500/50"}`}>{s}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => advance(selected.id)} disabled={selected.status === "Entregado"} className="btn-primary btn-sm disabled:opacity-40">Avanzar estado</button>
              <button
                type="button"
                onClick={() => {
                  setOrders((prev) => prev.map((o) => (o.id === selected.id ? { ...o, status: "Pendiente" } : o)));
                }}
                disabled={selected.status === "Pendiente"}
                className="btn-outline btn-sm disabled:opacity-40"
              >
                Reiniciar pedido
              </button>
              <button type="button" onClick={() => setSelectedId(null)} className="btn-outline btn-sm">Cerrar</button>
            </div>
          </div>
        ) : null}
      </Drawer>
    </AdminShell>
  );
}
