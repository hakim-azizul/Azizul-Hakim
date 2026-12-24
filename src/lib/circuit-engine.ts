import type { CircuitConfig } from "@/data/background";

type Rgb = [number, number, number];

interface Pulse {
  gx: number;
  gy: number;
  d: number;
  k: number;
  life: number;
  sp: number;
  amb: boolean;
}

interface CircuitNode {
  gx: number;
  gy: number;
  c: number;
  label: string;
}

interface FloatingLabel {
  x: number;
  y: number;
  t: number;
  text: string;
}

interface ShockRing {
  x: number;
  y: number;
  t: number;
}

export interface CircuitEngineHandle {
  destroy(): void;
  refreshTheme(): void;
}

const DIRS: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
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

/** Clamps to 0..1. Event stamps (performance.now) can be later than the rAF frame time. */
function progressOf(age: number, duration: number): number {
  const value = age / duration;
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function isPositiveFinite(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/** Framework-free canvas engine. Every mutable value stays in this closure. */
export function createCircuitEngine(
  canvas: HTMLCanvasElement,
  config: CircuitConfig,
): CircuitEngineHandle {
  const context = canvas.getContext("2d");
  if (!context) return { destroy() {}, refreshTheme() {} };
  const ctx = context;

  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reducedQuery.matches;
  let dot = readRgb("--fx-dot-rgb", "237,237,237");
  let accent = readRgb("--fx-acc-rgb", "52,211,153");
  let background = getComputedStyle(document.documentElement)
    .getPropertyValue("--background")
    .trim() || "#0a0a0b";
  let monoFont = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-geist-mono")
    .trim() || "monospace";

  let width = 0;
  let height = 0;
  let mobile = false;
  let cell = config.cell;
  let columns = 0;
  let rows = 0;
  let zones = 3;
  let activity = config.activity;
  let showLabels = config.showPacketLabels;
  let horizontalEnergy = new Float32Array(1);
  let verticalEnergy = new Float32Array(1);
  let zoneTimes = new Float64Array(1);
  let nodes: CircuitNode[] = [];
  let pulses: Pulse[] = [];
  let labels: FloatingLabel[] = [];
  let rings: ShockRing[] = [];
  let nextAmbient = 0;
  let nextAuto = 0;
  let lastSnapPulse = 0;
  let lastGx = -1;
  let lastGy = -1;
  let realPointer = false;
  let frameId = 0;
  let resizeTimer = 0;
  let running = false;
  let lastTime = 0;

  const smooth = { x: 0, y: 0, s: 0 };
  const target = { x: 0, y: 0, s: 0 };

  function rnd(max: number): number {
    return Math.floor(Math.random() * max);
  }

  function index(gx: number, gy: number): number {
    return (gy + 1) * columns + gx + 1;
  }

  function inBounds(gx: number, gy: number): boolean {
    return gx >= 0 && gx <= columns && gy >= 0 && gy <= rows;
  }

  function markEdge(gx: number, gy: number, direction: number, value = 0.75): void {
    if (direction === 0) {
      horizontalEnergy[index(gx, gy)] = value;
    } else if (direction === 2) {
      horizontalEnergy[index(gx - 1, gy)] = value;
    } else if (direction === 1) {
      verticalEnergy[index(gx, gy)] = value;
    } else {
      verticalEnergy[index(gx, gy - 1)] = value;
    }
  }

  function zoneOf(gx: number): number {
    return Math.min(zones - 1, Math.floor((gx * cell * zones) / width));
  }

  function pickZone(now: number): number {
    const order: number[] = [];
    for (let zone = 0; zone < zones; zone++) order.push(zone);
    order.sort((a, b) => zoneTimes[a] - zoneTimes[b]);
    const zone = order[rnd(Math.min(2, zones))];
    zoneTimes[zone] = now;
    return zone;
  }

  function randomJunction(zone: number): [number, number] {
    const first = Math.ceil((zone * width) / zones / cell);
    const last = Math.max(first, Math.floor(((zone + 1) * width) / zones / cell) - 1);
    return [first + rnd(last - first + 1), rnd(rows + 1)];
  }

  function newPulse(gx: number, gy: number, direction: number | undefined, amb: boolean): Pulse {
    return {
      gx,
      gy,
      d: direction ?? rnd(4),
      k: 0,
      life: 6 + rnd(8),
      sp: 0.012 + Math.random() * 0.012,
      amb,
    };
  }

  function addLabel(x: number, y: number, now: number): void {
    if (!showLabels) return;
    if (labels.length >= 6) labels.shift();
    labels.push({
      x,
      y,
      t: now,
      text: config.statusLabels[rnd(config.statusLabels.length)],
    });
  }

  function chargeAt(gx: number, gy: number, now: number): void {
    for (const node of nodes) {
      const charged =
        config.skin === "dev"
          ? node.gx === gx && node.gy === gy
          : (node.gx === gx || node.gx + 1 === gx) &&
            (node.gy === gy || node.gy + 1 === gy);
      if (!charged) continue;
      node.c = 1;
      if (config.skin === "dev") addLabel(node.gx * cell, node.gy * cell, now);
    }
  }

  function rebuild(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    mobile = window.matchMedia("(pointer: coarse)").matches || width < 768;
    cell = config.cell * (mobile ? config.mobileCellScale : 1);
    activity = config.activity * (mobile ? 0.7 : 1);
    showLabels = config.showPacketLabels && !mobile;
    zones = Math.max(3, Math.min(8, Math.round(width / 320)));
    columns = Math.ceil(width / cell);
    rows = Math.ceil(height / cell);

    const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const length = columns * (rows + 3);
    horizontalEnergy = new Float32Array(length);
    verticalEnergy = new Float32Array(length);
    zoneTimes = new Float64Array(zones);
    pulses = [];
    labels = [];
    rings = [];
    nextAmbient = performance.now() + 600;
    nextAuto = performance.now() + 1200;
    lastSnapPulse = 0;
    lastGx = -1;
    lastGy = -1;

    const divisor = config.skin === "circuit" ? 42 : 60;
    const total = Math.round((width * height) / (cell * cell * divisor));
    const perZone = Math.max(1, Math.floor(total / zones));
    nodes = [];
    for (let zone = 0; zone < zones; zone++) {
      for (let slot = 0; slot < perZone; slot++) {
        for (let attempt = 0; attempt < 24; attempt++) {
          const [minX, maxX] = [
            Math.ceil((zone * width) / zones / cell),
            Math.max(
              Math.ceil((zone * width) / zones / cell),
              Math.floor(((zone + 1) * width) / zones / cell) - 1,
            ),
          ];
          const gx = minX + rnd(Math.max(1, maxX - minX + 1));
          const gy = rnd(rows + 1);
          if (config.skin === "dev") {
            let tooClose = false;
            for (const node of nodes) {
              if (Math.abs(node.gx - gx) < 2 && Math.abs(node.gy - gy) < 2) {
                tooClose = true;
                break;
              }
            }
            if (tooClose) continue;
          }
          nodes.push({
            gx,
            gy,
            c: 0,
            label: config.devLabels[rnd(config.devLabels.length)],
          });
          break;
        }
      }
    }

    smooth.x = width / 2;
    smooth.y = height / 2;
    target.x = width / 2;
    target.y = height / 2;
    if (!realPointer) {
      smooth.s = 0;
      target.s = 0;
    }
    if (reduced) drawStatic();
  }

  function gridPath(): void {
    ctx.beginPath();
    for (let column = 0; column <= columns; column++) {
      const x = column * cell;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let row = 0; row <= rows; row++) {
      const y = row * cell;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
  }

  function drawGrid(): void {
    if (!Number.isFinite(smooth.x) || !Number.isFinite(smooth.y)) return;
    if (!isPositiveFinite(config.reach)) return;
    const reveal = ctx.createRadialGradient(smooth.x, smooth.y, 0, smooth.x, smooth.y, config.reach);
    reveal.addColorStop(0, rgba(accent, config.intensity * 0.26 * smooth.s));
    reveal.addColorStop(1, rgba(accent, 0));
    gridPath();
    ctx.strokeStyle = reveal;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawStatic(): void {
    ctx.clearRect(0, 0, width, height);
    gridPath();
    ctx.strokeStyle = rgba(dot, config.intensity * 0.04);
    ctx.lineWidth = 1;
    ctx.stroke();
    for (const node of nodes) drawNode(node, 0.3);
  }

  function drawEnergy(): void {
    ctx.lineWidth = 4;
    ctx.strokeStyle = rgba(accent, config.intensity * 0.05);
    for (let index = 0; index < horizontalEnergy.length; index++) {
      const energy = horizontalEnergy[index];
      if (energy <= 0.03) continue;
      const gx = (index - 1) % columns;
      const gy = Math.floor((index - 1) / columns);
      ctx.beginPath();
      ctx.moveTo(gx * cell, gy * cell);
      ctx.lineTo((gx + 1) * cell, gy * cell);
      ctx.strokeStyle = rgba(accent, config.intensity * energy * 0.05);
      ctx.stroke();
    }
    for (let index = 0; index < verticalEnergy.length; index++) {
      const energy = verticalEnergy[index];
      if (energy <= 0.03) continue;
      const gx = (index - 1) % columns;
      const gy = Math.floor((index - 1) / columns);
      ctx.beginPath();
      ctx.moveTo(gx * cell, gy * cell);
      ctx.lineTo(gx * cell, (gy + 1) * cell);
      ctx.strokeStyle = rgba(accent, config.intensity * energy * 0.05);
      ctx.stroke();
    }

    ctx.lineWidth = 1.5;
    for (let index = 0; index < horizontalEnergy.length; index++) {
      const energy = horizontalEnergy[index];
      if (energy <= 0.03) continue;
      const gx = (index - 1) % columns;
      const gy = Math.floor((index - 1) / columns);
      ctx.beginPath();
      ctx.moveTo(gx * cell, gy * cell);
      ctx.lineTo((gx + 1) * cell, gy * cell);
      ctx.strokeStyle = rgba(accent, config.intensity * energy * 0.3);
      ctx.stroke();
    }
    for (let index = 0; index < verticalEnergy.length; index++) {
      const energy = verticalEnergy[index];
      if (energy <= 0.03) continue;
      const gx = (index - 1) % columns;
      const gy = Math.floor((index - 1) / columns);
      ctx.beginPath();
      ctx.moveTo(gx * cell, gy * cell);
      ctx.lineTo(gx * cell, (gy + 1) * cell);
      ctx.strokeStyle = rgba(accent, config.intensity * energy * 0.3);
      ctx.stroke();
    }
  }

  function drawPulses(): void {
    for (const pulse of pulses) {
      const direction = DIRS[pulse.d];
      const x = pulse.gx * cell + direction[0] * pulse.k * cell;
      const y = pulse.gy * cell + direction[1] * pulse.k * cell;
      const color = mix(dot, accent, 0.85);
      if (config.skin === "circuit") {
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = rgba(accent, config.intensity * 0.07);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = rgba(color, config.intensity * 0.7);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.roundRect(x - 2.5, y - 2.5, 5, 5, 1);
        ctx.fillStyle = rgba(accent, config.intensity * 0.07);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(x - 1.5, y - 1.5, 3, 3, 0.8);
        ctx.fillStyle = rgba(color, config.intensity * 0.7);
        ctx.fill();
      }
    }
  }

  function drawNode(node: CircuitNode, charge: number): void {
    if (charge < 0.02) return;
    const alpha = Math.min(1, charge * 2.5);
    const color = mix(dot, accent, charge);

    ctx.globalAlpha = 1;
    ctx.fillStyle = background;

    if (config.skin === "circuit") {
      const x = node.gx * cell + 7;
      const y = node.gy * cell + 7;
      const size = cell - 14;
      ctx.fillRect(x - 1, y - 1, size + 2, size + 2);
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = rgba(color, config.intensity * (0.14 + charge * 0.36));
      ctx.strokeRect(x, y, size, size);
      ctx.fillStyle = rgba(accent, config.intensity * charge * 0.07);
      ctx.fillRect(x, y, size, size);

      ctx.beginPath();
      for (const fraction of [1 / 3, 2 / 3]) {
        const offset = size * fraction;
        ctx.moveTo(x, y + offset);
        ctx.lineTo(x - 7, y + offset);
        ctx.moveTo(x + size, y + offset);
        ctx.lineTo(x + size + 7, y + offset);
        ctx.moveTo(x + offset, y);
        ctx.lineTo(x + offset, y - 7);
        ctx.moveTo(x + offset, y + size);
        ctx.lineTo(x + offset, y + size + 7);
      }
      ctx.strokeStyle = rgba(color, config.intensity * (0.14 + charge * 0.36));
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const die = size * 0.34;
      ctx.fillStyle = rgba(accent, config.intensity * (0.1 + charge * 0.4));
      ctx.fillRect(x + (size - die) / 2, y + (size - die) / 2, die, die);
    } else {
      ctx.font = `10px ${monoFont}`;
      const textWidth = ctx.measureText(node.label).width;
      const boxWidth = textWidth + 14;
      const x = node.gx * cell - boxWidth / 2;
      const y = node.gy * cell - 9;
      ctx.beginPath();
      ctx.roundRect(x, y, boxWidth, 18, 5);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = rgba(color, config.intensity * (0.14 + charge * 0.36));
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = rgba(accent, config.intensity * charge * 0.07);
      ctx.fill();
      ctx.fillStyle = rgba(color, config.intensity * (0.2 + charge * 0.6));
      ctx.textBaseline = "middle";
      ctx.fillText(node.label.toUpperCase(), x + 7, node.gy * cell + 0.5);

      ctx.fillStyle = rgba(color, config.intensity * 0.7);
      ctx.beginPath();
      ctx.arc(x + 2, node.gy * cell, 1, 0, Math.PI * 2);
      ctx.arc(x + boxWidth - 2, node.gy * cell, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + boxWidth - 3, y + 3, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = rgba(accent, config.intensity * (0.2 + charge * 0.7));
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawLabels(now: number): void {
    ctx.font = `10px ${monoFont}`;
    ctx.textBaseline = "middle";
    for (let index = labels.length - 1; index >= 0; index--) {
      const label = labels[index];
      const age = now - label.t;
      if (!Number.isFinite(age) || age > 1200) {
        labels.splice(index, 1);
        continue;
      }
      const progress = progressOf(age, 1200);
      ctx.fillStyle = rgba(accent, config.intensity * 0.55 * (1 - progress));
      ctx.fillText(label.text, label.x, label.y - 8 * progress);
    }
  }

  function drawProbe(): void {
    if (!realPointer) return;
    const gx = Math.round(smooth.x / cell);
    const gy = Math.round(smooth.y / cell);
    const x = gx * cell;
    const y = gy * cell;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.strokeStyle = rgba(accent, config.intensity * 0.45 * smooth.s);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 9, y);
    ctx.lineTo(x - 5, y);
    ctx.moveTo(x + 5, y);
    ctx.lineTo(x + 9, y);
    ctx.moveTo(x, y - 9);
    ctx.lineTo(x, y - 5);
    ctx.moveTo(x, y + 5);
    ctx.lineTo(x, y + 9);
    ctx.stroke();

    ctx.font = `11px ${monoFont}`;
    ctx.textBaseline = "top";
    ctx.fillStyle = rgba(accent, config.intensity * 0.4 * smooth.s);
    ctx.fillText(`x:${gx} y:${gy}`, x + 9, y + 7);
  }

  function drawRings(now: number): void {
    for (let index = rings.length - 1; index >= 0; index--) {
      const ring = rings[index];
      const age = now - ring.t;
      if (!Number.isFinite(age) || age > 1000) {
        rings.splice(index, 1);
        continue;
      }
      const progress = progressOf(age, 1000);
      const radius = progress * 300;
      if (!isPositiveFinite(radius)) continue;
      const strength = 0.5 * (1 - progress);
      for (let energyIndex = 0; energyIndex < horizontalEnergy.length; energyIndex++) {
        const gx = (energyIndex - 1) % columns;
        const gy = Math.floor((energyIndex - 1) / columns);
        const horizontalMidX = (gx + 0.5) * cell;
        const horizontalMidY = gy * cell;
        if (Math.abs(Math.hypot(horizontalMidX - ring.x, horizontalMidY - ring.y) - radius) < 20) {
          horizontalEnergy[energyIndex] = Math.max(horizontalEnergy[energyIndex], strength);
        }
        const verticalMidX = gx * cell;
        const verticalMidY = (gy + 0.5) * cell;
        if (Math.abs(Math.hypot(verticalMidX - ring.x, verticalMidY - ring.y) - radius) < 20) {
          verticalEnergy[energyIndex] = Math.max(verticalEnergy[energyIndex], strength);
        }
      }
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(accent, config.intensity * strength * 0.25);
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function stepPulse(pulse: Pulse, now: number): boolean {
    markEdge(pulse.gx, pulse.gy, pulse.d);
    pulse.k += pulse.sp;
    if (pulse.k < 1) return true;

    const offset = DIRS[pulse.d];
    pulse.gx += offset[0];
    pulse.gy += offset[1];
    pulse.k -= 1;
    if (!inBounds(pulse.gx, pulse.gy)) return false;
    chargeAt(pulse.gx, pulse.gy, now);
    pulse.life -= 1;
    if (pulse.life <= 0) return false;

    const allowed: number[] = [];
    for (let direction = 0; direction < 4; direction++) {
      if (direction === pulse.d) continue;
      const next = DIRS[direction];
      if (inBounds(pulse.gx + next[0], pulse.gy + next[1])) allowed.push(direction);
    }
    if (allowed.length === 0) return false;

    let nextDirection = allowed[0];
    if (
      realPointer &&
      smooth.s > 0.3 &&
      Math.hypot(pulse.gx * cell - smooth.x, pulse.gy * cell - smooth.y) < config.reach * 1.6 &&
      Math.random() < 0.55
    ) {
      let closest = allowed[0];
      let best = Infinity;
      for (const direction of allowed) {
        const vector = DIRS[direction];
        const distance = Math.hypot(
          (pulse.gx + vector[0]) * cell - smooth.x,
          (pulse.gy + vector[1]) * cell - smooth.y,
        );
        if (distance < best) {
          best = distance;
          closest = direction;
        }
      }
      nextDirection = closest;
    } else if (Math.random() < 0.3) {
      nextDirection = allowed[rnd(allowed.length)];
    }
    pulse.d = nextDirection;
    return true;
  }

  function drawGlow(): void {
    if (!Number.isFinite(smooth.x) || !Number.isFinite(smooth.y)) return;
    const glow = ctx.createRadialGradient(smooth.x, smooth.y, 0, smooth.x, smooth.y, 110);
    glow.addColorStop(0, rgba(accent, config.intensity * 0.14 * smooth.s));
    glow.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(smooth.x - 110, smooth.y - 110, 220, 220);
  }

  function tick(now: number): void {
    if (!running) return;
    // rAF time can precede the performance.now() taken in start(); keep delta >= 0.
    const delta = Math.min(4, Math.max(0, (now - lastTime) / 16.7 || 1));
    lastTime = now;

    if (!realPointer) {
      target.x = width / 2 + Math.sin(now * 0.0003) * width * 0.45;
      target.y = height / 2 + Math.sin(now * 0.0007 + 1) * height * 0.3;
      target.s = 0.55;
    }
    smooth.x += (target.x - smooth.x) * 0.12;
    smooth.y += (target.y - smooth.y) * 0.12;
    smooth.s += (target.s - smooth.s) * 0.08;

    const decay = Math.pow(0.96, delta);
    for (let index = 0; index < horizontalEnergy.length; index++) {
      horizontalEnergy[index] *= decay;
      verticalEnergy[index] *= decay;
    }

    let ambientCount = 0;
    for (const pulse of pulses) if (pulse.amb) ambientCount++;
    if (now > nextAmbient && pulses.length < 40 && ambientCount < zones + 1) {
      nextAmbient = now + (1100 + Math.random() * 1700) * (4 / zones) / activity;
      const [gx, gy] = randomJunction(pickZone(now));
      pulses.push(newPulse(gx, gy, undefined, true));
    }

    if (now > nextAuto && nodes.length > 0) {
      nextAuto = now + (1400 + Math.random() * 2400) * (4 / zones) / activity;
      const zone = pickZone(now);
      let chosen: CircuitNode | null = null;
      for (const node of nodes) {
        if (zoneOf(node.gx) === zone) {
          chosen = node;
          break;
        }
      }
      if (!chosen) chosen = nodes[rnd(nodes.length)];
      chosen.c = 1;
      if (config.skin === "dev") addLabel(chosen.gx * cell, chosen.gy * cell, now);
      pulses.push(newPulse(chosen.gx, chosen.gy, undefined, true));
    }

    for (let index = pulses.length - 1; index >= 0; index--) {
      if (!stepPulse(pulses[index], now)) pulses.splice(index, 1);
    }

    const chargeDecay = Math.pow(0.988, delta);
    for (const node of nodes) {
      node.c *= chargeDecay;
      if (smooth.s > 0.3 && Math.hypot(node.gx * cell - smooth.x, node.gy * cell - smooth.y) < 110) {
        node.c = Math.min(1, node.c + 0.05 * delta);
      }
    }

    ctx.clearRect(0, 0, width, height);
    drawRings(now);
    drawGrid();
    drawEnergy();
    drawPulses();
    for (const node of nodes) drawNode(node, node.c);
    drawLabels(now);
    drawProbe();
    drawGlow();

    frameId = requestAnimationFrame(tick);
  }

  function start(): void {
    if (running || reduced || document.hidden) return;
    running = true;
    lastTime = performance.now();
    frameId = requestAnimationFrame(tick);
  }

  function stop(): void {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    running = false;
  }

  function refreshTheme(): void {
    const styles = getComputedStyle(document.documentElement);
    dot = readRgb("--fx-dot-rgb", "237,237,237");
    accent = readRgb("--fx-acc-rgb", "52,211,153");
    background = styles.getPropertyValue("--background").trim() || "#0a0a0b";
    monoFont = styles.getPropertyValue("--font-geist-mono").trim() || "monospace";
    if (reduced) drawStatic();
  }

  function onPointerMove(event: PointerEvent): void {
    if (event.pointerType === "touch") return;
    realPointer = true;
    target.x = event.clientX;
    target.y = event.clientY;
    target.s = 1;

    const gx = Math.round(event.clientX / cell);
    const gy = Math.round(event.clientY / cell);
    if (!inBounds(gx, gy)) return;
    zoneTimes[zoneOf(gx)] = performance.now();
    if (gx !== lastGx || gy !== lastGy) {
      for (let direction = 0; direction < 4; direction++) markEdge(gx, gy, direction, 0.5);
      lastGx = gx;
      lastGy = gy;
      const now = performance.now();
      if (now - lastSnapPulse > 700 && pulses.length < 40) {
        lastSnapPulse = now;
        pulses.push(newPulse(gx, gy, undefined, false));
      }
    }
  }

  function onPointerDown(event: PointerEvent): void {
    const element = event.target as Element | null;
    if (element?.closest?.(INTERACTIVE)) return;
    if (event.pointerType !== "touch") {
      realPointer = true;
      target.x = event.clientX;
      target.y = event.clientY;
      target.s = 1;
    }
    const gx = Math.round(event.clientX / cell);
    const gy = Math.round(event.clientY / cell);
    if (!inBounds(gx, gy)) return;
    if (rings.length >= 3) rings.shift();
    rings.push({ x: event.clientX, y: event.clientY, t: performance.now() });
    for (let direction = 0; direction < 4; direction++) {
      if (pulses.length >= 40) break;
      pulses.push(newPulse(gx, gy, direction, false));
    }
  }

  function onDeactivate(): void {
    realPointer = false;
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
      ctx.clearRect(0, 0, width, height);
    },
    refreshTheme,
  };
}
