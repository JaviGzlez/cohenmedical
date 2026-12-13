import Link from "next/link";
import { site } from "@/lib/site";
import { Button, Container, Eyebrow, Photo, TextLink, Title } from "./ui";

export function BrandStrip({ soft = "Venta, instalación y servicio técnico." }: { soft?: string }) {
  return (
    <section className="bg-surface py-16 md:py-20">
      <Container>
        <Title strong="Distribuidores de las mejores marcas." soft={soft} />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {site.brands.map((b) => (
            // Sustituir el texto por el logotipo oficial de cada marca (public/marcas/*.svg)
            <div key={b} className="flex h-20 items-center justify-center rounded-2xl bg-white text-[15px] font-semibold text-ink/80">
              {b}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ServiceBand() {
  return (
    <Container>
      <div className="grid items-center gap-8 rounded-4xl bg-brand-600 p-8 text-white md:grid-cols-[1.4fr_1fr] md:p-14">
        <div>
          <Eyebrow light>Servicio técnico</Eyebrow>
          <h2 className="mt-3 text-[30px] font-bold leading-[1.1] tracking-tightest md:text-[42px]">
            ¿Se ha parado un equipo? Lo resolvemos.
          </h2>
          <p className="mt-4 max-w-md text-[15px] text-white/80">
            Técnicos propios para turbinas, sillones, radiología y toda la aparatología de tu clínica. Diagnóstico y
            presupuesto antes de reparar.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Button href="/servicio-tecnico#solicitud" variant="light" size="lg" className="w-full md:w-64">
            Solicitar reparación online
          </Button>
          <Button href={site.phoneHref} variant="ghostLight" size="lg" className="w-full md:w-64">
            Llamar: {site.phone}
          </Button>
        </div>
      </div>
    </Container>
  );
}

export function AboutTeaser() {
  return (
    <Container>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Photo label="Foto del equipo de Cohen Medical o del almacén" className="aspect-[4/3]" />
        <div>
          <Eyebrow>Quiénes somos</Eyebrow>
          <Title strong="Un socio técnico para tu clínica, no solo un proveedor." className="mt-3" />
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            [Breve historia de Cohen Medical: año de fundación, zona en la que trabajáis y qué os diferencia.]
          </p>
          <div className="mt-6">
            <TextLink href="/quienes-somos">Conócenos</TextLink>
          </div>
        </div>
      </div>
    </Container>
  );
}

export function SubNav({ items }: { items: { href: string; label: string; active?: boolean }[] }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          className={`shrink-0 rounded-full border px-4 py-2 text-[13px] transition ${
            i.active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/40"
          }`}
        >
          {i.label}
        </Link>
      ))}
    </div>
  );
}
