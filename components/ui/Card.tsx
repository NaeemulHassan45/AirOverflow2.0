import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
  dashed?: boolean;
}

export function Card({ children, className, featured, dashed }: CardProps) {
  return (
    <div
      className={cn(
        "card",
        featured && "card--featured",
        dashed && "card--dashed",
        className,
      )}
    >
      {children}
    </div>
  );
}
