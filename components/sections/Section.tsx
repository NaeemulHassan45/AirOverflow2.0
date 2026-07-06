import { cn } from "@/lib/cn";

interface SectionProps {
  alt?: boolean;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Section({ alt, children, className, id }: SectionProps) {
  return (
    <div id={id} className={cn("section", alt && "section-alt", className)}>
      <div className="inner">{children}</div>
    </div>
  );
}
