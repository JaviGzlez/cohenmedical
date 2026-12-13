import type { Metadata } from "next";
import { Container, LocalNav, Photo, Tile, TileHead, TextLink, Wide } from "@/components/ui";
import { WhatsAppButton } from "@/components/whatsapp";
import { IconCheck } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Montaje de clínicas dentales",
  description:
    "Abrimos o renovamos tu clínica dental llave en mano: estudio del espacio, gabinetes, radiología, sala de máquinas, esterilización, instalación y mantenimiento.",
};

const included = [
  { t: "Estudio del espacio.", d: "Visitamos el local y planteamos la distribución de gabinetes y circulaciones." },
  { t: "Gabinetes completos.", d: "Sillones Stern Weber configurados para cada especialidad." },
  { t: "Radiología.", d: "CBCT, panorámico y sensores, con su sala y su software." },
  { t: "Sala de máquinas.", d: "Aspiración y compresores dimensionados para tus gabinetes." },
  { t: "Esterilización.", d: "Diseño del circuito limpio-sucio, autoclaves y termoselladoras." },
  { t: "Instalación y formación.", d: "Montaje, puesta en marcha y formación a todo el equipo." },
];

const steps = [
  { t: "Nos cuentas tu idea.", d: "Por WhatsApp o en una visita: especialidades, gabinetes, plazos y presupuesto." },
  { t: "Estudio y propuesta.", d: "Visitamos el local y te presentamos distribución, equipos y presupuesto cerrado." },
  { t: "Instalación.", d: "Coordinamos con tu obra y montamos todos los equipos." },
  { t: "Puesta en marcha.", d: "Calibramos, probamos y formamos al equipo de la clínica." },
  { t: "Mantenimiento.", d: "Quien la monta, la cuida: revisiones programadas y servicio técnico propio." },
];

export default function MontajeClinicas() {
  return (
    <>
      <LocalNav title="Montaje de clínicas">
        <WhatsAppButton size="sm" text="Hola, Cohen Medical. Estoy pensando en abrir o renovar una clínica." label="Cuéntanos tu proyecto" />
      </LocalNav>

      <Tile tone="white" className="pt-16 md:pt-24">
        <TileHead
          as="h1"
          big
          eyebrow="Clínicas llave en mano"
          title={<>Tu clínica nueva.<br /><span className="text-[#86868b]">De local vacío a primer paciente.</span></>}
          sub="Te acompañamos en todo el equipamiento de tu clínica: lo planteamos, lo instalamos y lo mantenemos."
          actions={
            <>
              <WhatsAppButton size="lg" text="Hola, Cohen Medical. Estoy pensando en abrir o renovar una clínica." label="Cuéntanos tu proyecto" />
              <TextLink href="#proyectos" big>Ver proyectos</TextLink>
            </>
          }
        />
        <Wide className="mt-12">
          <Photo label="Foto de una clínica montada por Cohen Medical" className="aspect-[16/10] md:aspect-[21/9]" />
        </Wide>
      </Tile>

      <Tile tone="gray" className="mt-20 py-20 md:mt-28 md:py-28">
        <TileHead title={<>Todo lo que necesita tu clínica.<br /><span className="text-[#86868b]">Con un solo interlocutor.</span></>} />
        <Wide className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((x) => (
            <div key={x.t} data-reveal className="rounded-[28px] bg-white p-8">
              <IconCheck className="h-6 w-6 text-brand-600" />
              <p className="mt-5 text-[19px] leading-snug">
                <span className="font-semibold">{x.t}</span> <span className="text-[#6e6e73]">{x.d}</span>
              </p>
            </div>
          ))}
        </Wide>
      </Tile>

      <Tile tone="white" className="py-20 md:py-28">
        <TileHead title={<>Cómo lo hacemos.<br /><span className="text-[#86868b]">Cinco pasos, sin sorpresas.</span></>} />
        <Container className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => (
            <div key={s.t} data-reveal>
              <p className="text-[48px] font-semibold leading-none tracking-tight text-brand-600">{i + 1}</p>
              <p className="mt-4 text-[17px] leading-snug">
                <span className="font-semibold">{s.t}</span> <span className="text-[#6e6e73]">{s.d}</span>
              </p>
            </div>
          ))}
        </Container>
      </Tile>

      {/* Proyectos realizados */}
      <Tile id="proyectos" tone="dark" className="py-20 md:py-28">
        <TileHead light eyebrow="Proyectos" title="Clínicas que hemos equipado." sub="[Sustituir por proyectos reales con fotos y permiso de la clínica.]" />
        <Wide className="mt-12 grid gap-3 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div key={n} className="overflow-hidden rounded-[28px] bg-[#1d1d1f]">
              <Photo label="Foto del proyecto" dark className="aspect-[16/10] rounded-none" />
              <div className="p-8">
                <p className="text-[13px] text-[#86868b]">[CIUDAD] · [AÑO]</p>
                <h3 className="mt-1 text-[24px] font-semibold tracking-tight">Clínica [NOMBRE]</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["[N.º] gabinetes Stern Weber", "CBCT", "Sala de esterilización", "Sala de máquinas"].map((c) => (
                    <span key={c} className="rounded-full border border-white/20 px-3 py-1 text-[12px] text-[#d2d2d7]">{c}</span>
                  ))}
                </div>
                <p className="mt-5 text-[15px] italic text-[#a1a1a6]">“[Frase del doctor o doctora sobre el proyecto.]”</p>
              </div>
            </div>
          ))}
        </Wide>
      </Tile>

      <Tile tone="white" className="py-20 md:py-28">
        <TileHead
          title="¿Abres o renuevas clínica?"
          sub={<>Escríbenos y te llamamos para verlo. Trabajamos en {site.serviceArea}.</>}
          actions={<WhatsAppButton size="lg" text="Hola, Cohen Medical. Estoy pensando en abrir o renovar una clínica." label="Cuéntanos tu proyecto" />}
        />
      </Tile>
    </>
  );
}
