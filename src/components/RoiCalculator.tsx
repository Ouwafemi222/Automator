"use client";

import { motion } from "framer-motion";
import { Clock, DollarSign, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import SectionHeading from "./SectionHeading";

const HOURLY_RATE = 55;
const AUTOMATION_EFFICIENCY = 0.78;

export default function RoiCalculator() {
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [hourlyRate, setHourlyRate] = useState(HOURLY_RATE);

  const fillPercent = (hoursPerWeek / 60) * 100;

  const savings = useMemo(() => {
    const hoursSaved = hoursPerWeek * AUTOMATION_EFFICIENCY;
    const weeklyDollars = hoursSaved * hourlyRate;
    const monthlyDollars = weeklyDollars * 4.33;
    const yearlyDollars = weeklyDollars * 52;
    return { hoursSaved, weeklyDollars, monthlyDollars, yearlyDollars };
  }, [hoursPerWeek, hourlyRate]);

  return (
    <section id="roi" className="py-24 md:py-32 scroll-mt-24 bg-surface-raised/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="ROI Calculator"
          title="What Is Manual Work Costing You?"
          subtitle="Slide to your weekly manual hours and see an estimated return when you automate with a specialist."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl rounded-2xl border border-line bg-surface-card p-8 md:p-10 card-glow"
        >
          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <label htmlFor="hours-slider" className="text-sm font-medium text-ink-muted font-sans">
                Hours on manual tasks per week
              </label>
              <span className="font-display text-3xl font-semibold text-accent-gold-dark tabular-nums">
                {hoursPerWeek}
                <span className="text-lg text-ink-subtle font-sans font-normal ml-1">hrs</span>
              </span>
            </div>
            <input
              id="hours-slider"
              type="range"
              min={5}
              max={60}
              step={1}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="roi-slider w-full cursor-pointer"
              style={{ "--fill": `${fillPercent}%` } as React.CSSProperties}
            />
            <div className="flex justify-between mt-2 text-xs text-ink-subtle font-sans">
              <span>5 hrs</span>
              <span>60 hrs</span>
            </div>
          </div>

          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <label htmlFor="rate-slider" className="text-sm font-medium text-ink-muted font-sans">
                Blended hourly cost (team time)
              </label>
              <span className="font-display text-2xl font-semibold text-ink tabular-nums">
                ${hourlyRate}
                <span className="text-sm text-ink-subtle font-sans font-normal">/hr</span>
              </span>
            </div>
            <input
              id="rate-slider"
              type="range"
              min={25}
              max={150}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="roi-slider w-full cursor-pointer"
              style={
                {
                  "--fill": `${((hourlyRate - 25) / 125) * 100}%`,
                } as React.CSSProperties
              }
            />
          </div>

          <p className="text-xs text-ink-subtle mb-8 text-center font-sans">
            Estimates assume ~{Math.round(AUTOMATION_EFFICIENCY * 100)}% of manual
            workload can be automated. Actual results vary by process complexity.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-surface-raised p-5 text-center">
              <Clock className="h-5 w-5 text-accent-gold mx-auto mb-2" />
              <p className="font-display text-2xl font-semibold text-ink tabular-nums">
                {savings.hoursSaved.toFixed(0)}
              </p>
              <p className="text-xs text-ink-subtle mt-1 font-sans">hrs saved / week</p>
            </div>
            <div className="rounded-xl border border-accent-gold/30 bg-accent-gold/10 p-5 text-center">
              <DollarSign className="h-5 w-5 text-accent-gold-dark mx-auto mb-2" />
              <p className="font-display text-2xl font-semibold text-accent-gold-dark tabular-nums">
                ${Math.round(savings.monthlyDollars).toLocaleString()}
              </p>
              <p className="text-xs text-ink-subtle mt-1 font-sans">saved / month</p>
            </div>
            <div className="rounded-xl border border-accent-copper/30 bg-accent-copper/10 p-5 text-center">
              <TrendingUp className="h-5 w-5 text-accent-bronze mx-auto mb-2" />
              <p className="font-display text-2xl font-semibold text-accent-bronze tabular-nums">
                ${Math.round(savings.yearlyDollars).toLocaleString()}
              </p>
              <p className="text-xs text-ink-subtle mt-1 font-sans">saved / year</p>
            </div>
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 flex w-full items-center justify-center rounded-full bg-accent-gold px-6 py-4 text-base font-semibold text-surface-card hover:bg-accent-gold-dark transition-colors font-sans"
          >
            Let&apos;s Capture This ROI →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
