"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  AdminToolbar,
  FilterChip,
  SearchInput,
  StatusPill,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import { journalPosts } from "@/data/journal";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";
import { formatDate, slugify } from "@/lib/utils";

type ContentRow = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  status: "Publicado" | "Borrador";
  views: number;
};

const STORAGE_KEY = "444-admin-content";

const initialRows: ContentRow[] = journalPosts.map((p, i) => ({
  slug: p.slug,
  title: p.title,
  category: p.category,
  date: p.date,
  author: p.author,
  readTime: p.readTime,
  excerpt: p.excerpt,
  status: "Publicado",
  views: 2400 - i * 180,
}));

const categories = ["Origen y territorio", "Conocimiento", "Producción", "Comercio internacional"];

export function AdminContentView() {
  const [rows, setRows] = usePersistentState<ContentRow[]>(STORAGE_KEY, initialRows);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Todos");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [excerpt, setExcerpt] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return rows.filter(
      (r) =>
        (status === "Todos" || r.status === status) &&
        (!q || [r.title, r.category, r.author].join(" ").toLowerCase().includes(q)),
    );
  }, [rows, query, status]);

  const toggle = (slug: string) => {
    setRows((prev) =>
      prev.map((r) =>
        r.slug === slug ? { ...r, status: r.status === "Publicado" ? "Borrador" : "Publicado" } : r,
      ),
    );
  };

  const saveDraft = () => {
    const cleanTitle = title.trim();
    if (cleanTitle.length < 4) {
      setNotice("El título necesita al menos 4 caracteres.");
      return;
    }
    const base = slugify(cleanTitle) || "articulo";
    const slug = rows.some((r) => r.slug === base) ? `${base}-${rows.length + 1}` : base;
    setRows((prev) => [
      {
        slug,
        title: cleanTitle,
        category,
        date: "2026-12-02",
        author: "Equipo 444",
        readTime: "5 min de lectura",
        excerpt: excerpt.trim() || "Borrador editorial pendiente de revisión.",
        status: "Borrador",
        views: 0,
      },
      ...prev,
    ]);
    setTitle("");
    setExcerpt("");
    setNotice(`Borrador «${cleanTitle}» guardado.`);
  };

  return (
    <AdminShell title="Contenido" subtitle="Journal, estado editorial y calendario de publicaciones.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Artículos" value={String(rows.length)} detail="Total en Journal" />
        <AdminStat label="Publicados" value={String(rows.filter((r) => r.status === "Publicado").length)} detail="Visibles en sitio" tone="up" />
        <AdminStat label="Borradores" value={String(rows.filter((r) => r.status === "Borrador").length)} detail="Pendientes de revisión" />
        <AdminStat label="Vistas (demo)" value={rows.reduce((a, r) => a + r.views, 0).toLocaleString("es-CO")} detail="Suma ilustrativa" />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <AdminPanel
          title="Artículos del Journal"
          subtitle="Publica o devuelve a borrador; los cambios se guardan en este navegador"
          className="xl:col-span-8"
          bodyClassName="p-4"
          action={
            <button
              type="button"
              onClick={() => {
                resetStoredValue(STORAGE_KEY);
                setRows(initialRows);
                setNotice("Listado restablecido a los fixtures del Journal.");
              }}
              className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
            >
              <RotateCcw size={12} /> Restablecer
            </button>
          }
        >
          <AdminToolbar>
            <div className="flex flex-wrap gap-2">
              {["Todos", "Publicado", "Borrador"].map((s) => (
                <FilterChip key={s} active={status === s} onClick={() => setStatus(s)}>
                  {s}
                </FilterChip>
              ))}
            </div>
            <div className="w-full lg:w-72">
              <SearchInput value={query} onChange={setQuery} placeholder="Buscar título, categoría o autor" />
            </div>
          </AdminToolbar>
          <AdminTable>
            <thead>
              <tr>
                <Th>Título</Th>
                <Th>Categoría</Th>
                <Th>Autor</Th>
                <Th>Fecha</Th>
                <Th>Vistas</Th>
                <Th>Estado</Th>
                <Th>Acción</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.slug} className="hover:bg-ivory-100/70">
                  <Td>
                    <div className="max-w-[280px] text-espresso-800">{r.title}</div>
                    <div className="mt-0.5 max-w-[300px] truncate text-xs text-espresso-500/70">{r.excerpt}</div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-espresso-500/55">{r.readTime}</div>
                  </Td>
                  <Td className="text-xs">{r.category}</Td>
                  <Td className="text-xs text-espresso-500/80">{r.author}</Td>
                  <Td className="text-xs text-espresso-500/80">{formatDate(r.date, "es-CO")}</Td>
                  <Td className="tabular-nums text-xs">{r.views.toLocaleString("es-CO")}</Td>
                  <Td>
                    <StatusPill status={r.status} />
                  </Td>
                  <Td>
                    <button
                      type="button"
                      onClick={() => toggle(r.slug)}
                      className="text-[10px] uppercase tracking-[0.14em] text-bronze-700 transition-colors hover:text-bronze-600"
                    >
                      {r.status === "Publicado" ? "Pasar a borrador" : "Publicar"}
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-espresso-500/70">No hay artículos que coincidan con el filtro.</p>
          ) : null}
        </AdminPanel>

        <div className="space-y-5 xl:col-span-4">
          <AdminPanel title="Nuevo artículo" subtitle="El borrador entra al listado y al Journal local">
            <div className="space-y-3">
              <input
                className="field"
                placeholder="Título del artículo"
                aria-label="Título"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
              <select
                className="field"
                aria-label="Categoría"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <textarea
                className="field min-h-[110px]"
                placeholder="Extracto editorial…"
                aria-label="Extracto"
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
              />
              <button type="button" onClick={saveDraft} className="btn-primary btn-sm w-full">
                Guardar borrador
              </button>
              {notice ? <p className="text-[11px] leading-relaxed text-bronze-700">{notice}</p> : null}
            </div>
          </AdminPanel>

          <AdminPanel title="Calendario editorial" subtitle="Próximas publicaciones sugeridas">
            <div className="space-y-3">
              {[
                { date: "2026-12-06", title: "Guía de molienda por método", status: "Planificado" },
                { date: "2026-12-13", title: "Cosecha en Cauca: notas de campo", status: "En redacción" },
                { date: "2026-12-20", title: "Documentos clave para importar café", status: "Idea" },
              ].map((i) => (
                <div key={i.title} className="border border-espresso-900/10 bg-ivory-100/40 p-3">
                  <p className="font-mono text-[11px] text-bronze-700">{i.date}</p>
                  <p className="mt-1 text-sm text-espresso-800">{i.title}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-espresso-500/70">{i.status}</p>
                </div>
              ))}
            </div>
          </AdminPanel>
        </div>
      </div>
    </AdminShell>
  );
}
