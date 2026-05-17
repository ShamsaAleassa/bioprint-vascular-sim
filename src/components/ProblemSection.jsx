const problems = [
  {
    number: "01",
    title: "Cells need oxygen and nutrients",
    body: "Every living cell in your body depends on a continuous supply of oxygen, glucose, and other nutrients — and a way to remove waste. Without that supply, cells begin to die within minutes to hours.",
  },
  {
    number: "02",
    title: "Diffusion has a hard limit",
    body: "In tissue, nutrients spread passively through a process called diffusion. But diffusion only works reliably across very short distances — many sources estimate around 100–200 micrometers in human tissue. That's roughly the width of two human hairs.",
  },
  {
    number: "03",
    title: "Thick tissue creates oxygen-starved cores",
    body: "Any engineered tissue thicker than a few hundred micrometers faces a problem: the inner cells are simply too far from the surface. Nutrients cannot diffuse that deep in time, and without active delivery, the core becomes hypoxic — oxygen-starved.",
  },
  {
    number: "04",
    title: "Vascularization is the solution",
    body: "In the body, a dense network of blood vessels — capillaries, arterioles, venules — ensures no cell is more than about 100–200 µm from a nutrient source. Recreating that network in engineered tissue is called vascularization. It's one of the hardest open problems in bioprinting.",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-red-500 rounded-full" />
          <span className="text-sm font-semibold text-red-700 uppercase tracking-widest">The Core Problem</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Why printing the shape is not enough
        </h2>
        <p className="text-slate-600 text-lg mb-14 max-w-2xl">
          3D bioprinters can deposit cells with impressive precision. But printing a shape — even one that
          looks like a liver or a kidney — does not make it functional. Here's why.
        </p>

        {/* Problem steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {problems.map((p) => (
            <div
              key={p.number}
              className="relative bg-slate-50 rounded-2xl p-7 border border-slate-100 hover:border-red-100 hover:bg-red-50/30 transition-colors duration-200"
            >
              <span className="absolute top-6 right-6 text-4xl font-black text-slate-100 select-none">
                {p.number}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-3 pr-12">{p.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Analogy callout */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 flex gap-5 items-start">
          <div className="text-3xl flex-shrink-0">🌾</div>
          <div>
            <p className="font-semibold text-amber-900 text-lg mb-2">An analogy: the irrigation problem</p>
            <p className="text-amber-800 leading-relaxed">
              Imagine trying to water a large farm only from the edges. The crops near the borders do fine —
              but the middle of the field dries out and dies. The only fix is to build irrigation channels that
              reach the center. In tissue, blood vessels are those channels. Without them, even perfectly
              printed cells in the core of a thick tissue construct will starve.
            </p>
          </div>
        </div>

        {/* Diffusion scale visual */}
        <div className="mt-10 bg-slate-900 rounded-2xl p-8 text-white">
          <p className="text-sm text-slate-400 uppercase tracking-widest mb-6 font-semibold">
            Diffusion distance reference
          </p>
          <div className="flex flex-col gap-4">
            {[
              { label: "Typical cell diameter", size: "10–20 µm", width: "w-8", color: "bg-blue-400" },
              { label: "Diffusion limit (estimated)", size: "~100–200 µm", width: "w-32", color: "bg-amber-400" },
              { label: "Engineered tissue thickness (goal)", size: ">1,000 µm", width: "w-64", color: "bg-red-400" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className={`h-4 rounded-full ${item.width} ${item.color} flex-shrink-0`} />
                <div>
                  <span className="text-white text-sm font-medium">{item.label}</span>
                  <span className="text-slate-400 text-sm ml-2">— {item.size}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-xs mt-6">
            Note: the diffusion distance in tissue is often cited as approximately 100–200 µm. The exact value
            depends on cell type, metabolic demand, and tissue density.
          </p>
        </div>
      </div>
    </section>
  );
}
