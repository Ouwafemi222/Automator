"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Service, ServiceCategory } from "@/lib/data";

interface ServiceTabProps {
  services: Service[];
  activeCategory: ServiceCategory;
}

export default function ServiceTab({
  services,
  activeCategory,
}: ServiceTabProps) {
  return (
    <motion.div
      key={activeCategory}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2"
    >
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <Link
              href={`/services/${service.id}`}
              className="group flex gap-5 rounded-2xl border border-line bg-surface-card p-6 card-glow card-glow-hover transition-all duration-300 h-full"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-gold/25 bg-accent-gold/10 group-hover:bg-accent-gold/15 transition-colors">
                <Icon className="h-5 w-5 text-accent-gold-dark" />
              </div>
              <div className="flex flex-col flex-1">
                <h3 className="font-display text-lg font-semibold text-ink mb-2 group-hover:text-accent-gold-dark transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed flex-1 font-sans">
                  {service.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-accent-gold-dark font-sans">
                  View service
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
