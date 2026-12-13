import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { categories, getOffers, products, offersCampaign } from "@/lib/catalog";
import { Button, Container, Eyebrow, Title } from "@/components/ui";
import ProductCard from "@/components/shop/ProductCard";
import { IconRepeat, IconTruck } from "@/components/icons";

export const metadata: Metadata = {
  title: "Tienda online",
  description: "Consumibles dentales con precios profesionales, servidos desde nuestros almacenes en España.",
};

export default function Tienda() {
  if (!shopEnabled) notFound();
  const best = [...products].filter((p) => p.kind === "consumible").sort((a, b) => (a.bestseller ?? 999) - (b.bestseller ?? 999)).slice(0, 6);
  const offers = getOffers().slice(0, 3);
  return (
    <>
      <section className="pt-12 md:pt-16">
        <Container>
          <Title as="h1" size="lg" strong="Tienda." soft="Todo el material de tu clínica, con tu precio profesional." className="max-w-3xl" />
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink/80">
            <span className="flex items-center gap-2"><IconTruck className="h-4 w-4 text-brand-600" /> En stock en nuestro almacén de España</span>
            <span className="flex items-center gap-2"><IconRepeat className="h-4 w-4 text-brand-600" /> Repite tus pedidos habituales</span>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                href={`/tienda/${c.slug}`}
                className={`flex min-h-[150px] flex-col rounded-3xl p-6 transition hover:-translate-y-0.5 ${i === 1 ? "bg-ink text-white" : i === 0 ? "bg-brand-50" : "bg-surface"}`}
              >
                <span className="text-[17px] font-semibold">{c.name}</span>
                <span className={`mt-auto text-[13px] ${i === 1 ? "text-white/60" : "text-muted"}`}>
                  {c.mode === "presupuesto" ? "Bajo presupuesto ›" : `${c.subcategories.length} categorías ›`}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {offers.length > 0 && (
        <section className="pb-24 pt-16">
          <Container>
            <div className="rounded-4xl bg-ink p-7 text-white md:p-10">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <Eyebrow light>{offersCampaign.validity}</Eyebrow>
                  <h2 className="mt-2 text-[28px] font-bold tracking-tightest md:text-[36px]">{offersCampaign.title}.</h2>
                </div>
                <Button href="/tienda/ofertas" variant="light">Ver todas las ofertas</Button>
              </div>
              <div className="mt-8 grid gap-4 text-ink sm:grid-cols-3">
                {offers.map((p) => <ProductCard key={p.slug} p={p} />)}
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className="pb-24 pt-16">
        <Container>
          <Title strong="Más vendidos." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {best.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
