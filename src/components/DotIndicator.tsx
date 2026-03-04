import { cn } from "@/lib/utils";

interface DotIndicatorProps {
  total: number;
  current: number;
  className?: string;
}

export function DotIndicator({ total, current, className }: DotIndicatorProps) {
  return (
    <div className={cn("flex items-center gap-1.5 justify-center", className)}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "w-2 h-2 rounded-full transition-all transition-base",
            i === current
              ? "bg-primary w-5"
              : "bg-surface-3"
          )}
        />
      ))}
    </div>
  );
}
