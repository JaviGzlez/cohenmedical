import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { Button, Container, Title } from "@/components/ui";

export const metadata: Metadata = { title: "Mi cuenta", robots: { index: false } };

/**
 * Acceso de clínicas. Preparado para Supabase Auth (tabla `clinicas` en schema.sql):
 * alta → verificación manual (venta exclusiva a profesionales) → tarifa propia y productos habituales.
 */
export default function Cuenta() {
  if (!shopEnabled) notFound();
  return (
    <section className="pb-24 pt-16">
      <Container className="max-w-[560px] text-center">
        <Title as="h1" size="lg" strong="Acceso para clínicas." />
        <p className="mt-4 text-[15px] text-muted">
          Con tu cuenta verás tu tarifa profesional, repetirás pedidos y guardarás tus productos habituales.
        </p>
        <div className="mt-8 rounded-3xl bg-surface p-8 text-sm text-muted">
          [Inicio de sesión: se activa al conectar Supabase Auth]
        </div>
        <p className="mt-6 text-sm text-muted">¿Aún no tienes cuenta?</p>
        <Button href="/contacto" variant="secondary" className="mt-3">Solicitar alta de clínica</Button>
      </Container>
    </section>
  );
}
