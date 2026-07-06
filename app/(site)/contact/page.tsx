import type { Metadata } from "next";
import { CONTACT_PAGE } from "@/content/pages/contact";
import { ContactExpectationsSection } from "@/components/sections/ContactExpectationsSection";
import { ContactMainSection } from "@/components/sections/ContactMainSection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Contact AirOverflow — Get a Free Consultation",
  description:
    "Contact AirOverflow for VAPT, red teaming, incident response, malware analysis, training, Vortex, or Arena. Global cybersecurity firm — we respond within 24 hours.",
};

export default function ContactPage() {
  const { hero } = CONTACT_PAGE;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleLead}{" "}
            <span className="accent">{hero.titleAccent}</span>
          </>
        }
        description={hero.description}
      />

      <ContactMainSection />
      <ContactExpectationsSection />
    </>
  );
}
