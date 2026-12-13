"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { useCart } from "../cart";

/** Añadir rápido desde la tarjeta: primer formato y, si tiene, color A2 */
export default function AddButton({ p }: { p: Product }) {
  const { add } = useCart();
  const [ok, setOk] = useState(false);
  const f = p.formats?.[0];
  if (!f) return null;
  return (
    <button
      onClick={() => {
        add({ slug: p.slug, name: p.name, format: f.name, color: p.colors?.includes("A2") ? "A2" : p.colors?.[0], price: f.price, qty: 1 });
        setOk(true);
        setTimeout(() => setOk(false), 1400);
      }}
      className="inline-flex h-8 items-center rounded-full bg-brand-600 px-4 text-[13px] font-medium text-white transition hover:bg-brand-700"
    >
      {ok ? "Añadido ✓" : "Añadir"}
    </button>
  );
}
