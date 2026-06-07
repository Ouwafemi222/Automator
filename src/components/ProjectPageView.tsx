import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Target,
  Workflow,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { ProjectPageData } from "@/lib/projects";
import { categoryLabels } from "@/lib/portfolio-content";

interface ProjectPageViewProps {
  data: ProjectPageData;
}

export default function ProjectPageView({ data }: ProjectPageViewProps) {
  const { title, tools, roiMetric, image, category, detail } = data;

  return (
    <article className="pt-24 pb-20 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div>
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm text-ink-subtle hover:text-accent-gold transition-colors mb-8 font-sans"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>

          <div className="relative mb-10 overflow-hidden rounded-2xl border border-line aspect-[16/9] min-h-[220px] card-glow">
            <Image
              src={image}
              alt={`${title} — workflow screenshot`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold-light font-sans">
                  {categoryLabels[category]}
                </span>
                <span className="rounded-full bg-accent-gold px-3 py-1 text-xs font-bold text-surface-card font-sans">
                  {roiMetric}
                </span>
              </div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-surface-card sm:text-3xl md:text-4xl leading-tight">
                {title}
              </h1>
            </div>
          </div>

          <p className="font-display text-xl text-ink sm:text-2xl leading-snug mb-6">
            {detail.headline}
          </p>

          <p className="text-base text-ink-muted leading-relaxed mb-10 font-sans">
            {detail.overview}
          </p>
        </div>

        <section className="rounded-2xl border border-line bg-surface-raised p-6 sm:p-8 mb-10">
          <div className="flex items-start gap-4 mb-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-gold/30 bg-accent-gold/10">
              <Target className="h-5 w-5 text-accent-gold-dark" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                The challenge
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed font-sans">
                {detail.challenge}
              </p>
            </div>
          </div>
        </section>

        <div className="grid gap-8 md:grid-cols-2 mb-10">
          <section className="rounded-2xl border border-line bg-surface-card p-6 card-glow">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="h-5 w-5 text-accent-gold" />
              <h2 className="font-display text-xl font-semibold text-ink">
                What we built
              </h2>
            </div>
            <ul className="space-y-3">
              {detail.solution.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted font-sans">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-surface-card p-6 card-glow">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="h-5 w-5 text-accent-gold-dark" />
              <h2 className="font-display text-xl font-semibold text-ink">
                Outcomes delivered
              </h2>
            </div>
            <ul className="space-y-3">
              {detail.outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted font-sans">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-2xl border border-line bg-surface-card p-6 sm:p-8 mb-10 card-glow">
          <div className="flex items-center gap-3 mb-6">
            <Workflow className="h-5 w-5 text-accent-gold" />
            <h2 className="font-display text-xl font-semibold text-ink">
              Workflow architecture
            </h2>
          </div>
          <ol className="relative space-y-0">
            {detail.workflow.map((step, index) => (
              <li key={step} className="relative flex gap-4 pb-8 last:pb-0">
                {index < detail.workflow.length - 1 && (
                  <span
                    className="absolute left-[15px] top-8 bottom-0 w-px bg-accent-gold/30"
                    aria-hidden
                  />
                )}
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent-gold/40 bg-accent-gold/15 text-xs font-bold text-accent-gold-dark font-sans">
                  {index + 1}
                </span>
                <div className="pt-1">
                  <p className="text-sm text-ink-muted leading-relaxed font-sans">
                    {step}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="rounded-2xl border border-line bg-surface-raised p-6 mb-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-subtle mb-3 font-sans">
            Tech stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-line bg-surface-card px-3 py-1.5 text-sm text-ink-muted font-sans"
              >
                {tool}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-subtle font-sans">
            <span className="text-ink-muted font-medium">Ideal for: </span>
            {detail.idealFor}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gold px-8 py-4 text-base font-semibold text-surface-card hover:bg-accent-gold-dark transition-colors font-sans"
          >
            Build something like this
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#portfolio"
            className="inline-flex items-center justify-center rounded-full border border-line px-8 py-4 text-base font-medium text-ink hover:border-accent-gold hover:text-accent-gold-dark transition-colors font-sans"
          >
            View more projects
          </Link>
        </div>
      </div>
    </article>
  );
}
