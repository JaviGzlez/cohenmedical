import Link from "next/link";
import { Photo, Tile, TileHead, TextLink, Wide } from "@/components/ui";
import { WhatsAppButton } from "@/components/whatsapp";
import { site, shopEnabled } from "@/lib/site";

/** Tile pequeño de la rejilla 2×N, como en la portada de apple.com */
function Half({
  tone,
  eyebrow,
  title,
  sub,
  href,
  what,
  photo,
  children,
}: {
  tone: "gray" | "dark" | "brand" | "white";
  eyebrow?: string;
  title: string;
  sub: string;
  href: string;
  what?: string;
  photo?: string;
  children?: React.ReactNode;
}) {
  const light = tone === "dark" || tone === "brand";
  const bg = { gray: "bg-surface", dark: "bg-night text-[#f5f5f7]", brand: "bg-brand-600 text-white", white: "bg-white" }[tone];
  return (
    <div className={`flex min-h-[500px] flex-col items-center overflow-hidden px-6 pt-12 text-center md:min-h-[580px] ${bg}`}>
      {eyebrow && <p className={`text-[15px] font-semibold ${light ? "text-[#8fb3dc]" : "text-brand-600"}`}>{eyebrow}</p>}
      <h3 className="mt-1 text-[32px] font-semibold leading-tight tracking-[-0.015em] md:text-[40px]">{title}</h3>
      <p className={`mt-2 max-w-sm text-[17px] md:text-[19px] ${light ? "text-white/75" : "text-[#6e6e73]"}`}>{sub}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
        {what && <WhatsAppButton what={what} size="sm" variant={light ? "light" : "primary"} />}
        <TextLink href={href} light={light} white={tone === "brand"}>Más información</TextLink>
      </div>
      {children ?? <Photo label={photo ?? "Foto"} dark={light} className="mt-auto mb-0 aspect-[16/10] w-full max-w-[440px] translate-y-6 rounded-b-none" />}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Tile tone="white" className="pt-14 md:pt-20">
        <TileHead
          as="h1"
          big
          eyebrow="Depósito dental y servicio técnico"
          title="Equipamos, mantenemos y reparamos tu clínica."
          sub="Aparatología de las mejores marcas, técnicos propios y almacenes en España."
          actions={
            <>
              <WhatsAppButton size="lg" />
              <TextLink href="/aparatologia" big>Ver aparatología</TextLink>
            </>
          }
        />
        <Wide className="mt-12 md:mt-16">
          <Photo label="Foto principal: gabinete equipado o técnico trabajando" className="aspect-[16/10] md:aspect-[21/9]" />
        </Wide>
      </Tile>

      {/* Compromisos */}
      <div className="border-y border-black/10 bg-white">
        <div className="mx-auto grid max-w-[1024px] grid-cols-2 gap-y-3 px-5 py-5 text-center text-[13px] text-[#6e6e73] md:grid-cols-4">
          {["Técnicos propios", "Presupuesto sin compromiso", "Instalación incluida", "Stock en España"].map((t) => (
            <p key={t}><span className="font-semibold text-ink">✓</span> {t}</p>
          ))}
        </div>
      </div>

      {/* Radiología — negro a ancho completo */}
      <Tile tone="dark" className="mt-3 pt-14 md:pt-16">
        <TileHead
          light
          eyebrow="Ray Medical · Dexis · Dürr Dental"
          title="Radiología digital."
          sub="CBCT, panorámicos y sensores. Diagnostica y planifica en tu propia clínica."
          actions={
            <>
              <WhatsAppButton what="radiología digital" variant="light" />
              <TextLink href="/aparatologia#radiologia" light>Más información</TextLink>
            </>
          }
        />
        <Wide className="mt-10">
          <Photo label="Foto del CBCT" dark className="mx-auto aspect-[16/9] max-w-[900px] rounded-b-none md:aspect-[2/1]" />
        </Wide>
      </Tile>

      {/* Sillones — gris a ancho completo */}
      <Tile tone="gray" className="mt-3 pt-14 md:pt-16">
        <TileHead
          eyebrow="Stern Weber"
          title="Sillones dentales."
          sub="Configurados a tu forma de trabajar. Montados y mantenidos por nosotros."
          actions={
            <>
              <WhatsAppButton what="sillones dentales Stern Weber" />
              <TextLink href="/aparatologia#sillones">Más información</TextLink>
            </>
          }
        />
        <Wide className="mt-10">
          <Photo label="Foto del sillón" className="mx-auto aspect-[16/9] max-w-[900px] rounded-b-none md:aspect-[2/1]" />
        </Wide>
      </Tile>

      {/* Montaje de clínicas */}
      <Tile tone="white" className="mt-3 pt-14 md:pt-16">
        <TileHead
          eyebrow="Montaje de clínicas"
          title="Tu clínica nueva, llave en mano."
          sub="De local vacío a primer paciente: gabinetes, radiología, sala de máquinas y esterilización."
          actions={
            <>
              <WhatsAppButton text="Hola, Cohen Medical. Estoy pensando en abrir o renovar una clínica." label="Cuéntanos tu proyecto" />
              <TextLink href="/montaje-de-clinicas">Más información</TextLink>
            </>
          }
        />
        <Wide className="mt-10">
          <Photo label="Foto de una clínica completa montada por Cohen" className="mx-auto aspect-[16/9] max-w-[900px] rounded-b-none md:aspect-[2/1]" />
        </Wide>
      </Tile>

      {/* Rejilla 2 columnas */}
      <div className="mt-3 grid gap-3 px-0 md:grid-cols-2 md:px-3">
        <Half
          tone="brand"
          eyebrow="Servicio técnico"
          title="¿Se ha parado un equipo?"
          sub="Lo resolvemos. Diagnóstico y presupuesto antes de reparar."
          href="/servicio-tecnico"
        >
          <div className="mt-auto w-full max-w-[440px] pb-12">
            <div className="grid grid-cols-3 gap-2 text-left">
              {[
                { l: "Plazo", v: site.repair.turnaround },
                { l: "Garantía", v: site.repair.warranty },
                { l: "Presupuesto", v: "Sin compromiso" },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl bg-white/10 p-4">
                  <p className="text-[11px] text-white/60">{x.l}</p>
                  <p className="mt-1 text-sm font-semibold">{x.v}</p>
                </div>
              ))}
            </div>
            <Link href="/servicio-tecnico#solicitud" className="mt-4 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-ink">
              Solicitar reparación
            </Link>
          </div>
        </Half>
        <Half
          tone="white"
          eyebrow="Instrumental rotatorio"
          title="Turbinas y contraángulos."
          sub="Nuevos, o reparados en nuestro taller."
          href="/aparatologia#rotatorio"
          what="turbinas y contraángulos"
          photo="Foto de turbinas y contraángulos"
        />
        <Half
          tone="dark"
          eyebrow="Cattani · Dürr Dental"
          title="Aspiración y compresores."
          sub="El corazón técnico de la clínica, dimensionado por nosotros."
          href="/aparatologia#aspiracion"
          what="aspiración y compresores"
          photo="Foto de la aspiración"
        />
        <Half
          tone="gray"
          eyebrow="Esterilización"
          title="Autoclaves."
          sub="Equipos y diseño del circuito de esterilización."
          href="/aparatologia#esterilizacion"
          what="autoclaves y esterilización"
          photo="Foto del autoclave"
        />
        <Half tone="gray" eyebrow="Quiénes somos" title="Tu socio técnico." sub="No solo un proveedor. Técnicos propios y almacenes en España." href="/quienes-somos" photo="Foto del equipo o del almacén" />
        {shopEnabled ? (
          <Half tone="white" eyebrow="Tienda online" title="Consumibles." sub="Tu precio profesional. Repite pedido en un clic." href="/tienda" photo="Foto de consumibles" />
        ) : (
          <Half
            tone="white"
            eyebrow="Mantenimiento preventivo"
            title="Que nada se pare."
            sub="Revisiones programadas de sillones, compresores, aspiración y autoclaves."
            href="/servicio-tecnico#mantenimiento"
            what="un plan de mantenimiento preventivo"
            photo="Foto de un técnico haciendo una revisión"
          />
        )}
      </div>

      {/* Por qué Cohen */}
      <Tile tone="white" className="pt-20 md:pt-28">
        <TileHead title={<>Por qué Cohen Medical.<br /><span className="text-[#86868b]">Lo que no se ve en el catálogo.</span></>} />
        <div data-reveal className="mx-auto mt-14 grid max-w-[980px] gap-12 px-5 text-center sm:grid-cols-3">
          {[
            { n: site.stats.years, l: "años equipando clínicas" },
            { n: site.stats.technicians, l: "técnicos propios" },
            { n: site.stats.clinics, l: "clínicas confían en nosotros" },
          ].map((x) => (
            <div key={x.l}>
              <p className="text-[56px] font-semibold leading-none tracking-tight text-brand-600 md:text-[64px]">{x.n}</p>
              <p className="mt-3 text-[17px] text-[#6e6e73]">{x.l}</p>
            </div>
          ))}
        </div>
        <Wide className="mt-16 grid gap-3 md:grid-cols-3">
          {[
            { t: "Presupuesto antes de reparar.", d: "Nunca tocamos un equipo sin que sepas lo que cuesta." },
            { t: "Quien instala, mantiene.", d: "El mismo equipo técnico que monta tu clínica es el que la cuida después." },
            { t: "Stock en España.", d: "Recambios y material en nuestros almacenes, sin esperas de importación." },
          ].map((v) => (
            <div key={v.t} data-reveal className="rounded-[28px] bg-surface p-8 md:p-10">
              <p className="text-[21px] leading-snug">
                <span className="font-semibold">{v.t}</span> <span className="text-[#6e6e73]">{v.d}</span>
              </p>
            </div>
          ))}
        </Wide>
        <p className="mx-auto mt-10 max-w-[680px] px-5 text-center text-[15px] text-[#6e6e73]">
          Vamos a tu clínica en {site.serviceArea}.
        </p>
      </Tile>

      {/* Marcas */}
      <Tile tone="white" className="py-20 md:py-28">
        <TileHead title="Las mejores marcas." sub="Venta, instalación y servicio técnico oficial." />
        <div className="mx-auto mt-12 flex max-w-[900px] flex-wrap items-center justify-center gap-x-12 gap-y-6 px-5">
          {site.brands.map((b) => (
            // Sustituir por el logotipo oficial de cada marca (public/marcas/*.svg)
            <span key={b} className="text-[22px] font-semibold tracking-tight text-[#86868b]">{b}</span>
          ))}
        </div>
      </Tile>
    </>
  );
}
