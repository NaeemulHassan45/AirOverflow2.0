import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import type { PricingTier, RevealDelay } from "@/types/content";
import { cn } from "@/lib/cn";

interface PricingCardProps extends PricingTier {
  delay?: RevealDelay;
}

const TIER_COLORS = {
  muted: "var(--muted)",
  purple: "var(--purple2)",
  cyan: "var(--cyan)",
} as const;

export function PricingCard({
  badge,
  tier,
  tierColor = "muted",
  price,
  period,
  description,
  features,
  cta,
  featured,
  priceColor,
  delay,
}: PricingCardProps) {
  return (
    <ScrollReveal delay={delay}>
      <div className={cn("pricing-card", featured && "featured")}>
        {badge ? <div className="pricing-badge">{badge}</div> : null}
        <div className="pricing-tier" style={{ color: TIER_COLORS[tierColor] }}>
          {tier}
        </div>
        <div
          className="pricing-price"
          style={priceColor === "purple" ? { color: "var(--purple2)" } : undefined}
        >
          {price}
        </div>
        <div className="pricing-period">{period}</div>
        <div className="pricing-desc">{description}</div>
        <div className="pricing-divider" />
        <ul className="pricing-features">
          {features.map((feature) => (
            <li key={feature.text}>
              <span className={feature.included ? "check" : "no"}>
                {feature.included ? "✓" : "—"}
              </span>
              {feature.text}
            </li>
          ))}
        </ul>
        <Button
          variant={cta.variant}
          href={cta.href}
          className="pricing-cta"
        >
          {cta.label}
        </Button>
      </div>
    </ScrollReveal>
  );
}
