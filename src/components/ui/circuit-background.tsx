"use client";

import { useEffect, useRef } from "react";
import { circuitConfig } from "@/data/background";
import { createCircuitEngine } from "@/lib/circuit-engine";

/** One fixed, full-viewport canvas behind the whole page. */
export function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = createCircuitEngine(canvas, circuitConfig);
    return () => engine.destroy();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
