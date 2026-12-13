import Link from "next/link";
import Image from "next/image";
import { site, shopEnabled, waQuote } from "@/lib/site";
import { Container } from "./ui";

const cols = [
  {
    title: "Aparatología",
    links: [
      { href: "/aparatologia#sillones", label: "Sillones" },
      { href: "/aparatologia#radiologia", label: "Radiología" },
      { href: "/aparatologia#aspiracion", label: "Aspiración" },
      { href: "/aparatologia#esterilizacion", label: "Esterilización" },
      { href: "/aparatologia#rotatorio", label: "Instrumental rotatorio" },
      { href: "/montaje-de-clinicas", label: "Montaje de clínicas" },
    ],
  },
  {
    title: "Servicio técnico",
    links: [
      { href: "/servicio-tecnico#solicitud", label: "Solicitar reparación" },
      { href: "/servicio-tecnico#mantenimiento", label: "Mantenimiento" },
      { href: site.phoneHref, label: "Urgencias" },
    ],
  },
  {
    title: "Cohen Medical",
    links: [
      { href: "/quienes-somos", label: "Quiénes somos" },
      { href: "/contacto", label: "Contacto" },
      ...(shopEnabled ? [{ href: "/tienda", label: "Tienda online" }] : []),
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-surface text-[12px] text-[#6e6e73]">
      <Container className="pb-6 pt-5">
        <p className="border-b border-black/10 pb-4 leading-relaxed">
          Venta de productos sanitarios exclusiva para profesionales. Precios sin IVA. Presupuestos de aparatología con
          instalación incluida: escríbenos por{" "}
          <a href={waQuote()} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">WhatsApp</a>{" "}
          o llámanos al <a href={site.phoneHref} className="text-brand-600 hover:underline">{site.phone}</a>.
        </p>
        <div className="grid gap-8 py-6 sm:grid-cols-2 md:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-semibold text-ink/90">{c.title}</p>
              <ul className="mt-2.5 space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-ink hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="font-semibold text-ink/90">Contacto</p>
            <ul className="mt-2.5 space-y-2">
              <li><a href={site.phoneHref} className="hover:underline">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></li>
              <li>{site.address}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-black/10 pt-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo-simbolo.png" alt="" width={22} height={15} className="h-4 w-auto opacity-70" />
            <p>Copyright © {new Date().getFullYear()} Cohen Medical. Todos los derechos reservados.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/aviso-legal" className="hover:underline">Aviso legal</Link>
            <span className="text-black/20">|</span>
            <Link href="/privacidad" className="hover:underline">Privacidad</Link>
            <span className="text-black/20">|</span>
            <Link href="/cookies" className="hover:underline">Cookies</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
