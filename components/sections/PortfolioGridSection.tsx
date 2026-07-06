import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { PortfolioCard } from "@/components/ui/PortfolioCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/cn";
import type { PortfolioItem, RevealDelay } from "@/types/content";

interface PortfolioGridSectionProps {
  alt?: boolean;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  items: PortfolioItem[];
  cols: 2 | 3;
  gridClassName?: string;
  delays: RevealDelay[];
}

export function PortfolioGridSection({
  alt,
  eyebrow,
  titleLead,
  titleAccent,
  items,
  cols,
  gridClassName,
  delays,
}: PortfolioGridSectionProps) {
  return (
    <Section alt={alt}>
      <ScrollReveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {titleLead}{" "}
          <span className="accent">{titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid
        cols={cols}
        className={cn("section-grid-medium", gridClassName)}
      >
        {items.map((item, index) => (
          <ScrollReveal key={item.title} delay={delays[index]}>
            <PortfolioCard {...item} />
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
