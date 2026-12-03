import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  accent?: boolean;
  className?: string;
}

/** Compact label for technologies; icon and text stay vertically centred. */
export function TechBadge({
  children,
  icon,
  accent = false,
  className,
}: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium",
        accent
          ? "border-accent/30 bg-accent/10 text-accent"
          : "border-border bg-elevated text-muted-foreground",
        className,
      )}
    >
      {icon ? <span className="flex size-3.5 items-center justify-center">{icon}</span> : null}
      {children}
    </span>
  );
}
