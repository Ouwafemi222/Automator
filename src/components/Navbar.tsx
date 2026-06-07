"use client";

import { motion } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import ServicesDropdown from "./ServicesDropdown";
import ToolsDropdown from "./ToolsDropdown";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/95 backdrop-blur-xl border-b border-line shadow-card"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-gold/15 border border-accent-gold/35 group-hover:bg-accent-gold/25 transition-colors">
            <Zap className="h-4 w-4 text-accent-gold-dark" />
          </span>
          <span className="font-display text-lg font-semibold text-ink tracking-tight">
            ESU<span className="text-accent-gold">.</span>Automation
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="/#about"
              className="text-sm text-ink-muted hover:text-accent-gold-dark transition-colors font-sans"
            >
              About
            </Link>
          </li>
          <ToolsDropdown />
          <ServicesDropdown />
          {navLinks.slice(1).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-ink-muted hover:text-accent-gold-dark transition-colors font-sans"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className="hidden md:inline-flex items-center rounded-full bg-accent-gold px-5 py-2.5 text-sm font-semibold text-surface-card hover:bg-accent-gold-dark transition-colors font-sans"
        >
          Book a Call
        </Link>

        <button
          type="button"
          className="md:hidden p-2 text-ink-muted"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0 }}
          className="md:hidden border-t border-line bg-surface-card/98 backdrop-blur-xl px-5 pb-6"
        >
          <ul className="flex flex-col gap-4 pt-4">
            <li>
              <Link
                href="/#about"
                className="text-ink-muted hover:text-accent-gold-dark font-sans"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
            </li>
            <ToolsDropdown variant="mobile" onNavigate={() => setOpen(false)} />
            <ServicesDropdown
              variant="mobile"
              onNavigate={() => setOpen(false)}
            />
            {navLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ink-muted hover:text-accent-gold-dark font-sans"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#contact"
                className="inline-flex w-full justify-center rounded-full bg-accent-gold px-5 py-3 text-sm font-semibold text-surface-card font-sans"
                onClick={() => setOpen(false)}
              >
                Book a Call
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
