"use client";

import { useEffect, useRef } from "react";
import { meshConfig } from "@/data/background";
import { createMeshEngine } from "@/lib/mesh-engine";

/** One fixed, full-viewport canvas behind the whole page. */
export function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = createMeshEngine(canvas, meshConfig);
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
