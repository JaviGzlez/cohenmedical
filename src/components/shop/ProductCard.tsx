import Link from "next/link";
import { type Product, formatPrice, offerLabel, subName } from "@/lib/catalog";
import { Badge, Photo } from "../ui";
import AddButton from "./AddButton";
import { WhatsAppButton } from "../whatsapp";

export default function ProductCard({ p }: { p: Product }) {
  const href = `/tienda/producto/${p.slug}`;
  const from = p.formats?.[0];
  return (
    <div className="flex flex-col rounded-[28px] bg-surface p-4 transition hover:-translate-y-0.5">
      <Link href={href} className="relative block">
        <Photo label={p.kind === "equipo" ? "Foto del equipo" : "Foto de producto"} className="aspect-[5/4] bg-white" />
        {p.offer && <span className="absolute left-3 top-3"><Badge tone="offer">{offerLabel(p.offer)}</Badge></span>}
      </Link>
      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-600">
          {p.kind === "equipo" ? p.brand : subName(p.category)}
        </p>
        <Link href={href} className="mt-1 text-[15px] font-semibold leading-snug hover:text-brand-600">{p.name}</Link>
        <p className="mt-1 text-[13px] text-muted">{p.summary}</p>
        {p.kind === "equipo" && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-white px-2 py-1 text-[10px] text-ink/70">Instalación incluida</span>
            <span className="rounded-full bg-white px-2 py-1 text-[10px] text-ink/70">Servicio técnico</span>
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          {p.kind === "equipo" ? (
            <>
              <span className="text-[13px] text-muted">Precio bajo presupuesto</span>
              <WhatsAppButton what={p.name} size="sm" label="Presupuesto" />
            </>
          ) : (
            <>
              <span className="text-sm font-semibold">{formatPrice(from?.price)}</span>
              <AddButton p={p} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
