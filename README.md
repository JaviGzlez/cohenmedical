# Cohen Medical · Web corporativa (+ tienda preparada)

Next.js 15 (App Router) + TypeScript + Tailwind + Supabase. Pensado para desplegar en Vercel.

## Arrancar

```bash
npm install
cp .env.example .env.local   # Supabase solo hará falta cuando se active la tienda
npm run dev                  # http://localhost:3000
```

## Qué hay

**Web corporativa (activa):** Inicio, Aparatología, Servicio técnico, Quiénes somos, Contacto, legales.
Todo por WhatsApp: presupuestos, reparaciones, contacto y (con tienda) pedidos. Cada formulario monta el mensaje
y abre WhatsApp para enviarlo (número en `site.whatsapp`). No se guardan datos en la web. Botón flotante de WhatsApp en toda la web.
La tienda no aparece en ningún sitio (ni menú, ni pie, ni portada) y `/tienda` da 404 mientras esté apagada.

**Tienda (preparada, apagada):** catálogo por categorías con filtros (marca, color VITA, stock, oferta),
ficha de consumible (color + formato + cantidad), ficha de equipo con configuración y presupuesto por WhatsApp,
página de ofertas trimestrales (packs 4+1, % dto., regalos), buscador, carrito y pedido por WhatsApp (sin pasarela de pago).

## Encender la tienda

En Vercel → Environment Variables: `NEXT_PUBLIC_SHOP_ENABLED=true` y redeploy.
Cambia el menú al de la tienda (Consumibles, Equipamiento, Implantología…) y activa todas las rutas `/tienda/*`.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| WhatsApp, teléfono, email, dirección, horario, plazos, garantía, años, técnicos | `src/lib/site.ts` |
| Catálogo, categorías, ofertas, vigencia de campaña | `src/lib/catalog.ts` (después → Supabase) |
| Colores de marca | `tailwind.config.ts` (`brand`) |
| Logo | `public/logo.png`, `public/logo-simbolo.png`, `public/icon.png` |
| Esquema de base de datos | `supabase/schema.sql` |

## Pendiente del cliente

Todo lo que aparece entre `[CORCHETES]`: número de WhatsApp, teléfonos, zona de servicio, n.º de clínicas, envío de turbinas (FAQ), email, dirección, horario, plazo y garantía de reparación,
historia de la empresa, años y n.º de técnicos, fotos, logotipos oficiales de las marcas, condiciones de financiación
y textos legales.

## Siguientes pasos de la tienda

1. Pasar `catalog.ts` a Supabase (las tablas ya están en `schema.sql`).
2. Supabase Auth para cuentas de clínica (tabla `clinicas`, verificación manual: venta exclusiva a profesionales).
3. Pasarela de pago (Redsys o Stripe) sustituyendo el pedido por WhatsApp (`OrderForm` en `CartView`).
