"use client";

import { useState } from "react";
import Link from "next/link";
import { type Product, formatPrice, offerText, offerLabel } from "@/lib/catalog";
import { useCart } from "../cart";
import { IconRepeat, IconTruck } from "../icons";
import { Badge } from "../ui";

export default function ConsumableBuy({ p }: { p: Product }) {
  const { add } = useCart();
  const [color, setColor] = useState(p.colors?.includes("A2") ? "A2" : p.colors?.[0]);
  const [formatId, setFormatId] = useState(p.formats?.[0]?.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const format = p.formats?.find((f) => f.id === formatId);

  return (
    <div>
      {p.colors && (
        <div className="mt-8">
          <p className="text-[17px] font-semibold">
            Color. <span className="font-normal text-muted">Elige el tono VITA.</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                aria-pressed={color === c}
                className={`h-11 min-w-[52px] rounded-xl border px-3 text-sm transition ${
                  color === c ? "border-brand-600 bg-brand-50 font-semibold text-brand-600 ring-1 ring-brand-600" : "border-line hover:border-ink/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {p.formats && p.formats.length > 0 && (
        <div className="mt-8">
          <p className="text-[17px] font-semibold">
            Formato. <span className="font-normal text-muted">¿Cuál prefieres?</span>
          </p>
          <div className="mt-3 space-y-2.5">
            {p.formats.map((f) => (
              <button
                key={f.id}
                onClick={() => setFormatId(f.id)}
                aria-pressed={formatId === f.id}
                className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${
                  formatId === f.id ? "border-brand-600 ring-1 ring-brand-600" : "border-line hover:border-ink/40"
                }`}
              >
                <span>
                  <span className="block text-[15px] font-medium">{f.name}</span>
                  <span className="block text-xs text-muted">{f.detail}</span>
                </span>
                <span className="text-sm">{formatPrice(f.price)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {p.offer && (
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-orange-50 px-4 py-3 text-sm">
          <Badge tone="offer">{offerLabel(p.offer)}</Badge>
          <span>{offerText(p.offer)}</span>
        </div>
      )}

      <div className="mt-8 rounded-3xl bg-surface p-5 md:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-muted">Tu precio profesional</p>
            <p className="mt-0.5 text-2xl font-bold">
              {formatPrice(format?.price)} <span className="text-xs font-normal text-muted">+ IVA</span>
            </p>
          </div>
          <div className="flex h-11 items-center rounded-full border border-line bg-white">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-full px-4" aria-label="Menos">−</button>
            <span className="w-6 text-center text-sm font-medium">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="h-full px-4" aria-label="Más">+</button>
          </div>
        </div>
        <button
          onClick={() => {
            if (!format) return;
            add({ slug: p.slug, name: p.name, format: format.name, color, price: format.price, qty });
            setAdded(true);
          }}
          className="mt-4 h-12 w-full rounded-full bg-brand-600 text-[15px] font-semibold text-white transition hover:bg-brand-700"
        >
          {added ? "Añadido al carrito ✓" : "Añadir al carrito"}
        </button>
        {added && (
          <Link href="/tienda/carrito" className="mt-2 block text-center text-sm text-brand-600 hover:underline">Ver carrito ›</Link>
        )}
        <ul className="mt-4 space-y-2 text-[13px]">
          <li className="flex items-center gap-2.5">
            <IconTruck className="h-4 w-4 text-brand-600" />
            <span><b className="font-semibold">{p.inStock === false ? "Bajo pedido" : "En stock"}</b> en nuestro almacén de España · Entrega [PLAZO]</span>
          </li>
          <li className="flex items-center gap-2.5">
            <IconRepeat className="h-4 w-4 text-brand-600" />
            <Link href="/tienda/cuenta" className="hover:underline">Añádelo a tus productos habituales para repetir pedido</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
