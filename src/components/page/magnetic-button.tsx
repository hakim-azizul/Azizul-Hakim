"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { MouseEvent, PointerEvent, ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

/** Primary CTA with a subtle pointer-follow effect, capped at 8px. */
export function MagneticButton({
  href,
  children,
  className,
  mode = "scroll",
  target,
  rel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  mode?: "scroll" | "link";
  target?: string;
  rel?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });
  const reduced = useReducedMotion();
  const scroll = useSmoothScroll();

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - bounds.left - bounds.width / 2) * 0.18;
    const dy = (event.clientY - bounds.top - bounds.height / 2) * 0.18;
    x.set(Math.max(-8, Math.min(8, dx)));
    y.set(Math.max(-8, Math.min(8, dy)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (mode === "link") return;
    event.preventDefault();
    scroll?.scrollTo(href);
    window.history.replaceState(null, "", href);
  };

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={reduced ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.a>
  );
}
