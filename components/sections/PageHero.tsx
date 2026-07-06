import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { BreadcrumbItem, PageHeroAction } from "@/types/content";

interface PageHeroProps {
  breadcrumb: BreadcrumbItem[];
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  actions?: PageHeroAction[];
}

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  actions,
}: PageHeroProps) {
  return (
    <div className="page-hero">
      <div className="page-hero-inner">
        <Breadcrumb items={breadcrumb} />
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1>{title}</h1>
        <p>{description}</p>
        {actions && actions.length > 0 ? (
          <div className="btn-group">
            {actions.map((action) => (
              <Button
                key={action.href}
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
