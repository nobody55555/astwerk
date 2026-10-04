import type { Palette } from "@/lib/palettes";

export type OverlayMode = "none" | "leaves" | "blossoms" | "both";

export type TreeParams = {
  angle: number;
  depth: number;
  length: number;
  wind: number;
  seed: number;
  overlay: OverlayMode;
  paletteId: string;
};

export const DEFAULT_PARAMS: TreeParams = {
  angle: 27,
  depth: 8,
  length: 0.7,
  wind: 0.38,
  seed: 20261004,
  overlay: "blossoms",
  paletteId: "daemmerung",
};

export type Branch = {
  rel: number;
  length: number;
  depth: number;
  phase: number;
  foliage: number;
  grow0: number;
  grow1: number;
  children: number[];
};

export type TreeModel = {
  branches: Branch[];
  maxDepth: number;
  tips: number;
};

export type Bounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

const GROW_SPAN = 2;

export function growthSeconds() {
  return GROW_SPAN;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sanitizeParams(input: Partial<TreeParams> | null | undefined): TreeParams {
  const base = { ...DEFAULT_PARAMS };
  if (!input) return base;
  const angle = Number(input.angle);
  const depth = Number(input.depth);
  const length = Number(input.length);
  const wind = Number(input.wind);
  const seed = Number(input.seed);
  const overlay = input.overlay;
  const paletteId = typeof input.paletteId === "string" ? input.paletteId : base.paletteId;
  return {
    angle: clamp(Number.isFinite(angle) ? angle : base.angle, 12, 70),
    depth: Math.round(clamp(Number.isFinite(depth) ? depth : base.depth, 4, 10)),
    length: clamp(Number.isFinite(length) ? length : base.length, 0.58, 0.78),
    wind: clamp(Number.isFinite(wind) ? wind : base.wind, 0, 1),
    seed: Number.isFinite(seed) ? seed >>> 0 : base.seed,
    overlay:
      overlay === "none" || overlay === "leaves" || overlay === "blossoms" || overlay === "both"
        ? overlay
        : base.overlay,
    paletteId,
  };
}

export function generateTree(params: TreeParams): TreeModel {
  const rand = mulberry32(params.seed || 1);
  const branches: Branch[] = [];
  const maxDepth = params.depth;
  const slots = maxDepth + 1;
  const span = 1 / slots;
  const overlap = span * 0.45;

  function add(rel: number, length: number, depth: number): number {
    const grow0 = Math.max(0, depth * span - (depth === 0 ? 0 : overlap));
    let grow1 = grow0 + span + overlap;
    if (grow1 > 1 || depth === maxDepth) grow1 = 1;
    const branch: Branch = {
      rel,
      length,
      depth,
      phase: rand() * Math.PI * 2,
      foliage: rand(),
      grow0,
      grow1: Math.max(grow0 + 0.02, grow1),
      children: [],
    };
    const idx = branches.length;
    branches.push(branch);
    if (depth >= maxDepth) return idx;

    const spread = (params.angle * Math.PI) / 180;
    const left = -spread * (0.82 + rand() * 0.34);
    const right = spread * (0.82 + rand() * 0.34);
    const leftIdx = add(left, length * params.length * (0.9 + rand() * 0.18), depth + 1);
    const rightIdx = add(right, length * params.length * (0.9 + rand() * 0.18), depth + 1);
    branch.children.push(leftIdx, rightIdx);

    if (depth > 0 && depth < maxDepth - 1 && rand() < 0.3) {
      const mid = (rand() - 0.5) * spread * 0.45;
      const midIdx = add(mid, length * params.length * (0.5 + rand() * 0.18), depth + 1);
      branch.children.push(midIdx);
    }
    return idx;
  }

  const trunkLean = (rand() - 0.5) * 0.16;
  add(trunkLean, 1, 0);
  let tips = 0;
  for (const branch of branches) {
    if (branch.children.length === 0) tips += 1;
  }
  return { branches, maxDepth, tips };
}

export function measureTree(tree: TreeModel): Bounds {
  let minX = 0;
  let maxX = 0;
  let minY = 0;
  let maxY = 0;

  const walk = (idx: number, x: number, y: number, heading: number) => {
    const branch = tree.branches[idx];
    const angle = heading + branch.rel;
    const x2 = x + Math.sin(angle) * branch.length;
    const y2 = y + Math.cos(angle) * branch.length;
    minX = Math.min(minX, x2);
    maxX = Math.max(maxX, x2);
    minY = Math.min(minY, y2);
    maxY = Math.max(maxY, y2);
    for (const child of branch.children) walk(child, x2, y2, angle);
  };

  if (tree.branches.length > 0) walk(0, 0, 0, 0);
  if (maxX - minX < 0.2) {
    minX = -0.4;
    maxX = 0.4;
  }
  if (maxY - minY < 0.2) maxY = 1;
  return { minX, maxX, minY, maxY };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function clamp01(value: number) {
  return clamp(value, 0, 1);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function hexToRgb(hex: string) {
  const value = hex.replace("#", "");
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function mixHex(a: string, b: string, t: number) {
  const from = hexToRgb(a);
  const to = hexToRgb(b);
  const u = clamp01(t);
  const r = Math.round(lerp(from.r, to.r, u));
  const g = Math.round(lerp(from.g, to.g, u));
  const bl = Math.round(lerp(from.b, to.b, u));
  return `rgb(${r} ${g} ${bl})`;
}

function branchColor(palette: Palette, depth: number, maxDepth: number) {
  const t = depth / Math.max(1, maxDepth);
  if (t < 0.4) return mixHex(palette.trunk, palette.twig, t / 0.4);
  return mixHex(palette.twig, palette.leaf, ((t - 0.4) / 0.6) * 0.28);
}

function drawLimb(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  w0: number,
  w1: number,
  color: string,
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  if (len < 0.15) return;
  const nx = -dy / len;
  const ny = dx / len;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x0 + nx * w0, y0 + ny * w0);
  ctx.lineTo(x1 + nx * w1, y1 + ny * w1);
  ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
  ctx.lineTo(x0 - nx * w0, y0 - ny * w0);
  ctx.closePath();
  ctx.fill();
}

function drawLeaves(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  size: number,
  palette: Palette,
  branch: Branch,
  fade: number,
  wind: number,
  time: number,
) {
  const count = 5;
  const flutter = Math.sin(time * 2.1 + branch.phase) * wind * 0.28;
  ctx.save();
  ctx.globalAlpha = fade * 0.92;
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1) - 0.5;
    const ang = angle + t * 1.55 + flutter + (i % 2 === 0 ? 0.2 : -0.15);
    const color = i % 2 === 0 ? palette.leaf : palette.leafAlt;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.55, size * 0.24, size * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = mixHex(palette.trunk, color, 0.35);
    ctx.globalAlpha = fade * 0.45;
    ctx.lineWidth = Math.max(0.4, size * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -size * 0.85);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawBlossoms(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  palette: Palette,
  branch: Branch,
  fade: number,
  wind: number,
  time: number,
) {
  const flutter = Math.sin(time * 1.6 + branch.phase) * wind * 0.18;
  const bud = branch.foliage < 0.48;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(branch.phase * 0.35 + flutter);
  ctx.globalAlpha = fade;
  if (bud) {
    ctx.fillStyle = palette.blossom;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.22, size * 0.32, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette.blossomCore;
    ctx.beginPath();
    ctx.arc(0, -size * 0.05, size * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.fillStyle = hexAlpha(palette.blossom, 0.28);
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.78, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 5; i += 1) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 5);
    ctx.translate(0, -size * 0.3);
    ctx.fillStyle = i % 2 === 0 ? palette.blossom : mixHex(palette.blossom, palette.blossomCore, 0.28);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.34, size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = palette.blossomCore;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dpr: number,
  tree: TreeModel,
  bounds: Bounds,
  palette: Palette,
  wind: number,
  overlay: OverlayMode,
  time: number,
  growth: number,
) {
  if (width < 2 || height < 2 || tree.branches.length === 0) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, palette.skyTop);
  sky.addColorStop(0.52, palette.skyMid);
  sky.addColorStop(1, palette.skyHorizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const glowX = width * 0.76;
  const glowY = height * 0.18;
  const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, width * 0.42);
  glow.addColorStop(0, hexAlpha(palette.glow, 0.55));
  glow.addColorStop(0.35, hexAlpha(palette.glow, 0.12));
  glow.addColorStop(1, hexAlpha(palette.glow, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.beginPath();
  ctx.fillStyle = hexAlpha(palette.glow, 0.92);
  ctx.arc(glowX, glowY, Math.max(10, Math.min(width, height) * 0.034), 0, Math.PI * 2);
  ctx.fill();

  const ground = height * 0.9;
  const mound = ctx.createLinearGradient(0, ground - height * 0.08, 0, height);
  mound.addColorStop(0, palette.ground);
  mound.addColorStop(1, palette.groundDeep);
  ctx.fillStyle = mound;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, ground + 10);
  ctx.quadraticCurveTo(width * 0.5, ground - height * 0.07, width, ground + 10);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  const mist = ctx.createLinearGradient(0, ground - height * 0.16, 0, ground + 8);
  mist.addColorStop(0, "rgba(0,0,0,0)");
  mist.addColorStop(1, palette.mist);
  ctx.fillStyle = mist;
  ctx.fillRect(0, ground - height * 0.16, width, height * 0.2);

  const topClear = Math.max(40, height * 0.06);
  const availH = Math.max(40, ground - topClear);
  const availW = width * 0.86;
  const bw = Math.max(0.001, bounds.maxX - bounds.minX);
  const bh = Math.max(0.001, bounds.maxY - bounds.minY);
  const scale = Math.min(availW / bw, availH / bh) * 0.96;
  const originX = width / 2 - ((bounds.minX + bounds.maxX) / 2) * scale;
  const originY = ground - 2;
  const baseThick = Math.max(2.6, Math.min(width, height) * 0.02);
  const showLeaves = overlay === "leaves" || overlay === "both";
  const showBlossoms = overlay === "blossoms" || overlay === "both";
  const tipScale = Math.min(1.2, 20 / Math.sqrt(Math.max(1, tree.tips)));
  const foliageJobs: Array<{
    x: number;
    y: number;
    angle: number;
    branch: Branch;
    fade: number;
  }> = [];

  const visit = (idx: number, x: number, y: number, heading: number) => {
    const branch = tree.branches[idx];
    const span = Math.max(1e-4, branch.grow1 - branch.grow0);
    const u = easeOutCubic(clamp01((growth - branch.grow0) / span));
    if (u <= 0.004) return;

    const depthT = branch.depth / Math.max(1, tree.maxDepth);
    const sway =
      Math.sin(time * 0.95 + branch.phase) * wind * (0.012 + depthT * depthT * 0.34) +
      Math.sin(time * 0.36 + 0.8) * wind * 0.045 * depthT;
    const angle = heading + branch.rel + sway;
    const len = branch.length * scale * u;
    const w0 = baseThick * 0.62 ** branch.depth * (branch.depth === 0 ? 1.45 : 1);
    const w1 = baseThick * 0.62 ** (branch.depth + 1);
    const color = branchColor(palette, branch.depth, tree.maxDepth);
    const shade = mixHex(color, "#140e0c", branch.depth === 0 ? 0.28 : 0.18);
    const steps = branch.depth < 3 ? 3 : 1;
    let cx = x;
    let cy = y;
    let tipAngle = angle;

    for (let s = 1; s <= steps; s += 1) {
      const t0 = (s - 1) / steps;
      const t1 = s / steps;
      const a = angle + sway * 0.22 * (t1 - 0.5);
      const sl = len / steps;
      const nx = cx + Math.sin(a) * sl;
      const ny = cy - Math.cos(a) * sl;
      drawLimb(ctx, cx, cy, nx, ny, lerp(w0, w1, t0), lerp(w0, w1, t1), shade);
      drawLimb(
        ctx,
        cx,
        cy,
        nx,
        ny,
        lerp(w0, w1, t0) * 0.72,
        lerp(w0, w1, t1) * 0.72,
        color,
      );
      cx = nx;
      cy = ny;
      tipAngle = a;
    }

    if (branch.depth < 2 && u > 0.2) {
      ctx.strokeStyle = hexAlpha(palette.glow, 0.18);
      ctx.lineWidth = Math.max(0.6, w1 * 0.22);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
    }

    if (branch.children.length === 0) {
      if (u > 0.58 && overlay !== "none") {
        foliageJobs.push({
          x: cx,
          y: cy,
          angle: tipAngle,
          branch,
          fade: clamp01((u - 0.58) / 0.42),
        });
      }
      return;
    }

    if (u > 0.42) {
      for (const child of branch.children) visit(child, cx, cy, tipAngle);
    }
  };

  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = "#050403";
  ctx.beginPath();
  ctx.ellipse(originX, originY + 8, Math.min(width * 0.22, scale * 0.42), 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  visit(0, originX, originY, 0);

  const leafSizeBase = Math.min(width, height) * 0.022 * tipScale;
  for (const job of foliageJobs) {
    const size = leafSizeBase * (0.72 + job.branch.foliage * 0.55);
    if (size < 1.8) continue;
    if (showLeaves) {
      drawLeaves(
        ctx,
        job.x,
        job.y,
        job.angle,
        size * (showBlossoms ? 0.86 : 1),
        palette,
        job.branch,
        job.fade * (showBlossoms ? 0.8 : 1),
        wind,
        time,
      );
    }
    if (showBlossoms) {
      drawBlossoms(
        ctx,
        job.x,
        job.y - size * 0.1,
        size * (showLeaves ? 0.7 : 0.95),
        palette,
        job.branch,
        job.fade,
        wind,
        time,
      );
    }
  }

  if (wind > 0.02) {
    const specks = 18;
    for (let i = 0; i < specks; i += 1) {
      const drift = (hash(i + 3) * width + time * (12 + wind * 46) * (0.35 + hash(i + 9))) % (width + 20);
      const py =
        hash(i + 5) * height * 0.72 +
        Math.sin(time * (0.6 + hash(i)) + i) * (4 + wind * 10);
      ctx.globalAlpha = 0.08 + wind * 0.22 * (0.4 + hash(i + 2));
      ctx.fillStyle = i % 3 === 0 ? palette.blossom : palette.glow;
      ctx.beginPath();
      ctx.arc(drift - 10, py, 1 + hash(i + 4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  const vignette = ctx.createRadialGradient(
    width / 2,
    height * 0.46,
    width * 0.2,
    width / 2,
    height * 0.5,
    width * 0.72,
  );
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

function hexAlpha(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
