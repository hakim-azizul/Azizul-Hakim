"use client";

import type { PointerEvent } from "react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

/**
 * Pointer-driven 3D tilt (max `limit` degrees) plus spotlight coordinates.
 * All DOM writes happen in handlers; no refs or MotionValues escape the hook,
 * which keeps it compatible with the React Compiler rules.
 */
export function useTilt(limit = 6) {
  const reduced = useReducedMotion();

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;

    element.style.setProperty("--ry", `${Math.max(-limit, Math.min(limit, px * limit * 2))}deg`);
    element.style.setProperty("--rx", `${Math.max(-limit, Math.min(limit, -py * limit * 2))}deg`);
    element.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    element.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };

  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  return { onPointerMove, onPointerLeave };
}
