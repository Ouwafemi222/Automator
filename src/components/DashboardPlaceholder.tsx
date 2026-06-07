import type { PortfolioProject } from "@/lib/data";

interface DashboardPlaceholderProps {
  category: PortfolioProject["category"];
  imagePath: string;
}

export default function DashboardPlaceholder({
  category,
  imagePath,
}: DashboardPlaceholderProps) {
  const labels: Record<string, string> = {
    n8n: "n8n Workflow",
    ai: "AI Automation",
    voice: "Voice AI Console",
    crm: "CRM Pipeline",
    zapier: "Zapier Automation",
  };

  const label = labels[category] ?? "Dashboard";

  return (
    <div className="absolute inset-0 flex flex-col bg-surface-raised p-4">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="h-2 w-2 rounded-full bg-red-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-accent-gold/80" />
        <span className="ml-2 text-[10px] font-sans text-ink-subtle">{label}</span>
      </div>

      <div className="flex-1 grid grid-cols-12 grid-rows-6 gap-1.5 min-h-0">
        {category === "n8n" || category === "ai" ? (
          <>
            <div className="col-span-3 row-span-2 rounded border border-accent-gold/30 bg-accent-gold/10 flex items-center justify-center text-[8px] text-accent-gold-dark font-sans">
              Webhook
            </div>
            <div className="col-span-3 row-span-2 col-start-5 rounded border border-accent-bronze/30 bg-accent-bronze/10 flex items-center justify-center text-[8px] text-accent-bronze font-sans">
              API
            </div>
            <div className="col-span-3 row-span-2 col-start-9 rounded border border-accent-copper/30 bg-accent-copper/10 flex items-center justify-center text-[8px] text-accent-copper font-sans">
              DB
            </div>
            <div className="col-span-12 row-span-4 row-start-3 rounded border border-line bg-surface-card relative overflow-hidden">
              <svg className="absolute inset-0 w-full h-full opacity-40" aria-hidden>
                <line x1="15%" y1="25%" x2="45%" y2="25%" stroke="#B8956A" strokeWidth="1" />
                <line x1="45%" y1="25%" x2="75%" y2="25%" stroke="#A67C52" strokeWidth="1" />
                <line x1="45%" y1="25%" x2="45%" y2="65%" stroke="#C9A86C" strokeWidth="1" />
              </svg>
            </div>
          </>
        ) : (
          <>
            <div className="col-span-3 row-span-6 rounded border border-line bg-surface-card p-2 space-y-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-2 rounded-sm ${i === 1 ? "bg-accent-gold/40 w-full" : "bg-line w-4/5"}`}
                />
              ))}
            </div>
            <div className="col-span-6 row-span-3 rounded border border-line bg-surface-card p-2">
              <div className="flex items-end gap-1 h-full">
                {[40, 65, 45, 80, 55, 70].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-accent-gold-dark/50 to-accent-gold/30"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-3 row-span-3 rounded border border-line bg-surface-card" />
            <div className="col-span-9 row-span-3 rounded border border-line bg-surface-card p-2">
              <div className="grid grid-cols-4 gap-1 h-full">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="rounded bg-line/80" />
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <p className="mt-2 text-center text-[9px] text-ink-subtle font-sans truncate">
        Drop: {imagePath}
      </p>
    </div>
  );
}
