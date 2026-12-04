"use client";

import { Fragment, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  AdminToolbar,
  FilterChip,
  StatusPill,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import { exportOrders, markets } from "@/data/export";
import type { ExportOrder } from "@/data/types";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";
import { formatDate } from "@/lib/utils";

const STORAGE_KEY = "444-admin-exports";

const nextDocumentStatus: Record<ExportOrder["documents"][number]["status"], ExportOrder["documents"][number]["status"]> = {
  Pendiente: "En revisión",
  "En revisión": "Listo",
  Listo: "Pendiente",
};

export function AdminExportsView() {
  const [items, setItems] = usePersistentState<ExportOrder[]>(STORAGE_KEY, exportOrders);
  const [stage, setStage] = useState("Todos");
  const [expanded, setExpanded] = useState<string | null>(exportOrders[0]?.id ?? null);
  const filters = ["Todos", "Origen", "Documentación", "Tránsito", "Cierre"];

  const rows = useMemo(() => {
    return items.filter((o) => {
      if (stage === "Todos") return true;
      if (stage === "Origen") return o.stage <= 4;
      if (stage === "Documentación") return o.stage >= 5 && o.stage <= 8;
      if (stage === "Tránsito") return o.stage >= 9 && o.stage <= 12;
      return o.stage >= 13;
    });
  }, [items, stage]);

  const advance = (id: string) => {
    setItems((prev) => prev.map((order) => (order.id === id ? { ...order, stage: Math.min(14, order.stage + 1) } : order)));
  };

  const cycleDocument = (orderId: string, documentName: string) => {
    setItems((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              documents: order.documents.map((doc) =>
                doc.name === documentName ? { ...doc, status: nextDocumentStatus[doc.status] } : doc,
              ),
            }
          : order,
      ),
    );
  };

  return (
    <AdminShell title="Exportaciones" subtitle="Expedientes, documentos y etapas de operación internacional.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Expedientes" value={String(items.length)} detail="Operaciones en curso" />
        <AdminStat
          label="Valor total"
          value={`USD ${items.reduce((a, o) => a + o.valueUSD, 0).toLocaleString("en-US")}`}
          detail="Valor indicativo"
        />
        <AdminStat label="En tránsito" value={String(items.filter((o) => o.stage >= 9 && o.stage <= 12).length)} detail="Etapas 9-12" />
        <AdminStat label="Mercados" value={String(markets.length)} detail="Mercados objetivo" />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <AdminPanel
          title="Expedientes de exportación"
          subtitle="Avanza la etapa y cambia el estado de cada documento"
          className="xl:col-span-8"
          bodyClassName="p-4"
          action={
            <button
              type="button"
              onClick={() => {
                resetStoredValue(STORAGE_KEY);
                setItems(exportOrders);
              }}
              className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
            >
              <RotateCcw size={12} /> Restablecer
            </button>
          }
        >
          <AdminToolbar>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <FilterChip key={f} active={stage === f} onClick={() => setStage(f)}>
                  {f}
                </FilterChip>
              ))}
            </div>
          </AdminToolbar>
          <AdminTable>
            <thead>
              <tr>
                <Th>ID</Th>
                <Th>Comprador</Th>
                <Th>Incoterm</Th>
                <Th>Valor</Th>
                <Th>ETA</Th>
                <Th>Etapa</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => {
                const open = expanded === o.id;
                return (
                  <Fragment key={o.id}>
                    <tr className="cursor-pointer hover:bg-ivory-100/70" onClick={() => setExpanded(open ? null : o.id)}>
                      <Td className="font-mono text-xs text-espresso-600">{o.id}</Td>
                      <Td>
                        <div className="text-espresso-800">{o.buyer}</div>
                        <div className="text-xs text-espresso-500/70">
                          {o.country} · {o.kg.toLocaleString("es-CO")} kg
                        </div>
                      </Td>
                      <Td className="font-mono text-xs">{o.incoterm}</Td>
                      <Td className="tabular-nums">USD {o.valueUSD.toLocaleString("en-US")}</Td>
                      <Td className="text-xs text-espresso-500/80">{formatDate(o.eta, "es-CO")}</Td>
                      <Td>
                        <div className="min-w-[140px]">
                          <div className="mb-1 flex justify-between text-[10px] text-espresso-500/65">
                            <span>{o.stage}/14</span>
                            <span>{Math.round((o.stage / 14) * 100)}%</span>
                          </div>
                          <div className="h-1.5 bg-espresso-900/8">
                            <div
                              className="h-full bg-[linear-gradient(90deg,var(--gold-deep),var(--gold))]"
                              style={{ width: `${(o.stage / 14) * 100}%` }}
                            />
                          </div>
                        </div>
                      </Td>
                    </tr>
                    {open ? (
                      <tr>
                        <td colSpan={6} className="border-b border-espresso-900/8 bg-ivory-100/45 px-3 py-4">
                          <div className="grid gap-4 md:grid-cols-2">
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.18em] text-bronze-700">Operación</p>
                              <p className="mt-2 text-sm text-espresso-700">{o.product}</p>
                              <p className="mt-1 text-xs text-espresso-500/75">Puerto/ruta: {o.port}</p>
                              <div className="mt-3 flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => advance(o.id)}
                                  disabled={o.stage >= 14}
                                  className="btn-outline btn-sm disabled:opacity-40"
                                >
                                  {o.stage >= 14 ? "Expediente cerrado" : "Avanzar etapa"}
                                </button>
                                <span className="text-[10px] uppercase tracking-[0.12em] text-espresso-500/65">
                                  Etapa {o.stage} de 14
                                </span>
                              </div>
                            </div>
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.18em] text-bronze-700">Documentos</p>
                              <div className="mt-2 space-y-2">
                                {o.documents.map((d) => (
                                  <div key={d.name} className="flex items-center justify-between gap-3 text-sm">
                                    <span className="text-espresso-700">{d.name}</span>
                                    <button type="button" onClick={() => cycleDocument(o.id, d.name)} title="Cambiar estado del documento">
                                      <StatusPill status={d.status} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              })}
            </tbody>
          </AdminTable>
        </AdminPanel>

        <AdminPanel title="Mercados objetivo" subtitle="Referencia comercial" className="xl:col-span-4">
          <div className="space-y-3">
            {markets.slice(0, 6).map((m) => (
              <div key={m.country} className="border-b border-espresso-900/8 pb-3 last:border-0 last:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-espresso-800">
                    {m.flag} {m.country}
                  </p>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-espresso-500/65">{m.region}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-espresso-500/80">{m.opportunity}</p>
              </div>
            ))}
          </div>
        </AdminPanel>
      </div>
    </AdminShell>
  );
}
