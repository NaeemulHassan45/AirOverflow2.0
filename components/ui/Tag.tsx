import { cn } from "@/lib/cn";

interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "cyan" | "red";
}

export function Tag({ children, variant = "default" }: TagProps) {
  return (
    <span
      className={cn(
        "tag",
        variant === "cyan" && "tag-cyan",
        variant === "red" && "tag-red",
      )}
    >
      {children}
    </span>
  );
}
