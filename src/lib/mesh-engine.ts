import type { MeshConfig } from "@/data/background";

type Rgb = [number, number, number];

interface MeshNode {
  hx: number;
  hy: number;
  ph: number;
  x: number;
  y: number;
  n: number;
  hub: boolean;
}

type MeshEdge = [number, number];

interface MeshLayer {
  nodes: MeshNode[];
  edges: MeshEdge[];
  adj: number[][];
}

interface Wave {
  dist: Int16Array;
  t: number;
}

interface Signal {
  a: number;
  b: number;
  t0: number;
}

export interface MeshEngineHandle {
  destroy(): void;
  refreshTheme(): void;
}

const TAU = Math.PI * 2;
const INTERACTIVE =
  'a,button,input,textarea,select,summary,[role="button"],[data-no-mesh]';

function readRgb(variable: string, fallback: string): Rgb {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
  const parsed = raw.split(",").map(Number);
  if (parsed.length === 3 && parsed.every(Number.isFinite)) {
    return [parsed[0], parsed[1], parsed[2]];
  }
  const values = fallback.split(",").map(Number);
  return [values[0], values[1], values[2]];
}

function rgba(rgb: Rgb, alpha: number): string {
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;
}

function mix(a: Rgb, b: Rgb, amount: number): Rgb {
  return [
    Math.round(a[0] + (b[0] - a[0]) * amount),
    Math.round(a[1] + (b[1] - a[1]) * amount),
    Math.round(a[2] + (b[2] - a[2]) * amount),
  ];
}

function buildLayer(cell: number, links: number, width: number, height: number): MeshLayer {
  const nodes: MeshNode[] = [];
  const edges: MeshEdge[] = [];
  const adj: number[][] = [];
  const columns = Math.ceil(width / cell) + 1;
  const rows = Math.ceil(height / cell) + 1;
  const seen = new Set<string>();

  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      nodes.push({
        hx: column * cell - cell / 2 + (Math.random() - 0.5) * cell * 0.7,
        hy: row * cell - cell / 2 + (Math.random() - 0.5) * cell * 0.7,
        ph: Math.random() * 6.28,
        x: 0,
        y: 0,
        n: 0,
        hub: false,
      });
    }
  }

  for (let index = 0; index < nodes.length; index++) adj[index] = [];

  for (let index = 0; index < nodes.length; index++) {
    const source = nodes[index];
    const candidates: Array<{ index: number; distance: number }> = [];
    for (let other = 0; other < nodes.length; other++) {
      if (other === index) continue;
      const target = nodes[other];
      candidates.push({
        index: other,
        distance: Math.hypot(source.hx - target.hx, source.hy - target.hy),
      });
    }
    candidates.sort((a, b) => a.distance - b.distance);
    for (const candidate of candidates.slice(0, links)) {
      const key = `${Math.min(index, candidate.index)}-${Math.max(index, candidate.index)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([index, candidate.index]);
      adj[index].push(candidate.index);
      adj[candidate.index].push(index);
    }
  }

  for (let index = 0; index < nodes.length; index++) {
    nodes[index].hub = adj[index].length >= 5;
  }

  return { nodes, edges, adj };
}

function breadthFirst(layer: MeshLayer, start: number): Int16Array {
  const distance = new Int16Array(layer.nodes.length).fill(999);
  const queue = [start];
  distance[start] = 0;
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head];
    const neighbours = layer.adj[current];
    for (let index = 0; index < neighbours.length; index++) {
      const next = neighbours[index];
      if (distance[next] === 999) {
        distance[next] = distance[current] + 1;
        queue.push(next);
      }
    }
  }
  return distance;
}

/** Framework-free canvas engine. All mutable state is closed over here. */
export function createMeshEngine(
  canvas: HTMLCanvasElement,
  config: MeshConfig,
): MeshEngineHandle {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy() {}, refreshTheme() {} };

  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reducedQuery.matches;
  let dot = readRgb("--mesh-dot-rgb", "237,237,237");
  let accent = readRgb("--mesh-acc-rgb", "52,211,153");

  let width = 0;
  let height = 0;
  let mobile = false;
  let front = buildLayer(1, 1, 1, 1);
  let back = buildLayer(1, 1, 1, 1);
  let waves: Wave[] = [];
  let signals: Signal[] = [];
  let frameId = 0;
  let resizeTimer = 0;
  let running = false;
  let hasPointer = false;

  const smooth = { x: 0, y: 0, s: 0 };
  const target = { x: 0, y: 0, s: 0 };

  function drawFrame(now: number): void {
    ctx!.clearRect(0, 0, width, height);
    if (reduced) {
      drawStatic();
      return;
    }

    const frontX = (smooth.x - width / 2) * 0.02;
    const frontY = (smooth.y - height / 2) * 0.02;
    const backX = -(smooth.x - width / 2) * 0.05;
    const backY = -(smooth.y - height / 2) * 0.05;

    drawLayer(back, now, false, backX, backY, 0.55);
    drawLayer(front, now, true, frontX, frontY, 1);
    drawSignals(now, frontX, frontY);

    const glow = ctx!.createRadialGradient(smooth.x, smooth.y, 0, smooth.x, smooth.y, 110);
    glow.addColorStop(0, rgba(accent, config.intensity * 0.14 * smooth.s));
    glow.addColorStop(1, rgba(accent, 0));
    ctx!.fillStyle = glow;
    ctx!.fillRect(smooth.x - 110, smooth.y - 110, 220, 220);
  }

  function drawStatic(): void {
    ctx!.clearRect(0, 0, width, height);
    ctx!.lineWidth = 1;
    ctx!.beginPath();
    for (const edge of front.edges) {
      const a = front.nodes[edge[0]];
      const b = front.nodes[edge[1]];
      ctx!.moveTo(a.hx, a.hy);
      ctx!.lineTo(b.hx, b.hy);
    }
    ctx!.strokeStyle = rgba(dot, config.intensity * 0.14);
    ctx!.stroke();

    ctx!.beginPath();
    for (const node of front.nodes) {
      const radius = node.hub ? 2.4 : 1.6;
      ctx!.moveTo(node.hx + radius, node.hy);
      ctx!.arc(node.hx, node.hy, radius, 0, TAU);
    }
    ctx!.fillStyle = rgba(dot, config.intensity * 0.35);
    ctx!.fill();
  }

  function drawLayer(
    layer: MeshLayer,
    now: number,
    isFront: boolean,
    offsetX: number,
    offsetY: number,
    alphaMultiplier: number,
  ): void {
    const nodes = layer.nodes;
    const pointerX = smooth.x - offsetX;
    const pointerY = smooth.y - offsetY;
    const reach = config.reach;
    const intensity = config.intensity;

    ctx!.save();
    ctx!.translate(offsetX, offsetY);

    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index];
      let x = node.hx + Math.sin(now * 0.0004 + node.ph) * 8;
      let y = node.hy + Math.cos(now * 0.0005 + node.ph * 1.3) * 8;
      const dx = pointerX - x;
      const dy = pointerY - y;
      const distance = Math.hypot(dx, dy);
      if (distance < reach && distance > 1) {
        const pull = Math.pow(1 - distance / reach, 2) * (isFront ? 26 : 12) * smooth.s;
        x += (dx / distance) * pull;
        y += (dy / distance) * pull;
      }
      node.x = x;
      node.y = y;
      node.n = Math.max(0, 1 - Math.hypot(pointerX - x, pointerY - y) / reach) * smooth.s;

      if (isFront) {
        for (let waveIndex = 0; waveIndex < waves.length; waveIndex++) {
          const wave = waves[waveIndex];
          const age = now - wave.t;
          const delta = wave.dist[index] - age / 70;
          if (delta > -3 && delta < 1.5) {
            const brightness =
              Math.exp((-delta * delta) / 1.2) * Math.max(0, 1 - age / 2400);
            if (brightness > node.n) node.n = brightness;
          }
        }
      }
    }

    ctx!.lineWidth = 1;
    ctx!.beginPath();
    for (const edge of layer.edges) {
      const a = nodes[edge[0]];
      const b = nodes[edge[1]];
      if (a.n < 0.02 && b.n < 0.02) {
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
      }
    }
    ctx!.strokeStyle = rgba(dot, intensity * alphaMultiplier * 0.14);
    ctx!.stroke();

    for (const edge of layer.edges) {
      const a = nodes[edge[0]];
      const b = nodes[edge[1]];
      if (a.n < 0.02 && b.n < 0.02) continue;
      const proximity = Math.max(a.n, b.n);
      ctx!.beginPath();
      ctx!.moveTo(a.x, a.y);
      ctx!.lineTo(b.x, b.y);
      ctx!.strokeStyle = rgba(
        mix(dot, accent, proximity),
        intensity * alphaMultiplier * (0.14 + proximity * 0.6),
      );
      ctx!.stroke();
    }

    ctx!.beginPath();
    for (const node of nodes) {
      if (node.n >= 0.02 || node.hub) continue;
      const radius = 1.6 + node.n * 1.6;
      ctx!.moveTo(node.x + radius, node.y);
      ctx!.arc(node.x, node.y, radius, 0, TAU);
    }
    ctx!.fillStyle = rgba(dot, intensity * alphaMultiplier * 0.35);
    ctx!.fill();

    for (const node of nodes) {
      if (node.n < 0.02 && !node.hub) continue;
      const radius = (node.hub ? 2.4 : 1.6) + node.n * 1.6;
      ctx!.beginPath();
      ctx!.arc(node.x, node.y, radius, 0, TAU);
      ctx!.fillStyle = rgba(
        mix(dot, accent, node.n),
        intensity * alphaMultiplier * (0.35 + node.n * 0.6),
      );
      ctx!.fill();

      if (isFront && node.hub) {
        const phase = (now * 0.0005 + node.ph) % 1;
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, 3 + phase * 16, 0, TAU);
        ctx!.strokeStyle = rgba(accent, intensity * (1 - phase) * 0.3);
        ctx!.stroke();
      }
    }

    ctx!.restore();
  }

  function drawSignals(now: number, offsetX: number, offsetY: number): void {
    if (signals.length === 0) return;
    const nodes = front.nodes;
    const pointerX = smooth.x - offsetX;
    const pointerY = smooth.y - offsetY;

    ctx!.save();
    ctx!.translate(offsetX, offsetY);
    for (const signal of signals) {
      let progress = (now - signal.t0) / 650;
      if (progress >= 1) {
        const neighbours = front.adj[signal.b];
        let next = -1;
        let count = 0;
        for (const candidate of neighbours) {
          if (candidate === signal.a) continue;
          count++;
          if (Math.random() <= 1 / count) next = candidate;
        }
        if (next === -1) {
          const start = Math.floor(Math.random() * nodes.length);
          signal.a = start;
          signal.b = front.adj[start].length
            ? front.adj[start][Math.floor(Math.random() * front.adj[start].length)]
            : start;
          signal.t0 = now;
          progress = 0;
        } else {
          if (smooth.s > 0.3 && Math.random() < 0.55) {
            let best = next;
            let bestDistance = Infinity;
            for (const candidate of neighbours) {
              if (candidate === signal.a) continue;
              const node = nodes[candidate];
              const distance = Math.hypot(node.x - pointerX, node.y - pointerY);
              if (distance < bestDistance) {
                bestDistance = distance;
                best = candidate;
              }
            }
            next = best;
          }
          signal.a = signal.b;
          signal.b = next;
          signal.t0 = now;
          progress = 0;
        }
      }

      const from = nodes[signal.a];
      const to = nodes[signal.b];
      const start = Math.max(0, progress - 0.35);
      const end = Math.min(1, progress);
      const startX = from.x + (to.x - from.x) * start;
      const startY = from.y + (to.y - from.y) * start;
      const endX = from.x + (to.x - from.x) * end;
      const endY = from.y + (to.y - from.y) * end;

      ctx!.beginPath();
      ctx!.moveTo(startX, startY);
      ctx!.lineTo(endX, endY);
      ctx!.strokeStyle = rgba(accent, config.intensity * 0.8);
      ctx!.lineWidth = 1.6;
      ctx!.stroke();

      ctx!.beginPath();
      ctx!.arc(endX, endY, 2.4, 0, TAU);
      ctx!.fillStyle = rgba(accent, config.intensity * 0.95);
      ctx!.fill();
    }
    ctx!.restore();
  }

  function startWave(x: number, y: number, now: number): void {
    if (front.nodes.length === 0) return;
    const offsetX = (smooth.x - width / 2) * 0.02;
    const offsetY = (smooth.y - height / 2) * 0.02;
    const localX = x - offsetX;
    const localY = y - offsetY;
    let nearest = 0;
    let nearestDistance = Infinity;
    for (let index = 0; index < front.nodes.length; index++) {
      const node = front.nodes[index];
      const distance = Math.hypot(node.x - localX, node.y - localY);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = index;
      }
    }

    waves.push({ dist: breadthFirst(front, nearest), t: now });
    if (waves.length > 4) waves.shift();

    const extra = Math.min(3, Math.max(0, 30 - signals.length));
    for (let index = 0; index < extra; index++) {
      const neighbours = front.adj[nearest];
      signals.push({
        a: nearest,
        b: neighbours.length
          ? neighbours[Math.floor(Math.random() * neighbours.length)]
          : nearest,
        t0: now,
      });
    }
  }

  function tick(now: number): void {
    if (!running) return;
    if (!hasPointer) {
      target.x = width / 2 + Math.sin(now * 0.0005) * width * 0.32;
      target.y = height / 2 + Math.sin(now * 0.0007 + 1) * height * 0.28;
      target.s = 0.55;
    }
    smooth.x += (target.x - smooth.x) * 0.12;
    smooth.y += (target.y - smooth.y) * 0.12;
    smooth.s += (target.s - smooth.s) * 0.08;

    for (let index = waves.length - 1; index >= 0; index--) {
      if (now - waves[index].t > 2600) waves.splice(index, 1);
    }

    drawFrame(now);
    frameId = requestAnimationFrame(tick);
  }

  function start(): void {
    if (running || reduced || document.hidden) return;
    running = true;
    frameId = requestAnimationFrame(tick);
  }

  function stop(): void {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    running = false;
  }

  function rebuild(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    mobile = window.matchMedia("(pointer: coarse)").matches || width < 768;
    const spacing = config.spacing * (mobile ? config.mobileSpacingScale : 1);
    const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);

    front = buildLayer(spacing, config.links, width, height);
    back = buildLayer(Math.round(spacing * 1.7), 2, width, height);
    waves = [];

    const base = Math.round(front.nodes.length / 12);
    const count = mobile ? Math.max(1, Math.floor(base / 2)) : base;
    signals = [];
    for (let index = 0; index < count && front.edges.length > 0; index++) {
      const edge = front.edges[Math.floor(Math.random() * front.edges.length)];
      signals.push({
        a: edge[0],
        b: edge[1],
        t0: performance.now() - Math.random() * 650,
      });
    }

    smooth.x = width / 2;
    smooth.y = height / 2;
    target.x = width / 2;
    target.y = height / 2;
    if (!hasPointer) {
      smooth.s = 0;
      target.s = 0;
    }
    if (reduced) drawStatic();
  }

  function refreshTheme(): void {
    dot = readRgb("--mesh-dot-rgb", "237,237,237");
    accent = readRgb("--mesh-acc-rgb", "52,211,153");
    if (reduced) drawStatic();
  }

  function onPointerMove(event: PointerEvent): void {
    if (event.pointerType === "touch") return;
    hasPointer = true;
    target.x = event.clientX;
    target.y = event.clientY;
    target.s = 1;
  }

  function onPointerDown(event: PointerEvent): void {
    const element = event.target as Element | null;
    if (element?.closest?.(INTERACTIVE)) return;
    hasPointer = event.pointerType !== "touch";
    if (hasPointer) {
      target.x = event.clientX;
      target.y = event.clientY;
      target.s = 1;
    }
    startWave(event.clientX, event.clientY, performance.now());
  }

  function onDeactivate(): void {
    hasPointer = false;
    target.s = 0;
  }

  function onResize(): void {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(rebuild, 150);
  }

  function onVisibility(): void {
    if (document.hidden) stop();
    else start();
  }

  function onReducedChange(): void {
    reduced = reducedQuery.matches;
    if (reduced) {
      stop();
      drawStatic();
    } else {
      start();
    }
  }

  const themeObserver = new MutationObserver(refreshTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme"],
  });

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("blur", onDeactivate);
  document.addEventListener("mouseleave", onDeactivate);
  document.addEventListener("visibilitychange", onVisibility);
  reducedQuery.addEventListener("change", onReducedChange);

  rebuild();
  start();

  return {
    destroy() {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("blur", onDeactivate);
      document.removeEventListener("mouseleave", onDeactivate);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedQuery.removeEventListener("change", onReducedChange);
      themeObserver.disconnect();
      ctx!.clearRect(0, 0, width, height);
    },
    refreshTheme,
  };
}
