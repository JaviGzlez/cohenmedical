import type { Metadata } from "next";
import { Container, Photo, Tile, TileHead, TextLink, Wide } from "@/components/ui";
import { WhatsAppButton } from "@/components/whatsapp";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: "Cohen Medical: depósito dental y servicio técnico con técnicos propios y almacenes en España.",
};

const values = [
  { t: "Técnicos propios.", d: "Instalamos, mantenemos y reparamos con nuestro propio equipo, sin intermediarios." },
  { t: "Almacenes en España.", d: "Material y recambios en stock para servir rápido y sin sorpresas." },
  { t: "Asesoramiento real.", d: "Te ayudamos a elegir el equipo que necesita tu clínica, no el que más nos conviene vender." },
];

export default function QuienesSomos() {
  return (
    <>
      <Tile tone="white" className="pt-16 md:pt-24">
        <TileHead
          as="h1"
          big
          eyebrow="Quiénes somos"
          title={<>Un socio técnico.<br /><span className="text-[#86868b]">No solo un proveedor.</span></>}
          sub="[Historia de Cohen Medical: año de fundación, zona en la que trabajáis, equipo técnico y qué os diferencia.]"
        />
        <Wide className="mt-12">
          <Photo label="Foto del equipo de Cohen Medical o del almacén" className="aspect-[16/10] md:aspect-[21/9]" />
        </Wide>
      </Tile>

      <Tile tone="white" className="py-20 md:py-28">
        <Container className="grid gap-12 text-center sm:grid-cols-3">
          {[
            { n: site.stats.years, l: "años de experiencia" },
            { n: site.stats.technicians, l: "técnicos propios" },
            { n: "España", l: "almacenes propios" },
          ].map((s) => (
            <div key={s.l}>
              <p className="text-[56px] font-semibold leading-none tracking-tight text-brand-600 md:text-[72px]">{s.n}</p>
              <p className="mt-3 text-[17px] text-[#6e6e73]">{s.l}</p>
            </div>
          ))}
        </Container>
      </Tile>

      <Tile tone="gray" className="py-20 md:py-28">
        <TileHead title={<>Cómo trabajamos.<br /><span className="text-[#86868b]">Lo que nos diferencia.</span></>} />
        <Wide className="mt-12 grid gap-3 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="rounded-[28px] bg-white p-8 md:p-10">
              <p className="text-[21px] leading-snug">
                <span className="font-semibold">{v.t}</span> <span className="text-[#6e6e73]">{v.d}</span>
              </p>
            </div>
          ))}
        </Wide>
      </Tile>

      <Tile tone="white" className="py-20 md:py-28">
        <TileHead
          title="Distribuidores de las mejores marcas."
          sub={site.brands.join(" · ")}
          actions={
            <>
              <WhatsAppButton size="lg" />
              <TextLink href="/contacto" big>Contacto</TextLink>
            </>
          }
        />
      </Tile>
    </>
  );
}
