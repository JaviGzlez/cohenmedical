import type { Metadata } from "next";
import { Container, Title } from "@/components/ui";
import { ContactForm } from "@/components/forms";
import { site, waQuote } from "@/lib/site";
import { WhatsAppButton } from "@/components/whatsapp";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Presupuestos de aparatología, contratos de mantenimiento o cualquier consulta. Habla con Cohen Medical.",
};

export default function Contacto() {
  const rows = [
    { l: "WhatsApp", v: "Escríbenos", href: waQuote() },
    { l: "Teléfono", v: site.phone, href: site.phoneHref },
    { l: "Email", v: site.email, href: `mailto:${site.email}` },
    { l: "Dirección", v: site.address },
    { l: "Horario", v: site.hours },
  ];
  return (
    <section className="pb-24 pt-16 md:pt-24">
      <Container className="grid gap-10 md:grid-cols-[1fr_1.35fr]">
        <div>
          <Title as="h1" size="lg" strong="Hablemos de tu clínica." />
          <p className="mt-4 text-[17px] text-muted">
            Presupuestos de aparatología, contratos de mantenimiento o cualquier consulta.
          </p>
          <WhatsAppButton size="lg" label="Pedir presupuesto por WhatsApp" className="mt-6" />
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <div key={r.l} className="flex justify-between gap-6 py-4 text-sm">
                <dt className="text-muted">{r.l}</dt>
                <dd className="text-right font-medium">{r.href ? <a href={r.href} className="hover:text-brand-600">{r.v}</a> : r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 aspect-[4/3] overflow-hidden rounded-[28px] bg-surface">
            {site.mapEmbedUrl ? (
              <iframe src={site.mapEmbedUrl} title="Mapa" className="h-full w-full border-0" loading="lazy" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted">Mapa</div>
            )}
          </div>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
