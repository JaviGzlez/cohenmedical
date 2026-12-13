import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[980px] px-5 md:px-6 ${className}`}>{children}</div>;
}

export function Wide({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-3 md:px-3 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-[17px] font-semibold md:text-[19px] ${light ? "text-[#8fb3dc]" : "text-brand-600"}`}>{children}</p>
  );
}

/** Titular a dos tonos estilo Apple: "Aparatología. Todo lo que necesita tu gabinete." */
export function Title({
  strong,
  soft,
  as: Tag = "h2",
  size = "md",
  className = "",
  light = false,
}: {
  strong: string;
  soft?: string;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
  className?: string;
  light?: boolean;
}) {
  const sizes = {
    xl: "text-[44px] leading-[1.05] md:text-[80px] md:leading-[1.05]",
    lg: "text-[36px] leading-[1.08] md:text-[56px] md:leading-[1.07]",
    md: "text-[28px] leading-[1.14] md:text-[40px] md:leading-[1.1]",
  };
  return (
    <Tag className={`font-semibold tracking-[-0.015em] ${light ? "text-[#f5f5f7]" : "text-ink"} ${sizes[size]} ${className}`}>
      {strong}
      {soft && <span className={light ? "text-[#86868b]" : "text-[#86868b]"}> {soft}</span>}
    </Tag>
  );
}

type BtnProps = {
  href: string;
  variant?: "primary" | "secondary" | "light" | "ghostLight" | "dark" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

export function Button({ href, variant = "primary", size = "md", className = "", children, ...rest }: BtnProps) {
  const v = {
    primary: "bg-brand-600 text-white hover:bg-brand-700",
    secondary: "bg-[#e8e8ed] text-ink hover:bg-[#dcdce1]",
    outline: "border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white",
    light: "bg-white text-ink hover:bg-white/90",
    ghostLight: "border border-white/60 text-white hover:bg-white hover:text-ink",
    dark: "bg-ink text-white hover:bg-black",
  }[variant];
  const s = { sm: "h-8 px-3.5 text-[13px]", md: "h-10 px-5 text-sm", lg: "h-12 px-6 text-[17px]" }[size];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full font-medium transition ${v} ${s} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

/** Enlace "Más información ›" */
export function TextLink({
  href,
  children,
  light = false,
  white = false,
  big = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
  white?: boolean;
  big?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${big ? "text-[17px] md:text-[19px]" : "text-[15px]"} ${white ? "text-white" : light ? "text-[#2997ff]" : "text-brand-600"} hover:underline`}
    >
      {children} ›
    </Link>
  );
}

/** Hueco para foto mientras llegan las imágenes reales */
export function Photo({
  label = "Foto",
  src,
  alt = "",
  dark = false,
  className = "",
}: {
  label?: string;
  src?: string;
  alt?: string;
  dark?: boolean;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`h-full w-full object-contain ${className}`} />;
  }
  return (
    <div
      data-reveal
      className={`flex items-center justify-center rounded-[28px] text-xs ${
        dark ? "bg-white/[0.06] text-white/40" : "bg-black/[0.035] text-[#86868b]"
      } ${className}`}
    >
      {label}
    </div>
  );
}

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-[28px] bg-white p-7 md:p-9 ${className}`}>{children}</div>;
}

export function Badge({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "dark" | "offer" }) {
  const t = {
    brand: "bg-brand-50 text-brand-600",
    dark: "bg-ink text-white",
    offer: "bg-[#bf4800] text-white",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${t}`}>{children}</span>;
}

/** Bloque a ancho completo, como las secciones de apple.com */
export function Tile({
  tone = "paper",
  className = "",
  children,
  id,
}: {
  tone?: "paper" | "gray" | "dark" | "brand" | "white";
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const t = {
    paper: "bg-paper text-ink",
    white: "bg-white text-ink",
    gray: "bg-surface text-ink",
    dark: "bg-night text-[#f5f5f7]",
    brand: "bg-brand-600 text-white",
  }[tone];
  return (
    <section id={id} className={`overflow-hidden ${t} ${className}`}>
      {children}
    </section>
  );
}

/** Cabecera centrada: titular grande, subtítulo y acciones */
export function TileHead({
  eyebrow,
  title,
  sub,
  actions,
  light = false,
  big = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  light?: boolean;
  big?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div data-reveal className={`mx-auto px-5 text-center ${big ? "max-w-[1000px]" : "max-w-[820px]"}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag
        className={`mt-1 font-semibold tracking-[-0.015em] ${
          big ? "text-[44px] leading-[1.05] md:text-[80px]" : "text-[36px] leading-[1.08] md:text-[56px]"
        }`}
      >
        {title}
      </Tag>
      {sub && (
        <p className={`mx-auto mt-3 max-w-[640px] text-[19px] leading-snug md:text-[24px] ${light ? "text-[#a1a1a6]" : "text-[#6e6e73]"}`}>
          {sub}
        </p>
      )}
      {actions && <div className="mt-6 flex flex-wrap items-center justify-center gap-4">{actions}</div>}
    </div>
  );
}

/** Barra secundaria fija de cada página (como en las fichas de producto de Apple) */
export function LocalNav({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="sticky top-12 z-40 border-b border-black/10 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-[52px] items-center justify-between">
        <p className="text-[19px] font-semibold tracking-tight md:text-[21px]">{title}</p>
        <div className="flex items-center gap-5">{children}</div>
      </Container>
    </div>
  );
}
