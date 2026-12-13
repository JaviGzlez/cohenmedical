import { waLink, waQuote } from "@/lib/site";

export function IconWhatsApp({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** Botón píldora "Pedir presupuesto" que abre WhatsApp con el mensaje escrito */
export function WhatsAppButton({
  what,
  text,
  label = "Pedir presupuesto",
  variant = "primary",
  size = "md",
  className = "",
}: {
  what?: string;
  text?: string;
  label?: string;
  variant?: "primary" | "green" | "light" | "outline" | "outlineLight";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const v = {
    primary: "bg-brand-600 text-white hover:bg-brand-700",
    green: "bg-wa text-white hover:brightness-95",
    light: "bg-white text-ink hover:bg-white/90",
    outline: "border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white",
    outlineLight: "border border-white/60 text-white hover:bg-white hover:text-ink",
  }[variant];
  const s = { sm: "h-8 px-3.5 text-[13px] gap-1.5", md: "h-10 px-5 text-sm gap-2", lg: "h-12 px-6 text-[17px] gap-2" }[size];
  return (
    <a
      href={text ? waLink(text) : waQuote(what)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full font-medium transition ${v} ${s} ${className}`}
    >
      <IconWhatsApp className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
      {label}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waQuote()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition hover:scale-105"
    >
      <IconWhatsApp className="h-7 w-7" />
    </a>
  );
}
