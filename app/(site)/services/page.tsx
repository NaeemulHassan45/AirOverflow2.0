import type { Metadata } from "next";
import { CTA_DEFAULT } from "@/content/cta-presets";
import { SERVICES_PAGE } from "@/content/pages/services";
import { SERVICES_HUB_CARDS } from "@/content/services";
import { CtaStrip } from "@/components/sections/CtaStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ScanlineDivider } from "@/components/sections/ScanlineDivider";
import { Section } from "@/components/sections/Section";
import { ServicesWhySection } from "@/components/sections/ServicesWhySection";
import { Grid } from "@/components/ui/Grid";
import { ServiceHubCard } from "@/components/ui/ServiceHubCard";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AirOverflow delivers VAPT, Red Teaming, DFIR, Malware Analysis, Cybersecurity Training and Secure Code Review globally.",
};

export default function ServicesPage() {
  const { hero } = SERVICES_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}{" "}
            <span className="accent">{hero.titleAccent}</span>
            <br />
            {hero.titleRest}
          </>
        }
        description={hero.description}
      />

      <Section>
        <Grid cols={2} className="grid-2--loose">
          {SERVICES_HUB_CARDS.map((service) => (
            <ServiceHubCard key={service.title} {...service} />
          ))}
        </Grid>
      </Section>

      <ScanlineDivider />
      <ServicesWhySection />

      <Section>
        <CtaStrip {...CTA_DEFAULT} />
      </Section>
    </>
  );
}
