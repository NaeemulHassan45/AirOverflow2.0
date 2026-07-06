import { Card } from "@/components/ui/Card";

interface IconCardProps {
  icon?: string;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export function IconCard({
  icon,
  title,
  description,
  className,
  children,
}: IconCardProps) {
  return (
    <Card className={className}>
      {children}
      {icon ? <div className="card-icon">{icon}</div> : null}
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
    </Card>
  );
}
