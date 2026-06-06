"use client";

import { motion, AnimatePresence } from "framer-motion";
import { UserSession } from "@/lib/types";
import { getModulesForPath, getQuizzesForPath, getQuizAfterModule, pathLabel } from "@/lib/guide";
import { downloadAllNotes } from "@/lib/downloadNotes";

interface Props {
  open: boolean;
  session: UserSession;
  onClose: () => void;
}

// ── Progress ring ─────────────────────────────────────────────────────────────
function ProgressRing({ pct, size = 88 }: { pct: number; size?: number }) {
  const stroke = 7;
  const r      = (size - stroke) / 2;
  const circ   = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(pct, 100) / 100);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="var(--border)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="var(--accent)" strokeWidth={stroke}
        strokeDasharray={`${circ} ${circ}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
    </svg>
  );
}

// ── Status chip ───────────────────────────────────────────────────────────────
function StatusChip({ done, active }: { done: boolean; active: boolean }) {
  if (done)   return <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--success-bg)", color: "var(--success)" }}>✓ Done</span>;
  if (active) return <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--accent-bg)", color: "var(--accent)" }}>▶ Active</span>;
  return <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--bg)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>○ Pending</span>;
}

export default function ProgressSummary({ open, session, onClose }: Props) {
  const modules  = getModulesForPath(session.path);
  const quizzes  = getQuizzesForPath(session.path);

  const completedMods    = session.completedModuleIds.length;
  const totalMods        = modules.length;
  const completedQuizzes = Object.keys(session.quizScores).length;
  const totalQuizzes     = quizzes.length;
  const overallPct       = Math.round(((completedMods + completedQuizzes) / (totalMods + totalQuizzes)) * 100);
  const minutesDone      = modules.filter(m => session.completedModuleIds.includes(m.id))
                                   .reduce((s, m) => s + m.estimatedMinutes, 0);

  const notedModules    = modules.filter(m => session.notes?.[m.id]?.trim());
  const totalWords      = notedModules.reduce((s, m) => s + (session.notes[m.id]?.trim().split(/\s+/).length ?? 0), 0);

  const activeModuleId = modules[session.currentModuleIndex]?.id;

  const startedDate = new Date(session.startedAt).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div key="bd"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div key="modal"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4">

            <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>

              {/* ── Header ─────────────────────────────────────────────────── */}
              <div className="flex items-center justify-between px-6 py-4 border-b shrink-0"
                style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                <div>
                  <h2 className="text-base font-bold" style={{ color: "var(--text-1)" }}>My Progress</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>
                    {pathLabel(session.path)} Path · Level {session.level} · Started {startedDate}
                  </p>
                </div>
                <button onClick={onClose}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-sm transition-colors"
                  style={{ color: "var(--text-3)", background: "var(--bg-card)" }}>✕</button>
              </div>

              {/* ── Scrollable body ─────────────────────────────────────────── */}
              <div className="flex-1 overflow-y-auto">

                {/* Stats row */}
                <div className="px-6 py-5 flex items-center gap-6 border-b"
                  style={{ borderColor: "var(--border)" }}>
                  {/* Ring */}
                  <div className="relative shrink-0">
                    <ProgressRing pct={overallPct} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-extrabold leading-none" style={{ color: "var(--text-1)" }}>
                        {overallPct}%
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-3)" }}>done</span>
                    </div>
                  </div>

                  {/* Stat chips */}
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    {[
                      { icon: "📚", label: "Modules", value: `${completedMods} / ${totalMods}` },
                      { icon: "✅", label: "Quizzes", value: `${completedQuizzes} / ${totalQuizzes}` },
                      { icon: "⏱️", label: "Time read", value: `${minutesDone} min` },
                      { icon: "📝", label: "Notes", value: `${notedModules.length} modules` },
                    ].map(({ icon, label, value }) => (
                      <div key={label} className="p-3 rounded-xl"
                        style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                        <p className="text-xs" style={{ color: "var(--text-3)" }}>{icon} {label}</p>
                        <p className="text-sm font-bold mt-0.5" style={{ color: "var(--text-1)" }}>{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Module table ──────────────────────────────────────────── */}
                <div className="px-6 py-4">
                  <p className="text-xs font-bold uppercase tracking-widest mb-3"
                    style={{ color: "var(--text-3)" }}>Module Breakdown</p>

                  <div className="space-y-1">
                    {modules.map((module, idx) => {
                      const done    = session.completedModuleIds.includes(module.id);
                      const active  = module.id === activeModuleId && !done;
                      const quiz    = getQuizAfterModule(module.id, session.path);
                      const qScore  = quiz ? session.quizScores[quiz.id] : undefined;
                      const hasNote = !!session.notes?.[module.id]?.trim();

                      return (
                        <div key={module.id}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
                          style={{
                            background: active ? "var(--accent-bg)" : "transparent",
                            border: `1px solid ${active ? "var(--accent)44" : "transparent"}`,
                          }}>
                          {/* Number */}
                          <span className="text-xs font-semibold w-5 text-right shrink-0"
                            style={{ color: "var(--text-muted)" }}>{idx + 1}</span>

                          {/* Title */}
                          <p className="flex-1 text-sm truncate"
                            style={{ color: done ? "var(--text-3)" : "var(--text-2)" }}>
                            {module.title}
                          </p>

                          {/* Quiz score */}
                          {qScore !== undefined ? (
                            <span className="text-xs font-semibold shrink-0"
                              style={{ color: qScore >= 3 ? "var(--success)" : "var(--warning)" }}>
                              {qScore}/4
                            </span>
                          ) : (
                            <span className="text-xs shrink-0" style={{ color: "var(--text-muted)" }}>—</span>
                          )}

                          {/* Note indicator */}
                          {hasNote && (
                            <span className="text-xs shrink-0" title="Has notes" style={{ color: "var(--accent)" }}>📝</span>
                          )}

                          {/* Status */}
                          <div className="shrink-0">
                            <StatusChip done={done} active={active} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ── Notes summary + download ──────────────────────────────── */}
                <div className="px-6 pb-6">
                  <div className="rounded-xl overflow-hidden"
                    style={{ border: "1px solid var(--border)", background: "var(--bg)" }}>

                    <div className="px-4 py-3 border-b flex items-center justify-between"
                      style={{ borderColor: "var(--border)" }}>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest"
                          style={{ color: "var(--text-3)" }}>Notes Summary</p>
                        {notedModules.length > 0 ? (
                          <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>
                            {notedModules.length} module{notedModules.length !== 1 ? "s" : ""} · ~{totalWords} words
                          </p>
                        ) : (
                          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>No notes written yet</p>
                        )}
                      </div>
                    </div>

                    {/* Per-module note previews */}
                    {notedModules.length > 0 && (
                      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                        {notedModules.map((m) => (
                          <div key={m.id} className="px-4 py-3">
                            <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-2)" }}>
                              {m.title}
                            </p>
                            <p className="text-xs leading-relaxed line-clamp-2"
                              style={{ color: "var(--text-3)" }}>
                              {session.notes[m.id].trim().slice(0, 140)}
                              {session.notes[m.id].trim().length > 140 ? "…" : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Download buttons */}
                    <div className="px-4 py-3 border-t" style={{ borderColor: "var(--border)" }}>
                      <p className="text-xs mb-2 font-medium" style={{ color: "var(--text-3)" }}>
                        Download all notes
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => downloadAllNotes(session, modules, "md")}
                          disabled={notedModules.length === 0}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
                          style={{
                            background: notedModules.length > 0 ? "var(--accent-bg)" : "var(--bg)",
                            border: "1px solid var(--border)",
                            color: notedModules.length > 0 ? "var(--accent-text)" : "var(--text-muted)",
                            cursor: notedModules.length > 0 ? "pointer" : "not-allowed",
                            opacity: notedModules.length > 0 ? 1 : 0.5,
                          }}>
                          ⬇ Markdown (.md)
                        </button>
                        <button
                          onClick={() => downloadAllNotes(session, modules, "txt")}
                          disabled={notedModules.length === 0}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
                          style={{
                            background: "var(--bg)",
                            border: "1px solid var(--border)",
                            color: notedModules.length > 0 ? "var(--text-2)" : "var(--text-muted)",
                            cursor: notedModules.length > 0 ? "pointer" : "not-allowed",
                            opacity: notedModules.length > 0 ? 1 : 0.5,
                          }}>
                          ⬇ Plain text (.txt)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>{/* end scrollable body */}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
