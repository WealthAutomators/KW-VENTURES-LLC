"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { homepageEditorialSlug } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";

export function EditorialFeature() {
  const [product] = getProductsBySlugs([homepageEditorialSlug]);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const price = product.salePrice ?? product.price;
  const hasDiscount = product.salePrice != null && product.salePrice < product.price;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-secondary/50 blur-2xl md:h-96 md:w-96"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-10 h-48 w-48 rounded-[40%] bg-secondary/40"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Featured find
            </p>
            <h2 className="mt-3 max-w-md text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
              ONE GOOD FIND CAN CHANGE YOUR ROUTINE.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground line-clamp-4">
              {product.description}
            </p>

            <div className="mt-8 space-y-3">
              <Link href={`/product/${product.slug}`}>
                <h3 className="text-xl font-semibold text-foreground transition-colors hover:text-primary md:text-2xl">
                  {product.name}
                </h3>
              </Link>
              <StarRating rating={product.rating} reviews={product.reviews} />
              <div className="flex items-center gap-2 pt-1">
                {hasDiscount ? (
                  <>
                    <span className="text-2xl font-semibold text-accent">{formatPrice(price)}</span>
                    <span className="text-base text-muted-foreground line-through">
                      {formatPrice(product.price)}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-semibold text-foreground">{formatPrice(price)}</span>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleAdd}>
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href={`/product/${product.slug}`}>View Product</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_60px_-28px_rgba(24,24,27,0.35)] sm:aspect-square lg:aspect-[4/5]">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
