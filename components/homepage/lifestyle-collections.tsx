"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { lifestyleCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function LifestyleCollections() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <motion.h2
          className="mb-8 max-w-lg text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          LIVE A LITTLE BETTER
        </motion.h2>
      </Container>

      <div className="scrollbar-hide flex gap-4 overflow-x-auto px-4 pb-2 sm:gap-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1400px] gap-4 sm:gap-5">
          {lifestyleCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              className="w-[72vw] max-w-[280px] shrink-0 sm:w-[240px] md:w-[260px]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={collection.href}
                className="group relative block h-[420px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-[460px]"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{collection.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                        {collection.description}
                      </p>
                    </div>
                    <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
