import { CONTACT_PAGE } from "@/content/pages/contact";
import { SITE } from "@/content/site";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Section } from "@/components/sections/Section";
import { ContactForm } from "@/components/ui/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InfoBox } from "@/components/ui/InfoBox";
import { SectionTitle } from "@/components/ui/SectionTitle";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SITE.social.linkedin },
  { label: "Facebook", href: SITE.social.facebook },
  { label: "Instagram", href: SITE.social.instagram },
] as const;

export function ContactMainSection() {
  const { direct, form } = CONTACT_PAGE;

  return (
    <Section>
      <div className="col-2">
        <ScrollReveal direction="left">
          <Eyebrow>{direct.eyebrow}</Eyebrow>
          <SectionTitle>
            {direct.titleLead}{" "}
            <span className="accent">{direct.titleAccent}</span>
          </SectionTitle>
          <div className="contact-info-stack">
            <InfoBox label="Email">
              <div className="contact-info-value">
                <a href={`mailto:${SITE.email}`} className="contact-info-link">
                  {SITE.email}
                </a>
              </div>
            </InfoBox>
            <InfoBox label="Phone">
              <div className="contact-info-value">
                <a href={SITE.phoneHref} className="contact-info-link">
                  {SITE.phone}
                </a>
              </div>
            </InfoBox>
            <InfoBox label="Website">
              <div className="contact-info-value">
                <a
                  href={SITE.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-link"
                >
                  www.airoverflow.com
                </a>
              </div>
            </InfoBox>
            <InfoBox label="Headquarters">
              {SITE.address.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </InfoBox>
            <InfoBox label="Social Media">
              <div className="contact-socials">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link social-link--wide"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </InfoBox>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={2}>
          <Eyebrow>{form.eyebrow}</Eyebrow>
          <SectionTitle>
            {form.titleLead}{" "}
            <span className="accent">{form.titleAccent}</span>
          </SectionTitle>
          <div className="contact-form-panel">
            <ContactForm />
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
