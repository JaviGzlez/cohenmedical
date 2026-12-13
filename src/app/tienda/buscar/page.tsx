import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { products } from "@/lib/catalog";
import { Container, Title } from "@/components/ui";
import ProductCard from "@/components/shop/ProductCard";

export const metadata: Metadata = { title: "Buscar", robots: { index: false } };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

export default async function Buscar({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  if (!shopEnabled) notFound();
  const q = ((await searchParams).q ?? "").trim();
  const words = norm(q).split(/\s+/).filter(Boolean);
  const results = words.length
    ? products.filter((p) => {
        const hay = norm([p.name, p.brand, p.summary, p.description, p.ref].join(" "));
        return words.every((w) => hay.includes(w));
      })
    : [];
  return (
    <section className="pb-24 pt-12">
      <Container>
        <form className="mx-auto max-w-xl">
          <input
            name="q"
            defaultValue={q}
            autoFocus
            placeholder="Busca por producto, marca o referencia"
            className="h-14 w-full rounded-full border border-line px-6 text-[17px] outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
          />
        </form>
        {q && (
          <div className="mt-12">
            <Title strong={`${results.length} resultado${results.length === 1 ? "" : "s"}`} soft={`para “${q}”`} />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((p) => <ProductCard key={p.slug} p={p} />)}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
