"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const [featured, ...rest] = testimonials.slice(0, 7);
  const secondary = rest.slice(0, 6);

  if (!featured) return null;

  return (
    <section className="bg-background py-16 md:py-24">
      <Container>
        <motion.h2
          className="mb-10 max-w-md text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:mb-14 md:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          WHAT PEOPLE ARE SAYING
        </motion.h2>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <motion.blockquote
            className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10 lg:col-span-5 lg:row-span-2"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <StarRating rating={featured.rating} showCount={false} size="md" />
              <p className="mt-6 text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
                &ldquo;{featured.text}&rdquo;
              </p>
            </div>
            <footer className="mt-8 border-t border-border pt-6">
              <p className="text-base font-semibold text-foreground">{featured.name}</p>
              {featured.product && (
                <p className="mt-1 text-sm text-muted-foreground">Purchased {featured.product}</p>
              )}
              <p className="mt-0.5 text-xs text-muted-foreground">{featured.location}</p>
            </footer>
          </motion.blockquote>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2">
            {secondary.map((t, index) => (
              <motion.blockquote
                key={t.id}
                className={cn(
                  "flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6",
                  index === 0 && "sm:col-span-2 lg:col-span-2"
                )}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p
                  className={cn(
                    "mt-3 leading-relaxed text-muted-foreground",
                    index === 0 ? "text-base md:text-lg" : "text-sm"
                  )}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer className="mt-auto pt-4">
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  {t.product && (
                    <p className="mt-0.5 text-xs text-muted-foreground">Purchased {t.product}</p>
                  )}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
