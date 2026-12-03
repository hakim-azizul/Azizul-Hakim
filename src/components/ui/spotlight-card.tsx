"use client";

import { useRef, type ComponentPropsWithoutRef, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** Card whose mouse-follow glow is written to --mx / --my in the event handler. */
export function SpotlightCard({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--mx", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    element.style.setProperty("--my", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn(
        "spotlight-card rounded-2xl border border-border bg-surface shadow-sm",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
