"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { bentoDiscovery } from "@/data/homepage";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

const sizeClasses = {
  large: "md:col-span-2 md:row-span-2 min-h-[280px] md:min-h-[420px]",
  medium: "md:col-span-1 md:row-span-1 min-h-[200px] md:min-h-[200px]",
  small: "md:col-span-1 md:row-span-1 min-h-[160px] md:min-h-[200px]",
} as const;

export function BentoDiscovery() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <motion.h2
          className="mb-8 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:mb-10 md:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          WHAT&apos;S ON YOUR RADAR?
        </motion.h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-3 md:gap-4">
          {bentoDiscovery.map((item, index) => (
            <motion.div
              key={item.id}
              className={cn(sizeClasses[item.size], index === 0 && "sm:col-span-2")}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
            >
              <Link
                href={item.href}
                className="group relative flex h-full min-h-[inherit] overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
                <div className="relative mt-auto flex w-full items-end justify-between gap-3 p-5 md:p-6">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/70">{item.label}</p>
                    <h3 className="mt-1 text-xl font-semibold text-white md:text-2xl">{item.name}</h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
