import { cn } from "@/lib/cn";

interface TagsRowProps {
  children: React.ReactNode;
  className?: string;
}

export function TagsRow({ children, className }: TagsRowProps) {
  return <div className={cn("tags-row", className)}>{children}</div>;
}
