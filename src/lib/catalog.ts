/**
 * Catálogo de la tienda (preparado para cuando se active).
 *
 * Ahora los datos viven en este archivo para poder maquetar y probar.
 * Cuando haya catálogo real, las funciones de abajo (getCategory, getProducts…)
 * pasan a leer de Supabase (tablas en supabase/schema.sql) sin tocar las páginas.
 *
 * Estructura de categorías inspirada en las capturas aprobadas y en cómo
 * organiza la competencia (cirugía, instrumental, fungible, suturas…).
 */

export type Offer =
  | { type: "pack"; buy: number; free: number; note?: string } // 4+1, 3+1, 5+5…
  | { type: "percent"; value: number; note?: string } // 20 % dto.
  | { type: "gift"; label: string } // Comprando X, regalo de Y
  | { type: "price"; label?: string }; // precio especial (usa compareAt)

export type Format = {
  id: string;
  name: string;
  detail: string;
  price: number | null; // null = pendiente / visible solo con sesión
  compareAt?: number | null;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  ref: string;
  category: string; // slug de subcategoría
  kind: "consumible" | "equipo";
  summary: string; // línea corta bajo el nombre en tarjetas
  description: string;
  isNew?: boolean;
  bestseller?: number; // orden para "Más vendidos"
  inStock?: boolean;
  colors?: string[]; // tonos VITA
  formats?: Format[];
  offer?: Offer;
  // Ficha técnica (consumibles)
  indications?: string;
  documents?: { label: string; href: string }[];
  // Equipos (precio bajo presupuesto)
  configurations?: { id: string; name: string; detail: string }[];
  specs?: { label: string; value: string }[];
  warranty?: string;
};

export type Subcategory = { slug: string; name: string };
export type Category = {
  slug: string;
  name: string;
  title: string; // titular de la página
  subtitle?: string;
  mode: "compra" | "presupuesto";
  subcategories: Subcategory[];
};

export const VITA = ["A1", "A2", "A3", "A3.5", "B1", "B2", "C2"];

export const categories: Category[] = [
  {
    slug: "consumibles",
    name: "Consumibles",
    title: "Consumibles.",
    mode: "compra",
    subcategories: [
      { slug: "restauracion", name: "Restauración" },
      { slug: "adhesivos", name: "Adhesivos" },
      { slug: "impresion", name: "Impresión" },
      { slug: "anestesia", name: "Anestesia" },
      { slug: "desechables", name: "Desechables" },
      { slug: "cementos", name: "Cementos" },
      { slug: "esterilizacion-fungible", name: "Esterilización" },
    ],
  },
  {
    slug: "equipamiento",
    name: "Equipamiento",
    title: "Equipamiento.",
    subtitle: "Instalado y mantenido por nosotros.",
    mode: "presupuesto",
    subcategories: [
      { slug: "radiologia", name: "Radiología" },
      { slug: "sillones", name: "Sillones" },
      { slug: "aspiracion", name: "Aspiración y compresores" },
      { slug: "esterilizacion", name: "Esterilización" },
      { slug: "rotatorio", name: "Instrumental rotatorio" },
    ],
  },
  {
    slug: "implantologia",
    name: "Implantología",
    title: "Implantología y cirugía.",
    mode: "compra",
    subcategories: [
      { slug: "regeneracion", name: "Regeneración ósea" },
      { slug: "suturas", name: "Suturas" },
      { slug: "fijacion", name: "Fijación de membranas" },
      { slug: "instrumental-quirurgico", name: "Instrumental quirúrgico" },
      { slug: "fungible-quirurgico", name: "Fungible quirúrgico" },
    ],
  },
  {
    slug: "ortodoncia",
    name: "Ortodoncia",
    title: "Ortodoncia.",
    mode: "compra",
    subcategories: [
      { slug: "brackets", name: "Brackets" },
      { slug: "arcos", name: "Arcos" },
      { slug: "auxiliares", name: "Auxiliares" },
    ],
  },
  {
    slug: "higiene",
    name: "Higiene",
    title: "Higiene y desinfección.",
    mode: "compra",
    subcategories: [
      { slug: "desinfeccion", name: "Desinfección" },
      { slug: "profilaxis", name: "Profilaxis" },
      { slug: "proteccion", name: "Protección" },
    ],
  },
];

/** Subcategoría radiología con sus filtros propios (como en la captura) */
export const radiologyFilters: Subcategory[] = [
  { slug: "cbct", name: "CBCT" },
  { slug: "panoramicos", name: "Panorámicos" },
  { slug: "sensores", name: "Sensores" },
  { slug: "placas", name: "Placas de fósforo" },
  { slug: "rayos-x", name: "Rayos X intraoral" },
  { slug: "software", name: "Software" },
];

const pdfs = [
  { label: "Instrucciones de uso (PDF)", href: "#" },
  { label: "Ficha de seguridad (PDF)", href: "#" },
];

export const products: Product[] = [
  // ——— Consumibles ———
  {
    slug: "composite-universal-nanohibrido",
    name: "Composite universal nanohíbrido",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "restauracion",
    kind: "consumible",
    summary: "Jeringa 4 g · Varios colores VITA",
    description: "Estética y resistencia para restauraciones anteriores y posteriores.",
    isNew: true,
    bestseller: 1,
    inStock: true,
    colors: VITA,
    formats: [
      { id: "jeringa", name: "Jeringa", detail: "4 g · un color", price: null },
      { id: "capsulas", name: "Cápsulas monodosis", detail: "Caja de 20 · un color", price: null },
      { id: "kit", name: "Kit de inicio", detail: "Varios colores + adhesivo", price: null },
    ],
    indications: "Restauraciones directas clase I a V",
    documents: pdfs,
  },
  {
    slug: "adhesivo-universal-monocomponente",
    name: "Adhesivo universal monocomponente",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "adhesivos",
    kind: "consumible",
    summary: "Frasco 5 ml",
    description: "Grabado total, selectivo o autograbado con un único frasco.",
    bestseller: 2,
    inStock: true,
    formats: [{ id: "frasco", name: "Frasco", detail: "5 ml", price: null }],
    indications: "Adhesión a esmalte y dentina",
    documents: pdfs,
  },
  {
    slug: "silicona-adicion-putty",
    name: "Silicona de adición putty",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "impresion",
    kind: "consumible",
    summary: "Base + catalizador",
    description: "Masilla de alta precisión para impresiones en dos pasos.",
    bestseller: 3,
    inStock: true,
    formats: [{ id: "bote", name: "Envase", detail: "Base + catalizador", price: null }],
    documents: pdfs,
  },
  {
    slug: "articaina-4-epinefrina",
    name: "Articaína 4% con epinefrina",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "anestesia",
    kind: "consumible",
    summary: "Caja de carpules",
    description: "Anestésico local de uso odontológico.",
    bestseller: 4,
    inStock: true,
    formats: [{ id: "caja", name: "Caja", detail: "Carpules", price: null }],
    documents: pdfs,
  },
  {
    slug: "guantes-nitrilo-sin-polvo",
    name: "Guantes de nitrilo sin polvo",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "desechables",
    kind: "consumible",
    summary: "Caja · Tallas XS–XL",
    description: "Guantes de exploración no estériles, AQL 1.5, sin polvo.",
    bestseller: 5,
    inStock: true,
    formats: [
      { id: "xs", name: "Talla XS", detail: "Caja de 100", price: null },
      { id: "s", name: "Talla S", detail: "Caja de 100", price: null },
      { id: "m", name: "Talla M", detail: "Caja de 100", price: null },
      { id: "l", name: "Talla L", detail: "Caja de 100", price: null },
      { id: "xl", name: "Talla XL", detail: "Caja de 100", price: null },
    ],
    offer: { type: "pack", buy: 10, free: 1 },
  },
  {
    slug: "cemento-resina-autoadhesivo",
    name: "Cemento de resina autoadhesivo",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "cementos",
    kind: "consumible",
    summary: "Jeringa automezcla",
    description: "Cementado definitivo de coronas, puentes e incrustaciones.",
    bestseller: 6,
    inStock: true,
    formats: [{ id: "jeringa", name: "Jeringa automezcla", detail: "Con puntas", price: null }],
    documents: pdfs,
  },
  {
    slug: "composite-fluido",
    name: "Composite fluido",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "restauracion",
    kind: "consumible",
    summary: "Jeringa 2 g",
    description: "Baja viscosidad para bases, sellados y pequeñas restauraciones.",
    bestseller: 7,
    inStock: true,
    colors: ["A1", "A2", "A3"],
    formats: [{ id: "jeringa", name: "Jeringa", detail: "2 g · un color", price: null }],
    documents: pdfs,
  },
  {
    slug: "puntas-aspiracion",
    name: "Puntas de aspiración",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "desechables",
    kind: "consumible",
    summary: "Bolsa de 100 uds.",
    description: "Puntas de aspiración desechables de PVC.",
    bestseller: 8,
    inStock: true,
    formats: [{ id: "bolsa", name: "Bolsa", detail: "100 uds.", price: null }],
    offer: { type: "percent", value: 20 },
  },
  {
    slug: "alginato-fraguado-rapido",
    name: "Alginato de fraguado rápido",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "impresion",
    kind: "consumible",
    summary: "Bolsa 450 g",
    description: "Alginato con indicador cromático de fases.",
    bestseller: 9,
    inStock: true,
    formats: [{ id: "bolsa", name: "Bolsa", detail: "450 g", price: null }],
  },
  {
    slug: "rollos-esterilizacion",
    name: "Rollos de esterilización",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "esterilizacion-fungible",
    kind: "consumible",
    summary: "Rollo plano 200 m · Varios anchos",
    description: "Rollos planos para termoselladora con indicador de proceso.",
    inStock: true,
    formats: [
      { id: "50", name: "50 mm", detail: "Rollo de 200 m", price: null },
      { id: "75", name: "75 mm", detail: "Rollo de 200 m", price: null },
      { id: "100", name: "100 mm", detail: "Rollo de 200 m", price: null },
      { id: "150", name: "150 mm", detail: "Rollo de 200 m", price: null },
    ],
  },
  // ——— Implantología / cirugía ———
  {
    slug: "xenoinjerto-bovino",
    name: "Xenoinjerto bovino",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "regeneracion",
    kind: "consumible",
    summary: "Vial · Partícula 0,5–1,2 mm o 1,2–1,7 mm",
    description: "Hueso esponjoso de origen bovino para regeneración ósea guiada.",
    inStock: true,
    formats: [
      { id: "025", name: "0,25 g", detail: "Vial", price: null },
      { id: "05", name: "0,5 g", detail: "Vial", price: null },
      { id: "1", name: "1 g", detail: "Vial", price: null },
      { id: "2", name: "2 g", detail: "Vial", price: null },
    ],
    offer: { type: "pack", buy: 4, free: 1 },
  },
  {
    slug: "membrana-colageno-reabsorbible",
    name: "Membrana de colágeno reabsorbible",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "regeneracion",
    kind: "consumible",
    summary: "15 × 20 mm · 1,5 × 3 cm · 4 × 5 cm",
    description: "Colágeno tipo I de pericardio bovino.",
    inStock: true,
    formats: [
      { id: "15x20", name: "15 × 20 mm", detail: "Unidad", price: null },
      { id: "15x30", name: "1,5 × 3 cm", detail: "Caja de 2", price: null },
      { id: "40x50", name: "4 × 5 cm", detail: "Caja de 2", price: null },
    ],
    offer: { type: "gift", label: "Regalo de chinchetas por volumen" },
  },
  {
    slug: "sutura-ptfe",
    name: "Sutura PTFE no absorbible",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "suturas",
    kind: "consumible",
    summary: "Caja de 12 · 3/0 a 5/0",
    description: "Monofilamento blando y biológicamente inerte para cirugía periodontal e implantes.",
    inStock: true,
    formats: [
      { id: "30", name: "3/0", detail: "Caja de 12", price: null },
      { id: "40", name: "4/0", detail: "Caja de 12", price: null },
      { id: "50", name: "5/0", detail: "Caja de 12", price: null },
    ],
    offer: { type: "percent", value: 20, note: "En toda la gama de suturas" },
  },
  {
    slug: "sutura-absorbible-poliglactina",
    name: "Sutura absorbible de poliglactina",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "suturas",
    kind: "consumible",
    summary: "Caja de 36 · Incolora o violeta",
    description: "Multifilamento trenzado recubierto. Absorción 56–70 días.",
    inStock: true,
    formats: [
      { id: "40", name: "4/0", detail: "Caja de 36", price: null },
      { id: "50", name: "5/0", detail: "Caja de 36", price: null },
    ],
    offer: { type: "percent", value: 20 },
  },
  {
    slug: "chinchetas-fijacion-membranas",
    name: "Chinchetas de fijación de membranas",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "fijacion",
    kind: "consumible",
    summary: "Caja de 10 chinchetas",
    description: "Titanio grado 5 con mini rosca para retirada fácil.",
    inStock: true,
    formats: [{ id: "caja10", name: "Caja", detail: "10 chinchetas", price: null }],
    offer: { type: "pack", buy: 5, free: 1 },
  },
  {
    slug: "set-microcirugia",
    name: "Set de microcirugía",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "instrumental-quirurgico",
    kind: "consumible",
    summary: "9 instrumentos + estuche",
    description: "Porta agujas, tijera, pinza, tunelizadores, periostotomo y mangos de bisturí en estuche.",
    inStock: true,
    formats: [{ id: "set", name: "Set completo", detail: "Con estuche", price: null }],
    offer: { type: "percent", value: 35 },
  },
  {
    slug: "kit-equipo-implantes",
    name: "Kit estéril para implantes",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "fungible-quirurgico",
    kind: "consumible",
    summary: "Caja de 12 kits · Cirujano + 2 ayudantes",
    description: "Batas, gorros, mascarillas, paños y guantes en sobres estériles individuales.",
    inStock: true,
    formats: [{ id: "caja", name: "Caja", detail: "12 kits", price: null }],
  },
  // ——— Equipamiento (presupuesto) ———
  {
    slug: "cbct-3d",
    name: "CBCT 3D [MODELO]",
    brand: "Ray Medical",
    ref: "[REFERENCIA]",
    category: "radiologia:cbct",
    kind: "equipo",
    summary: "Campo de visión [FOV] · Opción cefalométrica",
    description:
      "Tomografía, panorámica y cefalometría opcional para diagnosticar y planificar en tu propia clínica.",
    configurations: [
      { id: "3d-pano", name: "3D + panorámica", detail: "CBCT con ortopantomografía" },
      { id: "3d-pano-ceph", name: "3D + panorámica + cefalometría", detail: "Con brazo cefalométrico para ortodoncia" },
      { id: "pano", name: "Solo panorámica, ampliable a 3D", detail: "Empieza en 2D y actualiza después" },
    ],
    specs: [
      { label: "Campo de visión", value: "[FOV]" },
      { label: "Tamaño de vóxel", value: "[VÓXEL]" },
      { label: "Tiempo de escaneo", value: "[TIEMPO]" },
      { label: "Espacio necesario", value: "[MEDIDAS]" },
    ],
    documents: [
      { label: "Catálogo del equipo (PDF)", href: "#" },
      { label: "Requisitos de instalación (PDF)", href: "#" },
    ],
    warranty: "[GARANTÍA]",
  },
  {
    slug: "panoramico-digital",
    name: "Panorámico digital [MODELO]",
    brand: "Ray Medical",
    ref: "[REFERENCIA]",
    category: "radiologia:panoramicos",
    kind: "equipo",
    summary: "Ortopantomografía 2D de alta resolución",
    description: "Ortopantomografía digital, ampliable a 3D según modelo.",
    specs: [
      { label: "Detector", value: "[DETECTOR]" },
      { label: "Tiempo de escaneo", value: "[TIEMPO]" },
      { label: "Espacio necesario", value: "[MEDIDAS]" },
    ],
    warranty: "[GARANTÍA]",
  },
  {
    slug: "sensor-intraoral",
    name: "Sensor intraoral [MODELO]",
    brand: "Dexis",
    ref: "[REFERENCIA]",
    category: "radiologia:sensores",
    kind: "equipo",
    summary: "Tallas 1 y 2 · Conexión USB",
    description: "Imagen al instante en el gabinete, en varias tallas.",
    configurations: [
      { id: "t1", name: "Talla 1", detail: "Anteriores y pacientes pequeños" },
      { id: "t2", name: "Talla 2", detail: "Uso general" },
    ],
    warranty: "[GARANTÍA]",
  },
  {
    slug: "escaner-placas",
    name: "Escáner de placas [MODELO]",
    brand: "Dürr Dental",
    ref: "[REFERENCIA]",
    category: "radiologia:placas",
    kind: "equipo",
    summary: "Formatos intraorales · Flujo sin cables",
    description: "Placas de fósforo, sin cables, en formatos intraorales.",
    warranty: "[GARANTÍA]",
  },
  {
    slug: "rayos-x-intraoral-pared",
    name: "Rayos X intraoral de pared",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "radiologia:rayos-x",
    kind: "equipo",
    summary: "Brazo articulado · Temporizador digital",
    description: "Generador intraoral de pared con brazo articulado.",
    warranty: "[GARANTÍA]",
  },
  {
    slug: "software-imagen",
    name: "Software de imagen 2D/3D",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "radiologia:software",
    kind: "equipo",
    summary: "Visualización, planificación e informes",
    description: "Visualización, planificación de implantes e informes.",
  },
  {
    slug: "sillon-dental",
    name: "Sillón dental [MODELO]",
    brand: "Stern Weber",
    ref: "[REFERENCIA]",
    category: "sillones",
    kind: "equipo",
    summary: "Configuración a medida · Lámpara LED · Monitor",
    description: "Unidad de tratamiento configurada a tu forma de trabajar, con montaje y mantenimiento.",
    configurations: [
      { id: "continental", name: "Continental", detail: "Instrumentos con látigos" },
      { id: "international", name: "International", detail: "Mangueras colgantes" },
    ],
    warranty: "[GARANTÍA]",
  },
  {
    slug: "aspiracion-quirurgica",
    name: "Aspiración [MODELO]",
    brand: "Cattani",
    ref: "[REFERENCIA]",
    category: "aspiracion",
    kind: "equipo",
    summary: "Dimensionada según n.º de gabinetes",
    description: "Aspiración centralizada con instalación de sala de máquinas.",
    warranty: "[GARANTÍA]",
  },
  {
    slug: "compresor-sin-aceite",
    name: "Compresor sin aceite [MODELO]",
    brand: "Dürr Dental",
    ref: "[REFERENCIA]",
    category: "aspiracion",
    kind: "equipo",
    summary: "Aire seco y limpio · 1 a 6 gabinetes",
    description: "Compresor sin aceite con secador de membrana.",
    warranty: "[GARANTÍA]",
  },
  {
    slug: "autoclave-clase-b",
    name: "Autoclave clase B [MODELO]",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "esterilizacion",
    kind: "equipo",
    summary: "Cámara [LITROS] · Trazabilidad",
    description: "Autoclave clase B con registro de ciclos.",
    warranty: "[GARANTÍA]",
  },
  {
    slug: "turbina",
    name: "Turbina [MODELO]",
    brand: "[MARCA]",
    ref: "[REFERENCIA]",
    category: "rotatorio",
    kind: "equipo",
    summary: "Luz LED · Spray de 4 salidas",
    description: "Turbina con luz y conexión rápida. Reparación en nuestro taller.",
    warranty: "[GARANTÍA]",
  },
];

// ——— Acceso a datos (cambiar a Supabase cuando haya catálogo real) ———

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryOfSub(subSlug: string) {
  const base = subSlug.split(":")[0];
  return categories.find((c) => c.subcategories.some((s) => s.slug === base));
}

export function subName(subSlug: string) {
  const [base, extra] = subSlug.split(":");
  if (extra) return radiologyFilters.find((f) => f.slug === extra)?.name ?? extra;
  for (const c of categories) {
    const s = c.subcategories.find((x) => x.slug === base);
    if (s) return s.name;
  }
  return base;
}

export function getProductsByCategory(catSlug: string) {
  const cat = getCategory(catSlug);
  if (!cat) return [];
  const subs = new Set(cat.subcategories.map((s) => s.slug));
  return products.filter((p) => subs.has(p.category.split(":")[0]));
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getOffers() {
  return products.filter((p) => p.offer);
}

export function offerLabel(o: Offer) {
  switch (o.type) {
    case "pack":
      return `${o.buy}+${o.free}`;
    case "percent":
      return `-${o.value} %`;
    case "gift":
      return "Regalo";
    case "price":
      return o.label ?? "Oferta";
  }
}

export function offerText(o: Offer) {
  switch (o.type) {
    case "pack":
      return `Comprando ${o.buy}, ${o.free === 1 ? "otra igual" : `otras ${o.free}`} de regalo.`;
    case "percent":
      return o.note ?? `${o.value} % de descuento.`;
    case "gift":
      return o.label;
    case "price":
      return "Precio especial por tiempo limitado.";
  }
}

export function formatPrice(n: number | null | undefined) {
  if (n == null) return "[PRECIO]";
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

/** Vigencia de la campaña de ofertas actual (se edita aquí o en Supabase) */
export const offersCampaign = {
  title: "Ofertas del trimestre",
  validity: "Del 1 de enero al 31 de marzo",
  conditions:
    "Precios sin IVA. Ofertas no acumulables, válidas hasta fin de existencias. Portes pagados en pedidos superiores a [IMPORTE MÍNIMO] en Península y Baleares.",
};
