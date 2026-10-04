import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Flower2, i as Leaf, r as RefreshCw, t as Wind } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DDDLAwEX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PALETTES = [
	{
		id: "daemmerung",
		name: "Dämmerung",
		skyTop: "#141820",
		skyMid: "#3a3648",
		skyHorizon: "#c4896c",
		ground: "#1a1612",
		groundDeep: "#100e0c",
		mist: "rgba(232, 196, 170, 0.16)",
		trunk: "#2c1a12",
		twig: "#a56b45",
		leaf: "#8ea56a",
		leafAlt: "#d2c56a",
		blossom: "#f0b4c0",
		blossomCore: "#fff1df",
		glow: "#f0b08a"
	},
	{
		id: "mooslicht",
		name: "Mooslicht",
		skyTop: "#0e1712",
		skyMid: "#1c3328",
		skyHorizon: "#7f9a62",
		ground: "#101610",
		groundDeep: "#0b100c",
		mist: "rgba(198, 214, 160, 0.16)",
		trunk: "#1c2414",
		twig: "#6d7d45",
		leaf: "#b6c77a",
		leafAlt: "#e4e2a0",
		blossom: "#f3d7c4",
		blossomCore: "#fff8ee",
		glow: "#c5d68a"
	},
	{
		id: "tusche",
		name: "Tusche",
		skyTop: "#121418",
		skyMid: "#2a3038",
		skyHorizon: "#d9d3c7",
		ground: "#1a1c1f",
		groundDeep: "#101114",
		mist: "rgba(236, 230, 220, 0.18)",
		trunk: "#1a1a1a",
		twig: "#5c564e",
		leaf: "#8d9290",
		leafAlt: "#c4b8a4",
		blossom: "#e25b45",
		blossomCore: "#f6efe6",
		glow: "#efe6d6"
	},
	{
		id: "kirsche",
		name: "Kirsche",
		skyTop: "#1a1220",
		skyMid: "#4a2c3d",
		skyHorizon: "#e7a0b4",
		ground: "#1a1214",
		groundDeep: "#120c0e",
		mist: "rgba(242, 190, 204, 0.16)",
		trunk: "#2a161c",
		twig: "#8a4d55",
		leaf: "#6e8f62",
		leafAlt: "#d7c0cf",
		blossom: "#ffd0dc",
		blossomCore: "#fff6f2",
		glow: "#f2b4c6"
	},
	{
		id: "bernstein",
		name: "Bernstein",
		skyTop: "#1a120c",
		skyMid: "#4a3018",
		skyHorizon: "#e0a15a",
		ground: "#140e0a",
		groundDeep: "#0c0907",
		mist: "rgba(240, 196, 130, 0.16)",
		trunk: "#3a2010",
		twig: "#b56a3a",
		leaf: "#c4a15a",
		leafAlt: "#f0d48a",
		blossom: "#f6e1b8",
		blossomCore: "#fff8ea",
		glow: "#f0c27a"
	}
];
function getPalette(id) {
	return PALETTES.find((palette) => palette.id === id) ?? PALETTES[0];
}
var DEFAULT_PARAMS = {
	angle: 27,
	depth: 8,
	length: .7,
	wind: .38,
	seed: 20261004,
	overlay: "blossoms",
	paletteId: "daemmerung"
};
var GROW_SPAN = 2;
function growthSeconds() {
	return GROW_SPAN;
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return function rand() {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function sanitizeParams(input) {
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
		length: clamp(Number.isFinite(length) ? length : base.length, .58, .78),
		wind: clamp(Number.isFinite(wind) ? wind : base.wind, 0, 1),
		seed: Number.isFinite(seed) ? seed >>> 0 : base.seed,
		overlay: overlay === "none" || overlay === "leaves" || overlay === "blossoms" || overlay === "both" ? overlay : base.overlay,
		paletteId
	};
}
function generateTree(params) {
	const rand = mulberry32(params.seed || 1);
	const branches = [];
	const maxDepth = params.depth;
	const span = 1 / (maxDepth + 1);
	const overlap = span * .45;
	function add(rel, length, depth) {
		const grow0 = Math.max(0, depth * span - (depth === 0 ? 0 : overlap));
		let grow1 = grow0 + span + overlap;
		if (grow1 > 1 || depth === maxDepth) grow1 = 1;
		const branch = {
			rel,
			length,
			depth,
			phase: rand() * Math.PI * 2,
			foliage: rand(),
			grow0,
			grow1: Math.max(grow0 + .02, grow1),
			children: []
		};
		const idx = branches.length;
		branches.push(branch);
		if (depth >= maxDepth) return idx;
		const spread = params.angle * Math.PI / 180;
		const left = -spread * (.82 + rand() * .34);
		const right = spread * (.82 + rand() * .34);
		const leftIdx = add(left, length * params.length * (.9 + rand() * .18), depth + 1);
		const rightIdx = add(right, length * params.length * (.9 + rand() * .18), depth + 1);
		branch.children.push(leftIdx, rightIdx);
		if (depth > 0 && depth < maxDepth - 1 && rand() < .3) {
			const midIdx = add((rand() - .5) * spread * .45, length * params.length * (.5 + rand() * .18), depth + 1);
			branch.children.push(midIdx);
		}
		return idx;
	}
	add((rand() - .5) * .16, 1, 0);
	let tips = 0;
	for (const branch of branches) if (branch.children.length === 0) tips += 1;
	return {
		branches,
		maxDepth,
		tips
	};
}
function measureTree(tree) {
	let minX = 0;
	let maxX = 0;
	let minY = 0;
	let maxY = 0;
	const walk = (idx, x, y, heading) => {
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
	if (maxX - minX < .2) {
		minX = -.4;
		maxX = .4;
	}
	if (maxY - minY < .2) maxY = 1;
	return {
		minX,
		maxX,
		minY,
		maxY
	};
}
function clamp(value, min, max) {
	return Math.min(max, Math.max(min, value));
}
function clamp01(value) {
	return clamp(value, 0, 1);
}
function lerp(a, b, t) {
	return a + (b - a) * t;
}
function easeOutCubic(t) {
	return 1 - (1 - t) ** 3;
}
function hexToRgb(hex) {
	const value = hex.replace("#", "");
	return {
		r: Number.parseInt(value.slice(0, 2), 16),
		g: Number.parseInt(value.slice(2, 4), 16),
		b: Number.parseInt(value.slice(4, 6), 16)
	};
}
function mixHex(a, b, t) {
	const from = hexToRgb(a);
	const to = hexToRgb(b);
	const u = clamp01(t);
	return `rgb(${Math.round(lerp(from.r, to.r, u))} ${Math.round(lerp(from.g, to.g, u))} ${Math.round(lerp(from.b, to.b, u))})`;
}
function branchColor(palette, depth, maxDepth) {
	const t = depth / Math.max(1, maxDepth);
	if (t < .4) return mixHex(palette.trunk, palette.twig, t / .4);
	return mixHex(palette.twig, palette.leaf, (t - .4) / .6 * .28);
}
function drawLimb(ctx, x0, y0, x1, y1, w0, w1, color) {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	if (len < .15) return;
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
function drawLeaves(ctx, x, y, angle, size, palette, branch, fade, wind, time) {
	const count = 5;
	const flutter = Math.sin(time * 2.1 + branch.phase) * wind * .28;
	ctx.save();
	ctx.globalAlpha = fade * .92;
	for (let i = 0; i < count; i += 1) {
		const ang = angle + (i / 4 - .5) * 1.55 + flutter + (i % 2 === 0 ? .2 : -.15);
		const color = i % 2 === 0 ? palette.leaf : palette.leafAlt;
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(ang);
		ctx.fillStyle = color;
		ctx.beginPath();
		ctx.ellipse(0, -size * .55, size * .24, size * .52, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = mixHex(palette.trunk, color, .35);
		ctx.globalAlpha = fade * .45;
		ctx.lineWidth = Math.max(.4, size * .06);
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(0, -size * .85);
		ctx.stroke();
		ctx.restore();
	}
	ctx.restore();
}
function drawBlossoms(ctx, x, y, size, palette, branch, fade, wind, time) {
	const flutter = Math.sin(time * 1.6 + branch.phase) * wind * .18;
	const bud = branch.foliage < .48;
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(branch.phase * .35 + flutter);
	ctx.globalAlpha = fade;
	if (bud) {
		ctx.fillStyle = palette.blossom;
		ctx.beginPath();
		ctx.ellipse(0, 0, size * .22, size * .32, .4, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = palette.blossomCore;
		ctx.beginPath();
		ctx.arc(0, -size * .05, size * .08, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
		return;
	}
	ctx.fillStyle = hexAlpha(palette.blossom, .28);
	ctx.beginPath();
	ctx.arc(0, 0, size * .78, 0, Math.PI * 2);
	ctx.fill();
	for (let i = 0; i < 5; i += 1) {
		ctx.save();
		ctx.rotate(Math.PI * 2 * i / 5);
		ctx.translate(0, -size * .3);
		ctx.fillStyle = i % 2 === 0 ? palette.blossom : mixHex(palette.blossom, palette.blossomCore, .28);
		ctx.beginPath();
		ctx.ellipse(0, 0, size * .34, size * .4, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}
	ctx.fillStyle = palette.blossomCore;
	ctx.beginPath();
	ctx.arc(0, 0, size * .16, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawScene(ctx, width, height, dpr, tree, bounds, palette, wind, overlay, time, growth) {
	if (width < 2 || height < 2 || tree.branches.length === 0) return;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	const sky = ctx.createLinearGradient(0, 0, 0, height);
	sky.addColorStop(0, palette.skyTop);
	sky.addColorStop(.52, palette.skyMid);
	sky.addColorStop(1, palette.skyHorizon);
	ctx.fillStyle = sky;
	ctx.fillRect(0, 0, width, height);
	const glowX = width * .76;
	const glowY = height * .18;
	const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, width * .42);
	glow.addColorStop(0, hexAlpha(palette.glow, .55));
	glow.addColorStop(.35, hexAlpha(palette.glow, .12));
	glow.addColorStop(1, hexAlpha(palette.glow, 0));
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, width, height);
	ctx.beginPath();
	ctx.fillStyle = hexAlpha(palette.glow, .92);
	ctx.arc(glowX, glowY, Math.max(10, Math.min(width, height) * .034), 0, Math.PI * 2);
	ctx.fill();
	const ground = height * .9;
	const mound = ctx.createLinearGradient(0, ground - height * .08, 0, height);
	mound.addColorStop(0, palette.ground);
	mound.addColorStop(1, palette.groundDeep);
	ctx.fillStyle = mound;
	ctx.beginPath();
	ctx.moveTo(0, height);
	ctx.lineTo(0, ground + 10);
	ctx.quadraticCurveTo(width * .5, ground - height * .07, width, ground + 10);
	ctx.lineTo(width, height);
	ctx.closePath();
	ctx.fill();
	const mist = ctx.createLinearGradient(0, ground - height * .16, 0, ground + 8);
	mist.addColorStop(0, "rgba(0,0,0,0)");
	mist.addColorStop(1, palette.mist);
	ctx.fillStyle = mist;
	ctx.fillRect(0, ground - height * .16, width, height * .2);
	const topClear = Math.max(40, height * .06);
	const availH = Math.max(40, ground - topClear);
	const availW = width * .86;
	const bw = Math.max(.001, bounds.maxX - bounds.minX);
	const bh = Math.max(.001, bounds.maxY - bounds.minY);
	const scale = Math.min(availW / bw, availH / bh) * .96;
	const originX = width / 2 - (bounds.minX + bounds.maxX) / 2 * scale;
	const originY = ground - 2;
	const baseThick = Math.max(2.6, Math.min(width, height) * .02);
	const showLeaves = overlay === "leaves" || overlay === "both";
	const showBlossoms = overlay === "blossoms" || overlay === "both";
	const tipScale = Math.min(1.2, 20 / Math.sqrt(Math.max(1, tree.tips)));
	const foliageJobs = [];
	const visit = (idx, x, y, heading) => {
		const branch = tree.branches[idx];
		const span = Math.max(1e-4, branch.grow1 - branch.grow0);
		const u = easeOutCubic(clamp01((growth - branch.grow0) / span));
		if (u <= .004) return;
		const depthT = branch.depth / Math.max(1, tree.maxDepth);
		const sway = Math.sin(time * .95 + branch.phase) * wind * (.012 + depthT * depthT * .34) + Math.sin(time * .36 + .8) * wind * .045 * depthT;
		const angle = heading + branch.rel + sway;
		const len = branch.length * scale * u;
		const w0 = baseThick * .62 ** branch.depth * (branch.depth === 0 ? 1.45 : 1);
		const w1 = baseThick * .62 ** (branch.depth + 1);
		const color = branchColor(palette, branch.depth, tree.maxDepth);
		const shade = mixHex(color, "#140e0c", branch.depth === 0 ? .28 : .18);
		const steps = branch.depth < 3 ? 3 : 1;
		let cx = x;
		let cy = y;
		let tipAngle = angle;
		for (let s = 1; s <= steps; s += 1) {
			const t0 = (s - 1) / steps;
			const t1 = s / steps;
			const a = angle + sway * .22 * (t1 - .5);
			const sl = len / steps;
			const nx = cx + Math.sin(a) * sl;
			const ny = cy - Math.cos(a) * sl;
			drawLimb(ctx, cx, cy, nx, ny, lerp(w0, w1, t0), lerp(w0, w1, t1), shade);
			drawLimb(ctx, cx, cy, nx, ny, lerp(w0, w1, t0) * .72, lerp(w0, w1, t1) * .72, color);
			cx = nx;
			cy = ny;
			tipAngle = a;
		}
		if (branch.depth < 2 && u > .2) {
			ctx.strokeStyle = hexAlpha(palette.glow, .18);
			ctx.lineWidth = Math.max(.6, w1 * .22);
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(x, y);
			ctx.lineTo(cx, cy);
			ctx.stroke();
		}
		if (branch.children.length === 0) {
			if (u > .58 && overlay !== "none") foliageJobs.push({
				x: cx,
				y: cy,
				angle: tipAngle,
				branch,
				fade: clamp01((u - .58) / .42)
			});
			return;
		}
		if (u > .42) for (const child of branch.children) visit(child, cx, cy, tipAngle);
	};
	ctx.save();
	ctx.globalAlpha = .35;
	ctx.fillStyle = "#050403";
	ctx.beginPath();
	ctx.ellipse(originX, originY + 8, Math.min(width * .22, scale * .42), 9, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	visit(0, originX, originY, 0);
	const leafSizeBase = Math.min(width, height) * .022 * tipScale;
	for (const job of foliageJobs) {
		const size = leafSizeBase * (.72 + job.branch.foliage * .55);
		if (size < 1.8) continue;
		if (showLeaves) drawLeaves(ctx, job.x, job.y, job.angle, size * (showBlossoms ? .86 : 1), palette, job.branch, job.fade * (showBlossoms ? .8 : 1), wind, time);
		if (showBlossoms) drawBlossoms(ctx, job.x, job.y - size * .1, size * (showLeaves ? .7 : .95), palette, job.branch, job.fade, wind, time);
	}
	if (wind > .02) {
		const specks = 18;
		for (let i = 0; i < specks; i += 1) {
			const drift = (hash(i + 3) * width + time * (12 + wind * 46) * (.35 + hash(i + 9))) % (width + 20);
			const py = hash(i + 5) * height * .72 + Math.sin(time * (.6 + hash(i)) + i) * (4 + wind * 10);
			ctx.globalAlpha = .08 + wind * .22 * (.4 + hash(i + 2));
			ctx.fillStyle = i % 3 === 0 ? palette.blossom : palette.glow;
			ctx.beginPath();
			ctx.arc(drift - 10, py, 1 + hash(i + 4), 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
	}
	const vignette = ctx.createRadialGradient(width / 2, height * .46, width * .2, width / 2, height * .5, width * .72);
	vignette.addColorStop(0, "rgba(0,0,0,0)");
	vignette.addColorStop(1, "rgba(0,0,0,0.28)");
	ctx.fillStyle = vignette;
	ctx.fillRect(0, 0, width, height);
}
function hexAlpha(hex, alpha) {
	const { r, g, b } = hexToRgb(hex);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function hash(n) {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
}
var STORAGE_KEY = "astwerk-v1";
var OVERLAYS = [
	{
		id: "none",
		label: "Ohne"
	},
	{
		id: "leaves",
		label: "Blätter"
	},
	{
		id: "blossoms",
		label: "Blüten"
	},
	{
		id: "both",
		label: "Beides"
	}
];
function seedLabel(seed) {
	return (seed >>> 0).toString(16).padStart(6, "0").slice(0, 6);
}
function readStored() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		return sanitizeParams(JSON.parse(raw));
	} catch {
		return null;
	}
}
function Astwerk() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [params, setParams] = (0, import_react.useState)(DEFAULT_PARAMS);
	const [phase, setPhase] = (0, import_react.useState)("grow");
	(0, import_react.useEffect)(() => {
		const stored = readStored();
		if (stored) setParams(stored);
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
	}, [params, ready]);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		setPhase("grow");
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const timer = window.setTimeout(() => setPhase("live"), reduce ? 0 : growthSeconds() * 1e3);
		return () => window.clearTimeout(timer);
	}, [ready, params.seed]);
	const palette = getPalette(params.paletteId);
	function update(patch) {
		setParams((current) => sanitizeParams({
			...current,
			...patch
		}));
	}
	function regenerate() {
		setParams((current) => sanitizeParams({
			...current,
			seed: Math.random() * 4294967295 >>> 0
		}));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex h-dvh flex-col overflow-hidden bg-bg text-fg md:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative min-h-0 min-w-0 flex-1",
			"aria-label": "Fraktalbaum",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeCanvas, {
				params,
				ready
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute top-3 left-3 rounded-full bg-bg/80 px-3 py-1.5 text-xs text-fg",
				children: phase === "grow" ? "Die Krone öffnet sich" : "In der Brise"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "flex max-h-[48dvh] min-h-0 w-full shrink-0 flex-col overflow-y-auto border-t border-line bg-surface md:h-dvh md:max-h-none md:w-96 md:border-t-0 md:border-l",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 p-4 pb-8 md:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium tracking-widest text-muted uppercase",
									children: "Generativer Fraktalbaum"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-1 font-display text-3xl leading-none text-balance text-fg",
									children: "Astwerk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-pretty text-muted",
									children: "Winkel, Tiefe und Länge formen den Wuchs. Der Wind bleibt in den Zweigen."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: regenerate,
								className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink transition hover:opacity-90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Neu wachsen"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: ["Saat ", seedLabel(params.seed)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1 overflow-hidden rounded-full bg-line",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ast-growbar h-full w-full bg-accent" }, params.seed)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "flex flex-col gap-1 border-0 p-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "mb-1 text-xs font-medium tracking-widest text-muted uppercase",
								children: "Form"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Winkel",
								min: 12,
								max: 70,
								step: 1,
								value: params.angle,
								display: `${Math.round(params.angle)}°`,
								onChange: (angle) => update({ angle })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Tiefe",
								min: 4,
								max: 10,
								step: 1,
								value: params.depth,
								display: `${params.depth}`,
								onChange: (depth) => update({ depth })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Länge",
								hint: "Anteil, den jeder neue Ast vom vorigen behält.",
								min: .58,
								max: .78,
								step: .01,
								value: params.length,
								display: `${Math.round(params.length * 100)}%`,
								onChange: (length) => update({ length })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "flex flex-col gap-1 border-0 p-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
							className: "mb-1 flex items-center gap-2 text-xs font-medium tracking-widest text-muted uppercase",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), "Wind"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
							label: "Energie",
							hint: "Sanft in den äußeren Zweigen, der Stamm bleibt ruhig.",
							min: 0,
							max: 1,
							step: .01,
							value: params.wind,
							display: `${Math.round(params.wind * 100)}`,
							onChange: (wind) => update({ wind })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "border-0 p-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
							className: "mb-3 text-xs font-medium tracking-widest text-muted uppercase",
							children: ["Palette · ", palette.name]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-5 gap-2",
							children: PALETTES.map((item) => {
								const selected = item.id === palette.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-label": item.name,
									"aria-pressed": selected,
									onClick: () => update({ paletteId: item.id }),
									className: `flex h-11 overflow-hidden rounded-full border ${selected ? "border-accent ring-2 ring-accent" : "border-line"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-full flex-1",
											style: { backgroundColor: item.skyTop }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-full flex-1",
											style: { backgroundColor: item.twig }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-full flex-1",
											style: { backgroundColor: item.blossom }
										})
									]
								}, item.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "border-0 p-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-3 text-xs font-medium tracking-widest text-muted uppercase",
							children: "Krone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							role: "radiogroup",
							"aria-label": "Blätter oder Blüten",
							children: OVERLAYS.map((mode) => {
								const selected = params.overlay === mode.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "radio",
									"aria-checked": selected,
									onClick: () => update({ overlay: mode.id }),
									className: `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition ${selected ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface-2 text-fg hover:border-muted"}`,
									children: [
										mode.id === "leaves" || mode.id === "both" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
											className: "size-4",
											"aria-hidden": "true"
										}) : null,
										mode.id === "blossoms" || mode.id === "both" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flower2, {
											className: "size-4",
											"aria-hidden": "true"
										}) : null,
										mode.label
									]
								}, mode.id);
							})
						})]
					})
				]
			})
		})]
	});
}
function Slider({ label, hint, min, max, step, value, display, onChange }) {
	const id = (0, import_react.useId)();
	const hintId = hint ? `${id}-hint` : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: id,
				className: "flex items-baseline justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-fg",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular-nums text-muted",
					children: display
				})]
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: hintId,
				className: "text-xs text-pretty text-muted",
				children: hint
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				className: "ast-range",
				type: "range",
				min,
				max,
				step,
				value,
				"aria-valuetext": display,
				"aria-describedby": hintId,
				suppressHydrationWarning: true,
				onChange: (event) => onChange(Number(event.target.value))
			})
		]
	});
}
function TreeCanvas({ params, ready }) {
	const wrapRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const paramsRef = (0, import_react.useRef)(params);
	paramsRef.current = params;
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const wrap = wrapRef.current;
		const canvas = canvasRef.current;
		if (!wrap || !canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
		const state = {
			w: 0,
			h: 0,
			dpr: 1,
			time: .4,
			growth: reduce.matches ? 1 : 0
		};
		let seenSeed = paramsRef.current.seed;
		let cacheKey = "";
		let model = generateTree(paramsRef.current);
		let bounds = measureTree(model);
		let raf = 0;
		let last = performance.now();
		let alive = true;
		const resize = () => {
			const rect = wrap.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			state.w = rect.width;
			state.h = rect.height;
			state.dpr = dpr;
			canvas.width = Math.max(1, Math.floor(rect.width * dpr));
			canvas.height = Math.max(1, Math.floor(rect.height * dpr));
		};
		const frame = (now) => {
			if (!alive) return;
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const current = paramsRef.current;
			if (current.seed !== seenSeed) {
				seenSeed = current.seed;
				state.growth = reduce.matches ? 1 : 0;
				state.time = .2;
			}
			const key = `${current.seed}|${current.angle}|${current.depth}|${current.length}`;
			if (key !== cacheKey) {
				model = generateTree(current);
				bounds = measureTree(model);
				cacheKey = key;
			}
			if (reduce.matches) state.growth = 1;
			else {
				state.time += dt;
				if (state.growth < 1) state.growth = Math.min(1, state.growth + dt / growthSeconds());
			}
			drawScene(ctx, state.w, state.h, state.dpr, model, bounds, getPalette(current.paletteId), current.wind, current.overlay, state.time, state.growth);
			raf = requestAnimationFrame(frame);
		};
		resize();
		const observer = new ResizeObserver(resize);
		observer.observe(wrap);
		raf = requestAnimationFrame(frame);
		return () => {
			alive = false;
			cancelAnimationFrame(raf);
			observer.disconnect();
		};
	}, [ready]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: wrapRef,
		className: "absolute inset-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "block h-full w-full"
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Astwerk, {});
}
//#endregion
export { Home as component };
