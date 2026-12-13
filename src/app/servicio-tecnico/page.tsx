import type { Metadata } from "next";
import { Button, Container, LocalNav, Tile, TileHead, TextLink, Wide } from "@/components/ui";
import { RepairForm } from "@/components/forms";
import { WhatsAppButton } from "@/components/whatsapp";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicio técnico dental",
  description:
    "Reparación de turbinas y contraángulos, sillones dentales y radiología. Mantenimiento preventivo e instalación de equipos con técnicos propios.",
};

const faqs = [
  {
    q: "¿Cuánto cuesta el presupuesto?",
    a: "Nada. Diagnosticamos el equipo y te enviamos el presupuesto sin compromiso. Si no te encaja, no seguimos.",
  },
  {
    q: "¿Cuánto tarda la reparación de una turbina?",
    a: `El plazo habitual es de ${site.repair.turnaround} desde que recibimos la pieza.`,
  },
  {
    q: "¿Reparáis equipos de otras marcas?",
    a: `Sí. Somos servicio técnico de ${site.brands.join(", ")} y trabajamos con todo tipo de aparatología dental.`,
  },
  {
    q: "¿Tiene garantía la reparación?",
    a: `Sí, todas nuestras reparaciones tienen ${site.repair.warranty} de garantía.`,
  },
  {
    q: "¿Venís a la clínica?",
    a: `Para sillones, radiología, aspiración y compresores, sí: vamos a tu clínica en ${site.serviceArea}. Turbinas y contraángulos se envían a nuestro taller.`,
  },
  {
    q: "¿Cómo envío una turbina o un contraángulo?",
    a: "Escríbenos por WhatsApp y te indicamos cómo prepararlo y enviarlo. [¿Recogida incluida? ¿Envío a cargo de quién?]",
  },
];

const steps = [
  { t: "Escríbenos.", d: "Por WhatsApp: qué equipo es y qué le pasa." },
  { t: "Envío o visita.", d: "Te indicamos cómo enviarlo o vamos a tu clínica." },
  { t: "Diagnóstico.", d: "Recibes el presupuesto y decides si seguimos." },
  { t: "Reparado y de vuelta.", d: "Probado, con garantía y listo para usar." },
];

export default function ServicioTecnico() {
  return (
    <>
      <LocalNav title="Servicio técnico">
        <a href={site.phoneHref} className="hidden text-[12px] text-ink/70 hover:text-ink md:block">Urgencias {site.urgentPhone}</a>
        <Button href="#solicitud" size="sm">Solicitar reparación</Button>
      </LocalNav>

      <Tile tone="white" className="pb-16 pt-16 md:pb-20 md:pt-24">
        <TileHead
          as="h1"
          big
          eyebrow="Servicio técnico Cohen Medical"
          title="Reparamos. Mantenemos. Instalamos."
          sub="Técnicos propios para turbinas, sillones, radiología y toda la aparatología de tu clínica."
          actions={
            <>
              <Button href="#solicitud" size="lg">Solicitar reparación</Button>
              <TextLink href={site.phoneHref} big>Urgencias: {site.urgentPhone}</TextLink>
            </>
          }
        />
      </Tile>

      {/* Bento */}
      <Wide className="grid gap-3 md:grid-cols-3">
        <div className="flex min-h-[460px] flex-col rounded-[28px] bg-night p-8 text-[#f5f5f7] md:col-span-2 md:p-12">
          <p className="text-[15px] font-semibold text-[#8fb3dc]">Lo más solicitado</p>
          <h2 className="mt-2 max-w-lg text-[34px] font-semibold leading-[1.08] tracking-[-0.015em] md:text-[48px]">
            Reparación de turbinas y contraángulos.
          </h2>
          <p className="mt-4 max-w-md text-[17px] text-[#a1a1a6]">
            Rodamientos, cabezales, spray y luz. Te enviamos diagnóstico y presupuesto antes de reparar.
          </p>
          <dl className="mt-auto grid grid-cols-3 gap-6 pt-12">
            {[
              { l: "Plazo habitual", v: site.repair.turnaround },
              { l: "Garantía", v: site.repair.warranty },
              { l: "Presupuesto", v: "Sin compromiso" },
            ].map((x) => (
              <div key={x.l}>
                <dt className="text-[12px] text-[#86868b]">{x.l}</dt>
                <dd className="mt-1 text-[21px] font-semibold tracking-tight md:text-[28px]">{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id="mantenimiento" className="flex flex-col rounded-[28px] bg-brand-600 p-8 text-white md:p-10">
          <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.015em]">Mantenimiento preventivo.</h3>
          <p className="mt-3 text-[17px] text-white/75">
            Revisiones programadas de sillones, compresores, aspiración y autoclaves. Para que nada se pare.
          </p>
          <div className="mt-auto pt-10">
            <WhatsAppButton what="un plan de mantenimiento preventivo" label="Contratar un plan" variant="light" />
          </div>
        </div>
        {[
          { t: "Sillones dentales.", d: "Averías, ajustes, tapicería y recambios originales." },
          { t: "Radiología.", d: "Instalación, calibración y soporte de CBCT, panorámicos y sensores." },
          { t: "Instalación de equipos.", d: "Puesta en marcha de gabinetes completos y formación al equipo." },
        ].map((c) => (
          <div key={c.t} className="min-h-[220px] rounded-[28px] bg-surface p-8 md:p-10">
            <h3 className="text-[24px] font-semibold tracking-[-0.015em]">{c.t}</h3>
            <p className="mt-2 text-[17px] text-[#6e6e73]">{c.d}</p>
          </div>
        ))}
      </Wide>

      {/* Pasos */}
      <Tile tone="white" className="py-20 md:py-28">
        <TileHead title={<>Así funciona.<br /><span className="text-[#86868b]">Una reparación en cuatro pasos.</span></>} />
        <Container className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <div key={s.t}>
              <p className="text-[48px] font-semibold leading-none tracking-tight text-brand-600">{i + 1}</p>
              <p className="mt-4 text-[17px] leading-snug">
                <span className="font-semibold">{s.t}</span> <span className="text-[#6e6e73]">{s.d}</span>
              </p>
            </div>
          ))}
        </Container>
      </Tile>

      {/* Preguntas frecuentes */}
      <Tile tone="white" className="pb-20 md:pb-28">
        <TileHead title="Preguntas frecuentes." />
        <Container className="mt-12 max-w-[820px]">
          <div className="divide-y divide-black/10 border-y border-black/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-semibold tracking-tight md:text-[21px]">
                  {f.q}
                  <span className="text-[28px] font-light leading-none text-[#86868b] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-[680px] text-[17px] leading-relaxed text-[#6e6e73]">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </Tile>

      {/* Formulario */}
      <Tile id="solicitud" tone="gray" className="py-20 md:py-28">
        <TileHead
          title="Solicita tu reparación."
          sub={<>Rellénalo en un momento y nos llega por WhatsApp. Te respondemos con los siguientes pasos. ¿Es urgente? Llámanos al <a href={site.phoneHref} className="text-brand-600">{site.urgentPhone}</a>.</>}
        />
        <Container className="mt-12 max-w-[680px]">
          <div className="rounded-[28px] bg-white p-6 md:p-10">
            <RepairForm />
          </div>
          <p className="mt-6 text-center text-[13px] text-[#6e6e73]">
            Servicio técnico de {site.brands.join(" · ")} y todo tipo de aparatología dental.
          </p>
        </Container>
      </Tile>
    </>
  );
}
