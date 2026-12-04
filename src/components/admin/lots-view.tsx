"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { AdminPanel, AdminShell, AdminStat, AdminTable, AdminToolbar, Drawer, FilterChip, SearchInput, StatusPill, Td, Th } from "@/components/admin/admin-ui";
import { qualityLots } from "@/data/admin";
import { lots } from "@/data/origin";
import type { Lot } from "@/data/types";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";
import { formatDate } from "@/lib/utils";

const STORAGE_KEY = "444-admin-lots";

function QrBlock({ code }: { code: string }) {
  // Deterministic decorative QR-like grid.
  let seed = 0;
  for (let i = 0; i < code.length; i++) seed = (seed * 31 + code.charCodeAt(i)) >>> 0;
  const cells = Array.from({ length: 121 }, (_, i) => ((seed >> (i % 31)) ^ (i * 17)) % 3 !== 0);
  [0, 1, 2, 11, 12, 13, 22, 23, 24, 8, 9, 10, 19, 20, 21, 30, 31, 32, 88, 89, 90, 99, 100, 101, 110, 111, 112].forEach((i) => { if (cells[i] !== undefined) cells[i] = true; });
  [1, 12, 23, 9, 20, 31, 89, 100, 111].forEach((i) => { cells[i] = false; });
  return (
    <div className="inline-block border border-espresso-900/10 bg-ivory-100 p-3">
      <div className="grid grid-cols-11 gap-[2px]">
        {cells.map((on, i) => <span key={i} className={`h-2.5 w-2.5 ${on ? "bg-espresso-800" : "bg-ivory-200"}`} />)}
      </div>
      <p className="mt-2 text-center font-mono text-[10px] text-espresso-500/70">{code}</p>
    </div>
  );
}

export function AdminLotsView() {
  const [items, setItems] = usePersistentState<Lot[]>(STORAGE_KEY, lots);
  const [status, setStatus] = useState("Todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const statuses = ["Todos", ...Array.from(new Set(items.map((l) => l.status)))];

  const rows = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter((l) => (status === "Todos" || l.status === status) && (!q || [l.code, l.region, l.variety, l.process].join(" ").toLowerCase().includes(q)));
  }, [items, status, query]);

  const selectedLot = items.find((l) => l.code === selected) ?? null;
  const quality = selectedLot ? qualityLots.find((q) => q.code === selectedLot.code) : null;

  return (
    <AdminShell title="Lotes" subtitle="Trazabilidad, estado y documentación por lote.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Lotes registrados" value={String(items.length)} detail="Fixtures de origen" />
        <AdminStat label="Disponibles" value={String(items.filter((l) => l.status === "Disponible").length)} detail="Listos para venta/exportación" tone="up" />
        <AdminStat label="Kg disponibles" value={items.reduce((a, l) => a + l.availableKg, 0).toLocaleString("es-CO")} detail="Inventario por lotes" />
        <AdminStat label="Puntaje promedio" value={(items.reduce((a, l) => a + l.score, 0) / items.length).toFixed(1)} detail="SCA promedio" />
      </div>

      <div className="mt-6">
        <AdminPanel
          title="Gestión de lotes"
          subtitle="Filtra por estado o busca por código/región"
          bodyClassName="p-4"
          action={
            <button
              type="button"
              onClick={() => {
                resetStoredValue(STORAGE_KEY);
                setItems(lots);
              }}
              className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
            >
              <RotateCcw size={12} /> Restablecer
            </button>
          }
        >
          <AdminToolbar>
            <div className="flex flex-wrap gap-2">{statuses.map((s) => <FilterChip key={s} active={status === s} onClick={() => setStatus(s)}>{s}</FilterChip>)}</div>
            <div className="w-full lg:w-80"><SearchInput value={query} onChange={setQuery} placeholder="Buscar lote, región o variedad" /></div>
          </AdminToolbar>
          <AdminTable>
            <thead><tr><Th>Código</Th><Th>Región</Th><Th>Score</Th><Th>Humedad</Th><Th>Disponible</Th><Th>Estado</Th><Th>Fecha</Th></tr></thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.code} className="cursor-pointer hover:bg-ivory-100/70" onClick={() => setSelected(l.code)}>
                  <Td className="font-mono text-xs text-espresso-600">{l.code}</Td>
                  <Td><div className="text-espresso-800">{l.region}</div><div className="text-xs text-espresso-500/60">{l.variety}</div></Td>
                  <Td className="tabular-nums">{l.score}</Td>
                  <Td className="tabular-nums">{l.moisture}</Td>
                  <Td className="tabular-nums">{l.availableKg} kg</Td>
                  <Td><StatusPill status={l.status} /></Td>
                  <Td className="text-xs text-espresso-500/70">{formatDate(l.harvestDate, "es-CO")}</Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        </AdminPanel>
      </div>

      <Drawer open={!!selectedLot} title={selectedLot?.code ?? "Lote"} onClose={() => setSelected(null)} wide>
        {selectedLot ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
              <QrBlock code={selectedLot.code} />
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Región</p><p className="mt-1 text-espresso-800">{selectedLot.region}</p></div>
                <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Variedad</p><p className="mt-1 text-espresso-800">{selectedLot.variety}</p></div>
                <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Proceso</p><p className="mt-1 text-espresso-800">{selectedLot.process}</p></div>
                <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Estado</p><div className="mt-1"><StatusPill status={selectedLot.status} /></div></div>
                <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Score / Humedad</p><p className="mt-1 tabular-nums text-espresso-800">{selectedLot.score} · {selectedLot.moisture}</p></div>
                <div><p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">Disponible</p><p className="mt-1 tabular-nums text-espresso-800">{selectedLot.availableKg} / {selectedLot.quantityKg} kg</p></div>
              </div>
            </div>

            {quality ? <div className="border border-forest-700/15 bg-forest-700/[0.04] p-4 text-sm"><span className="text-[9px] uppercase tracking-[0.16em] text-forest-800">Calidad</span><p className="mt-2 text-espresso-700">Defectos: {quality.defects} · Estado: {quality.status} · Fecha: {formatDate(quality.date, "es-CO")}</p></div> : null}

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Estado del lote</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["Disponible", "Reservado", "Agotado"] as Lot["status"][]).map((next) => (
                  <button
                    key={next}
                    type="button"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((lot) =>
                          lot.code === selectedLot.code
                            ? {
                                ...lot,
                                status: next,
                                availableKg: next === "Agotado" ? 0 : next === "Reservado" ? Math.min(lot.availableKg, 1) : lot.availableKg,
                              }
                            : lot,
                        ),
                      )
                    }
                    className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors ${selectedLot.status === next ? "border-bronze-500/45 bg-bronze-500/10 text-bronze-700" : "border-espresso-900/12 text-espresso-500/75 hover:border-bronze-500/35 hover:text-espresso-800"}`}
                  >
                    {next}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-espresso-500/70">Al marcar agotado, el stock disponible pasa a 0 kg.</p>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Eventos del lote</p>
              <div className="mt-4 space-y-4">
                {selectedLot.events.map((e) => (
                  <div key={e.date + e.title} className="grid grid-cols-[90px_1fr] gap-3 border-b border-espresso-900/8 pb-4 last:border-0 last:pb-0">
                    <span className="font-mono text-[11px] text-espresso-500/65">{e.date}</span>
                    <div><p className="text-sm font-medium text-espresso-800">{e.title}</p><p className="mt-1 text-sm text-espresso-600/75">{e.detail}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
    </AdminShell>
  );
}
