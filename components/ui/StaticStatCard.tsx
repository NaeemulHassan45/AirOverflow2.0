import { ScrollReveal } from "@/components/effects/ScrollReveal";
import type { RevealDelay } from "@/types/content";
import { cn } from "@/lib/cn";

interface StaticStatCardProps {
  display: React.ReactNode;
  label: string;
  sub?: string;
  delay?: RevealDelay;
  className?: string;
}

export function StaticStatCard({
  display,
  label,
  sub,
  delay,
  className,
}: StaticStatCardProps) {
  return (
    <ScrollReveal delay={delay} className="stat-card">
      <div className={cn("stat-num", className)}>{display}</div>
      <div className="stat-label">{label}</div>
      {sub ? <div className="stat-sub">{sub}</div> : null}
    </ScrollReveal>
  );
}
