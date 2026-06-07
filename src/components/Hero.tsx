"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, GitBranch, Workflow, Zap } from "lucide-react";
import Link from "next/link";

const tools = [
  { icon: Workflow, label: "Make.com", href: "/tools/make" },
  { icon: GitBranch, label: "n8n", href: "/tools/n8n" },
  { icon: Zap, label: "Zapier", href: "/tools/zapier" },
  { icon: Bot, label: "AI Voice Agents", href: "/tools/voice-ai" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-20">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div
        className="absolute inset-0 bg-grid-pattern bg-[length:48px_48px] opacity-80 pointer-events-none"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent-gold/40 bg-accent-gold/10 px-4 py-1.5 text-xs font-medium text-accent-gold-dark mb-8 font-sans"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-gold animate-pulse-slow" />
            Automation Specialist · Available for Projects
          </motion.span>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-ink">I Build Digital Workforces.</span>
            <br />
            <span className="text-gradient">You Scale Your Business.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed sm:text-xl font-sans">
            I design intelligent automation systems with{" "}
            <span className="text-ink font-medium">Make.com</span>,{" "}
            <span className="text-ink font-medium">n8n</span>,{" "}
            <span className="text-ink font-medium">Zapier</span>, and{" "}
            <span className="text-ink font-medium">AI Voice Agents</span> — so
            your team stops doing busywork and starts driving growth.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-gold px-8 py-4 text-base font-semibold text-surface-card hover:bg-accent-gold-dark transition-all hover:shadow-card-hover font-sans"
            >
              Book a Strategy Call
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-8 py-4 text-base font-medium text-ink hover:border-accent-gold hover:text-accent-gold-dark transition-colors font-sans"
            >
              View Past Work
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-14 flex flex-wrap gap-3"
          >
            {tools.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-card px-4 py-2 text-sm text-ink-muted hover:border-accent-gold/50 hover:text-accent-gold-dark transition-colors font-sans"
              >
                <Icon className="h-4 w-4 text-accent-gold" />
                {label}
              </Link>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-[380px]"
        >
          <div className="relative rounded-2xl border border-line bg-surface-card p-6 card-glow shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent-gold/80" />
              <span className="ml-2 text-xs text-ink-subtle font-sans">
                workflow.live
              </span>
            </div>
            <div className="space-y-3">
              {["Webhook received", "CRM updated", "Slack notified", "Invoice sent"].map(
                (step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.15 }}
                    className="flex items-center gap-3 rounded-lg bg-surface-raised px-4 py-3 border border-line"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-gold/20 text-xs text-accent-gold-dark font-sans">
                      ✓
                    </span>
                    <span className="text-sm text-ink-muted font-sans">{step}</span>
                  </motion.div>
                )
              )}
            </div>
            <p className="mt-4 text-center text-xs text-ink-subtle font-sans">
              2,400+ tasks automated this week
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
