"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { automationTools, toolCategories, categoryLabels } from "@/lib/automation-tools";
import { getToolIcon } from "@/lib/tool-icons";

interface ToolsDropdownProps {
  onNavigate?: () => void;
  variant?: "desktop" | "mobile";
}

export default function ToolsDropdown({
  onNavigate,
  variant = "desktop",
}: ToolsDropdownProps) {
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
          Tools
          <ChevronDown
            className={`h-4 w-4 transition-transform ${mobileExpanded ? "rotate-180" : ""}`}
          />
        </button>
        {mobileExpanded && (
          <div className="mt-3 space-y-4 pl-2 border-l border-line max-h-[60vh] overflow-y-auto">
            {toolCategories.map((tab) => (
              <div key={tab.id}>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-gold-dark mb-2 font-sans">
                  {tab.label}
                </p>
                <ul className="space-y-2">
                  {automationTools
                    .filter((t) => t.category === tab.id)
                    .map((tool) => {
                      const Icon = getToolIcon(tool.id);
                      return (
                        <li key={tool.id}>
                          <Link
                            href={`/tools/${tool.id}`}
                            onClick={close}
                            className="flex items-center gap-2 text-sm text-ink-muted hover:text-accent-gold-dark font-sans"
                          >
                            <Icon className="h-3.5 w-3.5 text-accent-gold shrink-0" />
                            {tool.name}
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
            <Link
              href="/tools"
              onClick={close}
              className="text-sm text-accent-gold-dark hover:underline font-sans"
            >
              View all tools →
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
        Tools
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
            className="absolute left-0 top-full z-50 mt-3 w-[min(92vw,640px)] rounded-2xl border border-line bg-surface-card/98 backdrop-blur-xl p-4 shadow-card-hover max-h-[min(70vh,520px)] overflow-y-auto"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {toolCategories.map((tab) => (
                <div key={tab.id}>
                  <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-accent-gold-dark font-sans">
                    {categoryLabels[tab.id]}
                  </p>
                  <ul className="space-y-0.5">
                    {automationTools
                      .filter((t) => t.category === tab.id)
                      .map((tool) => {
                        const Icon = getToolIcon(tool.id);
                        return (
                          <li key={tool.id}>
                            <Link
                              href={`/tools/${tool.id}`}
                              onClick={close}
                              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-ink-muted hover:bg-surface-raised hover:text-ink transition-colors font-sans"
                            >
                              <Icon className="h-4 w-4 text-accent-gold shrink-0" />
                              <span className="truncate">{tool.name}</span>
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-line pt-3 text-center sticky bottom-0 bg-surface-card/98">
              <Link
                href="/tools"
                onClick={close}
                className="text-sm font-medium text-accent-gold-dark hover:text-accent-gold font-sans"
              >
                View all tools →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
