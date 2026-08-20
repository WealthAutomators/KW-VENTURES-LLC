"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides, heroProductSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const floatTransition = (delay: number, duration = 5) => ({
  y: {
    duration,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const,
    delay,
  },
});

export function HeroBanner() {
  const slide = heroSlides[0];
  const products = getProductsBySlugs(heroProductSlugs).slice(0, 4);
  const [large, smallA, smallB, badge] = products;

  return (
    <section className="relative overflow-hidden bg-background">
      <Container className="relative py-16 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <motion.div
            className="relative z-10 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              {slide.headline.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              {slide.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button asChild size="lg" variant="secondary">
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-[40%] bg-secondary/70 blur-[2px]"
            />

            <div className="relative aspect-square w-full sm:aspect-[5/4] lg:aspect-square">
              {large && (
                <motion.div
                  className="absolute left-[8%] top-[6%] z-20 w-[58%] sm:left-[10%] sm:w-[54%]"
                  animate={{ y: [0, -12, 0] }}
                  transition={floatTransition(0, 5.5)}
                >
                  <Link
                    href={`/product/${large.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_50px_-20px_rgba(24,24,27,0.35)] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={large.images[0]}
                        alt={large.name}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 768px) 55vw, 28vw"
                      />
                    </div>
                  </Link>
                </motion.div>
              )}

              {smallA && (
                <motion.div
                  className="absolute right-[4%] top-[12%] z-30 w-[36%] sm:right-[6%] sm:w-[34%]"
                  animate={{ y: [0, -10, 0] }}
                  transition={floatTransition(0.6, 4.8)}
                >
                  <Link
                    href={`/product/${smallA.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-card shadow-[0_16px_40px_-18px_rgba(24,24,27,0.3)] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={smallA.images[0]}
                        alt={smallA.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 35vw, 18vw"
                      />
                    </div>
                  </Link>
                </motion.div>
              )}

              {smallB && (
                <motion.div
                  className="absolute bottom-[10%] right-[10%] z-20 w-[40%] sm:bottom-[12%] sm:right-[14%] sm:w-[38%]"
                  animate={{ y: [0, -8, 0] }}
                  transition={floatTransition(1.1, 5.2)}
                >
                  <Link
                    href={`/product/${smallB.slug}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-card shadow-[0_16px_40px_-18px_rgba(24,24,27,0.3)] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={smallB.images[0]}
                        alt={smallB.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 38vw, 20vw"
                      />
                    </div>
                  </Link>
                </motion.div>
              )}

              {badge && (
                <motion.div
                  className="absolute bottom-[18%] left-[2%] z-40 w-[42%] sm:bottom-[22%] sm:left-[4%] sm:w-[38%]"
                  animate={{ y: [0, -14, 0] }}
                  transition={floatTransition(0.3, 4.5)}
                >
                  <Link
                    href={`/product/${badge.slug}`}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border border-border bg-card p-2.5 shadow-[0_18px_44px_-16px_rgba(24,24,27,0.35)]",
                      "transition-transform duration-300 hover:-translate-y-1"
                    )}
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-[4.5rem] sm:w-[4.5rem]">
                      <Image
                        src={badge.images[0]}
                        alt={badge.name}
                        fill
                        className="object-cover"
                        sizes="72px"
                      />
                    </div>
                    <div className="min-w-0 pr-1">
                      <p className="truncate text-xs font-medium text-foreground sm:text-sm">{badge.name}</p>
                      <p className="mt-0.5 text-xs font-semibold text-foreground sm:text-sm">
                        {formatPrice(badge.salePrice ?? badge.price)}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
