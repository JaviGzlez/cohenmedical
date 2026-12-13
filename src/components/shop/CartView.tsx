"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { useCart } from "../cart";
import { OrderForm } from "../forms";

/**
 * Carrito. Sin pasarela de pago por ahora: el pedido se envía por WhatsApp
 * y Cohen Medical confirma disponibilidad. Cuando se integre el pago (Stripe/Redsys),
 * se sustituye OrderForm por el checkout.
 */
export default function CartView() {
  const { lines, setQty, remove, clear } = useCart();
  const priced = lines.every((l) => l.price != null);
  const total = lines.reduce((s, l) => s + (l.price ?? 0) * l.qty, 0);

  if (!lines.length) {
    return (
      <div className="mt-8 rounded-3xl bg-surface p-10 text-center">
        <p className="text-[15px]">Tu carrito está vacío.</p>
        <Link href="/tienda" className="mt-3 inline-block text-sm font-medium text-brand-600 hover:underline">Ir a la tienda ›</Link>
      </div>
    );
  }

  const summary = lines.map((l) => `${l.qty} × ${l.name} · ${l.format}${l.color ? ` · ${l.color}` : ""}`).join("\n");

  return (
    <div className="mt-8 grid gap-10 md:grid-cols-[1.3fr_1fr]">
      <div>
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((l) => (
            <li key={l.key} className="flex items-center gap-4 py-5">
              <div className="h-16 w-16 shrink-0 rounded-2xl bg-surface" />
              <div className="min-w-0 flex-1">
                <Link href={`/tienda/producto/${l.slug}`} className="text-[15px] font-medium hover:text-brand-600">{l.name}</Link>
                <p className="text-xs text-muted">{l.format}{l.color ? ` · Color ${l.color}` : ""}</p>
                <button onClick={() => remove(l.key)} className="mt-1 text-xs text-muted hover:text-red-600">Eliminar</button>
              </div>
              <div className="flex h-9 items-center rounded-full border border-line">
                <button onClick={() => setQty(l.key, l.qty - 1)} className="h-full px-3" aria-label="Menos">−</button>
                <span className="w-5 text-center text-sm">{l.qty}</span>
                <button onClick={() => setQty(l.key, l.qty + 1)} className="h-full px-3" aria-label="Más">+</button>
              </div>
              <span className="w-20 text-right text-sm font-medium">{l.price != null ? formatPrice(l.price * l.qty) : "[PRECIO]"}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex justify-between text-[15px]">
          <span className="text-muted">Total (sin IVA)</span>
          <span className="font-semibold">{priced ? formatPrice(total) : "Según tu tarifa"}</span>
        </div>
      </div>
      <div className="rounded-3xl bg-surface p-6 md:p-8">
        <p className="mb-5 text-[17px] font-semibold">Datos de la clínica</p>
        <OrderForm summary={summary} onDone={clear} />
      </div>
    </div>
  );
}
