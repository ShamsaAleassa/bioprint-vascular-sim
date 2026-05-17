const stats = [
  {
    icon: "🏥",
    value: "354+",
    label: "Patients currently waiting for donors",
    detail: "MoHAP's Hayat portal lists over 354 patients waiting for organ donors across the UAE.",
    citation: "MoHAP Hayat",
  },
  {
    icon: "💉",
    value: "1,090",
    label: "Organ transplants through Hayat since 2017",
    detail: "Abu Dhabi reported 1,090 cumulative organ transplants since the Hayat program launched in 2017.",
    citation: "Department of Health Abu Dhabi 2025",
  },
  {
    icon: "📊",
    value: "290",
    label: "Abu Dhabi transplants in 2024",
    detail:
      "2024 breakdown: 142 kidney, 117 liver, 22 lung, 7 heart, and 2 pancreas transplants in Abu Dhabi alone.",
    citation: "Department of Health Abu Dhabi 2025",
  },
  {
    icon: "🫀",
    value: "73",
    label: "Dubai kidney transplants in 2025",
    detail:
      "Dubai Health Authority reported 73 kidney transplants in 2025 — up from 50 in 2024, reflecting growing capacity.",
    citation: "Dubai Media Office 2026",
  },
  {
    icon: "🌍",
    value: "IRODaT",
    label: "UAE tracked in global transplant registry",
    detail:
      "The International Registry on Organ Donation and Transplantation (IRODaT) tracks UAE 2025 transplant activity including kidney, liver, heart, and lung.",
    citation: "IRODaT UAE 2025",
  },
];

function StatCard({ icon, value, label, detail, citation }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
      <div className="text-3xl">{icon}</div>
      <div className="text-3xl font-bold text-blue-700">{value}</div>
      <div className="text-sm font-semibold text-slate-800 leading-snug">{label}</div>
      <p className="text-sm text-slate-500 leading-relaxed flex-1">{detail}</p>
      <span className="inline-block text-xs bg-blue-50 text-blue-600 border border-blue-100 rounded-full px-3 py-1 self-start">
        [{citation}]
      </span>
    </div>
  );
}

export default function UAEContextSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-green-500 rounded-full" />
          <span className="text-sm font-semibold text-green-700 uppercase tracking-widest">UAE Context</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              The UAE's organ donation landscape
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
              The UAE runs a national organ donation and transplantation program called{" "}
              <strong className="text-slate-800">Hayat</strong> — a word meaning "life" in Arabic. Established
              under the Ministry of Health and Prevention (MoHAP), it coordinates donor registration,
              transplant services, and public awareness across all emirates.
            </p>
          </div>

          {/* UAE flag accent — correct layout: vertical red band left, three horizontal stripes right */}
          <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-5 py-4 shadow-sm self-start md:self-auto">
            <div className="flex rounded overflow-hidden" style={{ width: 48, height: 32 }}>
              {/* Red vertical band (left ~1/4) */}
              <div className="bg-red-600" style={{ width: 12, height: 32, flexShrink: 0 }} />
              {/* Three horizontal stripes (right ~3/4) */}
              <div className="flex flex-col flex-1">
                <div className="bg-green-600 flex-1" />
                <div className="bg-white flex-1" />
                <div className="bg-slate-900 flex-1" />
              </div>
            </div>
            <div className="text-sm text-slate-600 font-medium">
              United Arab Emirates
              <div className="text-xs text-slate-400 font-normal">National Transplant Data</div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {stats.map((s) => (
            <StatCard key={s.value + s.label} {...s} />
          ))}
        </div>

        {/* Transition sentence */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6">
          <p className="text-slate-700 leading-relaxed text-base md:text-lg">
            <strong className="text-slate-900">The UAE is making real progress in transplantation,</strong> but
            donor organs are still limited. Bioprinting is not a replacement today — but it helps us ask a
            deeper question:{" "}
            <em className="text-blue-800">what would it actually take to engineer functional tissue?</em>
          </p>
        </div>
      </div>
    </section>
  );
}
