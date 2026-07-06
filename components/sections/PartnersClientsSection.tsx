import { CLIENT_GROUPS } from "@/content/partners";
import { PARTNERS_PAGE } from "@/content/pages/partners";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { ClientCard } from "@/components/ui/ClientCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/cn";
import type { RevealDelay } from "@/types/content";

const CARD_DELAYS: RevealDelay[] = [1, 2, 1, 2, 1];

export function PartnersClientsSection() {
  const { clients } = PARTNERS_PAGE;

  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>{clients.eyebrow}</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          {clients.titleLead}{" "}
          <span className="accent">{clients.titleAccent}</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={2} className="section-grid-tight grid-2--loose">
        {CLIENT_GROUPS.map((group) => (
          <div key={group.title}>
            <h3
              className={cn(
                "client-group-title",
                group.titleVariant === "cyan"
                  ? "client-group-title--cyan"
                  : "client-group-title--purple",
              )}
            >
              {group.title}
            </h3>
            <div className="client-card-stack">
              {group.clients.map((client, index) => (
                  <ScrollReveal
                    key={client.title}
                    delay={CARD_DELAYS[index]}
                  >
                    <ClientCard
                      title={client.title}
                      description={client.description}
                    />
                  </ScrollReveal>
                ))}
            </div>
          </div>
        ))}
      </Grid>
    </Section>
  );
}
