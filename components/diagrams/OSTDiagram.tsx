"use client";

const T = ({ children, accent }: { children: React.ReactNode; accent?: boolean }) => (
  <div className="px-3 py-2 rounded-lg text-xs font-medium text-center border transition-all"
    style={{
      background: accent ? "var(--accent-bg)" : "var(--bg)",
      borderColor: accent ? "var(--accent)" : "var(--border)",
      color: accent ? "var(--accent-text)" : "var(--text-2)",
      minWidth: 100,
    }}>
    {children}
  </div>
);

const V = () => (
  <div className="flex justify-center">
    <div className="w-px h-5" style={{ background: "var(--border)" }} />
  </div>
);

const H = ({ count }: { count: number }) => (
  <div className="relative flex justify-center" style={{ height: 24 }}>
    <div className="absolute top-0 left-1/2 w-px h-3" style={{ background: "var(--border)", transform: "translateX(-50%)" }} />
    <div className="absolute top-3 w-3/4 h-px" style={{ background: "var(--border)" }} />
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="absolute bottom-0 w-px h-3"
        style={{ background: "var(--border)", left: `${(i + 1) * (100 / (count + 1))}%`, transform: "translateX(-50%)" }} />
    ))}
  </div>
);

export default function OSTDiagram() {
  return (
    <div className="diagram-box my-6 overflow-x-auto">
      <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-center" style={{ color: "var(--text-3)" }}>
        Opportunity Solution Tree (OST)
      </p>
      <div className="min-w-[520px]">
        {/* Outcome */}
        <div className="flex justify-center"><T accent>🎯 Business Outcome<br /><span className="font-normal opacity-70">Increase weekly active users 20%</span></T></div>
        <V />
        {/* Opportunities row */}
        <H count={3} />
        <div className="grid grid-cols-3 gap-3">
          {[
            "Users can't find relevant content quickly",
            "Onboarding drop-off at day 3",
            "Power users churn after 6 months",
          ].map((o) => <T key={o}>💡 {o}</T>)}
        </div>
        <V />
        {/* Solutions under opp 1 */}
        <H count={2} />
        <div className="grid grid-cols-3 gap-3">
          <T>🔧 Personalised feed</T>
          <T>🔧 Smart search</T>
          <div />
        </div>
        <V />
        {/* Experiments */}
        <H count={1} />
        <div className="grid grid-cols-3 gap-3">
          <T>🧪 A/B test algorithm</T>
          <div /><div />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2">
        {[
          { icon: "🎯", label: "Outcome", desc: "Business metric" },
          { icon: "💡", label: "Opportunity", desc: "Customer pain" },
          { icon: "🔧", label: "Solution", desc: "3+ per opp." },
          { icon: "🧪", label: "Experiment", desc: "Smallest test" },
        ].map(({ icon, label, desc }) => (
          <div key={label} className="text-center p-2 rounded-lg" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
            <div className="text-base">{icon}</div>
            <div className="text-xs font-semibold mt-0.5" style={{ color: "var(--text-2)" }}>{label}</div>
            <div className="text-xs" style={{ color: "var(--text-3)" }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
