import { useRef, useEffect, useState, useCallback } from "react";
import {
  buildRandomGrid, runDiffusion, computeMetrics,
  computeViabilityScore, scoreLabel, GRID,
} from "../simulation";

const MINI_SIZE = 150;
const MINI_CELL = MINI_SIZE / GRID;

// Reuse the same color function as the main simulation
function nutrientToColor(value, threshold, isChannel) {
  if (isChannel) return [120, 200, 255];
  if (value >= threshold) {
    const t = (value - threshold) / (1 - threshold + 0.001);
    return [Math.round(20 + t * 30), Math.round(100 + t * 140), Math.round(60 + t * 40)];
  }
  const t = value / (threshold + 0.001);
  return [Math.round(180 + t * 60), Math.round(30 + t * 80), 10];
}

function drawMini(canvas, grid, isChannelGrid, threshold) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const imageData = ctx.createImageData(MINI_SIZE, MINI_SIZE);
  const data = imageData.data;
  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      const [red, green, blue] = nutrientToColor(grid[r][c], threshold, isChannelGrid[r][c] === 1);
      for (let pr = 0; pr < MINI_CELL; pr++) {
        for (let pc = 0; pc < MINI_CELL; pc++) {
          const px = (r * MINI_CELL + pr) * MINI_SIZE + (c * MINI_CELL + pc);
          data[px * 4] = red; data[px * 4 + 1] = green;
          data[px * 4 + 2] = blue; data[px * 4 + 3] = 255;
        }
      }
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

function ScoreBadge({ score }) {
  const { label, color, bg } = scoreLabel(score);
  return (
    <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full border ${bg} ${color}`}>
      {label}
    </span>
  );
}

function TopCard({ rank, result, threshold }) {
  const canvasRef = useRef(null);
  const medals = ["🥇", "🥈", "🥉"];

  useEffect(() => {
    drawMini(canvasRef.current, result.finalGrid, result.isChannel, threshold);
  }, [result, threshold]);

  const s = scoreLabel(result.score);
  const whyLines = [];
  if (result.metrics._healthy > 85) whyLines.push("High proportion of healthy tissue");
  if (result.metrics._min > 20) whyLines.push("No severely starved zones");
  if (result.metrics._avg > 60) whyLines.push("Strong average nutrient distribution");
  if (result.metrics._starved < 15) whyLines.push("Low oxygen-starved area");
  if (whyLines.length === 0) whyLines.push("Best available among generated candidates");

  return (
    <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700">
        <span className="text-xl">{medals[rank]}</span>
        <span className="text-white font-bold text-sm">Rank #{rank + 1}</span>
        <span className={`ml-auto text-2xl font-black ${s.color}`}>{result.score.toFixed(0)}</span>
      </div>

      <div className="p-4 flex gap-4">
        <canvas
          ref={canvasRef}
          width={MINI_SIZE}
          height={MINI_SIZE}
          className="rounded-lg flex-shrink-0"
          style={{ imageRendering: "pixelated", width: 110, height: 110 }}
        />
        <div className="flex-1 space-y-2 min-w-0">
          <ScoreBadge score={result.score} />
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-2">
            {[
              ["Healthy", `${result.metrics.percentHealthy}%`, "text-green-400"],
              ["Starved", `${result.metrics.percentStarved}%`, "text-red-400"],
              ["Avg level", `${result.metrics.avgLevel}%`, "text-blue-400"],
              ["Min level", `${result.metrics.minLevel}%`, "text-slate-400"],
            ].map(([k, v, c]) => (
              <div key={k}>
                <div className={`text-sm font-bold ${c}`}>{v}</div>
                <div className="text-xs text-slate-500">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-1">Why it ranked well</p>
        <ul className="space-y-0.5">
          {whyLines.map(l => (
            <li key={l} className="text-xs text-slate-400 flex gap-1.5">
              <span className="text-teal-500 flex-shrink-0">›</span>{l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const CANDIDATES = 20;
const DIFFUSION_RATE = 0.25;
const ITERATIONS = 120;
const THRESHOLD = 0.35;

export default function DesignLabSection() {
  const [results, setResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const runOptimizer = useCallback(() => {
    setIsRunning(true);
    setResults(null);
    setProgress(0);

    // Run candidates asynchronously in batches to keep UI responsive
    const all = [];
    let i = 0;

    function runBatch() {
      const batchSize = 4;
      const end = Math.min(i + batchSize, CANDIDATES);
      for (; i < end; i++) {
        const { grid, isChannel } = buildRandomGrid(i * 7919 + 42); // deterministic seeds
        const finalGrid = runDiffusion(grid, isChannel, DIFFUSION_RATE, ITERATIONS);
        const metrics = computeMetrics(finalGrid, THRESHOLD);
        const score = computeViabilityScore(metrics);
        all.push({ seed: i, finalGrid, isChannel, metrics, score });
      }
      setProgress(Math.round((i / CANDIDATES) * 100));

      if (i < CANDIDATES) {
        setTimeout(runBatch, 0);
      } else {
        all.sort((a, b) => b.score - a.score);
        setResults(all.slice(0, 3));
        setIsRunning(false);
      }
    }

    setTimeout(runBatch, 20);
  }, []);

  return (
    <section className="py-20 bg-slate-900 text-white" id="designlab">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-teal-400 rounded-full" />
          <span className="text-sm font-semibold text-teal-400 uppercase tracking-widest">Design Lab</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Optimizing Vascular Scaffolds Before Printing
        </h2>
        <p className="text-slate-300 text-lg mb-3 max-w-3xl">
          An AI-inspired simulation tool for comparing vascular layouts, predicting oxygen-starved regions,
          and improving bioprinted tissue design.
        </p>
        <p className="text-slate-400 text-sm mb-10 max-w-2xl">
          Instead of manually choosing between three fixed patterns, this optimizer generates{" "}
          <strong className="text-white">{CANDIDATES} candidate vascular layouts</strong>, runs the
          diffusion simulation on each, scores them with the viability formula, and ranks the best designs.
          This mimics how real computational tools could help researchers test designs before expensive lab work.
        </p>

        {/* Score formula explainer */}
        <div className="bg-slate-800 rounded-2xl p-5 mb-10 border border-slate-700">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Viability Score Formula</p>
          <div className="font-mono text-sm text-teal-300 mb-3">
            score = (healthy × 0.45) + (min_nutrient × 0.35) + (avg_nutrient × 0.15) − (starved × 0.05)
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              ["Healthy tissue", "45%", "Most important — more living cells"],
              ["Min nutrient level", "35%", "Catches hidden starved zones"],
              ["Avg nutrient level", "15%", "Overall distribution quality"],
              ["Starved area penalty", "−5%", "Penalises dead-core risk"],
            ].map(([k, w, desc]) => (
              <div key={k} className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-white text-sm font-semibold">{k}</div>
                <div className="text-teal-400 text-lg font-bold">{w}</div>
                <div className="text-slate-400 text-xs mt-1">{desc}</div>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-xs mt-3">
            The minimum nutrient level matters most after the healthy % — a design with a high average but a
            very low minimum still contains dangerous oxygen-starved zones.
          </p>
        </div>

        {/* Run button */}
        <div className="flex flex-col sm:flex-row gap-4 items-start mb-10">
          <button
            onClick={runOptimizer}
            disabled={isRunning}
            className="flex items-center gap-3 bg-teal-600 hover:bg-teal-500 disabled:bg-teal-900 disabled:cursor-not-allowed text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors duration-150"
          >
            {isRunning ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Evaluating candidates… {progress}%
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.347.347a3.5 3.5 0 01-4.95 0l-.347-.347z" />
                </svg>
                Generate Optimized Scaffold
              </>
            )}
          </button>
          <div className="text-slate-500 text-sm self-center">
            Generates {CANDIDATES} random layouts → runs diffusion → ranks by viability score
          </div>
        </div>

        {/* Progress bar */}
        {isRunning && (
          <div className="mb-8">
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-500 rounded-full transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">Evaluating layout {Math.ceil(progress / 5)} of {CANDIDATES}…</p>
          </div>
        )}

        {/* Top 3 results */}
        {results && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-teal-400 font-bold text-lg">Top 3 scaffold designs</span>
              <span className="text-slate-500 text-sm">out of {CANDIDATES} candidates evaluated</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {results.map((r, i) => (
                <TopCard key={r.seed} rank={i} result={r} threshold={THRESHOLD} />
              ))}
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-center">
              <p className="text-slate-400 text-sm">
                This is an <strong className="text-white">optimization engine prototype</strong> — not a medical
                device. Real scaffold design requires wet-lab validation, biocompatibility testing, and
                regulatory review.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
