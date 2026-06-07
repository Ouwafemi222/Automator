"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { PortfolioProject } from "@/lib/data";
import DashboardPlaceholder from "./DashboardPlaceholder";
import SafeImage from "./SafeImage";

interface ProjectCardProps {
  project: PortfolioProject;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Link
        href={`/portfolio/${project.id}`}
        className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface-card card-glow card-glow-hover transition-shadow duration-300 h-full"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-raised">
          <SafeImage
            src={project.image}
            alt={`${project.title} workflow screenshot`}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            fallback={
              <DashboardPlaceholder
                category={project.category}
                imagePath={project.image}
              />
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-card/90 via-transparent to-transparent" />
          <span className="absolute top-4 right-4 rounded-full bg-accent-gold px-3 py-1 text-xs font-bold text-surface-card shadow-card font-sans">
            {project.roiMetric}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold text-ink mb-2 group-hover:text-accent-gold-dark transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed mb-2 font-sans">
            {project.summary}
          </p>
          <p className="text-sm text-ink-subtle leading-relaxed mb-5 flex-1 font-sans">
            {project.problem}
          </p>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-line bg-surface-raised px-2.5 py-1 text-xs font-medium text-ink-muted font-sans"
              >
                {tool}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-gold-dark group-hover:text-accent-gold transition-colors font-sans">
            View project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
