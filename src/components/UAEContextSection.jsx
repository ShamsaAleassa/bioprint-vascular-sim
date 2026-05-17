const stats = [
  {
    icon: "⏳",
    value: "354+",
    label: "Patients waiting for donors — UAE Hayat",
    detail: "MoHAP's live Hayat portal lists 354+ patients currently waiting for organ donors across the UAE. This is a live snapshot, not a fixed annual figure.",
    citation: "MoHAP Hayat (live)",
  },
  {
    icon: "📈",
    value: "1,216",
    label: "Total organs transplanted through Hayat",
    detail: "MoHAP reports 1,216 organs successfully transplanted across the UAE through the Hayat program, with 1,167 patients receiving life-saving transplants.",
    citation: "MoHAP Hayat (live)",
  },
  {
    icon: "💉",
    value: "1,090",
    label: "Abu Dhabi transplants through Hayat, 2017–2024",
    detail: "The Department of Health Abu Dhabi reported 1,090 cumulative organ transplants through Hayat from program launch through end of 2024.",
    citation: "Department of Health Abu Dhabi 2025",
  },
  {
    icon: "📊",
    value: "290",
    label: "Abu Dhabi transplants in 2024 alone",
    detail: "2024 breakdown: 142 kidney, 117 liver, 22 lung, 7 heart, and 2 pancreas transplants in Abu Dhabi — the highest annual total since Hayat launched.",
    citation: "Department of Health Abu Dhabi 2025",
  },
  {
    icon: "🫀",
    value: "73",
    label: "Dubai kidney transplants in 2025",
    detail: "Dubai Health Authority reported 73 kidney transplants in 2025 — a 46% increase compared with 50 in 2024. Reflects growing transplant infrastructure in Dubai.",
    citation: "Dubai Media Office 2026",
  },
  {
    icon: "🌍",
    value: "+46%",
    label: "Year-on-year kidney transplant growth in Dubai",
    detail: "Dubai went from 50 kidney transplants in 2024 to 73 in 2025. This reflects capacity expansion, not just donor availability — an important distinction.",
    citation: "Dubai Media Office 2026",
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
          <p className="text-slate-700 leading-relaxed text-base md:text-lg mb-3">
            <strong className="text-slate-900">The UAE's transplant system is growing rapidly,</strong> but
            donor organs remain limited — demand structurally exceeds supply. Bioprinting is not a replacement
            today, but it helps us ask a deeper question:{" "}
            <em className="text-blue-800">what would it actually take to engineer functional tissue?</em>
          </p>
          <p className="text-slate-500 text-sm">
            These figures show the scale of the challenge. This project explores how future technologies like
            bioprinting and vascular scaffold optimization could one day support tissue engineering research —
            not as a near-term clinical solution, but as a direction worth understanding.
          </p>
        </div>
      </div>
    </section>
  );
}
