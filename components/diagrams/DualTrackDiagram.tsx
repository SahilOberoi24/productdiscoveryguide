"use client";

const Step = ({ icon, label, color }: { icon: string; label: string; color: string }) => (
  <div className="flex flex-col items-center gap-1.5">
    <div className="w-10 h-10 rounded-full flex items-center justify-center text-base"
      style={{ background: color + "22", border: `2px solid ${color}66` }}>
      {icon}
    </div>
    <span className="text-xs text-center leading-tight" style={{ color: "var(--text-3)", maxWidth: 64 }}>{label}</span>
  </div>
);

const Arrow = () => (
  <div className="flex items-center" style={{ color: "var(--border)" }}>
    <div className="h-px w-6" style={{ background: "var(--border)" }} />
    <span style={{ color: "var(--text-muted)", fontSize: 10 }}>▶</span>
  </div>
);

export default function DualTrackDiagram() {
  return (
    <div className="diagram-box my-6">
      <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-center" style={{ color: "var(--text-3)" }}>
        Dual-Track Agile
      </p>
      <div className="space-y-6">
        {/* Discovery track */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>Discovery Track (Upstream)</span>
          </div>
          <div className="flex items-center gap-1 flex-wrap pl-4">
            <Step icon="🎤" label="Customer Interviews" color="#2563EB" />
            <Arrow />
            <Step icon="🌳" label="Update OST" color="#2563EB" />
            <Arrow />
            <Step icon="🖼️" label="Prototype" color="#2563EB" />
            <Arrow />
            <Step icon="🧪" label="Test Assumptions" color="#2563EB" />
            <Arrow />
            <Step icon="✅" label="Validated Opp." color="#059669" />
          </div>
        </div>
        {/* Connector */}
        <div className="flex items-center gap-3 pl-4">
          <div className="flex flex-col items-center">
            <div className="w-px h-4" style={{ background: "var(--border)" }} />
            <div className="text-xs px-2 py-0.5 rounded" style={{ background: "var(--success-bg)", color: "var(--success)", border: "1px solid var(--success)" }}>
              ↓ Ready to build
            </div>
          </div>
        </div>
        {/* Delivery track */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full" style={{ background: "var(--violet)" }} />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--violet)" }}>Delivery Track (Downstream)</span>
          </div>
          <div className="flex items-center gap-1 flex-wrap pl-4">
            <Step icon="📋" label="Sprint Planning" color="#7C3AED" />
            <Arrow />
            <Step icon="👷" label="Build" color="#7C3AED" />
            <Arrow />
            <Step icon="🔍" label="QA" color="#7C3AED" />
            <Arrow />
            <Step icon="🚀" label="Deploy" color="#7C3AED" />
            <Arrow />
            <Step icon="📊" label="Monitor" color="#7C3AED" />
          </div>
        </div>
      </div>
      <div className="mt-5 p-3 rounded-lg text-xs" style={{ background: "var(--accent-bg)", border: "1px solid var(--accent)", color: "var(--accent-text)" }}>
        <strong>Key rule:</strong> Discovery runs 1–2 sprints ahead of delivery. Work enters delivery only after it passes the discovery gate.
      </div>
    </div>
  );
}
