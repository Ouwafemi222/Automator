import { Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-raised/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="font-display text-lg font-semibold text-ink">ESU Automation</p>
            <p className="mt-1 text-sm text-ink-subtle font-sans">
              Automation Specialist · Make · n8n · Zapier · Voice AI
            </p>
          </div>

          <nav className="flex flex-wrap gap-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-muted hover:text-accent-gold-dark transition-colors font-sans"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/tools"
              className="text-sm text-ink-muted hover:text-accent-gold-dark transition-colors font-sans"
            >
              Tools
            </Link>
            <Link
              href="/services"
              className="text-sm text-ink-muted hover:text-accent-gold-dark transition-colors font-sans"
            >
              Services
            </Link>
          </nav>

          <div className="flex gap-4">
            {[
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              { icon: Github, href: "https://github.com", label: "GitHub" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink-muted hover:border-accent-gold hover:text-accent-gold-dark transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-ink-subtle font-sans">
          © {year} ESU Automation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
