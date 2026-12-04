"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Globe2, RotateCcw, ShieldCheck } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  AdminToolbar,
  FilterChip,
  SearchInput,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import {
  complianceDisclaimer,
  complianceRequirements,
  type ComplianceRequirement,
} from "@/data/compliance";
import { cn } from "@/lib/utils";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";

const STORAGE_KEY = "444-admin-compliance";

const regions: Array<ComplianceRequirement["marketRegion"] | "Todos"> = [
  "Todos",
  "Colombia",
  "Norteamérica",
  "Unión Europea",
  "Asia",
];

function ReviewBadge({ status }: { status: ComplianceRequirement["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 text-[9px] uppercase tracking-[0.14em]",
        status === "Documentado (demo)"
          ? "border-forest-700/25 bg-forest-700/10 text-forest-800"
          : status === "No aplica"
            ? "border-espresso-900/15 bg-espresso-900/5 text-espresso-600"
            : "border-bronze-500/30 bg-bronze-500/10 text-bronze-700",
      )}
    >
      {status === "Documentado (demo)" ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
      {status}
    </span>
  );
}

export function AdminComplianceView() {
  const [items, setItems] = usePersistentState<ComplianceRequirement[]>(STORAGE_KEY, complianceRequirements);
  const [region, setRegion] = useState<(typeof regions)[number]>("Todos");
  const [query, setQuery] = useState("");
  const [onlyPending, setOnlyPending] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((row) => {
      const matchesRegion = region === "Todos" || row.marketRegion === region;
      const matchesQuery =
        !q ||
        [row.country, row.product, row.requirement, row.authority, row.source, row.owner]
          .join(" ")
          .toLowerCase()
          .includes(q);
      const matchesPending = !onlyPending || row.status === "Por verificar";
      return matchesRegion && matchesQuery && matchesPending;
    });
  }, [items, region, query, onlyPending]);

  const pending = items.filter((row) => row.status === "Por verificar").length;
  const countries = new Set(items.map((row) => row.country)).size;

  return (
    <AdminShell
      title="Requisitos de mercado"
      subtitle="Matriz por país y producto, con fuente, fecha de revisión y responsable."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat
          label="Requisitos registrados"
          value={String(items.length)}
          detail="Filas de la matriz"
          icon={<ShieldCheck size={16} />}
        />
        <AdminStat label="Países / mercados" value={String(countries)} detail="Cobertura inicial" icon={<Globe2 size={16} />} />
        <AdminStat
          label="Por verificar"
          value={String(pending)}
          detail="Requieren validación externa"
          tone="down"
          icon={<AlertTriangle size={16} />}
        />
        <AdminStat
          label="Última revisión"
          value="01 dic 2026"
          detail="Fecha de trabajo del expediente"
        />
      </div>

      <div className="mt-6">
        <AdminPanel
          title="Matriz de requisitos"
          subtitle="Cada fila debe validarse con la autoridad competente, el importador y asesoría aduanera"
          bodyClassName="p-4 sm:p-5"
          action={
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetStoredValue(STORAGE_KEY);
                  setItems(complianceRequirements);
                }}
                className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
              >
                <RotateCcw size={12} /> Restablecer
              </button>
              <button
                type="button"
                onClick={() => setOnlyPending((value) => !value)}
                className={cn(
                  "border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors",
                  onlyPending
                    ? "border-bronze-500/40 bg-bronze-500/10 text-bronze-700"
                    : "border-espresso-900/10 text-espresso-500/70 hover:border-bronze-500/30 hover:text-espresso-800",
                )}
              >
                {onlyPending ? "Mostrando pendientes" : "Ver solo pendientes"}
              </button>
            </div>
          }
        >
          <AdminToolbar>
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <FilterChip key={r} active={region === r} onClick={() => setRegion(r)}>
                  {r}
                </FilterChip>
              ))}
            </div>
            <div className="w-full lg:w-80">
              <SearchInput value={query} onChange={setQuery} placeholder="País, producto, autoridad o fuente" />
            </div>
          </AdminToolbar>

          <AdminTable>
            <thead>
              <tr>
                <Th>País / mercado</Th>
                <Th>Producto</Th>
                <Th>Requisito</Th>
                <Th>Autoridad / fuente</Th>
                <Th>Revisión</Th>
                <Th>Responsable</Th>
                <Th>Acción</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-ivory-100/70">
                  <Td>
                    <div className="text-espresso-800">{row.country}</div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-espresso-500/55">{row.marketRegion}</div>
                  </Td>
                  <Td className="text-xs text-espresso-600/85">{row.product}</Td>
                  <Td className="max-w-[340px]">
                    <p className="text-sm leading-snug text-espresso-700">{row.requirement}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-espresso-500/65">{row.note}</p>
                  </Td>
                  <Td>
                    <div className="text-xs text-espresso-700">{row.authority}</div>
                    <div className="mt-0.5 text-[10px] text-espresso-500/55">{row.source}</div>
                  </Td>
                  <Td>
                    <ReviewBadge status={row.status} />
                    <div className="mt-1.5 font-mono text-[10px] text-espresso-500/55">{row.reviewed}</div>
                  </Td>
                  <Td className="text-xs text-espresso-600/80">{row.owner}</Td>
                  <Td>
                    <button
                      type="button"
                      onClick={() =>
                        setItems((prev) =>
                          prev.map((item) =>
                            item.id === row.id
                              ? {
                                  ...item,
                                  status:
                                    item.status === "Documentado (demo)"
                                      ? "Por verificar"
                                      : "Documentado (demo)",
                                  reviewed: "2026-12-02",
                                }
                              : item,
                          ),
                        )
                      }
                      className="text-[10px] uppercase tracking-[0.14em] text-bronze-700 transition-colors hover:text-bronze-600"
                    >
                      {row.status === "Documentado (demo)" ? "Reabrir" : "Documentar"}
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>

          {filtered.length === 0 ? (
            <p className="px-3 py-10 text-center text-xs text-espresso-500/55">
              No hay requisitos que coincidan con el filtro.
            </p>
          ) : null}
        </AdminPanel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <AdminPanel title="Cómo leer esta matriz" subtitle="Regla de oro: no prometer habilitación sin evidencia" className="xl:col-span-7">
          <ul className="space-y-3 text-sm leading-relaxed text-espresso-600/85">
            <li className="border-l-2 border-bronze-500/50 pl-3">
              La matriz es una herramienta de trabajo interna. No acredita que 444 pueda exportar a un mercado.
            </li>
            <li className="border-l-2 border-bronze-500/50 pl-3">
              Cada requisito necesita fuente oficial, fecha de revisión, responsable y evidencia documental.
            </li>
            <li className="border-l-2 border-bronze-500/50 pl-3">
              Los requisitos pueden cambiar. La revisión debe repetirse antes de cada embarque o campaña.
            </li>
            <li className="border-l-2 border-bronze-500/50 pl-3">
              Las obligaciones del importador no se trasladan automáticamente al exportador, ni viceversa.
            </li>
          </ul>
        </AdminPanel>

        <AdminPanel title="Aviso de alcance" subtitle="Documento maestro §20" className="xl:col-span-5">
          <p className="text-sm leading-relaxed text-espresso-600/85">{complianceDisclaimer}</p>
          <div className="mt-4 border border-bronze-500/15 bg-bronze-500/[0.04] p-4">
            <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Siguiente paso</p>
            <p className="mt-2 text-xs leading-relaxed text-espresso-600/75">
              Asignar un responsable por mercado y adjuntar evidencia verificable antes de habilitar una cotización
              vinculante o una fecha de embarque.
            </p>
          </div>
        </AdminPanel>
      </div>
    </AdminShell>
  );
}
