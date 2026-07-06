import { ScrollReveal } from "@/components/effects/ScrollReveal";
import type { RevealDelay } from "@/types/content";

interface ComplianceGridProps {
  items: string[];
}

const DELAYS: RevealDelay[] = [1, 2, 3, 4, 1, 2, 3, 4];

export function ComplianceGrid({ items }: ComplianceGridProps) {
  return (
    <div className="compliance-grid">
      {items.map((item, index) => (
        <ScrollReveal key={item} delay={DELAYS[index % DELAYS.length]}>
          <div className="compliance-pill">{item}</div>
        </ScrollReveal>
      ))}
    </div>
  );
}
