import { CONTACT_PAGE } from "@/content/pages/contact";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3];

export function ContactExpectationsSection() {
  const { expectations } = CONTACT_PAGE;

  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>{expectations.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {expectations.titleLead}{" "}
          <span className="accent">{expectations.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid-medium grid-3--training">
        {expectations.items.map((item, index) => (
          <ScrollReveal key={item.label} delay={DELAYS[index]}>
            <InfoBox label={item.label}>{item.text}</InfoBox>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
