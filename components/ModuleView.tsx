"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Module } from "@/lib/types";
import NotesPanel from "./NotesPanel";
import DVFDiagram from "./diagrams/DVFDiagram";
import OSTDiagram from "./diagrams/OSTDiagram";
import DualTrackDiagram from "./diagrams/DualTrackDiagram";
import InterviewDiagram from "./diagrams/InterviewDiagram";
import AssumptionMatrix from "./diagrams/AssumptionMatrix";

interface Props {
  module: Module;
  moduleNumber: number;
  totalModules: number;
  hasQuiz: boolean;
  note: string;
  onComplete: () => void;
  onSkipToQuiz?: () => void;
  onNoteSave: (note: string) => void;
}

const calloutConfig = {
  insight: { border: "var(--accent)", bg: "var(--accent-bg)", icon: "💡", label: "Insight", color: "var(--accent-text)" },
  warning: { border: "var(--warning)", bg: "var(--warning-bg)", icon: "⚠️", label: "Watch out", color: "var(--warning)" },
  stat:    { border: "var(--success)", bg: "var(--success-bg)", icon: "📊", label: "The data", color: "var(--success)" },
  example: { border: "var(--violet)", bg: "var(--violet-bg)", icon: "🔎", label: "Real example", color: "var(--violet)" },
};

function renderInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong style='color:var(--text-1);font-weight:600'>$1</strong>")
    .replace(/\n/g, "<br/>");
}

function parseBody(body: string): React.ReactNode[] {
  return body.split("\n\n").map((para, i) => {
    const lines = para.split("\n");
    const hasBullets = lines.some((l) => l.match(/^[-✓✗\d+\.]\s/));
    if (lines.length > 1 && hasBullets) {
      return (
        <ul key={i} className="space-y-2">
          {lines.map((line, j) => {
            const isGood = line.startsWith("✓");
            const isBad  = line.startsWith("✗");
            const clean  = line.replace(/^[-✓✗]\s+/, "").replace(/^\d+\.\s+/, "");
            const bullet = isGood ? "✓" : isBad ? "✗" : "•";
            const col    = isGood ? "var(--success)" : isBad ? "var(--danger)" : "var(--accent)";
            return (
              <li key={j} className="flex gap-2.5 text-sm leading-relaxed">
                <span className="font-bold shrink-0 mt-0.5 text-xs" style={{ color: col }}>{bullet}</span>
                <span style={{ color: "var(--text-2)" }} dangerouslySetInnerHTML={{ __html: renderInline(clean) }} />
              </li>
            );
          })}
        </ul>
      );
    }
    return (
      <p key={i} className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}
        dangerouslySetInnerHTML={{ __html: renderInline(para) }} />
    );
  });
}

function DiagramRenderer({ type }: { type: string }) {
  if (type === "dvf-venn")            return <DVFDiagram />;
  if (type === "ost-tree")            return <OSTDiagram />;
  if (type === "dual-track")          return <DualTrackDiagram />;
  if (type === "interview-questions") return <InterviewDiagram />;
  if (type === "assumption-matrix")   return <AssumptionMatrix />;
  return null;
}

function ExpandableCallout({ type, text }: { type: keyof typeof calloutConfig; text: string }) {
  const [open, setOpen] = useState(false);
  const c = calloutConfig[type];
  return (
    <button onClick={() => setOpen((o) => !o)}
      className="w-full text-left mt-4 rounded-xl p-4 transition-all"
      style={{ border: `1.5px solid ${c.border}55`, background: c.bg }}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: c.color }}>
          {c.icon} {c.label}
        </p>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{open ? "▲" : "▼ Click to reveal"}</span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.p initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 8 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="text-sm leading-relaxed overflow-hidden"
            style={{ color: "var(--text-2)" }}>
            {text}
          </motion.p>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function ModuleView({ module, moduleNumber, totalModules, hasQuiz, note, onComplete, onSkipToQuiz, onNoteSave }: Props) {
  const [sectionIdx, setSectionIdx] = useState(0);
  const sections = module.sections;
  const total    = sections.length;
  const isLast   = sectionIdx === total - 1;
  const current  = sections[sectionIdx];

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-5">
      {/* Module header */}
      <div className="pb-4" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: "var(--text-3)" }}>
              Module {moduleNumber} of {totalModules} · {module.estimatedMinutes} min read
            </p>
            <h2 className="text-2xl font-bold leading-tight" style={{ color: "var(--text-1)" }}>{module.title}</h2>
            <p className="text-sm mt-1" style={{ color: "var(--text-3)" }}>{module.subtitle}</p>
          </div>
          {hasQuiz && onSkipToQuiz && (
            <button onClick={onSkipToQuiz}
              className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
              style={{ border: "1px solid var(--accent)", color: "var(--accent)", background: "var(--accent-bg)" }}>
              Skip to Quiz →
            </button>
          )}
        </div>
      </div>

      {/* Section dot navigation */}
      <div className="flex items-center gap-2">
        {sections.map((_, i) => (
          <button key={i} onClick={() => setSectionIdx(i)}
            aria-label={`Go to section ${i + 1}`}
            className="transition-all duration-200 rounded-full"
            style={{
              width: i === sectionIdx ? 24 : 8, height: 8,
              background: i === sectionIdx ? "var(--accent)" : i < sectionIdx ? "var(--accent)66" : "var(--border)",
            }} />
        ))}
        <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>{sectionIdx + 1} / {total}</span>
      </div>

      {/* Section content card */}
      <AnimatePresence mode="wait">
        <motion.div key={sectionIdx}
          initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22 }}
          className="rounded-2xl p-6"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", minHeight: 260 }}>
          {current.heading && (
            <h3 className="text-lg font-bold mb-4 pb-3" style={{ color: "var(--text-1)", borderBottom: "1px solid var(--border-soft)" }}>
              {current.heading}
            </h3>
          )}
          <div className="space-y-3">{parseBody(current.body)}</div>
          {current.diagram && <DiagramRenderer type={current.diagram} />}
          {current.callout && <ExpandableCallout type={current.callout.type} text={current.callout.text} />}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => sectionIdx > 0 && setSectionIdx((i) => i - 1)}
          disabled={sectionIdx === 0}
          className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{
            background: "var(--bg-card)", border: "1px solid var(--border)",
            color: sectionIdx === 0 ? "var(--text-muted)" : "var(--text-2)",
            cursor: sectionIdx === 0 ? "not-allowed" : "pointer", opacity: sectionIdx === 0 ? 0.4 : 1,
          }}>
          ← Back
        </button>

        <button onClick={isLast ? onComplete : () => setSectionIdx((i) => i + 1)}
          className="px-7 py-2.5 rounded-xl font-semibold text-sm transition-all"
          style={{
            background: isLast ? "var(--accent)" : "var(--bg-card)",
            border: `1px solid ${isLast ? "var(--accent)" : "var(--border)"}`,
            color: isLast ? "#fff" : "var(--text-2)",
          }}>
          {isLast ? (hasQuiz ? "Take Quiz →" : "Complete Module →") : "Next Section →"}
        </button>
      </div>

      {/* Notes panel */}
      <NotesPanel
        module={module}
        initialNote={note}
        onSave={onNoteSave}
      />
    </div>
  );
}
