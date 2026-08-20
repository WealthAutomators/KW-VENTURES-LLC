"use client";

import { homepageCollectionSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

const layoutSpans = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
] as const;

export function ProductCollection() {
  const products = getProductsBySlugs(homepageCollectionSlugs);

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="mb-8 max-w-xl md:mb-10">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            PRODUCT COLLECTION
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            A mixed edit of useful finds — some featured larger, all ready to shop.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {products.map((product, index) => {
            const featured = index === 0 || index === 5;
            return (
              <div key={product.id} className={cn(layoutSpans[index] ?? "md:col-span-1")}>
                <ProductCard product={product} featured={featured} className="h-full" />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
