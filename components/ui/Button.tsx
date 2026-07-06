import Link from "next/link";
import { cn } from "@/lib/cn";

interface ButtonProps {
  variant: "primary" | "outline";
  href: string;
  children: React.ReactNode;
  className?: string;
}

function isExternalHref(href: string): boolean {
  return (
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:")
  );
}

export function Button({ variant, href, children, className }: ButtonProps) {
  const classes = cn(
    variant === "primary" ? "btn-primary" : "btn-outline",
    className,
  );

  if (isExternalHref(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
