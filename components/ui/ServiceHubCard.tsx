import Link from "next/link";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Card } from "@/components/ui/Card";
import { CardLink } from "@/components/ui/CardLink";
import { Tag } from "@/components/ui/Tag";
import { TagsRow } from "@/components/ui/TagsRow";
import type { ServiceHubCard } from "@/types/content";

type ServiceHubCardProps = ServiceHubCard;

function HubCardContent({
  icon,
  title,
  description,
  linkLabel,
  tags,
}: Pick<
  ServiceHubCard,
  "icon" | "title" | "description" | "linkLabel" | "tags"
>) {
  return (
    <>
      <div className="card-icon">{icon}</div>
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
      <TagsRow>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagsRow>
      <span className="card-link card-link--hub">{linkLabel}</span>
    </>
  );
}

export function ServiceHubCard({
  icon,
  title,
  description,
  href,
  linkLabel,
  tags,
  linked = true,
}: ServiceHubCardProps) {
  if (linked) {
    return (
      <Link href={href} className="card card--link">
        <HubCardContent
          icon={icon}
          title={title}
          description={description}
          linkLabel={linkLabel}
          tags={tags}
        />
      </Link>
    );
  }

  return (
    <ScrollReveal>
      <Card>
        <div className="card-icon">{icon}</div>
        <div className="card-title">{title}</div>
        <div className="card-desc">{description}</div>
        <TagsRow>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </TagsRow>
        <CardLink href={href} className="card-link--hub">
          {linkLabel}
        </CardLink>
      </Card>
    </ScrollReveal>
  );
}
