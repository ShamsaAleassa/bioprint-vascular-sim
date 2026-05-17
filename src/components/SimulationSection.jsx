import { useRef, useEffect, useState, useCallback } from "react";
import { buildInitialGrid, runDiffusion, computeMetrics, computeViabilityScore, scoreLabel, GRID } from "../simulation";

const CANVAS_SIZE = 350;
const CELL_SIZE = CANVAS_SIZE / GRID;

// Map a 0–1 nutrient value to an RGB color (blue→green→yellow→red heatmap)
function nutrientToColor(value, threshold, isChannel) {
  if (isChannel) return [120, 200, 255]; // bright cyan for channels
  if (value >= threshold) {
    // Healthy: dark blue → teal → green as value climbs
    const t = (value - threshold) / (1 - threshold + 0.001);
    const r = Math.round(20 + t * 30);
    const g = Math.round(100 + t * 140);
    const b = Math.round(60 + t * 40);
    return [r, g, b];
  } else {
    // Starved: dark red → orange → yellow as value approaches threshold
    const t = value / (threshold + 0.001);
    const r = Math.round(180 + t * 60);
    const g = Math.round(30 + t * 80);
    const b = Math.round(10);
    return [r, g, b];
  }
}

function drawGrid(canvas, grid, isChannelGrid, threshold) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const imageData = ctx.createImageData(CANVAS_SIZE, CANVAS_SIZE);
  const data = imageData.data;

  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      const value = grid[r][c];
      const isCh = isChannelGrid[r][c] === 1;
      const [red, green, blue] = nutrientToColor(value, threshold, isCh);

      // Fill every pixel in this cell
      for (let pr = 0; pr < CELL_SIZE; pr++) {
        for (let pc = 0; pc < CELL_SIZE; pc++) {
          const px = (r * CELL_SIZE + pr) * CANVAS_SIZE + (c * CELL_SIZE + pc);
          data[px * 4] = red;
          data[px * 4 + 1] = green;
          data[px * 4 + 2] = blue;
          data[px * 4 + 3] = 255;
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

const CHANNEL_MODES = [
  {
    id: "none",
    label: "No Channels",
    icon: "⬛",
    description: "Nutrients enter only from the outer edges. The core of thick tissue starves.",
  },
  {
    id: "straight",
    label: "Straight Channels",
    icon: "⬜",
    description: "Three straight vertical channels carry nutrients deeper, but gaps remain.",
  },
  {
    id: "branching",
    label: "Branching Channels",
    icon: "🌿",
    description: "A tree-like network distributes nutrients more evenly throughout the tissue.",
  },
];

function Slider({ label, value, min, max, step, onChange, format }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-white">{label}</label>
        <span className="text-sm font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
          {format ? format(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-600 h-2 rounded-full"
      />
    </div>
  );
}

function MetricCard({ label, value, color }) {
  return (
    <div className={`rounded-xl p-4 border ${color} flex flex-col gap-1`}>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs font-medium opacity-80">{label}</div>
    </div>
  );
}

export default function SimulationSection({ sectionRef }) {
  const canvasRef = useRef(null);

  const [channelMode, setChannelMode] = useState("none");
  const [diffusionRate, setDiffusionRate] = useState(0.25);
  const [survivalThreshold, setSurvivalThreshold] = useState(0.35);
  const [iterations, setIterations] = useState(150);
  const [metrics, setMetrics] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const runSimulation = useCallback(() => {
    setIsRunning(true);
    // Defer heavy work so state update renders the loading indicator first
    setTimeout(() => {
      const { grid, isChannel } = buildInitialGrid(channelMode);
      const result = runDiffusion(grid, isChannel, diffusionRate, iterations);
      const m = computeMetrics(result, survivalThreshold);
      m.viabilityScore = computeViabilityScore(m);
      setMetrics(m);
      drawGrid(canvasRef.current, result, isChannel, survivalThreshold);
      setIsRunning(false);
      setHasRun(true);
    }, 20);
  }, [channelMode, diffusionRate, survivalThreshold, iterations]);

  const reset = useCallback(() => {
    setHasRun(false);
    setMetrics(null);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    }
  }, []);

  // Draw placeholder on mount
  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw placeholder text
    ctx.fillStyle = "#475569";
    ctx.font = "14px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Press 'Run' to start the simulation", CANVAS_SIZE / 2, CANVAS_SIZE / 2);
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-blue-500 rounded-full" />
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">
            Interactive Simulation
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Nutrient diffusion in engineered tissue
        </h2>
        <p className="text-slate-300 text-lg mb-12 max-w-2xl">
          This simplified 2D model shows how channel design affects nutrient distribution in a{" "}
          {GRID}×{GRID} grid of tissue. Adjust the parameters and compare channel patterns to see the
          difference vascularization makes.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: controls */}
          <div className="space-y-7">
            {/* Channel mode selector */}
            <div>
              <p className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
                Channel Pattern
              </p>
              <div className="space-y-3">
                {CHANNEL_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => { setChannelMode(mode.id); reset(); }}
                    className={`w-full text-left rounded-xl border p-4 transition-all duration-150 ${
                      channelMode === mode.id
                        ? "border-blue-500 bg-blue-900/40 text-white"
                        : "border-slate-600 bg-slate-800 text-slate-200 hover:border-slate-400 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{mode.icon}</span>
                      <div>
                        <div className="font-semibold text-sm">{mode.label}</div>
                        <div className="text-xs text-slate-300 mt-0.5">{mode.description}</div>
                      </div>
                      {channelMode === mode.id && (
                        <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="bg-slate-700 rounded-2xl p-5 space-y-5">
              <p className="text-sm font-semibold text-white uppercase tracking-wider">Parameters</p>
              <Slider
                label="Diffusion Rate"
                value={diffusionRate}
                min={0.05}
                max={0.9}
                step={0.05}
                onChange={(v) => { setDiffusionRate(v); setHasRun(false); }}
                format={(v) => v.toFixed(2)}
              />
              <Slider
                label="Survival Threshold"
                value={survivalThreshold}
                min={0.05}
                max={0.7}
                step={0.05}
                onChange={(v) => { setSurvivalThreshold(v); setHasRun(false); }}
                format={(v) => `${(v * 100).toFixed(0)}%`}
              />
              <Slider
                label="Diffusion Iterations"
                value={iterations}
                min={50}
                max={500}
                step={50}
                onChange={(v) => { setIterations(v); setHasRun(false); }}
              />
            </div>

            {/* Run/Reset buttons */}
            <div className="flex gap-3">
              <button
                onClick={runSimulation}
                disabled={isRunning}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-150"
              >
                {isRunning ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Running…
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    </svg>
                    Run Simulation
                  </>
                )}
              </button>
              <button
                onClick={reset}
                className="px-5 py-3 rounded-xl border border-slate-500 text-slate-200 hover:text-white hover:border-white transition-colors duration-150 text-sm font-medium"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Right: canvas + metrics */}
          <div className="space-y-5">
            {/* Canvas */}
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                className="rounded-2xl w-full max-w-sm mx-auto block"
                style={{ imageRendering: "pixelated" }}
              />
              {/* Legend overlay */}
              <div className="mt-3 flex gap-4 justify-center text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-cyan-300" />
                  Channel / source
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-green-500" />
                  Healthy (above threshold)
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-red-600" />
                  Oxygen-starved
                </div>
              </div>
            </div>

            {/* Metrics */}
            {hasRun && metrics && (
              <div className="space-y-3">
                {/* Viability score banner */}
                {(() => {
                  const s = scoreLabel(metrics.viabilityScore);
                  return (
                    <div className={`rounded-xl border px-5 py-4 flex items-center justify-between ${s.bg}`}>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1">Viability Score</div>
                        <div className={`text-sm font-semibold ${s.color}`}>{s.label}</div>
                      </div>
                      <div className={`text-4xl font-black ${s.color}`}>{metrics.viabilityScore.toFixed(0)}</div>
                    </div>
                  );
                })()}
                <div className="grid grid-cols-2 gap-3">
                <MetricCard
                  label="Tissue above survival threshold"
                  value={`${metrics.percentHealthy}%`}
                  color="bg-green-900/40 border-green-700/50 text-green-300"
                />
                <MetricCard
                  label="Estimated oxygen-starved area"
                  value={`${metrics.percentStarved}%`}
                  color="bg-red-900/40 border-red-700/50 text-red-300"
                />
                <MetricCard
                  label="Average nutrient level"
                  value={`${metrics.avgLevel}%`}
                  color="bg-blue-900/40 border-blue-700/50 text-blue-300"
                />
                <MetricCard
                  label="Minimum nutrient level"
                  value={`${metrics.minLevel}%`}
                  color="bg-slate-700/60 border-slate-600 text-slate-300"
                />
              </div>
              </div>
            )}

            {!hasRun && !isRunning && (
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 text-center text-slate-500 text-sm">
                Run the simulation to see metrics
              </div>
            )}

            {/* Disclaimer */}
            <p className="text-xs text-slate-400 text-center">
              Simplified 2D model — not a real biological measurement. See Limitations section.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
