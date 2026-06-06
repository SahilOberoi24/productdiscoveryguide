"use client";

const questions = [
  {
    bad: "Would you use a feature that auto-categorises your files?",
    good: "Tell me about the last time you had trouble finding a file you needed.",
    badReason: "Hypothetical — people say yes to be polite",
    goodReason: "Surfaces real behaviour + context",
  },
  {
    bad: "How important is collaboration to you (1–10)?",
    good: "Walk me through the last time you worked on something with your team. What happened?",
    badReason: "Opinion, not behaviour",
    goodReason: "Reveals actual workflow and friction",
  },
  {
    bad: "Would you pay $20/month for this?",
    good: "What do you currently spend to solve this problem?",
    badReason: "Hypothetical WTP is unreliable",
    goodReason: "Anchors to real revealed preference",
  },
];

export default function InterviewDiagram() {
  return (
    <div className="diagram-box my-6">
      <p className="text-xs font-semibold uppercase tracking-widest mb-5 text-center" style={{ color: "var(--text-3)" }}>
        Interview Question Patterns
      </p>
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="text-center text-xs font-semibold py-1.5 rounded-lg"
          style={{ background: "var(--danger-bg)", color: "var(--danger)", border: "1px solid var(--danger)" }}>
          ✗ Opinion / Hypothetical
        </div>
        <div className="text-center text-xs font-semibold py-1.5 rounded-lg"
          style={{ background: "var(--success-bg)", color: "var(--success)", border: "1px solid var(--success)" }}>
          ✓ Behaviour / Story
        </div>
      </div>
      <div className="space-y-3">
        {questions.map((q, i) => (
          <div key={i} className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-lg text-xs" style={{ background: "var(--danger-bg)", border: "1px solid var(--danger)22" }}>
              <p className="font-medium mb-1" style={{ color: "var(--text-1)" }}>"{q.bad}"</p>
              <p style={{ color: "var(--danger)" }}>⚠ {q.badReason}</p>
            </div>
            <div className="p-3 rounded-lg text-xs" style={{ background: "var(--success-bg)", border: "1px solid var(--success)22" }}>
              <p className="font-medium mb-1" style={{ color: "var(--text-1)" }}>"{q.good}"</p>
              <p style={{ color: "var(--success)" }}>✓ {q.goodReason}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 rounded-lg" style={{ background: "var(--accent-bg)", border: "1px solid var(--accent)" }}>
        <p className="text-xs font-semibold mb-1" style={{ color: "var(--accent-text)" }}>The Golden Rule</p>
        <p className="text-xs" style={{ color: "var(--text-2)" }}>
          Ask about <strong>past behaviour</strong>, not future intentions. "Tell me about the last time..." beats "Would you ever..." every time.
        </p>
      </div>
    </div>
  );
}
