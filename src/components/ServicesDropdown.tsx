"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { serviceTabs, services } from "@/lib/data";
import { categoryLabels } from "@/lib/service-content";
import { getServiceIcon } from "@/lib/service-icons";

interface ServicesDropdownProps {
  onNavigate?: () => void;
  variant?: "desktop" | "mobile";
}

export default function ServicesDropdown({
  onNavigate,
  variant = "desktop",
}: ServicesDropdownProps) {
  const [open, setOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (variant !== "desktop") return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [variant]);

  const close = () => {
    setOpen(false);
    setMobileExpanded(false);
    onNavigate?.();
  };

  if (variant === "mobile") {
    return (
      <li>
        <button
          type="button"
          onClick={() => setMobileExpanded(!mobileExpanded)}
          className="flex w-full items-center justify-between text-ink-muted hover:text-accent-gold-dark font-sans"
        >
          Services
          <ChevronDown
            className={`h-4 w-4 transition-transform ${mobileExpanded ? "rotate-180" : ""}`}
          />
        </button>
        {mobileExpanded && (
          <div className="mt-3 space-y-4 pl-2 border-l border-line">
            {serviceTabs.map((tab) => (
              <div key={tab.id}>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-gold-dark mb-2 font-sans">
                  {tab.label}
                </p>
                <ul className="space-y-2">
                  {services
                    .filter((s) => s.category === tab.id)
                    .map((service) => {
                      const Icon = getServiceIcon(service.id);
                      return (
                        <li key={service.id}>
                          <Link
                            href={`/services/${service.id}`}
                            onClick={close}
                            className="flex items-center gap-2 text-sm text-ink-muted hover:text-accent-gold-dark font-sans"
                          >
                            <Icon className="h-3.5 w-3.5 text-accent-gold shrink-0" />
                            {service.title}
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
            <Link
              href="/services"
              onClick={close}
              className="text-sm text-accent-gold-dark hover:underline font-sans"
            >
              View all services →
            </Link>
          </div>
        )}
      </li>
    );
  }

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-sm text-ink-muted hover:text-accent-gold-dark transition-colors font-sans"
        aria-expanded={open}
        aria-haspopup="true"
      >
        Services
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-full z-50 mt-3 w-[min(90vw,520px)] -translate-x-1/2 rounded-2xl border border-line bg-surface-card/98 backdrop-blur-xl p-4 shadow-card-hover"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {serviceTabs.map((tab) => (
                <div key={tab.id}>
                  <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-accent-gold-dark font-sans">
                    {categoryLabels[tab.id]}
                  </p>
                  <ul className="space-y-0.5">
                    {services
                      .filter((s) => s.category === tab.id)
                      .map((service) => {
                        const Icon = getServiceIcon(service.id);
                        return (
                          <li key={service.id}>
                            <Link
                              href={`/services/${service.id}`}
                              onClick={close}
                              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-ink-muted hover:bg-surface-raised hover:text-ink transition-colors font-sans"
                            >
                              <Icon className="h-4 w-4 text-accent-gold shrink-0" />
                              <span className="truncate">{service.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-line pt-3 text-center">
              <Link
                href="/services"
                onClick={close}
                className="text-sm font-medium text-accent-gold-dark hover:text-accent-gold font-sans"
              >
                View all services →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
