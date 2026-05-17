const sources = [
  {
    category: "UAE Program",
    title: "UAE Ministry of Health and Prevention — Hayat Program",
    description:
      "The national organ donation and transplantation program. MoHAP lists Hayat's objectives as regulating donation/transplantation, caring for patients with organ deficiencies, and improving community health. Live page includes 354+ waiting and 397+ transplants from 2017.",
    tag: "MoHAP Hayat (live)",
    url: "https://www.mohap.gov.ae/en/services/hayat",
  },
  {
    category: "UAE Transplant Data",
    title: "Department of Health Abu Dhabi: 1,090 transplants through Hayat, 2017–2024",
    description:
      "Official report covering cumulative transplant activity in Abu Dhabi. 290 transplants in 2024 including 142 kidney, 117 liver, 22 lung, 7 heart, and 2 pancreas.",
    tag: "Department of Health Abu Dhabi 2025",
  },
  {
    category: "UAE Transplant Data",
    title: "Dubai Media Office: Dubai Health — 46% increase in kidney transplants in 2025",
    description:
      "Dubai Health Authority reported 73 kidney transplants in 2025, up from 50 in 2024 — a 46% year-on-year increase.",
    tag: "Dubai Media Office 2026",
  },
  {
    category: "Bioprinting Science",
    title: "Frontiers in Bioengineering and Biotechnology — vascularization in 3D bioprinting",
    description:
      "Peer-reviewed review stating that for nonvascular tissues, the diffusion range of oxygen and nutrients is generally around 100–200 µm, meaning larger engineered constructs need vasculature to support cell survival.",
    tag: "Frontiers in Bioengineering",
  },
  {
    category: "Bioprinting Science",
    title: "Bioprinting vasculature review — oxygen diffusion limit and vascularization challenge",
    description:
      "Review covering the oxygen diffusion limit (~100–200 µm depending on tissue type) and vascularization as a major bottleneck in creating thick bioprinted tissue constructs.",
    tag: "Biofabrication Review",
  },
  {
    category: "Open-source Research Tools",
    title: "Vascular Model Repository — open-source cardiovascular models",
    description:
      "An open-source database of cardiovascular models for academic, government, and industry researchers. Supports verification of computational fluid and solid mechanics methods. Connected with the SimVascular platform.",
    tag: "Vascular Model Repository",
    url: "https://www.vascularmodel.com",
  },
  {
    category: "Open-source Research Tools",
    title: "VESNA — open-source 3D vessel segmentation and vascular network analysis",
    description:
      "A 2025 BMC Bioinformatics tool (Fiji/ImageJ macro) for automated segmentation, skeletonization, and quantitative analysis of 3D vascular images from organoids and hydrogel-based cultures.",
    tag: "BMC Bioinformatics 2025",
  },
  {
    category: "Public Dataset",
    title: "PhysioNet ORCHID — organ donation workflow dataset",
    description:
      "A multi-center organ procurement dataset with 133,101 deceased donor referrals and 8,972 donations across 13 US states. Useful for analyzing donation bottlenecks. Not UAE-specific.",
    tag: "PhysioNet ORCHID",
    url: "https://physionet.org/content/orchid/",
  },
];

function SourceCard({ category, title, description, tag, url }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow duration-200">
      <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">{category}</span>
      <h3 className="font-bold text-slate-900 text-sm leading-snug">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed flex-1">{description}</p>
      <div className="flex items-center justify-between">
        <span className="inline-block text-xs bg-slate-100 text-slate-600 border border-slate-200 rounded-full px-3 py-1">
          [{tag}]
        </span>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            Visit ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function SourcesSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-slate-400 rounded-full" />
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
            Research Sources
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Research sources used
        </h2>
        <p className="text-slate-500 text-base mb-10 max-w-2xl">
          UAE data is drawn from official government sources. Scientific context is based on peer-reviewed
          literature and open-source research tools. This is an educational simulation — always verify claims
          from primary sources before citing.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sources.map((s) => (
            <SourceCard key={s.title} {...s} />
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 bg-slate-900 text-white rounded-2xl p-6 text-center">
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto">
            <strong className="text-white">Disclaimer:</strong> This tool is an educational simulation and
            early research prototype. It does not predict real patient outcomes and should not be used for
            medical decision-making. Viability scores reflect simplified 2D diffusion physics only.
          </p>
        </div>
      </div>
    </section>
  );
}
