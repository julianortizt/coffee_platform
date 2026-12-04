"use client";

import { useMemo, useState } from "react";
import { Package, RotateCcw } from "lucide-react";
import {
  AdminPanel,
  AdminShell,
  AdminStat,
  AdminTable,
  AdminToolbar,
  Drawer,
  FilterChip,
  SearchInput,
  StatusPill,
  Td,
  Th,
} from "@/components/admin/admin-ui";
import { Price } from "@/components/price";
import { products } from "@/data/products";
import type { Product } from "@/data/types";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";

const STORAGE_KEY = "444-admin-products";

function ProductEditor({
  product,
  onSave,
  onClose,
}: {
  product: Product;
  onSave: (next: Product) => void;
  onClose: () => void;
}) {
  const base = product.weights.find((weight) => weight.grams === 250) ?? product.weights[0];
  const [stock, setStock] = useState(String(product.stock));
  const [price, setPrice] = useState(String(base?.price ?? 0));

  const submit = () => {
    const nextBase = Math.max(0, Number(price) || 0);
    const ratio = base && base.price > 0 ? nextBase / base.price : 1;
    const weights = product.weights.map((weight) => ({
      ...weight,
      price: Math.round(weight.price * ratio),
    }));
    onSave({ ...product, stock: Math.max(0, Math.round(Number(stock) || 0)), weights });
  };

  return (
    <Drawer open title={product.name} onClose={onClose}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 border border-espresso-900/10 bg-ivory-100/40 p-4 text-sm">
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">SKU</p>
            <p className="mt-1 font-mono text-xs text-espresso-700">{product.sku}</p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Origen</p>
            <p className="mt-1 text-espresso-700">{product.origin.region}</p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Score</p>
            <p className="mt-1 tabular-nums text-espresso-700">{product.score} pts</p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/65">Familia</p>
            <p className="mt-1 text-espresso-700">{product.familyLabel}</p>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="product-stock">
            Stock disponible (kg)
          </label>
          <input
            id="product-stock"
            className="field"
            inputMode="numeric"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
          />
          <p className="mt-2 text-xs text-espresso-500/70">Con 0 kg el producto pasa a «Agotado».</p>
        </div>

        <div>
          <label className="label" htmlFor="product-price">
            Precio base 250 g (COP)
          </label>
          <input
            id="product-price"
            className="field"
            inputMode="numeric"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
          <p className="mt-2 text-xs text-espresso-500/70">
            Las demás presentaciones conservan su proporción actual.
          </p>
        </div>

        <div className="flex gap-2 border-t border-espresso-900/10 pt-4">
          <button type="button" onClick={submit} className="btn-primary btn-sm">
            Guardar cambios
          </button>
          <button type="button" onClick={onClose} className="btn-outline btn-sm">
            Cancelar
          </button>
        </div>
      </div>
    </Drawer>
  );
}

export function AdminProductsView() {
  const [items, setItems] = usePersistentState<Product[]>(STORAGE_KEY, products);
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState("Todos");
  const [editing, setEditing] = useState<string | null>(null);
  const families = ["Todos", ...Array.from(new Set(items.map((p) => p.familyLabel)))];

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter((p) => {
      const matchesFamily = family === "Todos" || p.familyLabel === family;
      const matchesQuery = !q || [p.name, p.sku, p.familyLabel, p.origin.region].join(" ").toLowerCase().includes(q);
      return matchesFamily && matchesQuery;
    });
  }, [items, query, family]);

  const stockTotal = items.reduce((a, p) => a + p.stock, 0);
  const selected = items.find((p) => p.slug === editing) ?? null;

  const saveProduct = (next: Product) => {
    setItems((prev) => prev.map((p) => (p.slug === next.slug ? next : p)));
    setEditing(null);
  };

  return (
    <AdminShell title="Productos" subtitle="Catálogo, precios y disponibilidad editable.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Productos activos" value={String(items.length)} detail="Referencias en catálogo" icon={<Package size={16} />} />
        <AdminStat label="Stock total" value={`${stockTotal.toLocaleString("es-CO")} kg`} detail="Disponibilidad consolidada" tone="up" />
        <AdminStat label="Familias" value={String(new Set(items.map((p) => p.family)).size)} detail="Tipos de producto" />
        <AdminStat label="Con suscripción" value={String(items.filter((p) => p.subscription).length)} detail="Aptos para recurrencia" />
      </div>

      <AdminPanel
        title="Catálogo"
        subtitle="Edita stock y precio base de cada referencia"
        bodyClassName="p-4"
        action={
          <button
            type="button"
            onClick={() => {
              resetStoredValue(STORAGE_KEY);
              setItems(products);
            }}
            className="inline-flex items-center gap-2 border border-espresso-900/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-bronze-500/40 hover:text-bronze-700"
          >
            <RotateCcw size={12} /> Restablecer
          </button>
        }
      >
        <AdminToolbar>
          <div className="flex flex-wrap gap-2">
            {families.map((f) => (
              <FilterChip key={f} active={family === f} onClick={() => setFamily(f)}>
                {f}
              </FilterChip>
            ))}
          </div>
          <div className="w-full lg:w-80">
            <SearchInput value={query} onChange={setQuery} placeholder="Buscar por nombre, SKU o región" />
          </div>
        </AdminToolbar>
        <AdminTable>
          <thead>
            <tr>
              <Th>Producto</Th>
              <Th>SKU</Th>
              <Th>Familia</Th>
              <Th>Score</Th>
              <Th>Precio</Th>
              <Th>Stock</Th>
              <Th>Estado</Th>
              <Th>Acción</Th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const min = Math.min(...p.weights.map((w) => w.price));
              const max = Math.max(...p.weights.map((w) => w.price));
              return (
                <tr key={p.slug} className="hover:bg-ivory-100/70">
                  <Td>
                    <div className="font-medium text-espresso-800">{p.name}</div>
                    <div className="text-xs text-espresso-500/70">{p.origin.region} · {p.roast}</div>
                  </Td>
                  <Td className="font-mono text-xs text-espresso-500/80">{p.sku}</Td>
                  <Td>{p.familyLabel}</Td>
                  <Td className="tabular-nums">{p.score}</Td>
                  <Td className="tabular-nums">
                    <Price amountCOP={min} />
                    {min !== max ? (
                      <span className="text-espresso-500/50">
                        {" "}— <Price amountCOP={max} />
                      </span>
                    ) : null}
                  </Td>
                  <Td className="tabular-nums">{p.stock}</Td>
                  <Td>
                    <StatusPill status={p.stock > 0 ? "Disponible" : "Agotado"} />
                  </Td>
                  <Td>
                    <button
                      type="button"
                      onClick={() => setEditing(p.slug)}
                      className="text-[10px] uppercase tracking-[0.14em] text-bronze-700 transition-colors hover:text-bronze-600"
                    >
                      Editar
                    </button>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </AdminTable>
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-center text-xs text-espresso-500/70">Ningún producto coincide con el filtro.</p>
        ) : null}
      </AdminPanel>

      {selected ? (
        <ProductEditor key={selected.slug} product={selected} onSave={saveProduct} onClose={() => setEditing(null)} />
      ) : null}
    </AdminShell>
  );
}
