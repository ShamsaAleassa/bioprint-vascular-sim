import { useState } from "react";

function getResult(distance, limit) {
  if (distance <= limit) return {
    level: "safe",
    text: "Likely within diffusion range",
    sub: "Cells at this distance from a channel should receive adequate oxygen and nutrients.",
    color: "bg-green-50 border-green-300 text-green-800",
    icon: "✅",
  };
  if (distance <= limit * 2) return {
    level: "risk",
    text: "Risk of oxygen-starved tissue",
    sub: "This region is beyond the typical diffusion limit. Cells here may receive insufficient nutrients.",
    color: "bg-amber-50 border-amber-300 text-amber-800",
    icon: "⚠️",
  };
  return {
    level: "danger",
    text: "High risk of dead-core formation",
    sub: "At more than 2× the diffusion limit, this region is likely hypoxic. Vascular channels are essential.",
    color: "bg-red-50 border-red-300 text-red-800",
    icon: "🚨",
  };
}

export default function DiffusionCalculator() {
  const [thickness, setThickness] = useState(500);
  const [distance, setDistance] = useState(300);
  const [limit, setLimit] = useState(200);

  const result = getResult(distance, limit);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-teal-500 rounded-full" />
          <span className="text-sm font-semibold text-teal-700 uppercase tracking-widest">
            Diffusion Limit Reality Check
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
          How far can oxygen actually travel?
        </h2>
        <p className="text-slate-600 text-lg mb-2 max-w-2xl">
          In real tissue, oxygen and nutrients can only diffuse over very short distances. Many tissue
          engineering sources describe this limit as roughly{" "}
          <strong className="text-slate-800">100–200 µm</strong>. Use this calculator to check whether
          a region of tissue is within safe range of a vascular channel.
        </p>
        <p className="text-slate-400 text-sm mb-10">
          1 µm (micrometer) = 0.001 mm. A human hair is roughly 70 µm wide.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-slate-50 rounded-2xl p-6 space-y-6 border border-slate-100">
            <h3 className="font-bold text-slate-800 text-base">Enter tissue parameters</h3>

            {[
              { label: "Tissue thickness", value: thickness, set: setThickness, min: 50, max: 2000, step: 50, unit: "µm" },
              { label: "Distance to nearest vascular channel", value: distance, set: setDistance, min: 10, max: 1000, step: 10, unit: "µm" },
              { label: "Diffusion limit (default: 200 µm)", value: limit, set: setLimit, min: 50, max: 500, step: 10, unit: "µm" },
            ].map(({ label, value, set, min, max, step, unit }) => (
              <div key={label} className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-slate-700">{label}</label>
                  <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                    {value} {unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={value}
                  onChange={e => set(Number(e.target.value))}
                  className="w-full accent-teal-600 h-2 rounded-full"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{min} {unit}</span>
                  <span>{max} {unit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Result */}
          <div className="space-y-5">
            <div className={`rounded-2xl border-2 p-6 ${result.color} transition-all duration-300`}>
              <div className="text-3xl mb-3">{result.icon}</div>
              <div className="text-xl font-bold mb-2">{result.text}</div>
              <p className="text-sm leading-relaxed opacity-90">{result.sub}</p>
            </div>

            {/* Visual bar */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
                Distance vs. limit
              </p>
              <div className="relative h-6 bg-slate-200 rounded-full overflow-hidden mb-2">
                {/* Safe zone */}
                <div
                  className="absolute left-0 top-0 h-full bg-green-400 rounded-full"
                  style={{ width: `${Math.min((limit / 1000) * 100, 100)}%` }}
                />
                {/* Distance marker */}
                <div
                  className="absolute top-0 h-full w-1 bg-slate-800"
                  style={{ left: `${Math.min((distance / 1000) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>0 µm</span>
                <span className="text-green-600 font-medium">Diffusion limit: {limit} µm</span>
                <span>1000 µm</span>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                Green zone = within diffusion limit. Black marker = your distance ({distance} µm).
              </p>
            </div>

            {/* Context card */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-xs text-blue-700 leading-relaxed">
                <strong>Why this matters:</strong> Thick bioprinted tissue (your input: {thickness} µm) cannot
                rely on nutrients diffusing in from the edges alone. Vascular channels must be placed close
                enough together that no region exceeds the diffusion limit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
