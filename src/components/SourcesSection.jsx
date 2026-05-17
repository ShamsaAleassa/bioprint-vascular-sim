const sources = [
  {
    category: "UAE Program",
    title: "UAE MoHAP Hayat Program",
    description:
      "The Ministry of Health and Prevention's national organ donation and transplantation program. Includes the donor waiting list and program overview.",
    tag: "MoHAP Hayat",
    url: "https://www.mohap.gov.ae/en/services/hayat",
  },
  {
    category: "UAE Transplant Data",
    title: "Department of Health — Abu Dhabi: 1,090 transplants through Hayat",
    description:
      "Abu Dhabi Department of Health report covering cumulative and 2024 transplant activity including kidney, liver, lung, heart, and pancreas.",
    tag: "Department of Health Abu Dhabi 2025",
  },
  {
    category: "UAE Transplant Data",
    title: "Dubai Media Office: Dubai Health kidney transplant increase in 2025",
    description:
      "Dubai Health Authority reported 73 kidney transplants in 2025, up from 50 in 2024. Published via Dubai Media Office.",
    tag: "Dubai Media Office 2026",
  },
  {
    category: "Global Registry",
    title: "IRODaT UAE 2025 database",
    description:
      "The International Registry on Organ Donation and Transplantation tracks UAE transplant activity for kidney, liver, heart, and lung as of 2025.",
    tag: "IRODaT UAE 2025",
    url: "https://www.irodat.org",
  },
  {
    category: "Bioprinting Science",
    title:
      "Frontiers in Bioengineering and Biotechnology: Vascularized tissues and the diffusion limit",
    description:
      "Peer-reviewed research discussing the oxygen and nutrient diffusion limit (~100–200 µm) in tissue and the need for vascular networks in engineered constructs.",
    tag: "Frontiers in Bioengineering 2021",
  },
  {
    category: "Bioprinting Science",
    title:
      "Bioprinting vasculature review: oxygen diffusion limit and vascularization challenge",
    description:
      "Review article covering the technical challenges of creating perfusable vascular channels in 3D bioprinted tissue, including the necrotic core problem.",
    tag: "Biofabrication Review",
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
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Sources</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          References and data sources
        </h2>
        <p className="text-slate-500 text-base mb-10 max-w-2xl">
          UAE data points are drawn from official government sources. Scientific context is based on
          peer-reviewed literature. This is an educational tool — always verify claims from primary sources.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sources.map((s) => (
            <SourceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
