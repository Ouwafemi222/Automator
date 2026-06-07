"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function AboutMe() {
  return (
    <section id="about" className="py-24 md:py-32 scroll-mt-24 bg-surface-raised/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="The Specialist Behind Your Automations"
          subtitle="I help businesses replace manual work with reliable systems — so you scale without hiring more ops headcount."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto mb-12 w-full max-w-sm sm:max-w-md"
        >
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent-gold/25 via-transparent to-accent-copper/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-card card-glow aspect-[4/5] shadow-card">
            <Image
              src="/images/about-me.png"
              alt="Automation specialist — professional headshot"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 90vw, 400px"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl space-y-6 text-center"
        >
          <p className="text-lg text-ink-muted leading-relaxed font-sans">
            I&apos;m an{" "}
            <span className="text-ink font-medium font-display">Automation Specialist</span>{" "}
            focused on building digital workforces that actually run your business — not
            just connect apps. From CRM pipelines and construction ops to AI voice agents
            and enterprise integrations, I design systems that save time, cut errors,
            and deliver measurable ROI.
          </p>
          <p className="text-base text-ink-subtle leading-relaxed font-sans">
            My toolkit spans <span className="text-ink-muted font-medium">Make.com</span>,{" "}
            <span className="text-ink-muted font-medium">n8n</span>,{" "}
            <span className="text-ink-muted font-medium">Zapier</span>, custom APIs, and
            browser automation. I work with founders, ops teams, and agencies who are
            done with spreadsheets and manual handoffs.
          </p>

          <ul className="grid gap-3 sm:grid-cols-2 pt-2 text-left max-w-xl mx-auto font-sans">
            {[
              "11+ automation disciplines",
              "Make · n8n · Zapier certified workflows",
              "ROI-first delivery",
              "Clear handoff & documentation",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-ink-muted before:content-[''] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-gold before:shrink-0"
              >
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink hover:border-accent-gold hover:text-accent-gold-dark transition-colors mt-4 font-sans"
          >
            Let&apos;s work together
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
