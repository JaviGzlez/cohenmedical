import { Button, Container, Title } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-32 text-center">
      <Container>
        <Title as="h1" size="lg" strong="Página no encontrada." />
        <p className="mt-4 text-muted">Puede que la dirección haya cambiado.</p>
        <Button href="/" className="mt-8">Volver al inicio</Button>
      </Container>
    </section>
  );
}
