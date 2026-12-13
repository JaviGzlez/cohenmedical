import type { Metadata } from "next";
import { Container, LocalNav, Photo, Tile, TileHead, TextLink, Wide } from "@/components/ui";
import { QuoteForm } from "@/components/forms";
import { WhatsAppButton } from "@/components/whatsapp";
import { IconCheck } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aparatología dental",
  description:
    "Sillones Stern Weber, radiología Ray Medical, Dexis y Dürr Dental, aspiración Cattani, esterilización e instrumental rotatorio. Con instalación y mantenimiento.",
};

const radiology = [
  { name: "CBCT 3D", text: "Tomografía y panorámica en un equipo, con opción cefalométrica." },
  { name: "Panorámicos", text: "Ortopantomografía digital, ampliable a 3D según modelo." },
  { name: "Sensores intraorales", text: "Imagen al instante en el gabinete, en varias tallas." },
  { name: "Escáneres de placas", text: "Placas de fósforo, sin cables, en formatos intraorales." },
];

const anchors = [
  { href: "#sillones", label: "Sillones" },
  { href: "#radiologia", label: "Radiología" },
  { href: "#aspiracion", label: "Aspiración" },
  { href: "#esterilizacion", label: "Esterilización" },
  { href: "#rotatorio", label: "Rotatorio" },
];

export default function Aparatologia() {
  return (
    <>
      <LocalNav title="Aparatología">
        <nav className="hidden gap-5 md:flex">
          {anchors.map((a) => (
            <a key={a.href} href={a.href} className="text-[12px] text-ink/70 hover:text-ink">{a.label}</a>
          ))}
        </nav>
        <WhatsAppButton size="sm" label="Presupuesto" />
      </LocalNav>

      <Tile tone="white" className="pb-6 pt-16 md:pt-24">
        <TileHead
          as="h1"
          big
          title={<>Aparatología.<br /><span className="text-[#86868b]">Elegida, instalada y mantenida por nosotros.</span></>}
        />
      </Tile>

      {/* Sillones */}
      <Tile id="sillones" tone="gray" className="mt-10 pt-16">
        <TileHead
          eyebrow="Stern Weber"
          title="Sillones dentales."
          sub="Unidades de tratamiento para cada especialidad, con montaje, puesta en marcha y mantenimiento."
          actions={<WhatsAppButton what="sillones dentales Stern Weber" />}
        />
        <Container className="mt-10 grid gap-3 md:grid-cols-3">
          {[
            "Configuración a medida: instrumentos, lámpara y monitor.",
            "Asesoramiento en la distribución del gabinete.",
            "Recambios y tapicería originales.",
          ].map((t) => (
            <div key={t} className="flex gap-3 rounded-[20px] bg-white p-5 text-[15px]">
              <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              {t}
            </div>
          ))}
        </Container>
        <Wide className="mt-10">
          <Photo label="Foto del sillón" className="mx-auto aspect-[16/9] max-w-[900px] rounded-b-none md:aspect-[2/1]" />
        </Wide>
      </Tile>

      {/* Radiología */}
      <Tile id="radiologia" tone="dark" className="mt-3 py-16 md:py-24">
        <TileHead
          light
          eyebrow="Ray Medical · Dexis · Dürr Dental"
          title="Radiología digital."
          sub="Todo tu diagnóstico, en tu clínica. Instalado, calibrado y mantenido por nuestros técnicos."
          actions={<WhatsAppButton what="radiología digital" variant="light" />}
        />
        <Wide className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {radiology.map((r) => (
            <div key={r.name} className="flex flex-col rounded-[28px] bg-[#1d1d1f] p-6">
              <Photo label="Foto" dark className="aspect-[4/3]" />
              <h3 className="mt-6 text-[21px] font-semibold tracking-tight">{r.name}</h3>
              <p className="mt-1 text-[15px] text-[#a1a1a6]">{r.text}</p>
              <div className="mt-auto pt-5">
                <WhatsAppButton what={r.name} size="sm" variant="outlineLight" label="Presupuesto" />
              </div>
            </div>
          ))}
        </Wide>
      </Tile>

      {/* Aspiración + Esterilización */}
      <div className="mt-3 grid gap-3 md:grid-cols-2 md:px-3">
        <div id="aspiracion" className="flex min-h-[460px] flex-col items-center overflow-hidden bg-surface px-6 pt-14 text-center">
          <p className="text-[15px] font-semibold text-brand-600">Cattani · Dürr Dental</p>
          <h2 className="mt-1 text-[32px] font-semibold tracking-[-0.015em] md:text-[40px]">Aspiración y compresores.</h2>
          <p className="mt-2 max-w-md text-[17px] text-[#6e6e73]">
            Dimensionamos la aspiración y el aire según tus gabinetes, instalamos la sala de máquinas y hacemos las revisiones.
          </p>
          <div className="mt-5"><WhatsAppButton what="aspiración y compresores" size="sm" label="Solicitar estudio" /></div>
          <Photo label="Foto" className="mt-auto aspect-[16/9] w-full max-w-[420px] translate-y-6 rounded-b-none" />
        </div>
        <div id="esterilizacion" className="flex min-h-[460px] flex-col items-center overflow-hidden bg-white px-6 pt-14 text-center">
          <p className="text-[15px] font-semibold text-brand-600">Esterilización</p>
          <h2 className="mt-1 text-[32px] font-semibold tracking-[-0.015em] md:text-[40px]">Autoclaves y sala de esterilización.</h2>
          <p className="mt-2 max-w-md text-[17px] text-[#6e6e73]">
            Autoclaves, termoselladoras, lavadoras termodesinfectoras y diseño del circuito.
          </p>
          <div className="mt-5"><WhatsAppButton what="autoclaves y esterilización" size="sm" /></div>
          <Photo label="Foto" className="mt-auto aspect-[16/9] w-full max-w-[420px] translate-y-6 rounded-b-none" />
        </div>
      </div>

      {/* Rotatorio */}
      <Tile id="rotatorio" tone="gray" className="mt-3 pt-16">
        <TileHead
          eyebrow="Instrumental rotatorio"
          title="Turbinas, contraángulos y micromotores."
          sub="Venta de instrumental nuevo y reparación en nuestro taller."
          actions={
            <>
              <WhatsAppButton what="instrumental rotatorio" label="Comprar instrumental" />
              <TextLink href="/servicio-tecnico#solicitud">Reparar el mío</TextLink>
            </>
          }
        />
        <Wide className="mt-10">
          <Photo label="Foto de turbinas y contraángulos" className="mx-auto aspect-[16/9] max-w-[900px] rounded-b-none md:aspect-[2/1]" />
        </Wide>
      </Tile>

      {/* Catálogos */}
      <Tile tone="white" className="pt-20 md:pt-28">
        <TileHead title="Catálogos." sub="Descarga el catálogo de cada marca y pídenos precio de lo que te interese." />
        <Container className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {site.brands.map((b) => (
            // Sustituir href por el PDF en /public/catalogos/
            <a key={b} href="#" className="flex flex-col rounded-[20px] bg-surface p-5 transition hover:bg-[#ebebef]">
              <span className="text-[15px] font-semibold">{b}</span>
              <span className="mt-6 text-[13px] text-brand-600">Descargar PDF ›</span>
            </a>
          ))}
        </Container>
      </Tile>

      {/* Presupuesto */}
      <Tile id="presupuesto" tone="white" className="py-20 md:py-28">
        <TileHead
          title="Pide tu presupuesto."
          sub="Cuéntanos qué necesitas y te respondemos por WhatsApp. También podemos visitar tu clínica."
        />
        <Container className="mt-12 max-w-[680px]">
          <div className="rounded-[28px] bg-surface p-6 md:p-10">
            <QuoteForm />
          </div>
        </Container>
      </Tile>
    </>
  );
}
