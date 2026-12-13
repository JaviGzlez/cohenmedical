import { site, waQuote } from "@/lib/site";
import { IconPhone } from "./icons";
import { IconWhatsApp } from "./whatsapp";

/** Barra inferior en móvil: las dos acciones que importan, siempre a un toque */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={site.phoneHref} className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#e8e8ed] text-[15px] font-medium text-ink">
          <IconPhone className="h-4 w-4" /> Llamar
        </a>
        <a href={waQuote()} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-2 rounded-full bg-wa text-[15px] font-medium text-white">
          <IconWhatsApp className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
