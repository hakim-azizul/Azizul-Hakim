"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

export interface ScrollController {
  isSmooth: boolean;
  scrollTo: (selector: string) => void;
}

const ScrollContext = createContext<ScrollController | null>(null);

/** Consumers fall back to native scrolling when no smooth controller exists. */
export function useSmoothScroll(): ScrollController | null {
  return useContext(ScrollContext);
}

/** Lenis provider; skipped entirely for reduced-motion users. */
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    let frame = 0;

    const animate = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [reduced]);

  const controller = useMemo<ScrollController>(
    () => ({
      isSmooth: !reduced,
      scrollTo: (selector) => {
        const lenis = lenisRef.current;
        if (lenis && !reduced) {
          lenis.scrollTo(selector, { offset: -88 });
          return;
        }
        const target = document.querySelector<HTMLElement>(selector);
        target?.scrollIntoView({ behavior: "auto", block: "start" });
      },
    }),
    [reduced],
  );

  return <ScrollContext.Provider value={controller}>{children}</ScrollContext.Provider>;
}
