import { Container, Title } from "./ui";

export default function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pb-24 pt-16 md:pt-24">
      <Container className="max-w-[760px]">
        <Title as="h1" size="lg" strong={title} />
        <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-muted">{children}</div>
      </Container>
    </section>
  );
}
