"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/catalog";
import { VITA } from "@/lib/catalog";
import ProductCard from "./ProductCard";

type Sort = "ventas" | "nombre" | "novedades";

export function SortSelect({ value, onChange }: { value: Sort; onChange: (s: Sort) => void }) {
  return (
    <label className="flex items-center gap-3 text-[13px] text-muted">
      Ordenar por
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Sort)}
        className="h-10 rounded-xl border border-line bg-white px-3 pr-8 text-[13px] text-ink outline-none focus:border-brand-500"
      >
        <option value="ventas">Más vendidos</option>
        <option value="novedades">Novedades</option>
        <option value="nombre">Nombre</option>
      </select>
    </label>
  );
}

export default function ProductGrid({ products, showSort = true }: { products: Product[]; showSort?: boolean }) {
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), [products]);
  const hasColors = products.some((p) => p.colors?.length);
  const [brandSel, setBrandSel] = useState<string[]>([]);
  const [color, setColor] = useState<string | null>(null);
  const [stock, setStock] = useState(true);
  const [offer, setOffer] = useState(false);
  const [sort, setSort] = useState<Sort>("ventas");

  const list = useMemo(() => {
    let l = products.filter(
      (p) =>
        (!brandSel.length || brandSel.includes(p.brand)) &&
        (!color || p.colors?.includes(color)) &&
        (!stock || p.inStock !== false) &&
        (!offer || p.offer)
    );
    l = [...l].sort((a, b) =>
      sort === "nombre"
        ? a.name.localeCompare(b.name, "es")
        : sort === "novedades"
          ? Number(!!b.isNew) - Number(!!a.isNew)
          : (a.bestseller ?? 999) - (b.bestseller ?? 999)
    );
    return l;
  }, [products, brandSel, color, stock, offer, sort]);

  const check = "h-4 w-4 rounded border-line accent-brand-600";

  return (
    <div className="grid gap-8 md:grid-cols-[200px_1fr]">
      <aside className="space-y-7 text-[13px]">
        {showSort && (
          <div className="md:hidden">
            <SortSelect value={sort} onChange={setSort} />
          </div>
        )}
        <div>
          <p className="mb-3 text-sm font-medium">Marca</p>
          <div className="space-y-2.5">
            {brands.map((b) => (
              <label key={b} className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  className={check}
                  checked={brandSel.includes(b)}
                  onChange={(e) => setBrandSel((s) => (e.target.checked ? [...s, b] : s.filter((x) => x !== b)))}
                />
                {b}
              </label>
            ))}
          </div>
        </div>
        {hasColors && (
          <div>
            <p className="mb-3 text-sm font-medium">Color VITA</p>
            <div className="flex flex-wrap gap-1.5">
              {VITA.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor((x) => (x === c ? null : c))}
                  className={`h-8 min-w-10 rounded-lg border px-2 text-xs ${
                    color === c ? "border-brand-600 bg-brand-50 font-semibold text-brand-600" : "border-line text-brand-600"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}
        <div>
          <p className="mb-3 text-sm font-medium">Disponibilidad</p>
          <div className="space-y-2.5">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" className={check} checked={stock} onChange={(e) => setStock(e.target.checked)} />
              En stock en España
            </label>
            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" className={check} checked={offer} onChange={(e) => setOffer(e.target.checked)} />
              En oferta
            </label>
          </div>
        </div>
        <div className="rounded-2xl bg-surface p-4">
          <p className="font-semibold">Precios profesionales</p>
          <p className="mt-1.5 text-muted">Inicia sesión con tu cuenta de clínica para ver tu tarifa.</p>
          <Link href="/tienda/cuenta" className="mt-2 inline-block text-brand-600 hover:underline">Iniciar sesión ›</Link>
        </div>
      </aside>

      <div>
        {showSort && (
          <div className="mb-5 hidden justify-end md:flex">
            <SortSelect value={sort} onChange={setSort} />
          </div>
        )}
        {list.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl bg-surface p-10 text-center text-sm text-muted">No hay productos con estos filtros.</p>
        )}
      </div>
    </div>
  );
}
