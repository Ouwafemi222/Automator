import Image from "next/image";
import Link from "next/link";
import { serviceTabs, services } from "@/lib/data";
import { categoryLabels } from "@/lib/service-content";
import { getServiceIcon } from "@/lib/service-icons";
import { getServiceImage } from "@/lib/service-images";

export const metadata = {
  title: "Services | ESU Automation",
  description:
    "Automation services: project management, CRM, email, voice AI, Make.com, n8n, Zapier, and more.",
};

export default function ServicesIndexPage() {
  return (
    <div className="pt-28 pb-20 md:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold-dark font-sans">
            Services
          </span>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl md:text-5xl tracking-tight">
            Automation built for your operation
          </h1>
          <p className="mt-4 text-lg text-ink-muted leading-relaxed font-sans">
            Eleven specialized disciplines — choose a service below to see
            deliverables, tools, and outcomes.
          </p>
        </div>

        <div className="space-y-14">
          {serviceTabs.map((tab) => (
            <section key={tab.id}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-gold-dark mb-6 font-sans">
                {categoryLabels[tab.id]}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {services
                  .filter((s) => s.category === tab.id)
                  .map((service) => {
                    const Icon = getServiceIcon(service.id);
                    const image = getServiceImage(service.id);
                    return (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="group overflow-hidden rounded-2xl border border-line bg-surface-card card-glow card-glow-hover transition-all hover:-translate-y-1"
                      >
                        <div className="relative aspect-[16/7] overflow-hidden">
                          <Image
                            src={image}
                            alt={service.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-surface-card/90 to-transparent" />
                        </div>
                        <div className="flex gap-5 p-6">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-gold/25 bg-accent-gold/10">
                            <Icon className="h-5 w-5 text-accent-gold-dark" />
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent-gold-dark transition-colors mb-2">
                              {service.title}
                            </h3>
                            <p className="text-sm text-ink-muted leading-relaxed font-sans">
                              {service.description}
                            </p>
                            <span className="inline-block mt-3 text-sm text-accent-gold-dark font-sans">
                              Learn more →
                            </span>
                          </div>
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
