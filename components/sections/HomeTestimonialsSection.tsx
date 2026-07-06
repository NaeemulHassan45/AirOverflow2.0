import { HOME_TESTIMONIALS } from "@/content/testimonials";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/sections/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3];

export function HomeTestimonialsSection() {
  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>What Clients Say</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          Trusted by <span className="accent">Leaders</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid">
        {HOME_TESTIMONIALS.map((testimonial, index) => (
          <ScrollReveal key={testimonial.author} delay={DELAYS[index]}>
            <TestimonialCard
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
            />
          </ScrollReveal>
        ))}
      </Grid>
      <div className="section-cta">
        <Button variant="outline" href="/portfolio">
          View Portfolio
        </Button>
      </div>
    </Section>
  );
}
