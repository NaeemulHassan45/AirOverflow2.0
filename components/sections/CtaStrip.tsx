import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CtaStripContent } from "@/types/content";

type CtaStripProps = CtaStripContent;

export function CtaStrip({
  eyebrow,
  title,
  description,
  primary,
  secondary,
}: CtaStripProps) {
  return (
    <ScrollReveal>
      <div className="cta-strip">
        {eyebrow ? (
          <Eyebrow className="cta-eyebrow">{eyebrow}</Eyebrow>
        ) : null}
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="cta-actions">
          <Button variant="primary" href={primary.href}>
            {primary.label}
          </Button>
          {secondary ? (
            <Button variant="outline" href={secondary.href}>
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </div>
    </ScrollReveal>
  );
}
