"use client";

import type { ReactNode } from "react";
import { site, waLink } from "@/lib/site";
import { IconWhatsApp } from "./whatsapp";

// ——— Piezas ———

const inputCls =
  "h-12 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-muted/60 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10";

export function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  autoComplete,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      <input name={name} type={type} placeholder={placeholder} required={required} autoComplete={autoComplete} className={inputCls} />
    </label>
  );
}

export function TextArea({ label, name, placeholder }: { label: string; name: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      <textarea name={name} placeholder={placeholder} rows={3} className={`${inputCls} h-auto min-h-[88px] py-3`} />
    </label>
  );
}

export function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      <select name={name} className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231D1D1F%22 stroke-width=%221.6%22><path d=%22m8 10 4-4 4 4M8 14l4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-9`}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

/** Botones tipo "chip" (radio o selección múltiple) */
export function Chips({
  label,
  name,
  options,
  multiple = false,
  defaultValue,
  cols = 2,
  onChange,
}: {
  label: string;
  name: string;
  options: string[];
  multiple?: boolean;
  defaultValue?: string;
  cols?: 2 | 3;
  onChange?: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[13px] font-medium text-ink">{label}</legend>
      <div className={`grid gap-2 ${cols === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"}`}>
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={o}
              defaultChecked={o === defaultValue}
              onChange={() => onChange?.(o)}
              className="peer sr-only"
            />
            <span className="flex h-11 items-center justify-center rounded-xl border border-line bg-white px-3 text-center text-[13px] text-ink transition peer-checked:border-brand-600 peer-checked:font-medium peer-checked:text-brand-600 peer-checked:ring-1 peer-checked:ring-brand-600 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/20">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}


function Checkbox({ name, children }: { name: string; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-[15px] text-ink">
      <input type="checkbox" name={name} className="mt-1 h-4 w-4 rounded border-line accent-brand-600" />
      <span>{children}</span>
    </label>
  );
}

/**
 * Todos los formularios de la web acaban en WhatsApp: se monta el mensaje con lo
 * que ha rellenado el cliente y se abre WhatsApp para que solo tenga que enviarlo.
 * No se guarda ningún dato en la web.
 */
function WhatsAppForm({
  intro,
  labels,
  fixed = {},
  button = "Continuar en WhatsApp",
  onSent,
  children,
}: {
  intro: string;
  labels: Record<string, string>;
  fixed?: Record<string, string | undefined>;
  button?: string;
  onSent?: () => void;
  children: ReactNode;
}) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const lines: string[] = [];
    if (fd.get("urgente") === "on") lines.push("⚠️ URGENTE: el equipo está parado");
    lines.push(intro);
    for (const [k, v] of Object.entries(fixed)) if (v) lines.push(`• ${k}: ${v}`);
    for (const key of Object.keys(labels)) {
      const vals = fd.getAll(key).map(String).map((x) => x.trim()).filter(Boolean);
      if (vals.length) lines.push(`• ${labels[key]}: ${vals.join(", ")}`);
    }
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    onSent?.();
  }
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {children}
      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-wa text-[17px] font-medium text-white transition hover:brightness-95"
      >
        <IconWhatsApp className="h-5 w-5" /> {button}
      </button>
      <p className="text-center text-xs text-muted">Se abrirá WhatsApp con tu mensaje ya escrito. Solo tienes que enviarlo.</p>
    </form>
  );
}

// ——— Formularios ———

export function RepairForm() {
  return (
    <WhatsAppForm
      intro="Hola, Cohen Medical. Necesito una reparación."
      labels={{ equipo: "Equipo", marca: "Marca", modelo: "Modelo / n.º de serie", clinica: "Clínica", averia: "Avería" }}
    >
      <Chips
        label="¿Qué necesitas?"
        name="equipo"
        options={["Turbina o contraángulo", "Sillón dental", "Radiología", "Otro equipo"]}
        defaultValue="Turbina o contraángulo"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Marca del equipo" name="marca" options={[...site.brands, "Otra marca"]} />
        <Field label="Modelo" name="modelo" placeholder="Ej. modelo o n.º de serie" />
      </div>
      <Field label="Clínica" name="clinica" autoComplete="organization" />
      <TextArea label="Describe la avería" name="averia" placeholder="Ej. la turbina hace ruido y pierde fuerza" />
      <Checkbox name="urgente">Es urgente: el equipo está parado</Checkbox>
    </WhatsAppForm>
  );
}

export function QuoteForm({ defaultInterest }: { defaultInterest?: string }) {
  return (
    <WhatsAppForm
      intro="Hola, Cohen Medical. Me gustaría pedir presupuesto."
      labels={{ interes: "Me interesa", nombre: "Nombre", clinica: "Clínica", provincia: "Provincia", comentarios: "Comentarios" }}
    >
      <Chips
        label="¿Qué te interesa? Puedes marcar varios."
        name="interes"
        multiple
        cols={3}
        defaultValue={defaultInterest}
        options={["Sillones", "Radiología", "Aspiración y compresores", "Esterilización", "Instrumental rotatorio", "Clínica completa"]}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" name="nombre" autoComplete="name" />
        <Field label="Clínica" name="clinica" autoComplete="organization" />
      </div>
      <Field label="Provincia" name="provincia" autoComplete="address-level1" />
      <TextArea label="Comentarios" name="comentarios" placeholder="Ej. abrimos un segundo gabinete en primavera" />
    </WhatsAppForm>
  );
}

/** Presupuesto desde la ficha de un equipo (tienda) */
export function EquipmentQuoteForm({ product, configuration }: { product: string; configuration?: string }) {
  return (
    <WhatsAppForm
      intro="Hola, Cohen Medical. Me gustaría pedir presupuesto."
      fixed={{ Equipo: product, "Configuración": configuration }}
      labels={{ modalidad: "Me interesa", nombre: "Nombre", clinica: "Clínica", provincia: "Provincia", comentarios: "Comentarios" }}
    >
      <Chips label="Me interesa" name="modalidad" cols={3} options={["Compra", "Financiación", "Demostración"]} defaultValue="Compra" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" name="nombre" autoComplete="name" />
        <Field label="Clínica" name="clinica" autoComplete="organization" />
      </div>
      <Field label="Provincia" name="provincia" autoComplete="address-level1" />
      <TextArea label="Comentarios" name="comentarios" placeholder="Ej. sustituir el panorámico actual, sala disponible…" />
    </WhatsAppForm>
  );
}

export function ContactForm() {
  return (
    <div className="rounded-[28px] bg-surface p-6 md:p-10">
      <WhatsAppForm
        intro="Hola, Cohen Medical."
        labels={{ motivo: "Motivo", nombre: "Nombre", clinica: "Clínica", mensaje: "Mensaje" }}
        button="Escribir por WhatsApp"
      >
        <Select
          label="Motivo"
          name="motivo"
          options={["Presupuesto de aparatología", "Contrato de mantenimiento", "Servicio técnico", "Consumibles", "Otra consulta"]}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nombre" name="nombre" autoComplete="name" />
          <Field label="Clínica" name="clinica" autoComplete="organization" />
        </div>
        <TextArea label="Mensaje" name="mensaje" />
      </WhatsAppForm>
    </div>
  );
}

/** Pedido de la tienda: se envía por WhatsApp con el resumen del carrito */
export function OrderForm({ summary, onDone }: { summary: string; onDone?: () => void }) {
  return (
    <WhatsAppForm
      intro="Hola, Cohen Medical. Quiero hacer este pedido:"
      fixed={{ Pedido: "\n" + summary }}
      labels={{ nombre: "Nombre", clinica: "Clínica", direccion: "Entrega", notas: "Notas" }}
      button="Enviar pedido por WhatsApp"
      onSent={onDone}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" name="nombre" autoComplete="name" />
        <Field label="Clínica" name="clinica" autoComplete="organization" />
      </div>
      <Field label="Dirección de entrega" name="direccion" autoComplete="street-address" />
      <TextArea label="Notas" name="notas" />
    </WhatsAppForm>
  );
}
