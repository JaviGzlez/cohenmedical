import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { shopEnabled } from "@/lib/site";
import { Container, Title } from "@/components/ui";
import CartView from "@/components/shop/CartView";

export const metadata: Metadata = { title: "Carrito", robots: { index: false } };

export default function Carrito() {
  if (!shopEnabled) notFound();
  return (
    <section className="pb-24 pt-12">
      <Container>
        <Title as="h1" size="lg" strong="Tu pedido." />
        <CartView />
      </Container>
    </section>
  );
}
