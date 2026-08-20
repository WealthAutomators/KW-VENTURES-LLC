import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/45 blur-3xl md:h-80 md:w-80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[12%] top-[20%] h-24 w-24 rotate-12 rounded-3xl bg-secondary/60"
      />

      <Container className="relative text-center">
        <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          {promotionalBanner.title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          {promotionalBanner.description}
        </p>
        <Button asChild size="lg" className="mt-10">
          <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
        </Button>
      </Container>
    </section>
  );
}
