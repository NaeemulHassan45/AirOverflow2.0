import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroBadge } from "@/components/ui/HeroBadge";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import type { BreadcrumbItem, PageHeroAction } from "@/types/content";

interface DetailPageHeroProps {
  breadcrumb: BreadcrumbItem[];
  badge?: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  description: string;
  tags?: string[];
  actions?: PageHeroAction[];
}

export function DetailPageHero({
  breadcrumb,
  badge,
  eyebrow,
  title,
  subtitle,
  description,
  tags,
  actions,
}: DetailPageHeroProps) {
  return (
    <div className="page-hero">
      <div className="page-hero-inner">
        <Breadcrumb items={breadcrumb} />
        {badge ? <HeroBadge>{badge}</HeroBadge> : null}
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1>{title}</h1>
        {subtitle ? <p className="page-hero-subtitle">{subtitle}</p> : null}
        <p>{description}</p>
        {tags && tags.length > 0 ? (
          <TagsRow>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagsRow>
        ) : null}
        {actions && actions.length > 0 ? (
          <div className="btn-group">
            {actions.map((action) => (
              <Button
                key={`${action.href}-${action.label}`}
                variant={action.variant}
                href={action.href}
              >
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
