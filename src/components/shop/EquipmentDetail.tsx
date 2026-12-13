"use client";

import { useState, type ReactNode } from "react";
import type { Product } from "@/lib/catalog";
import { EquipmentQuoteForm } from "../forms";
import { IconCheck } from "../icons";
import { Button, Eyebrow, Title } from "../ui";

/**
 * Ficha de equipo: la configuración elegida arriba se refleja en el bloque
 * "Pide tu presupuesto" y viaja con la solicitud.
 */
export default function EquipmentDetail({
  p,
  gallery,
  specs,
  eyebrow,
}: {
  p: Product;
  gallery: ReactNode;
  specs: ReactNode;
  eyebrow: string;
}) {
  const [cfg, setCfg] = useState(p.configurations?.[0]?.id);
  const chosen = p.configurations?.find((c) => c.id === cfg)?.name;

  return (
    <>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
        {gallery}
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-2 text-[34px] font-bold leading-[1.08] tracking-tightest md:text-[44px]">{p.name}</h1>
          <p className="mt-3 text-[15px] text-muted md:text-[17px]">{p.description}</p>

          {p.configurations && (
            <div className="mt-8">
              <p className="text-[17px] font-semibold">
                Configuración. <span className="font-normal text-muted">Elige la tuya.</span>
              </p>
              <div className="mt-3 space-y-2.5">
                {p.configurations.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCfg(c.id)}
                    aria-pressed={cfg === c.id}
                    className={`w-full rounded-2xl border px-5 py-4 text-left transition ${
                      cfg === c.id ? "border-brand-600 ring-1 ring-brand-600" : "border-line hover:border-ink/40"
                    }`}
                  >
                    <span className="block text-[15px] font-medium">{c.name}</span>
                    <span className="block text-xs text-muted">{c.detail}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <p className="text-[17px] font-semibold">Incluido con Cohen Medical.</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {[
                "Instalación y calibración por nuestros técnicos",
                "Formación al equipo de la clínica",
                "Servicio técnico y mantenimiento propios",
                `Garantía: ${p.warranty ?? "[GARANTÍA]"}`,
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <Button href="#presupuesto" size="lg">Solicitar presupuesto</Button>
            <Button href="#presupuesto" variant="secondary" size="lg">Pedir demostración</Button>
          </div>
        </div>
      </div>

      {specs}

      <div id="presupuesto" className="mt-16 grid gap-10 rounded-4xl bg-surface p-7 md:mt-20 md:grid-cols-[1fr_1.4fr] md:p-11">
        <div>
          <Title strong="Pide tu presupuesto." size="lg" />
          <p className="mt-4 text-[15px] text-muted">
            Un especialista te contactará para estudiar tu clínica y preparar una propuesta con instalación incluida.
          </p>
          {chosen && (
            <div className="mt-6 rounded-2xl bg-white px-5 py-4">
              <p className="text-xs text-muted">Configuración elegida</p>
              <p className="mt-0.5 text-[15px] font-semibold">{chosen}</p>
            </div>
          )}
        </div>
        <EquipmentQuoteForm product={p.name} configuration={chosen} />
      </div>
    </>
  );
}
