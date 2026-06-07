"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { automationTools } from "@/lib/automation-tools";
import { getToolIcon, toolAccentStyles } from "@/lib/tool-icons";
import SectionHeading from "./SectionHeading";

const featuredIds = ["make", "n8n", "zapier", "openai", "voice-ai", "custom-apis"];

export default function CoreEcosystems() {
  const featured = automationTools.filter((t) => featuredIds.includes(t.id));

  return (
    <section id="ecosystems" className="py-24 md:py-32 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Ecosystems"
          title="The Tools I Master"
          subtitle="Battle-tested platforms and AI systems — architected for reliability, observability, and scale."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool, index) => {
            const style = toolAccentStyles[tool.accent];
            const Icon = getToolIcon(tool.id);

            return (
              <motion.article
                key={tool.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={`/tools/${tool.id}`}
                  className="group block rounded-2xl border border-line bg-surface-card p-8 card-glow card-glow-hover transition-all duration-300 h-full"
                >
                  <div
                    className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl border ${style.border} ${style.bg}`}
                  >
                    <Icon className={`h-7 w-7 ${style.text}`} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-3 group-hover:text-accent-gold-dark transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed font-sans mb-4">
                    {tool.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-accent-gold-dark font-sans">
                    Explore tool
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-full border border-line px-8 py-3 text-sm font-medium text-ink hover:border-accent-gold hover:text-accent-gold-dark transition-colors font-sans"
          >
            View all 14 automation tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
