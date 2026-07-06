import Link from "next/link";
import { cn } from "@/lib/cn";

interface CardLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function CardLink({ href, children, className }: CardLinkProps) {
  return (
    <Link href={href} className={cn("card-link", className)}>
      {children}
    </Link>
  );
}
