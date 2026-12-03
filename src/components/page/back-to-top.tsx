"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

/** Scrolls to the hero through Lenis, with the provider's native fallback. */
export function BackToTop() {
  const scroll = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => {
        scroll?.scrollTo("#home");
        window.history.replaceState(null, "", "#home");
      }}
      aria-label="Back to top"
      className="focus-ring inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-muted-foreground transition-colors duration-fast hover:text-accent"
    >
      <ArrowUp className="size-4 text-accent" aria-hidden="true" />
      Back to top
    </button>
  );
}
