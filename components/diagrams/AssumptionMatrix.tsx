"use client";

const items = [
  { x: "high", y: "high", label: "🔥 Test First", desc: "Critical & Uncertain", color: "var(--danger)" },
  { x: "low", y: "high", label: "📌 Monitor", desc: "Critical but Confident", color: "var(--warning)" },
  { x: "high", y: "low", label: "🔍 Test if Time", desc: "Uncertain but Low Stakes", color: "var(--accent)" },
  { x: "low", y: "low", label: "✓ Accept", desc: "Low stakes & Confident", color: "var(--success)" },
];

const examples = [
  { assumption: "Users will pay >$50/mo for this feature", importance: "High", uncertainty: "High", action: "Test first — pricing experiment" },
  { assumption: "Our existing infrastructure supports 100k users", importance: "High", uncertainty: "Low", action: "Monitor — engineering review" },
  { assumption: "Users prefer dark mode", importance: "Low", uncertainty: "High", action: "Test if time — quick survey" },
  { assumption: "Users can complete onboarding in <5 min", importance: "Low", uncertainty: "Low", action: "Accept — ship and observe" },
];

export default function AssumptionMatrix() {
  return (
    <div className="diagram-box my-6">
      <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-center" style={{ color: "var(--text-3)" }}>
        Assumption Testing Matrix
      </p>
      {/* 2x2 grid */}
      <div className="relative">
        {/* Axis labels */}
        <div className="flex justify-center mb-1">
          <span className="text-xs font-semibold" style={{ color: "var(--text-3)" }}>← Importance to Outcome →</span>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {items.map(({ label, desc, color }) => (
            <div key={label} className="p-4 rounded-xl text-center"
              style={{ background: color + "18", border: `1.5px solid ${color}55` }}>
              <div className="text-base mb-1">{label.split(" ")[0]}</div>
              <div className="text-xs font-bold" style={{ color }}>{label.split(" ").slice(1).join(" ")}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>{desc}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-end mb-2">
          <span className="text-xs font-semibold" style={{ color: "var(--text-3)" }}>↑ Uncertainty ↓</span>
        </div>
      </div>
      {/* Examples table */}
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-xs" style={{ borderCollapse: "separate", borderSpacing: 0 }}>
          <thead>
            <tr style={{ background: "var(--bg)" }}>
              {["Assumption", "Importance", "Uncertainty", "Action"].map((h) => (
                <th key={h} className="text-left px-3 py-2 font-semibold"
                  style={{ color: "var(--text-3)", borderBottom: "1px solid var(--border)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {examples.map((e, i) => (
              <tr key={i} style={{ borderBottom: "1px solid var(--border-soft)" }}>
                <td className="px-3 py-2" style={{ color: "var(--text-2)" }}>{e.assumption}</td>
                <td className="px-3 py-2">
                  <span className="px-2 py-0.5 rounded-full"
                    style={{ background: e.importance === "High" ? "var(--danger-bg)" : "var(--success-bg)",
                      color: e.importance === "High" ? "var(--danger)" : "var(--success)" }}>
                    {e.importance}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span className="px-2 py-0.5 rounded-full"
                    style={{ background: e.uncertainty === "High" ? "var(--warning-bg)" : "var(--success-bg)",
                      color: e.uncertainty === "High" ? "var(--warning)" : "var(--success)" }}>
                    {e.uncertainty}
                  </span>
                </td>
                <td className="px-3 py-2" style={{ color: "var(--accent)" }}>{e.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
