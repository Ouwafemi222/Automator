"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { serviceTabs, services, type ServiceCategory } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import ServiceTab from "./ServiceTab";

export default function Services() {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("operations");

  const filtered = useMemo(
    () => services.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="services" className="py-24 md:py-32 scroll-mt-24 bg-surface-raised/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I Deliver"
          title="Services Built for Impact"
          subtitle="Eleven automation disciplines organized into three pillars — pick your starting point or combine them into one system."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {serviceTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`relative rounded-full px-6 py-2.5 text-sm font-medium transition-colors font-sans ${
                activeCategory === tab.id
                  ? "text-surface-card"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {activeCategory === tab.id && (
                <span className="absolute inset-0 rounded-full bg-accent-gold" />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <ServiceTab
            key={activeCategory}
            services={filtered}
            activeCategory={activeCategory}
          />
        </AnimatePresence>
      </div>
    </section>
  );
}
