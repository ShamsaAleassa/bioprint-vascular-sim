const lessons = [
  {
    icon: "🖨️",
    heading: "Shape ≠ function",
    body: "A bioprinter can deposit cells into the shape of a kidney. That construct is not a kidney. The difference lies in whether the cells are alive, integrated, and receiving the nutrients they need to perform their biological roles.",
  },
  {
    icon: "💀",
    heading: "Distance kills cells",
    body: "Cells far from nutrient sources in thick tissue do not get enough oxygen or glucose. Without active delivery — via vessel-like channels — the interior of any tissue thicker than a few hundred micrometers risks becoming necrotic.",
  },
  {
    icon: "📏",
    heading: "Straight channels help, but aren't enough",
    body: "Adding straight channels penetrates the tissue more deeply, but leaves large gaps between them. The simulation shows that even with channels, significant starved zones can remain depending on spacing and diffusion rate.",
  },
  {
    icon: "🌲",
    heading: "Branching networks approach biology",
    body: "Real blood vessel trees branch hierarchically — large vessels split into smaller ones, which split again into capillaries. This fractal-like structure ensures that no cell is too far from a nutrient source. Branching channel designs come closer to this ideal.",
  },
  {
    icon: "🔬",
    heading: "Vascularization is an open research problem",
    body: "Building perfusable vascular networks that integrate with host tissue after transplantation is one of the most difficult unsolved challenges in tissue engineering and 3D bioprinting research today.",
  },
];

export default function WhatThisTeachesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-purple-500 rounded-full" />
          <span className="text-sm font-semibold text-purple-700 uppercase tracking-widest">
            What This Teaches
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Key takeaways from the simulation
        </h2>
        <p className="text-slate-600 text-lg mb-12 max-w-2xl">
          The simulation is intentionally simplified. But even this simplified model reveals the core
          biology and engineering challenge.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <div
              key={lesson.heading}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-purple-100 hover:bg-purple-50/20 transition-colors duration-200"
            >
              <div className="text-3xl mb-4">{lesson.icon}</div>
              <h3 className="font-bold text-slate-900 text-base mb-2">{lesson.heading}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{lesson.body}</p>
            </div>
          ))}
        </div>

        {/* Key insight banner */}
        <div className="mt-12 bg-slate-900 text-white rounded-2xl p-8 text-center">
          <p className="text-xl md:text-2xl font-semibold leading-relaxed max-w-3xl mx-auto">
            "The limiting factor in thick engineered tissue is not printer resolution — it's keeping cells
            alive once they're printed."
          </p>
          <p className="text-slate-400 text-sm mt-4">
            This is why vascularization remains one of the central bottlenecks in 3D bioprinting research.
          </p>
        </div>
      </div>
    </section>
  );
}
