import { STRATEGIC_PARTNERS } from "@/content/partners";
import { PARTNERS_PAGE } from "@/content/pages/partners";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { PartnerCard } from "@/components/ui/PartnerCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3];

export function PartnersStrategicSection() {
  const { partners } = PARTNERS_PAGE;

  return (
    <Section>
      <ScrollReveal>
        <Eyebrow>{partners.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {partners.titleLead}{" "}
          <span className="accent">{partners.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid-tight grid-3--loose">
        {STRATEGIC_PARTNERS.map((partner, index) => (
          <ScrollReveal key={partner.name} delay={DELAYS[index]}>
            <PartnerCard {...partner} />
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
