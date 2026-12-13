import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { getOffers, offersCampaign } from "@/lib/catalog";
import { Container, Eyebrow } from "@/components/ui";
import Breadcrumbs from "@/components/shop/Breadcrumbs";
import ProductGrid from "@/components/shop/ProductGrid";

export const metadata: Metadata = { title: "Ofertas" };

export default function Ofertas() {
  if (!shopEnabled) notFound();
  const list = getOffers();
  return (
    <section className="pb-24 pt-8">
      <Container>
        <Breadcrumbs items={[{ href: "/tienda", label: "Tienda" }, { label: "Ofertas" }]} />
        <div className="mt-6 rounded-4xl bg-ink p-8 text-white md:p-12">
          <Eyebrow light>{offersCampaign.validity}</Eyebrow>
          <h1 className="mt-3 text-[38px] font-bold leading-[1.05] tracking-tightest md:text-[56px]">{offersCampaign.title}.</h1>
          <p className="mt-4 max-w-xl text-[15px] text-white/70">
            Packs, descuentos y regalos en cirugía, instrumental y fungible. Precios profesionales con tu cuenta de clínica.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {["3+1 · 4+1 · 5+5", "Hasta -35 %", "Regalos por volumen"].map((t) => (
              <span key={t} className="rounded-full border border-white/25 px-3 py-1.5">{t}</span>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <ProductGrid products={list} />
        </div>
        <p className="mt-10 text-xs text-muted">{offersCampaign.conditions}</p>
      </Container>
    </section>
  );
}
