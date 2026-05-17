export default function Navbar({ onRunSimulation }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">BV</span>
          </div>
          <span className="font-semibold text-slate-800 text-sm hidden sm:block">
            Bioprint Vascular Sim
          </span>
        </div>

        <div className="flex items-center gap-1 text-sm">
          {[
            { label: "UAE Data", id: "uae" },
            { label: "Problem", id: "problem" },
            { label: "Simulation", id: "simulation" },
            { label: "Design Lab", id: "designlab" },
            { label: "Roadmap", id: "sources" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="hidden md:block px-3 py-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-150"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={onRunSimulation}
            className="ml-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors duration-150"
          >
            Run Simulation
          </button>
        </div>
      </div>
    </nav>
  );
}
