-- Cohen Medical · esquema Supabase
-- Ejecutar en el SQL Editor del proyecto.
-- Parte 1 se usa ya (web corporativa). Parte 2 queda lista para la tienda.

-- ============ PARTE 1 · WEB CORPORATIVA ============

-- Ahora los formularios van por WhatsApp y no se guardan en la web.
-- Esta tabla queda por si más adelante se quiere registrar también cada solicitud.
create table if not exists solicitudes (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  tipo        text not null check (tipo in ('reparacion','presupuesto','contacto','pedido')),
  estado      text not null default 'nueva' check (estado in ('nueva','en_curso','cerrada')),
  urgente     boolean not null default false,
  nombre      text,
  clinica     text,
  telefono    text,
  email       text,
  datos       jsonb not null default '{}'::jsonb
);
create index if not exists solicitudes_tipo_idx on solicitudes (tipo, created_at desc);

-- Solo el servidor (service role) escribe y lee. Sin acceso público.
alter table solicitudes  enable row level security;


-- ============ PARTE 2 · TIENDA (preparada) ============

create table if not exists categorias (
  slug        text primary key,
  nombre      text not null,
  padre       text references categorias(slug),
  modo        text not null default 'compra' check (modo in ('compra','presupuesto')),
  orden       int not null default 0
);

create table if not exists marcas (
  slug        text primary key,
  nombre      text not null,
  logo_url    text
);

create table if not exists productos (
  slug          text primary key,
  nombre        text not null,
  marca         text references marcas(slug),
  referencia    text,
  categoria     text not null references categorias(slug),
  tipo          text not null check (tipo in ('consumible','equipo')),
  resumen       text,
  descripcion   text,
  colores       text[],             -- tonos VITA
  indicaciones  text,
  specs         jsonb,              -- [{label, value}] para equipos
  configuraciones jsonb,            -- [{id, name, detail}] para equipos
  documentos    jsonb,              -- [{label, href}]
  imagenes      text[],
  nuevo         boolean not null default false,
  en_stock      boolean not null default true,
  activo        boolean not null default true,
  orden_ventas  int,
  created_at    timestamptz not null default now()
);

-- Formatos / variantes con precio (jeringa, cápsulas, tallas…)
create table if not exists formatos (
  id          uuid primary key default gen_random_uuid(),
  producto    text not null references productos(slug) on delete cascade,
  nombre      text not null,
  detalle     text,
  precio      numeric(10,2),        -- sin IVA
  precio_antes numeric(10,2),
  orden       int not null default 0
);

-- Ofertas trimestrales (modelo inspirado en la competencia: 4+1, % dto., regalos)
create table if not exists campanas (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  desde       date not null,
  hasta       date not null,
  condiciones text
);

create table if not exists ofertas (
  id          uuid primary key default gen_random_uuid(),
  campana     uuid references campanas(id) on delete cascade,
  producto    text not null references productos(slug) on delete cascade,
  tipo        text not null check (tipo in ('pack','percent','gift','price')),
  compra      int,                  -- pack: compra N
  regalo      int,                  -- pack: regalo M
  porcentaje  numeric(5,2),         -- percent
  texto       text                  -- gift / nota
);

-- Clínicas (cuentas profesionales con tarifa propia)
create table if not exists clinicas (
  id          uuid primary key references auth.users(id) on delete cascade,
  nombre      text not null,
  cif         text,
  telefono    text,
  direccion   text,
  provincia   text,
  tarifa      text default 'general',
  verificada  boolean not null default false,   -- venta exclusiva a profesionales
  created_at  timestamptz not null default now()
);

-- Productos habituales ("Añádelo a tus productos habituales para repetir pedido")
create table if not exists habituales (
  clinica     uuid references clinicas(id) on delete cascade,
  producto    text references productos(slug) on delete cascade,
  primary key (clinica, producto)
);

-- Catálogo legible por todos; precios se exponen desde el servidor
alter table categorias enable row level security;
alter table marcas     enable row level security;
alter table productos  enable row level security;
alter table formatos   enable row level security;
alter table campanas   enable row level security;
alter table ofertas    enable row level security;
alter table clinicas   enable row level security;
alter table habituales enable row level security;

create policy "catalogo publico" on categorias for select using (true);
create policy "marcas publicas"  on marcas     for select using (true);
create policy "productos activos" on productos for select using (activo);
create policy "campanas publicas" on campanas  for select using (true);
create policy "ofertas publicas"  on ofertas   for select using (true);
create policy "mi clinica" on clinicas for all using (auth.uid() = id);
create policy "mis habituales" on habituales for all using (auth.uid() = clinica);
