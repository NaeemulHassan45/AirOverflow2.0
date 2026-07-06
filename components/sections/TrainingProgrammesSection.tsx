import { TRAINING_PAGE } from "@/content/pages/training";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TrainingProgrammeCard } from "@/components/ui/TrainingProgrammeCard";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 1, 2, 1, 2];

export function TrainingProgrammesSection() {
  const { programmes } = TRAINING_PAGE;

  return (
    <Section>
      <ScrollReveal>
        <Eyebrow>{programmes.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {programmes.titleLead}{" "}
          <span className="accent">{programmes.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={2} className="section-grid-tight grid-2--loose">
        {programmes.items.map((programme, index) => (
          <ScrollReveal key={programme.title} delay={DELAYS[index]}>
            <TrainingProgrammeCard {...programme} />
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
