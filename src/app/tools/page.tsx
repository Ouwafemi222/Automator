import Image from "next/image";
import Link from "next/link";
import { automationTools, toolCategories, categoryLabels } from "@/lib/automation-tools";
import { getToolIcon, toolAccentStyles } from "@/lib/tool-icons";
import { getToolImage } from "@/lib/tool-images";

export const metadata = {
  title: "AI & Automation Tools | ESU Automation",
  description:
    "Platforms and AI tools I use: Make.com, n8n, Zapier, OpenAI, voice AI, webhooks, and more.",
};

export default function ToolsIndexPage() {
  return (
    <div className="pt-28 pb-20 md:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold-dark font-sans">
            Tools
          </span>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl md:text-5xl tracking-tight">
            AI & automation stack I deploy for clients
          </h1>
          <p className="mt-4 text-lg text-ink-muted leading-relaxed font-sans">
            Fourteen platforms and integrations — each with dedicated architecture
            patterns, use cases, and integration playbooks.
          </p>
        </div>

        <div className="space-y-14">
          {toolCategories.map((tab) => (
            <section key={tab.id}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-gold-dark mb-6 font-sans">
                {categoryLabels[tab.id]}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {automationTools
                  .filter((t) => t.category === tab.id)
                  .map((tool) => {
                    const Icon = getToolIcon(tool.id);
                    const style = toolAccentStyles[tool.accent];
                    const image = getToolImage(tool.id);
                    return (
                      <Link
                        key={tool.id}
                        href={`/tools/${tool.id}`}
                        className="group overflow-hidden rounded-2xl border border-line bg-surface-card card-glow card-glow-hover transition-all hover:-translate-y-1"
                      >
                        <div className="relative aspect-[16/7] overflow-hidden">
                          <Image
                            src={image}
                            alt={tool.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-surface-card/90 to-transparent" />
                        </div>
                        <div className="p-6">
                          <div
                            className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${style.border} ${style.bg}`}
                          >
                            <Icon className={`h-5 w-5 ${style.text}`} />
                          </div>
                          <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent-gold-dark transition-colors mb-2">
                            {tool.name}
                          </h3>
                          <p className="text-sm text-ink-muted leading-relaxed font-sans">
                            {tool.description}
                          </p>
                          <span className="inline-block mt-3 text-sm text-accent-gold-dark font-sans">
                            Explore tool →
                          </span>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
