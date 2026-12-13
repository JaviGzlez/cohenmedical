import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { categories, getCategory, getProductsByCategory, radiologyFilters, products as allProducts } from "@/lib/catalog";
import { Button, Container, Eyebrow, Photo, Title } from "@/components/ui";
import { SubNav } from "@/components/sections";
import Breadcrumbs from "@/components/shop/Breadcrumbs";
import ProductGrid from "@/components/shop/ProductGrid";
import ProductCard from "@/components/shop/ProductCard";
import { WhatsAppButton } from "@/components/whatsapp";

type Props = { params: Promise<{ categoria: string }>; searchParams: Promise<{ sub?: string; tipo?: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategory((await params).categoria);
  return { title: cat ? `${cat.name} · Tienda` : "Tienda" };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  if (!shopEnabled) notFound();
  const { categoria } = await params;
  const { sub, tipo } = await searchParams;
  const cat = getCategory(categoria);
  if (!cat) notFound();

  const base = `/tienda/${cat.slug}`;
  const all = getProductsByCategory(cat.slug);
  const subcat = cat.subcategories.find((s) => s.slug === sub);
  let list = subcat ? all.filter((p) => p.category.split(":")[0] === subcat.slug) : all;
  if (subcat?.slug === "radiologia" && tipo) list = list.filter((p) => p.category === `radiologia:${tipo}`);

  const subnav = [
    { href: base, label: "Todo", active: !subcat },
    ...cat.subcategories.map((s) => ({ href: `${base}?sub=${s.slug}`, label: s.name, active: s.slug === sub })),
  ];

  // ——— Equipamiento: precio bajo presupuesto ———
  if (cat.mode === "presupuesto") {
    const isRadio = subcat?.slug === "radiologia";
    const featured = allProducts.find((p) => p.slug === "cbct-3d");
    return (
      <section className="pb-24 pt-8">
        <Container>
          <Breadcrumbs
            items={[
              { href: "/tienda", label: "Tienda" },
              subcat ? { href: base, label: cat.name } : { label: cat.name },
              ...(subcat ? [{ label: subcat.name }] : []),
            ]}
          />
          <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Title
              as="h1"
              size="lg"
              strong={isRadio ? "Radiología." : cat.title}
              soft={isRadio ? "Diagnóstico digital, instalado y mantenido por nosotros." : cat.subtitle}
              className="max-w-2xl"
            />
            <WhatsAppButton text="Hola, Cohen Medical. Me gustaría hablar con un especialista." label="Hablar con un especialista" variant="outline" size="lg" className="shrink-0" />
          </div>
          <div className="mt-8">
            <SubNav
              items={
                isRadio
                  ? [
                      { href: `${base}?sub=radiologia`, label: "Todo", active: !tipo },
                      ...radiologyFilters.map((f) => ({ href: `${base}?sub=radiologia&tipo=${f.slug}`, label: f.name, active: f.slug === tipo })),
                    ]
                  : subnav
              }
            />
          </div>

          {featured && (!subcat || isRadio) && !tipo && (
            <div className="mt-8 grid items-center gap-8 rounded-4xl bg-ink p-7 text-white md:grid-cols-2 md:p-11">
              <div>
                <Eyebrow light>Destacado · {featured.brand}</Eyebrow>
                <h2 className="mt-3 text-[32px] font-bold tracking-tightest md:text-[40px]">{featured.name}</h2>
                <p className="mt-2 text-[15px] text-white/75">Tomografía, panorámica y opción cefalométrica en un solo equipo.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href={`/tienda/producto/${featured.slug}`} variant="light" size="lg">Ver equipo</Button>
                  <WhatsAppButton what={featured.name} variant="outlineLight" size="lg" />
                </div>
              </div>
              <Photo label="Foto del equipo" dark className="aspect-[3/2]" />
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl bg-brand-50 p-7">
              <h3 className="text-[17px] font-semibold">Demostración en clínica</h3>
              <p className="mt-2 text-sm text-muted">Prueba el equipo con tus propios casos antes de decidir.</p>
            </div>
            <div className="rounded-3xl bg-surface p-7">
              <h3 className="text-[17px] font-semibold">Financiación</h3>
              <p className="mt-2 text-sm text-muted">[CONDICIONES DE FINANCIACIÓN O RENTING]</p>
            </div>
            <div className="rounded-3xl bg-surface p-7">
              <h3 className="text-[17px] font-semibold">Siempre operativo</h3>
              <p className="mt-2 text-sm text-muted">
                Calibración, mantenimiento y reparación con nuestro <a href="/servicio-tecnico" className="text-brand-600">servicio técnico</a>.
              </p>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  // ——— Compra directa ———
  return (
    <section className="pb-24 pt-8">
      <Container>
        <Breadcrumbs
          items={[
            { href: "/tienda", label: "Tienda" },
            subcat ? { href: base, label: cat.name } : { label: cat.name },
            ...(subcat ? [{ label: subcat.name }] : []),
          ]}
        />
        <Title as="h1" size="xl" strong={subcat ? `${subcat.name}.` : cat.title} className="mt-6" />
        <div className="mb-10 mt-7">
          <SubNav items={subnav} />
        </div>
        <ProductGrid key={sub ?? "all"} products={list} />
      </Container>
    </section>
  );
}
