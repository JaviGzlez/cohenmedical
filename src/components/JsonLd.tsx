import { site } from "@/lib/site";

/** Datos estructurados para Google (ficha de negocio local) */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: site.name,
    description: "Depósito dental y servicio técnico: aparatología, instalación, mantenimiento y reparación.",
    url: site.url,
    logo: `${site.url}/logo.png`,
    telephone: site.phone,
    email: site.email,
    address: site.address,
    areaServed: site.serviceArea,
    brand: site.brands.map((b) => ({ "@type": "Brand", name: b })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
