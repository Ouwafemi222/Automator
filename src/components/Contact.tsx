"use client";

import { motion } from "framer-motion";
import { Calendar, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { SITE_EMAIL } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-lg border border-line bg-surface-card px-4 py-3 text-ink placeholder:text-ink-subtle focus:border-accent-gold focus:outline-none focus:ring-1 focus:ring-accent-gold font-sans";

  return (
    <section id="contact" className="py-24 md:py-32 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Build Your Digital Workforce"
          subtitle="Tell me about your bottlenecks — I'll reply within 24 hours with a clear path to automate them."
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-accent-gold/35 bg-accent-gold/10 p-6 hover:bg-accent-gold/15 transition-colors group"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gold/20">
                <Calendar className="h-6 w-6 text-accent-gold-dark" />
              </span>
              <div>
                <p className="font-display font-semibold text-ink group-hover:text-accent-gold-dark transition-colors">
                  Book a Strategy Call
                </p>
                <p className="text-sm text-ink-subtle font-sans">
                  30-min discovery · No obligation
                </p>
              </div>
            </a>

            <a
              href={`mailto:${SITE_EMAIL}`}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface-card p-6 hover:border-accent-gold/50 transition-colors"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-raised">
                <Mail className="h-6 w-6 text-accent-gold" />
              </span>
              <div>
                <p className="font-display font-semibold text-ink">{SITE_EMAIL}</p>
                <p className="text-sm text-ink-subtle font-sans">Direct email inquiries</p>
              </div>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl border border-line bg-surface-card p-8 card-glow space-y-5"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <p className="font-display text-xl font-semibold text-accent-gold-dark mb-2">
                  Message received!
                </p>
                <p className="text-ink-muted font-sans">
                  I&apos;ll be in touch shortly. Check your inbox for a reply.
                </p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm text-ink-muted mb-2 font-sans">
                      Name
                    </label>
                    <input id="name" name="name" required className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-ink-muted mb-2 font-sans">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required className={inputClass} placeholder="you@company.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm text-ink-muted mb-2 font-sans">
                    Company
                  </label>
                  <input id="company" name="company" className={inputClass} placeholder="Company name" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-ink-muted mb-2 font-sans">
                    What should we automate?
                  </label>
                  <textarea id="message" name="message" required rows={4} className={`${inputClass} resize-none`} placeholder="Describe your manual processes, tools, and goals..." />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-gold px-6 py-4 text-base font-semibold text-surface-card hover:bg-accent-gold-dark transition-colors sm:w-auto font-sans"
                >
                  Send Inquiry
                  <Send className="h-4 w-4" />
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
