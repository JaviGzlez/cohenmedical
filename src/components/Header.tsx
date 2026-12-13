"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { corporateNav, shopNav, shopEnabled, waQuote } from "@/lib/site";
import { IconWhatsApp } from "./whatsapp";
import { IconBag, IconClose, IconMenu, IconSearch, IconUser } from "./icons";
import { useCart } from "./cart";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  useEffect(() => setOpen(false), [pathname]);

  const nav = shopEnabled ? shopNav : corporateNav;
  const isActive = (href: string) =>
    href === "/tienda" ? pathname === "/tienda" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 bg-[rgba(250,250,252,0.82)] backdrop-blur-xl backdrop-saturate-[1.8]">
      <div className="mx-auto flex h-12 max-w-[1024px] items-center gap-6 px-5">
        <Link href="/" className="shrink-0" aria-label="Cohen Medical, inicio">
          <Image src="/logo-horizontal.png" alt="Cohen Medical" width={448} height={156} priority className="h-[26px] w-auto" />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[12px] transition-colors ${
                isActive(item.href) ? "text-ink" : "text-ink/70 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          {shopEnabled ? (
            <>
              <Link href="/tienda/buscar" aria-label="Buscar" className="rounded-full p-2 hover:bg-surface"><IconSearch /></Link>
              <Link href="/tienda/cuenta" aria-label="Mi cuenta" className="hidden rounded-full p-2 hover:bg-surface sm:block"><IconUser /></Link>
              <Link href="/tienda/carrito" aria-label="Carrito" className="relative rounded-full p-2 hover:bg-surface">
                <IconBag />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold text-white">
                    {count}
                  </span>
                )}
              </Link>
            </>
          ) : (
            <a
              href={waQuote()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-7 items-center gap-1.5 rounded-full bg-brand-600 px-3 text-[12px] font-medium text-white hover:bg-brand-700 sm:inline-flex"
            >
              <IconWhatsApp className="h-3.5 w-3.5" /> Presupuesto
            </a>
          )}
          <button
            className="rounded-full p-2 hover:bg-surface lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="h-[calc(100dvh-48px)] overflow-y-auto bg-[rgba(250,250,252,0.98)] lg:hidden">
          <nav className="mx-auto flex max-w-[1024px] flex-col px-8 py-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-line/60 py-3.5 text-[24px] font-semibold tracking-tight ${isActive(item.href) ? "text-ink" : "text-ink/80"}`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={waQuote()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 font-medium text-white"
            >
              <IconWhatsApp className="h-4 w-4" /> Pedir presupuesto por WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
