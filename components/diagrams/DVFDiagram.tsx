"use client";
export default function DVFDiagram() {
  return (
    <div className="diagram-box my-6">
      <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-center" style={{ color: "var(--text-3)" }}>
        The Three Pillars Framework
      </p>
      <div className="relative flex items-center justify-center" style={{ height: 220 }}>
        {/* Desirability */}
        <div className="absolute rounded-full flex flex-col items-center justify-center text-center"
          style={{ width: 150, height: 150, top: 10, left: "50%", transform: "translateX(-75px)",
            background: "rgba(37,99,235,0.15)", border: "2px solid rgba(37,99,235,0.4)" }}>
          <span className="text-xl mb-1">❤️</span>
          <span className="text-xs font-bold" style={{ color: "var(--accent)" }}>Desirability</span>
          <span className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>Do they want it?</span>
        </div>
        {/* Viability */}
        <div className="absolute rounded-full flex flex-col items-center justify-center text-center"
          style={{ width: 150, height: 150, bottom: 10, left: "25%", transform: "translateX(-50%)",
            background: "rgba(5,150,105,0.15)", border: "2px solid rgba(5,150,105,0.4)" }}>
          <span className="text-xl mb-1">💼</span>
          <span className="text-xs font-bold" style={{ color: "var(--success)" }}>Viability</span>
          <span className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>Should we build it?</span>
        </div>
        {/* Feasibility */}
        <div className="absolute rounded-full flex flex-col items-center justify-center text-center"
          style={{ width: 150, height: 150, bottom: 10, right: "25%", transform: "translateX(50%)",
            background: "rgba(124,58,237,0.15)", border: "2px solid rgba(124,58,237,0.4)" }}>
          <span className="text-xl mb-1">⚙️</span>
          <span className="text-xs font-bold" style={{ color: "var(--violet)" }}>Feasibility</span>
          <span className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>Can we build it?</span>
        </div>
        {/* Sweet spot */}
        <div className="absolute flex flex-col items-center justify-center text-center z-10"
          style={{ top: "50%", left: "50%", transform: "translate(-50%, -20%)" }}>
          <div className="px-2 py-1 rounded-lg text-xs font-bold"
            style={{ background: "var(--accent-bg)", color: "var(--accent-text)", border: "1px solid var(--accent)" }}>
            ✦ Right Product
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { color: "var(--accent)", label: "D only", eg: "Popular but loses money" },
          { color: "var(--success)", label: "V only", eg: "Profitable but unused" },
          { color: "var(--violet)", label: "F only", eg: "Technically elegant, no demand" },
        ].map(({ color, label, eg }) => (
          <div key={label} className="text-center">
            <span className="text-xs font-semibold" style={{ color }}>{label}</span>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>{eg}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
