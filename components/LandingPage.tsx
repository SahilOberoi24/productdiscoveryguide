"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Level, LevelPath, UserSession } from "@/lib/types";
import { pathLabel } from "@/lib/guide";
import ThemeToggle from "./ThemeToggle";

// ── Static course data ────────────────────────────────────────────────────────
const PATHS = [
  {
    id: "foundations", label: "Foundations", level: "Levels 1–2", icon: "🌱", color: "var(--success)",
    modules: [
      "What is Product Discovery?", "The Core Question",
      "Who Does Discovery?", "The Three Pillars",
      "Talking to Users", "Your First Discovery Exercise",
    ],
    quizzes: ["Quiz: Core Concepts", "Quiz: The Three Pillars", "Quiz: Final Check"],
  },
  {
    id: "practitioner", label: "Practitioner", level: "Level 3", icon: "⚡", color: "var(--accent)",
    modules: [
      "Quick Recap: The Three Pillars", "The Opportunity Solution Tree",
      "Continuous Discovery Habits", "Running Effective Customer Interviews",
      "Dual-Track Agile", "Common Discovery Pitfalls", "The Discovery Toolbox",
    ],
    quizzes: ["Quiz: OST & Discovery", "Quiz: Interviewing & Dual-Track", "Quiz: Pitfalls & Tools"],
  },
  {
    id: "strategist", label: "Strategist", level: "Levels 4–5", icon: "🎯", color: "var(--violet)",
    modules: [
      "Discovery at Scale", "OST Deep Dive",
      "Assumption Testing Hierarchy", "Market Sizing in Discovery",
      "Discovery Anti-Patterns at Senior Level", "AI in Discovery",
      "Building a Discovery Culture",
    ],
    quizzes: ["Quiz: OST Mastery", "Quiz: Market Sizing", "Quiz: Anti-Patterns & Culture"],
  },
];

const LEARN_OUTCOMES = [
  "Run effective customer interviews and extract signal, not noise",
  "Build and navigate the Opportunity Solution Tree (OST)",
  "Apply dual-track agile — running discovery and delivery in parallel",
  "Test the riskiest assumptions before a single line of code is written",
  "Recognise and correct the 5 most common discovery anti-patterns",
  "Size markets bottom-up and know when it matters in discovery",
  "Build a discovery culture that survives deadlines and leadership changes",
  "Use AI tools to accelerate synthesis without losing human judgment",
];

const INCLUDES = [
  { icon: "🎓", label: "3 adaptive learning paths", sub: "Foundations · Practitioner · Strategist" },
  { icon: "📚", label: "20 in-depth modules", sub: "Section-by-section pacing" },
  { icon: "✅", label: "9 knowledge quizzes", sub: "Instant feedback + explanations" },
  { icon: "📊", label: "5 visual framework diagrams", sub: "DVF, OST, Dual-Track + more" },
  { icon: "📝", label: "Module notes & journaling", sub: "Saved to your device" },
  { icon: "♾️", label: "Free, no account needed", sub: "Progress auto-saved locally" },
];

const LEVELS_META = [
  { v: 1, label: "Explorer", desc: "Brand new to product discovery" },
  { v: 2, label: "Learner",  desc: "Heard the term, never practised" },
  { v: 3, label: "Practitioner", desc: "Run occasional interviews" },
  { v: 4, label: "Strategist", desc: "Solid practitioner, want to sharpen" },
  { v: 5, label: "Expert",   desc: "Senior PM, advanced frameworks" },
];

// ── Sub-components ─────────────────────────────────────────────────────────────
function EnrollCard({ savedSession, onSelect, onResume, onDismissResume }: {
  savedSession: UserSession | null;
  onSelect: (level: Level) => void;
  onResume: () => void;
  onDismissResume: () => void;
}) {
  const [selected, setSelected] = useState<Level | null>(null);
  const [hovered, setHovered] = useState<Level | null>(null);
  const active = hovered ?? selected;

  return (
    <div className="rounded-2xl overflow-hidden shadow-2xl"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>

      {/* Resume banner */}
      {savedSession && !savedSession.completed && (
        <div className="px-6 pt-5 pb-0">
          <div className="rounded-xl p-4 mb-2 flex items-start justify-between gap-3"
            style={{ background: "var(--accent-bg)", border: "1px solid var(--accent)44" }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: "var(--accent)" }}>
                ↩ Progress saved
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>
                {pathLabel(savedSession.path)} · Level {savedSession.level}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>
                {savedSession.completedModuleIds.length} module{savedSession.completedModuleIds.length !== 1 ? "s" : ""} completed
              </p>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <button onClick={onResume}
                className="text-xs font-bold px-4 py-1.5 rounded-lg text-white"
                style={{ background: "var(--accent)" }}>
                Resume →
              </button>
              <button onClick={onDismissResume}
                className="text-xs px-4 py-1 rounded-lg"
                style={{ color: "var(--text-muted)", background: "var(--bg)" }}>
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--text-3)" }}>
          Personalise your path
        </p>
        <h3 className="text-base font-bold mb-1" style={{ color: "var(--text-1)" }}>
          What's your level with Product Discovery?
        </h3>
        <p className="text-xs mb-5" style={{ color: "var(--text-3)" }}>
          Your rating shapes which modules and quizzes you receive.
        </p>

        {/* Level buttons */}
        <div className="flex gap-2 mb-3">
          {LEVELS_META.map(({ v }) => (
            <button key={v}
              onClick={() => setSelected(v as Level)}
              onMouseEnter={() => setHovered(v as Level)}
              onMouseLeave={() => setHovered(null)}
              className="flex-1 h-11 rounded-xl text-base font-bold transition-all duration-150"
              style={{
                background: selected === v ? "var(--accent)" : "var(--bg)",
                border: `2px solid ${selected === v ? "var(--accent)" : "var(--border)"}`,
                color: selected === v ? "#fff" : "var(--text-2)",
                transform: hovered === v ? "translateY(-2px)" : "none",
                boxShadow: selected === v ? "0 4px 16px var(--accent)44" : "none",
              }}>
              {v}
            </button>
          ))}
        </div>

        {/* Description */}
        <div className="h-8 mb-4 flex items-center">
          {active && (
            <motion.p key={active} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
              className="text-xs" style={{ color: "var(--accent)" }}>
              {LEVELS_META.find((l) => l.v === active)?.label} — {LEVELS_META.find((l) => l.v === active)?.desc}
            </motion.p>
          )}
          {!active && <p className="text-xs" style={{ color: "var(--text-muted)" }}>Select a level to begin</p>}
        </div>

        {/* CTA */}
        <button
          disabled={!selected}
          onClick={() => selected && onSelect(selected)}
          className="w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-200"
          style={{
            background: selected ? "var(--accent)" : "var(--border)",
            color: selected ? "#fff" : "var(--text-muted)",
            cursor: selected ? "pointer" : "not-allowed",
            boxShadow: selected ? "0 6px 20px var(--accent)44" : "none",
            transform: selected ? "translateY(0)" : "none",
          }}>
          {selected ? `Start ${LEVELS_META.find(l => l.v === selected)?.label} Path →` : "Select your level to start"}
        </button>

        {/* Includes mini-list */}
        <ul className="mt-5 space-y-2">
          {[
            "Free — no account required",
            "20 modules across 3 skill levels",
            "Visual diagrams + framework cards",
            "Progress & notes saved automatically",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-3)" }}>
              <span style={{ color: "var(--success)" }}>✓</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PathAccordion() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="space-y-2">
      {PATHS.map((path) => (
        <div key={path.id} className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}>
          <button onClick={() => setOpen(open === path.id ? null : path.id)}
            className="w-full flex items-center gap-4 px-5 py-4 text-left transition-colors"
            style={{ background: open === path.id ? "var(--bg)" : "transparent" }}>
            <span className="text-xl">{path.icon}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold" style={{ color: "var(--text-1)" }}>{path.label} Path</span>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: path.color + "22", color: path.color }}>{path.level}</span>
              </div>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>
                {path.modules.length} modules · {path.quizzes.length} quizzes
              </p>
            </div>
            <span className="text-xs font-bold" style={{ color: "var(--text-muted)" }}>
              {open === path.id ? "▲" : "▼"}
            </span>
          </button>

          {open === path.id && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}
              className="px-5 pb-4 space-y-1">
              {path.modules.map((m, i) => (
                <div key={m} className="flex items-center gap-3 py-1.5 border-t"
                  style={{ borderColor: "var(--border-soft)" }}>
                  <span className="text-xs font-semibold w-5 text-right shrink-0" style={{ color: "var(--text-muted)" }}>
                    {i + 1}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-2)" }}>📖 {m}</span>
                </div>
              ))}
              {path.quizzes.map((q) => (
                <div key={q} className="flex items-center gap-3 py-1.5 border-t"
                  style={{ borderColor: "var(--border-soft)" }}>
                  <span className="text-xs font-semibold w-5 text-right shrink-0" style={{ color: "var(--text-muted)" }}>✅</span>
                  <span className="text-xs" style={{ color: "var(--text-3)" }}>🎯 {q}</span>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Main landing page ──────────────────────────────────────────────────────────
interface Props {
  savedSession: UserSession | null;
  onSelect: (level: Level) => void;
  onResume: () => void;
  onDismissResume: () => void;
}

export default function LandingPage({ savedSession, onSelect, onResume, onDismissResume }: Props) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>

      {/* ── Sticky header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b"
        style={{ background: "var(--bg-sidebar)", borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black"
              style={{ background: "var(--accent)" }}>PD</div>
            <span className="text-sm font-bold" style={{ color: "var(--text-1)" }}>Product Discovery Guide</span>
          </div>

          {/* Breadcrumb */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs" style={{ color: "var(--text-3)" }}>
            <span>Product Management</span>
            <span>›</span>
            <span style={{ color: "var(--text-2)" }}>Product Discovery</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden sm:inline text-xs px-2.5 py-1 rounded-full font-semibold"
              style={{ background: "var(--success-bg)", color: "var(--success)", border: "1px solid var(--success)44" }}>
              Free Course
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section style={{
        background: "linear-gradient(135deg, var(--bg-sidebar) 0%, var(--bg) 100%)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Left: headline + outcomes */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="lg:col-span-3">

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                style={{ background: "var(--accent-bg)", color: "var(--accent-text)", border: "1px solid var(--accent)44" }}>
                Interactive Guide
              </span>
              <span className="text-xs font-semibold" style={{ color: "var(--warning)" }}>★★★★★</span>
              <span className="text-xs" style={{ color: "var(--text-3)" }}>· 3 learning paths · Self-paced</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4"
              style={{ color: "var(--text-1)", letterSpacing: "-0.02em" }}>
              Master Product<br />
              <span style={{ color: "var(--accent)" }}>Discovery</span>
            </h1>

            <p className="text-base leading-relaxed mb-6 max-w-xl" style={{ color: "var(--text-2)" }}>
              The complete, adaptive guide to product discovery for PMs at every level.
              Learn the frameworks used by the best product teams — from first customer
              interview to building a discovery culture.
            </p>

            {/* Key outcomes */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-8">
              {LEARN_OUTCOMES.slice(0, 6).map((o) => (
                <li key={o} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-2)" }}>
                  <span className="mt-0.5 shrink-0 font-bold text-xs" style={{ color: "var(--success)" }}>✓</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { value: "20", label: "Modules" },
                { value: "9",  label: "Quizzes" },
                { value: "3",  label: "Skill levels" },
                { value: "5",  label: "Visual frameworks" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-extrabold leading-none" style={{ color: "var(--text-1)" }}>{value}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: enroll card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-2 lg:sticky lg:top-20">
            <EnrollCard
              savedSession={savedSession}
              onSelect={onSelect}
              onResume={onResume}
              onDismissResume={onDismissResume}
            />
          </motion.div>
        </div>
      </section>

      {/* ── What you'll learn ─────────────────────────────────────────────── */}
      <section className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-1)" }}>What you'll learn</h2>
          <p className="text-sm mb-7" style={{ color: "var(--text-3)" }}>
            Skills and frameworks you'll walk away with
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3"
            style={{ border: "1px solid var(--border)", borderRadius: 12, padding: "24px", background: "var(--bg-card)" }}>
            {LEARN_OUTCOMES.map((o) => (
              <div key={o} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 w-4 h-4 rounded flex items-center justify-center text-xs font-bold"
                  style={{ background: "var(--success-bg)", color: "var(--success)" }}>✓</span>
                <span className="text-sm" style={{ color: "var(--text-2)" }}>{o}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── This course includes ──────────────────────────────────────────── */}
      <section className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-xl font-bold mb-7" style={{ color: "var(--text-1)" }}>This course includes</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {INCLUDES.map(({ icon, label, sub }) => (
              <div key={label} className="flex items-start gap-3 p-4 rounded-xl"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                <span className="text-2xl shrink-0">{icon}</span>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>{label}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Course content ────────────────────────────────────────────────── */}
      <section className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-end justify-between mb-2">
            <h2 className="text-xl font-bold" style={{ color: "var(--text-1)" }}>Course content</h2>
            <p className="text-xs" style={{ color: "var(--text-3)" }}>20 modules · 9 quizzes · 3 paths</p>
          </div>
          <p className="text-sm mb-6" style={{ color: "var(--text-3)" }}>
            Your path is selected based on your self-rated level — you only see the content relevant to you.
          </p>
          <PathAccordion />
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────────────────── */}
      <section>
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-1)" }}>
            Ready to level up your discovery practice?
          </h2>
          <p className="text-sm mb-8 max-w-md" style={{ color: "var(--text-3)" }}>
            Free, self-paced, and built for PMs who want to ship the right things.
          </p>
          <a href="#enroll"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-xl font-bold text-sm text-white transition-all"
            style={{ background: "var(--accent)", boxShadow: "0 6px 24px var(--accent)55" }}>
            Start Learning for Free →
          </a>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t py-6" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-black"
              style={{ background: "var(--accent)" }}>PD</div>
            <span className="text-xs" style={{ color: "var(--text-3)" }}>Product Discovery Guide · Free forever</span>
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Built for PMs who ship the right things
          </p>
        </div>
      </footer>
    </div>
  );
}
