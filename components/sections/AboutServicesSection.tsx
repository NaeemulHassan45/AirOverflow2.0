import { ABOUT_PAGE } from "@/content/pages/about";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Card } from "@/components/ui/Card";
import { CardLink } from "@/components/ui/CardLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];

export function AboutServicesSection() {
  const { services } = ABOUT_PAGE;

  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>{services.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {services.titleLead}{" "}
          <span className="accent">{services.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid-tight">
        {services.cards.map((service, index) => (
          <ScrollReveal key={service.title} delay={DELAYS[index]}>
            <Card>
              <div className="card-icon">{service.icon}</div>
              <div className="card-title">{service.title}</div>
              <div className="card-desc">{service.description}</div>
              <CardLink href={service.href}>Learn More →</CardLink>
            </Card>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
