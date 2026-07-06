import { SERVICES_PAGE } from "@/content/pages/services";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { InfoBox } from "@/components/ui/InfoBox";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/sections/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 1, 2];

export function ServicesWhySection() {
  const { why } = SERVICES_PAGE;

  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>{why.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {why.titleLead}{" "}
          <span className="accent">{why.titleAccent}</span> {why.titleRest}
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={2} className="grid-2--loose section-grid">
        {why.boxes.map((box, index) => (
          <ScrollReveal key={box.label} delay={DELAYS[index]}>
            <InfoBox label={box.label}>{box.text}</InfoBox>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
