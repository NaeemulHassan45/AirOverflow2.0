import { HOME_SERVICES } from "@/content/services";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CardLink } from "@/components/ui/CardLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/sections/Section";
import { SectionSub } from "@/components/ui/SectionSub";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];

export function HomeServicesPreview() {
  return (
    <Section>
      <ScrollReveal>
        <Eyebrow>What We Do</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          Full-Spectrum <span className="accent">Cybersecurity</span> Services
        </SectionTitle>
      </ScrollReveal>
      <ScrollReveal delay={2}>
        <SectionSub>
          From finding your first exploitable weakness to training your team to
          respond when the next threat arrives.
        </SectionSub>
      </ScrollReveal>
      <Grid cols={3} className="section-grid">
        {HOME_SERVICES.map((service, index) => (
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
      <div className="section-cta">
        <Button variant="outline" href="/services">
          View All Services
        </Button>
      </div>
    </Section>
  );
}
