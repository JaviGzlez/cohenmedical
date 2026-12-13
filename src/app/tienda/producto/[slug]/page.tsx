import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { categoryOfSub, getProduct, products, subName } from "@/lib/catalog";
import { Container, Photo, Title } from "@/components/ui";
import Breadcrumbs from "@/components/shop/Breadcrumbs";
import ConsumableBuy from "@/components/shop/ConsumableBuy";
import EquipmentDetail from "@/components/shop/EquipmentDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

function Gallery({ label, video = false }: { label: string; video?: boolean }) {
  return (
    <div>
      <Photo label={label} className="aspect-square md:aspect-[11/10]" />
      <div className="mt-3 grid grid-cols-4 gap-3">
        <div className="aspect-[4/3] rounded-2xl bg-surface ring-2 ring-brand-600" />
        <div className="aspect-[4/3] rounded-2xl bg-surface" />
        <div className="aspect-[4/3] rounded-2xl bg-surface" />
        <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-surface text-xs text-muted">{video ? "Vídeo" : ""}</div>
      </div>
    </div>
  );
}

export default async function ProductPage({ params }: Props) {
  if (!shopEnabled) notFound();
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = categoryOfSub(p.category);
  const sub = p.category.split(":")[0];
  const crumbs = [
    { href: "/tienda", label: "Tienda" },
    ...(cat ? [{ href: `/tienda/${cat.slug}`, label: cat.name }] : []),
    { href: cat ? `/tienda/${cat.slug}?sub=${sub}` : undefined, label: subName(sub) },
  ];

  if (p.kind === "equipo") {
    return (
      <section className="pb-24 pt-8">
        <Container>
          <Breadcrumbs items={crumbs} />
          <EquipmentDetail
            p={p}
            eyebrow={`${p.brand} · ${subName(p.category)}`}
            gallery={<Gallery label="Foto principal del equipo" video />}
            specs={
              p.specs && (
                <div className="mt-16 md:mt-20">
                  <Title strong="Especificaciones." soft="Datos del fabricante." />
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {p.specs.map((s) => (
                      <div key={s.label} className="rounded-3xl bg-surface p-6">
                        <p className="text-xs text-muted">{s.label}</p>
                        <p className="mt-1 text-xl font-semibold">{s.value}</p>
                      </div>
                    ))}
                  </div>
                  {p.documents && (
                    <div className="mt-5 flex flex-wrap gap-6">
                      {p.documents.map((d) => (
                        <a key={d.label} href={d.href} className="text-sm font-medium text-brand-600 hover:underline">{d.label} ›</a>
                      ))}
                    </div>
                  )}
                </div>
              )
            }
          />
        </Container>
      </section>
    );
  }

  return (
    <section className="pb-24 pt-8">
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
          <Gallery label={`Foto principal${p.colors ? " · Color A2" : ""}`} />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-600">
              {p.isNew ? "Nuevo · " : ""}{p.brand}
            </p>
            <h1 className="mt-2 text-[34px] font-bold leading-[1.08] tracking-tightest md:text-[44px]">{p.name}</h1>
            <p className="mt-3 text-[15px] text-muted md:text-[17px]">{p.description}</p>
            <p className="mt-2 text-[15px] text-muted">Ref. {p.ref}</p>
            <ConsumableBuy p={p} />
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-14 md:mt-20">
          <Title strong="Ficha técnica." />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-xs text-muted">Indicaciones</p>
              <p className="mt-1.5 text-[15px] font-medium">{p.indications ?? "[INDICACIONES]"}</p>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-xs text-muted">Documentación</p>
              <div className="mt-1.5 space-y-1">
                {(p.documents ?? [{ label: "Instrucciones de uso (PDF)", href: "#" }]).map((d) => (
                  <Link key={d.label} href={d.href} className="block text-[15px] font-medium text-brand-600 hover:underline">{d.label} ›</Link>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-xs text-muted">Producto sanitario</p>
              <p className="mt-1.5 text-[15px] font-medium">Venta exclusiva a profesionales</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
