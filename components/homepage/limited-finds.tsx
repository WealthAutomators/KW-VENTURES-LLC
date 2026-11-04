"use client";

import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { ProductCard } from "@/components/product/product-card";

export function LimitedFinds() {
  const deals = getProductsBySlugs(homepageDealsSlugs);

  return (
    <section className="bg-dark py-16 text-white md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Limited offers
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              ONLY FOR A LITTLE WHILE.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              Fresh finds and limited offers worth discovering before they&apos;re gone.
            </p>
          </div>

          <div className="shrink-0">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
              Ends in
            </p>
            <CountdownTimer endTime={dealsEndTime} variant="onDark" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {deals.map((product) => (
            <div key={product.id} className="rounded-2xl bg-white p-3 text-foreground">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div
          aria-hidden
          className="pointer-events-none mt-12 h-1 w-24 rounded-full bg-accent md:mt-16"
        />
      </Container>
    </section>
  );
}
