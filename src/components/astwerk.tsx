import { useEffect, useId, useRef, useState } from "react";
import { Flower2, Leaf, RefreshCw, Wind } from "lucide-react";
import { getPalette, PALETTES } from "@/lib/palettes";
import {
  DEFAULT_PARAMS,
  drawScene,
  generateTree,
  growthSeconds,
  measureTree,
  sanitizeParams,
  type OverlayMode,
  type TreeParams,
} from "@/lib/tree";

const STORAGE_KEY = "astwerk-v1";

const OVERLAYS: Array<{ id: OverlayMode; label: string }> = [
  { id: "none", label: "Ohne" },
  { id: "leaves", label: "Blätter" },
  { id: "blossoms", label: "Blüten" },
  { id: "both", label: "Beides" },
];

function seedLabel(seed: number) {
  return (seed >>> 0).toString(16).padStart(6, "0").slice(0, 6);
}

function readStored(): TreeParams | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return sanitizeParams(JSON.parse(raw) as Partial<TreeParams>);
  } catch {
    return null;
  }
}

export function Astwerk() {
  const [ready, setReady] = useState(false);
  const [params, setParams] = useState<TreeParams>(DEFAULT_PARAMS);
  const [phase, setPhase] = useState<"grow" | "live">("grow");

  useEffect(() => {
    const stored = readStored();
    if (stored) setParams(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  }, [params, ready]);

  useEffect(() => {
    if (!ready) return;
    setPhase("grow");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => setPhase("live"),
      reduce ? 0 : growthSeconds() * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [ready, params.seed]);

  const palette = getPalette(params.paletteId);

  function update(patch: Partial<TreeParams>) {
    setParams((current) => sanitizeParams({ ...current, ...patch }));
  }

  function regenerate() {
    setParams((current) =>
      sanitizeParams({ ...current, seed: (Math.random() * 0xffffffff) >>> 0 }),
    );
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-bg text-fg md:flex-row">
      <section className="relative min-h-0 min-w-0 flex-1" aria-label="Fraktalbaum">
        <TreeCanvas params={params} ready={ready} />
        <p className="pointer-events-none absolute top-3 left-3 rounded-full bg-bg/80 px-3 py-1.5 text-xs text-fg">
          {phase === "grow" ? "Die Krone öffnet sich" : "In der Brise"}
        </p>
      </section>

      <aside className="flex max-h-[48dvh] min-h-0 w-full shrink-0 flex-col overflow-y-auto border-t border-line bg-surface md:h-dvh md:max-h-none md:w-96 md:border-t-0 md:border-l">
        <div className="flex flex-col gap-6 p-4 pb-8 md:p-6">
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs font-medium tracking-widest text-muted uppercase">
                Generativer Fraktalbaum
              </p>
              <h1 className="mt-1 font-display text-3xl leading-none text-balance text-fg">Astwerk</h1>
              <p className="mt-2 text-sm text-pretty text-muted">
                Winkel, Tiefe und Länge formen den Wuchs. Der Wind bleibt in den Zweigen.
              </p>
            </div>
            <button
              type="button"
              onClick={regenerate}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink transition hover:opacity-90"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Neu wachsen
            </button>
            <p className="text-xs text-muted">Saat {seedLabel(params.seed)}</p>
            <div className="h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div key={params.seed} className="ast-growbar h-full w-full bg-accent" />
            </div>
          </div>

          <fieldset className="flex flex-col gap-1 border-0 p-0">
            <legend className="mb-1 text-xs font-medium tracking-widest text-muted uppercase">
              Form
            </legend>
            <Slider
              label="Winkel"
              min={12}
              max={70}
              step={1}
              value={params.angle}
              display={`${Math.round(params.angle)}°`}
              onChange={(angle) => update({ angle })}
            />
            <Slider
              label="Tiefe"
              min={4}
              max={10}
              step={1}
              value={params.depth}
              display={`${params.depth}`}
              onChange={(depth) => update({ depth })}
            />
            <Slider
              label="Länge"
              hint="Anteil, den jeder neue Ast vom vorigen behält."
              min={0.58}
              max={0.78}
              step={0.01}
              value={params.length}
              display={`${Math.round(params.length * 100)}%`}
              onChange={(length) => update({ length })}
            />
          </fieldset>

          <fieldset className="flex flex-col gap-1 border-0 p-0">
            <legend className="mb-1 flex items-center gap-2 text-xs font-medium tracking-widest text-muted uppercase">
              <Wind className="size-3.5" aria-hidden="true" />
              Wind
            </legend>
            <Slider
              label="Energie"
              hint="Sanft in den äußeren Zweigen, der Stamm bleibt ruhig."
              min={0}
              max={1}
              step={0.01}
              value={params.wind}
              display={`${Math.round(params.wind * 100)}`}
              onChange={(wind) => update({ wind })}
            />
          </fieldset>

          <fieldset className="border-0 p-0">
            <legend className="mb-3 text-xs font-medium tracking-widest text-muted uppercase">
              Palette · {palette.name}
            </legend>
            <div className="grid grid-cols-5 gap-2">
              {PALETTES.map((item) => {
                const selected = item.id === palette.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.name}
                    aria-pressed={selected}
                    onClick={() => update({ paletteId: item.id })}
                    className={`flex h-11 overflow-hidden rounded-full border ${
                      selected ? "border-accent ring-2 ring-accent" : "border-line"
                    }`}
                  >
                    <span className="h-full flex-1" style={{ backgroundColor: item.skyTop }} />
                    <span className="h-full flex-1" style={{ backgroundColor: item.twig }} />
                    <span className="h-full flex-1" style={{ backgroundColor: item.blossom }} />
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="border-0 p-0">
            <legend className="mb-3 text-xs font-medium tracking-widest text-muted uppercase">
              Krone
            </legend>
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Blätter oder Blüten">
              {OVERLAYS.map((mode) => {
                const selected = params.overlay === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => update({ overlay: mode.id })}
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition ${
                      selected
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line bg-surface-2 text-fg hover:border-muted"
                    }`}
                  >
                    {mode.id === "leaves" || mode.id === "both" ? (
                      <Leaf className="size-4" aria-hidden="true" />
                    ) : null}
                    {mode.id === "blossoms" || mode.id === "both" ? (
                      <Flower2 className="size-4" aria-hidden="true" />
                    ) : null}
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </aside>
    </main>
  );
}

function Slider({
  label,
  hint,
  min,
  max,
  step,
  value,
  display,
  onChange,
}: {
  label: string;
  hint?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  display: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-fg">{label}</span>
        <span className="tabular-nums text-muted">{display}</span>
      </label>
      {hint ? (
        <p id={hintId} className="text-xs text-pretty text-muted">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        className="ast-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        aria-describedby={hintId}
        suppressHydrationWarning
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

function TreeCanvas({ params, ready }: { params: TreeParams; ready: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  useEffect(() => {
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
      time: 0.4,
      growth: reduce.matches ? 1 : 0,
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

    const frame = (now: number) => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const current = paramsRef.current;
      if (current.seed !== seenSeed) {
        seenSeed = current.seed;
        state.growth = reduce.matches ? 1 : 0;
        state.time = 0.2;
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
      drawScene(
        ctx,
        state.w,
        state.h,
        state.dpr,
        model,
        bounds,
        getPalette(current.paletteId),
        current.wind,
        current.overlay,
        state.time,
        state.growth,
      );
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

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
