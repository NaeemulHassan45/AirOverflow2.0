import { HOME_PRODUCTS } from "@/content/products";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { CardLink } from "@/components/ui/CardLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Grid } from "@/components/ui/Grid";
import { Section } from "@/components/sections/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import type { RevealDelay } from "@/types/content";

const DELAYS: RevealDelay[] = [1, 2, 3, 1, 2, 3];

export function HomeProductsPreview() {
  return (
    <Section alt>
      <ScrollReveal>
        <Eyebrow>Our Products</Eyebrow>
      </ScrollReveal>
      <ScrollReveal delay={1}>
        <SectionTitle>
          Purpose-Built <span className="accent">Security Platforms</span>
        </SectionTitle>
      </ScrollReveal>
      <Grid cols={3} className="section-grid">
        {HOME_PRODUCTS.map((product, index) => (
          <ScrollReveal key={product.title} delay={DELAYS[index]}>
            <Card featured={product.featured} dashed={product.placeholder}>
              {product.placeholder ? (
                <div className="card-plus" aria-hidden="true">
                  +
                </div>
              ) : null}
              {product.tags ? (
                <TagsRow className="tags-row--card">
                  {product.tags.map((tag) => (
                    <Tag key={tag.label} variant={tag.variant}>
                      {tag.label}
                    </Tag>
                  ))}
                </TagsRow>
              ) : null}
              <div
                className={
                  product.placeholder ? "card-title" : "card-title card-title--lg"
                }
              >
                {product.title}
              </div>
              <div className="card-desc">{product.description}</div>
              <CardLink
                href={product.href}
                className={product.placeholder ? "card-link--spaced" : undefined}
              >
                {product.placeholder
                  ? "Get Early Access →"
                  : `Explore ${product.title} →`}
              </CardLink>
            </Card>
          </ScrollReveal>
        ))}
      </Grid>
    </Section>
  );
}
