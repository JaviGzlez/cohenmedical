/**
 * Datos de la empresa. Todo lo que está entre [CORCHETES] está pendiente
 * de que lo facilite Cohen Medical. Se cambia aquí y se actualiza en toda la web.
 */
export const site = {
  name: "Cohen Medical",
  tagline: "Depósito dental y servicio técnico",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cohenmedical.es",
  phone: "[TELÉFONO]",
  phoneHref: "tel:+34000000000", // ← cambiar por el real
  urgentPhone: "[TELÉFONO URGENCIAS]",
  /** WhatsApp para presupuestos: solo dígitos con prefijo, p. ej. 34600111222 */
  whatsapp: "34000000000", // ← cambiar por el real
  email: "[EMAIL]",
  address: "[DIRECCIÓN]",
  hours: "[HORARIO]",
  serviceArea: "[ZONA DE SERVICIO: provincias o comunidades donde vais a clínica]",
  city: "[CIUDAD]",
  mapEmbedUrl: "", // URL de "Insertar mapa" de Google Maps
  stats: {
    years: "[AÑOS]",
    technicians: "[N.º]",
    clinics: "[N.º]", // clínicas que confían en vosotros
  },
  repair: {
    turnaround: "[PLAZO]",
    warranty: "[GARANTÍA]",
  },
  brands: ["Stern Weber", "Ray Medical", "Dexis", "Dürr Dental", "Cattani"],
};

export const shopEnabled = process.env.NEXT_PUBLIC_SHOP_ENABLED === "true";

/** Menú de la web corporativa (tienda desactivada) */
export const corporateNav = [
  { href: "/aparatologia", label: "Aparatología" },
  { href: "/montaje-de-clinicas", label: "Montaje de clínicas" },
  { href: "/servicio-tecnico", label: "Servicio técnico" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/contacto", label: "Contacto" },
];

/** Menú con la tienda activada (como en las capturas aprobadas) */
export const shopNav = [
  { href: "/tienda", label: "Tienda" },
  { href: "/tienda/consumibles", label: "Consumibles" },
  { href: "/tienda/equipamiento", label: "Equipamiento" },
  { href: "/tienda/implantologia", label: "Implantología" },
  { href: "/tienda/ortodoncia", label: "Ortodoncia" },
  { href: "/tienda/higiene", label: "Higiene" },
  { href: "/servicio-tecnico", label: "Servicio técnico" },
  { href: "/tienda/ofertas", label: "Ofertas" },
];

/** Enlace a WhatsApp con el mensaje ya escrito */
export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function waQuote(what?: string) {
  return waLink(
    what
      ? `Hola, Cohen Medical. Me gustaría pedir presupuesto de: ${what}.`
      : "Hola, Cohen Medical. Me gustaría pedir un presupuesto."
  );
}
