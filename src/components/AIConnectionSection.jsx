const capabilities = [
  {
    icon: "🔁",
    title: "Simulate thousands of layouts",
    body: "Testing a vascular channel design in a lab requires printing tissue, maintaining it, and observing it over days. AI models could evaluate thousands of geometric layouts in silico before any lab work begins — dramatically narrowing the design space.",
  },
  {
    icon: "📍",
    title: "Predict oxygen-starved zones",
    body: "Machine learning models trained on computational fluid dynamics data could predict where hypoxic regions are likely to form in a given tissue geometry and channel design — without running a full simulation every time.",
  },
  {
    icon: "⚙️",
    title: "Optimize channel spacing and branching",
    body: "Determining ideal branch angles, channel diameters, and spacing ratios is a high-dimensional optimization problem. Reinforcement learning and gradient-based optimization tools could find better designs faster than human trial-and-error.",
  },
  {
    icon: "🔗",
    title: "Integrate multi-physics models",
    body: "Real tissue needs not just nutrient delivery but mechanical support, immune compatibility, and waste removal. AI could help couple different physical models — fluid dynamics, structural mechanics, cell signaling — into unified design tools.",
  },
];

export default function AIConnectionSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-indigo-400 rounded-full" />
          <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
            AI in Tissue Engineering
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
              How AI could help — carefully stated
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Artificial intelligence and machine learning tools are being actively explored as ways to
              accelerate tissue engineering research. The key word is <em>could</em> — this is not a solved
              problem, and AI is a tool for exploration, not a guarantee of results.
            </p>

            <div className="bg-indigo-900/30 border border-indigo-700/40 rounded-xl p-5 mb-6">
              <p className="text-indigo-300 text-sm font-semibold mb-2">Important framing</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Saying "AI could help optimize designs" is accurate. Saying "AI will solve organ printing" is
                not — it overstates current capabilities and ignores the many non-computational challenges in
                transplant biology, immunology, and clinical trial regulation.
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            {capabilities.map((c) => (
              <div
                key={c.title}
                className="flex gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-5 transition-colors duration-200"
              >
                <div className="text-2xl flex-shrink-0">{c.icon}</div>
                <div>
                  <h3 className="font-semibold text-white text-sm mb-1">{c.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
