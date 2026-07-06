import { cn } from "@/lib/cn";

type GridCols = 2 | 3 | 4;

const GRID_CLASS: Record<GridCols, string> = {
  2: "grid-2",
  3: "grid-3",
  4: "grid-4",
};

interface GridProps {
  cols: GridCols;
  children: React.ReactNode;
  className?: string;
}

export function Grid({ cols, children, className }: GridProps) {
  return (
    <div className={cn(GRID_CLASS[cols], className)}>{children}</div>
  );
}
