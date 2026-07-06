import { PORTFOLIO_PAGE } from "@/content/pages/portfolio";
import { PORTFOLIO_TESTIMONIALS } from "@/content/testimonials";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3];

export function PortfolioTestimonialsSection() {
  const { testimonials } = PORTFOLIO_PAGE;

  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>{testimonials.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {testimonials.titleLead}{" "}
          <span className="accent">{testimonials.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid-tight">
        {PORTFOLIO_TESTIMONIALS.map((testimonial, index) => (
          <ScrollReveal key={testimonial.author} delay={DELAYS[index]}>
            <TestimonialCard
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
            />
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
