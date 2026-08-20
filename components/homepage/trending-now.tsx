import Link from "next/link";
import Image from "next/image";
import { homepageTrendingSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";

export function TrendingNow() {
  const products = getProductsBySlugs(homepageTrendingSlugs);

  return (
    <section className="py-12 md:py-16">
      <Container>
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:mb-8">
          TRENDING NOW
        </h2>

        <div className="scrollbar-hide -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group w-[148px] shrink-0 sm:w-[168px]"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="168px"
                />
              </div>
              <div className="mt-3 space-y-0.5">
                <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.category}</p>
                <p className="text-sm font-semibold text-foreground">
                  {formatPrice(product.salePrice ?? product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
