import { ABOUT_PAGE } from "@/content/pages/about";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionSub } from "@/components/ui/SectionSub";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 1, 2];

export function AboutCommunitySection() {
  const { community } = ABOUT_PAGE;

  return (
    <Section>
      <ScrollReveal>
        <Eyebrow>{community.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {community.titleLead}{" "}
          <span className="accent">{community.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <ScrollReveal delay={2}>
        <SectionSub>{community.description}</SectionSub>
      </ScrollReveal>
      <Grid cols={2} className="section-grid-tight">
        {community.boxes.map((box, index) => (
          <ScrollReveal key={box.label} delay={DELAYS[index]}>
            <InfoBox label={box.label}>{box.text}</InfoBox>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
