"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import type { ToolPageData } from "@/lib/tools";
import { categoryLabels } from "@/lib/automation-tools";
import { getToolIcon } from "@/lib/tool-icons";

interface ToolPageViewProps {
  data: ToolPageData;
}

export default function ToolPageView({ data }: ToolPageViewProps) {
  const { slug, name, category, detail, image } = data;
  const Icon = getToolIcon(slug);

  return (
    <article className="pt-24 pb-20 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-sm text-ink-subtle hover:text-accent-gold-dark transition-colors mb-8 font-sans"
          >
            <ArrowLeft className="h-4 w-4" />
            All tools
          </Link>

          <div className="relative mb-10 overflow-hidden rounded-2xl border border-line aspect-[21/9] min-h-[200px] card-glow">
            <Image
              src={image}
              alt={`${name} — automation platform`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold-light font-sans">
                {categoryLabels[category]}
              </span>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-surface-card sm:text-4xl md:text-5xl">
                {name}
              </h1>
            </div>
          </div>

          <div className="flex items-start gap-5 mb-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent-gold/30 bg-accent-gold/10">
              <Icon className="h-7 w-7 text-accent-gold-dark" />
            </span>
            <div>
              <p className="font-display text-xl text-ink sm:text-2xl leading-snug">
                {detail.headline}
              </p>
            </div>
          </div>

          <p className="text-base text-ink-muted leading-relaxed mb-12 font-sans">
            {detail.overview}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="grid gap-8 md:grid-cols-2 mb-12"
        >
          <section className="rounded-2xl border border-line bg-surface-card p-6 card-glow">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">
              Common use cases
            </h2>
            <ul className="space-y-3">
              {detail.useCases.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted font-sans">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-surface-card p-6 card-glow">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">
              What I build with it
            </h2>
            <ul className="space-y-3">
              {detail.capabilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted font-sans">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="rounded-2xl border border-line bg-surface-raised p-6 mb-12"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-subtle mb-3 font-sans">
            Typical integrations
          </h2>
          <div className="flex flex-wrap gap-2">
            {detail.integrations.map((item) => (
              <span
                key={item}
                className="rounded-md border border-line bg-surface-card px-3 py-1.5 text-sm text-ink-muted font-sans"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-subtle font-sans">
            <span className="text-ink-muted font-medium">Ideal for: </span>
            {detail.idealFor}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gold px-8 py-4 text-base font-semibold text-surface-card hover:bg-accent-gold-dark transition-colors font-sans"
          >
            Automate with {name.split(" ")[0]}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border border-line px-8 py-4 text-base font-medium text-ink hover:border-accent-gold hover:text-accent-gold-dark transition-colors font-sans"
          >
            Related services
          </Link>
        </motion.div>
      </div>
    </article>
  );
}
