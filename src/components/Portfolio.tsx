"use client";

import { useMemo, useState } from "react";
import {
  portfolioFilters,
  portfolioProjects,
  type PortfolioFilterId,
} from "@/lib/data";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function Portfolio() {
  const [filter, setFilter] = useState<PortfolioFilterId>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="portfolio" className="py-24 md:py-32 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Past Work That Delivers ROI"
          subtitle="Real systems, measurable outcomes — filter by category and explore how automation transformed each operation."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {portfolioFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all font-sans ${
                filter === f.id
                  ? "border-accent-gold bg-accent-gold/15 text-accent-gold-dark"
                  : "border-line text-ink-muted hover:border-accent-gold/50 hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-ink-subtle py-12 font-sans">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
