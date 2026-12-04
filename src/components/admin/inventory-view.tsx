"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  AdminToolbar,
  Drawer,
  FilterChip,
  ProgressBar,
  SearchInput,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import { inventory } from "@/data/admin";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";

type InventoryRow = (typeof inventory)[number];

const STORAGE_KEY = "444-admin-inventory";

function InventoryEditor({
  row,
  onSave,
  onClose,
}: {
  row: InventoryRow;
  onSave: (next: InventoryRow) => void;
  onClose: () => void;
}) {
  const [available, setAvailable] = useState(String(row.available));
  const [reserved, setReserved] = useState(String(row.reserved));

  return (
    <Drawer open title={row.product} onClose={onClose}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 border border-espresso-900/10 bg-ivory-100/40 p-4 text-sm">
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Código</p>
            <p className="mt-1 font-mono text-xs text-espresso-700">{row.code}</p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Ubicación</p>
            <p className="mt-1 text-espresso-700">{row.location}</p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Tipo</p>
            <p className="mt-1 text-espresso-700">{row.type}</p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Unidad</p>
            <p className="mt-1 text-espresso-700">{row.unit}</p>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="inventory-available">
            Disponible ({row.unit})
          </label>
          <input
            id="inventory-available"
            className="field"
            inputMode="numeric"
            value={available}
            onChange={(event) => setAvailable(event.target.value)}
          />
        </div>

        <div>
          <label className="label" htmlFor="inventory-reserved">
            Reservado ({row.unit})
          </label>
          <input
            id="inventory-reserved"
            className="field"
            inputMode="numeric"
            value={reserved}
            onChange={(event) => setReserved(event.target.value)}
          />
        </div>

        <p className="border border-bronze-500/20 bg-bronze-500/[0.05] p-3 text-xs leading-relaxed text-espresso-600/80">
          El traslado a reserva descuenta disponibilidad real. Los cambios se guardan en este navegador.
        </p>

        <div className="flex gap-2 border-t border-espresso-900/10 pt-4">
          <button
            type="button"
            onClick={() =>
              onSave({
                ...row,
                available: Math.max(0, Math.round(Number(available) || 0)),
                reserved: Math.max(0, Math.round(Number(reserved) || 0)),
              })
            }
            className="btn-primary btn-sm"
          >
            Guardar ajuste
          </button>
          <button type="button" onClick={onClose} className="btn-outline btn-sm">
            Cancelar
          </button>
        </div>
      </div>
    </Drawer>
  );
}

export function AdminInventoryView() {
  const [items, setItems] = usePersistentState<InventoryRow[]>(STORAGE_KEY, inventory);
  const [type, setType] = useState("Todos");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const types = ["Todos", ...Array.from(new Set(items.map((i) => i.type)))];

  const rows = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter(
      (i) =>
        (type === "Todos" || i.type === type) &&
        (!q || [i.code, i.product, i.location].join(" ").toLowerCase().includes(q)),
    );
  }, [items, type, query]);

  const selected = items.find((i) => i.code === editing) ?? null;

  return (
    <AdminShell title="Inventario" subtitle="Disponibilidad, reservas y ubicaciones editables.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Referencias" value={String(items.length)} detail="Ítems controlados" />
        <AdminStat
          label="Disponible"
          value={`${items.reduce((a, i) => a + i.available, 0).toLocaleString("es-CO")} kg`}
          detail="Total disponible"
          tone="up"
        />
        <AdminStat
          label="Reservado"
          value={`${items.reduce((a, i) => a + i.reserved, 0).toLocaleString("es-CO")} kg`}
          detail="Comprometido"
        />
        <AdminStat
          label="Bajo stock"
          value={String(items.filter((i) => i.available / (i.available + i.reserved || 1) < 0.25).length)}
          detail="Requieren atención"
          tone="neutral"
        />
      </div>

      <AdminPanel
        title="Control de inventario"
        subtitle="Ajusta disponibles y reservas; los ítems con baja cobertura se resaltan"
        bodyClassName="p-4"
        action={
          <button
            type="button"
            onClick={() => {
              resetStoredValue(STORAGE_KEY);
              setItems(inventory);
            }}
            className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
          >
            <RotateCcw size={12} /> Restablecer
          </button>
        }
      >
        <AdminToolbar>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <FilterChip key={t} active={type === t} onClick={() => setType(t)}>
                {t}
              </FilterChip>
            ))}
          </div>
          <div className="w-full lg:w-80">
            <SearchInput value={query} onChange={setQuery} placeholder="Buscar por código, producto o bodega" />
          </div>
        </AdminToolbar>
        <AdminTable>
          <thead>
            <tr>
              <Th>Código</Th>
              <Th>Producto</Th>
              <Th>Tipo</Th>
              <Th>Disponible</Th>
              <Th>Reservado</Th>
              <Th>Tras reserva</Th>
              <Th>Ubicación</Th>
              <Th>Nivel</Th>
              <Th>Acción</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => {
                const total = i.available + i.reserved;
                const after = i.available - i.reserved;
                const low = i.available / Math.max(total, 1) < 0.25;
                return (
                  <tr key={i.code} className={low ? "bg-[#8E3B2C]/[0.03]" : "hover:bg-ivory-100/70"}>
                    <Td className="font-mono text-xs text-espresso-600">{i.code}</Td>
                    <Td>
                      <div className="text-espresso-800">{i.product}</div>
                      <div className="text-xs text-espresso-500/70">{i.unit}</div>
                    </Td>
                    <Td>{i.type}</Td>
                    <Td className="tabular-nums">{i.available.toLocaleString("es-CO")}</Td>
                    <Td className="tabular-nums">{i.reserved.toLocaleString("es-CO")}</Td>
                    <Td className={`tabular-nums ${after < 0 ? "text-[#8E3B2C]" : "text-espresso-700"}`}>
                      {after.toLocaleString("es-CO")}
                    </Td>
                    <Td className="text-xs text-espresso-500/80">{i.location}</Td>
                    <Td className="min-w-[140px]">
                      <div className="mb-1 flex justify-between text-[10px] text-espresso-500/65">
                        <span>{low ? "Bajo" : "OK"}</span>
                        <span>{Math.round((i.available / Math.max(total, 1)) * 100)}%</span>
                      </div>
                      <ProgressBar value={i.available} max={total} tone={low ? "dark" : "forest"} />
                    </Td>
                    <Td>
                      <button
                        type="button"
                        onClick={() => setEditing(i.code)}
                        className="text-[10px] uppercase tracking-[0.14em] text-bronze-700 transition-colors hover:text-bronze-600"
                      >
                        Ajustar
                      </button>
                    </Td>
                  </tr>
                );
              })}
          </tbody>
        </AdminTable>
      </AdminPanel>

      {selected ? (
        <InventoryEditor
          key={selected.code}
          row={selected}
          onClose={() => setEditing(null)}
          onSave={(next) => {
            setItems((prev) => prev.map((row) => (row.code === next.code ? next : row)));
            setEditing(null);
          }}
        />
      ) : null}
    </AdminShell>
  );
}
