"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { AdminPanel, AdminShell, AdminStat, AdminTable, Drawer, StatusPill, Td, Th } from "@/components/admin/admin-ui";
import { qualityLots } from "@/data/admin";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";
import { formatDate } from "@/lib/utils";

type QualityRow = (typeof qualityLots)[number];

const STORAGE_KEY = "444-admin-quality";

function ScoreHistogram({ scores }: { scores: number[] }) {
  const bins = [
    { label: "84-85", min: 84, max: 85.99 },
    { label: "86-87", min: 86, max: 87.99 },
    { label: "88-89", min: 88, max: 89.99 },
    { label: "90+", min: 90, max: 100 },
  ];
  const counts = bins.map((b) => scores.filter((s) => s >= b.min && s <= b.max).length);
  const max = Math.max(...counts, 1);
  const w = 420,
    h = 180,
    pad = 28;
  const bw = (w - pad * 2) / bins.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Distribución de puntajes">
      <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="rgba(36,22,15,0.2)" />
      {bins.map((b, i) => {
        const ch = (counts[i] / max) * (h - pad * 2 - 10);
        const x = pad + i * bw + bw * 0.15;
        const y = h - pad - ch;
        return (
          <g key={b.label}>
            <rect x={x} y={y} width={bw * 0.7} height={ch} fill="var(--gold)" opacity="0.9" />
            <text x={x + bw * 0.35} y={h - 10} textAnchor="middle" fontSize="10" fill="rgba(36,22,15,0.55)">
              {b.label}
            </text>
            <text x={x + bw * 0.35} y={y - 6} textAnchor="middle" fontSize="10" fill="rgba(36,22,15,0.7)">
              {counts[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function NewQualityRecord({ onSave, onClose }: { onSave: (row: QualityRow) => void; onClose: () => void }) {
  const [code, setCode] = useState("444-NEW-2026-");
  const [score, setScore] = useState("88");
  const [moisture, setMoisture] = useState("10,8 %");
  const [defects, setDefects] = useState("3 / 300 g");

  const canSave = code.trim().length > 4 && Number(score) >= 80 && Number(score) <= 100;

  return (
    <Drawer open title="Nuevo registro de calidad" onClose={onClose}>
      <div className="space-y-5">
        <div>
          <label className="label" htmlFor="quality-code">
            Código de lote
          </label>
          <input id="quality-code" className="field font-mono" value={code} onChange={(event) => setCode(event.target.value)} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="quality-score">
              Puntaje SCA
            </label>
            <input
              id="quality-score"
              className="field"
              inputMode="decimal"
              value={score}
              onChange={(event) => setScore(event.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="quality-moisture">
              Humedad
            </label>
            <input id="quality-moisture" className="field" value={moisture} onChange={(event) => setMoisture(event.target.value)} />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="quality-defects">
            Defectos
          </label>
          <input id="quality-defects" className="field" value={defects} onChange={(event) => setDefects(event.target.value)} />
        </div>
        <p className="border border-bronze-500/20 bg-bronze-500/[0.05] p-3 text-xs leading-relaxed text-espresso-600/80">
          El registro entra como «En revisión» y requiere aprobación interna antes de liberar el lote.
        </p>
        <div className="flex gap-2 border-t border-espresso-900/10 pt-4">
          <button
            type="button"
            disabled={!canSave}
            onClick={() =>
              onSave({
                code: code.trim(),
                score: Number(score),
                moisture,
                defects,
                status: "En revisión",
                date: "2026-12-02",
              })
            }
            className="btn-primary btn-sm disabled:opacity-40"
          >
            Registrar lote
          </button>
          <button type="button" onClick={onClose} className="btn-outline btn-sm">
            Cancelar
          </button>
        </div>
      </div>
    </Drawer>
  );
}

export function AdminQualityView() {
  const [rows, setRows] = usePersistentState<QualityRow[]>(STORAGE_KEY, qualityLots);
  const [adding, setAdding] = useState(false);
  const avg = rows.reduce((a, l) => a + l.score, 0) / rows.length;

  const toggleApproval = (code: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.code === code
          ? { ...row, status: row.status === "Aprobado" ? "En revisión" : "Aprobado" }
          : row,
      ),
    );
  };

  return (
    <AdminShell title="Calidad" subtitle="Catación, humedad, defectos y liberación de lotes.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Lotes evaluados" value={String(rows.length)} detail="Muestras registradas" />
        <AdminStat label="Puntaje promedio" value={avg.toFixed(1)} detail="Escala SCA" tone="up" />
        <AdminStat label="Aprobados" value={String(rows.filter((l) => l.status === "Aprobado").length)} detail="Listos para liberación" />
        <AdminStat label="En revisión" value={String(rows.filter((l) => l.status !== "Aprobado").length)} detail="Requieren seguimiento" />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <AdminPanel title="Distribución de puntaje" subtitle="Conteo por rango SCA" className="xl:col-span-5">
          <ScoreHistogram scores={rows.map((l) => l.score)} />
          <p className="mt-3 text-[11px] leading-relaxed text-espresso-500/75">
            Metodología ilustrativa: evaluación sensorial interna calibrada bajo protocolo SCA. Los valores no sustituyen
            certificaciones ni análisis de laboratorio de terceros.
          </p>
        </AdminPanel>

        <AdminPanel
          title="Registros de calidad"
          subtitle="Últimos lotes evaluados"
          className="xl:col-span-7"
          bodyClassName="p-0"
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetStoredValue(STORAGE_KEY);
                  setRows(qualityLots);
                }}
                className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
              >
                <RotateCcw size={12} /> Restablecer
              </button>
              <button type="button" onClick={() => setAdding(true)} className="btn-outline btn-sm">
                Nuevo registro
              </button>
            </div>
          }
        >
          <AdminTable>
            <thead>
              <tr>
                <Th>Lote</Th>
                <Th>Score</Th>
                <Th>Humedad</Th>
                <Th>Defectos</Th>
                <Th>Estado</Th>
                <Th>Fecha</Th>
                <Th>Acción</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.code} className="hover:bg-ivory-100/70">
                  <Td className="font-mono text-xs text-espresso-600">{l.code}</Td>
                  <Td className="tabular-nums font-medium text-espresso-800">{l.score}</Td>
                  <Td className="tabular-nums">{l.moisture}</Td>
                  <Td className="tabular-nums text-xs">{l.defects}</Td>
                  <Td>
                    <StatusPill status={l.status} />
                  </Td>
                  <Td className="text-xs text-espresso-500/80">{formatDate(l.date, "es-CO")}</Td>
                  <Td>
                    <button
                      type="button"
                      onClick={() => toggleApproval(l.code)}
                      className="text-[10px] uppercase tracking-[0.14em] text-bronze-700 transition-colors hover:text-bronze-600"
                    >
                      {l.status === "Aprobado" ? "Reabrir" : "Aprobar"}
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        </AdminPanel>
      </div>

      {adding ? (
        <NewQualityRecord
          onClose={() => setAdding(false)}
          onSave={(row) => {
            setRows((prev) => [row, ...prev]);
            setAdding(false);
          }}
        />
      ) : null}
    </AdminShell>
  );
}
