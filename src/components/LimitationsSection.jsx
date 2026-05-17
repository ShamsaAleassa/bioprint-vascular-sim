const limitations = [
  "This is a simplified 2D nutrient diffusion model. It is not a validated medical or biological model.",
  "Real organ function requires blood flow with pressure gradients, not just passive diffusion. Our model does not simulate fluid dynamics.",
  "Transplant-ready tissue must address immune compatibility — the recipient's body may reject foreign cells regardless of how well-vascularized the construct is.",
  "Real organs require mechanical strength, structural integrity, and appropriate stiffness to withstand physiological forces.",
  "Cell diversity matters. A liver, for example, contains at least a dozen distinct cell types arranged in precise spatial relationships. Bioprinting all of them in the right positions remains an unsolved challenge.",
  "Innervation (nerve supply) is not modeled. Many organ functions depend on nerve signals, not just nutrients.",
  "Waste removal is not modeled. Cells produce metabolic waste that must be cleared — this is equally important as nutrient delivery.",
  "Long-term maturation is not considered. Even well-vascularized constructs may require weeks or months of bioreactor conditioning before their cells behave like native tissue.",
  "Transplant-ready bioprinted organs do not yet exist. This remains an active area of research. Any claims otherwise should be treated with skepticism.",
];

export default function LimitationsSection() {
  return (
    <section className="py-20 bg-amber-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-amber-500 rounded-full" />
          <span className="text-sm font-semibold text-amber-700 uppercase tracking-widest">Limitations</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          What this simulation does not capture
        </h2>
        <p className="text-slate-600 text-lg mb-10">
          Responsible science communication means being clear about what a model can and cannot tell you. The
          simulation above is a teaching tool, not a research instrument.
        </p>

        <div className="space-y-3">
          {limitations.map((item, i) => (
            <div
              key={i}
              className="flex gap-4 bg-white border border-amber-100 rounded-xl px-5 py-4 shadow-sm"
            >
              <div className="w-6 h-6 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                !
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-amber-100 border border-amber-200 rounded-2xl p-6 text-center">
          <p className="text-amber-900 font-semibold text-lg">
            Bioprinting is a promising area of research — with genuine, hard, unsolved problems.
          </p>
          <p className="text-amber-700 text-sm mt-2">
            The honest message is more interesting than the hype. The gap between a printed shape and a
            working organ is exactly what makes this field scientifically challenging and worth studying.
          </p>
        </div>
      </div>
    </section>
  );
}
