"use client";

import { UserSession } from "@/lib/types";
import { getStepList, pathLabel } from "@/lib/guide";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  session: UserSession;
  onJumpToModule: (id: string) => void;
  onJumpToQuiz: (id: string) => void;
  onChangeLevel: () => void;
  onShowProgress: () => void;
  // Mobile drawer mode
  drawerOpen?: boolean;
  onDrawerClose?: () => void;
}

function BadgeIcon({ done, active }: { done: boolean; active: boolean }) {
  if (done) return (
    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 font-bold"
      style={{ background: "var(--success-bg)", color: "var(--success)", border: "1.5px solid var(--success)" }}>✓</span>
  );
  if (active) return (
    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0"
      style={{ background: "var(--accent-bg)", color: "var(--accent)", border: "1.5px solid var(--accent)" }}>▶</span>
  );
  return (
    <span className="w-5 h-5 rounded-full shrink-0"
      style={{ background: "var(--bg)", border: "1.5px solid var(--border)" }} />
  );
}

function SidebarContent({ session, onJumpToModule, onJumpToQuiz, onChangeLevel, onShowProgress, onClose }: {
  session: UserSession;
  onJumpToModule: (id: string) => void;
  onJumpToQuiz: (id: string) => void;
  onChangeLevel: () => void;
  onShowProgress: () => void;
  onClose?: () => void;
}) {
  const steps = getStepList(session.path);
  const modules = steps.filter((s) => s.type === "module");
  const completedModules = session.completedModuleIds.length;
  const totalModules = modules.length;
  const progress = Math.round((completedModules / totalModules) * 100);

  const activeId = session.currentQuizId
    ? session.currentQuizId
    : steps.find((s) => s.type === "module" &&
        steps.filter((x) => x.type === "module").indexOf(s) === session.currentModuleIndex)?.id;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-3)" }}>Learning Path</p>
            <p className="text-sm font-bold mt-0.5" style={{ color: "var(--text-1)" }}>{pathLabel(session.path)}</p>
          </div>
          {onClose && (
            <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg text-sm"
              style={{ color: "var(--text-3)", background: "var(--bg)" }}>✕</button>
          )}
        </div>

        {/* Overall progress */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs" style={{ color: "var(--text-3)" }}>Course progress</span>
            <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>{progress}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
            <motion.div className="h-full rounded-full"
              style={{ background: "var(--accent)" }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }} />
          </div>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{completedModules} of {totalModules} modules complete</p>
        </div>

        {/* Completion badge */}
        {session.completed && (
          <div className="mt-3 p-3 rounded-xl text-center"
            style={{ background: "var(--success-bg)", border: "1px solid var(--success)" }}>
            <div className="text-2xl mb-1">🏆</div>
            <p className="text-xs font-bold" style={{ color: "var(--success)" }}>Course Complete!</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-3)" }}>{pathLabel(session.path)} Badge Earned</p>
          </div>
        )}
      </div>

      {/* Step list */}
      <div className="flex-1 overflow-y-auto py-2">
        <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-3)" }}>
          Course Content
        </p>
        {steps.map((step) => {
          const isActive = step.id === activeId;
          const isDone = step.type === "module"
            ? session.completedModuleIds.includes(step.id)
            : step.id in session.quizScores;
          const hasNote = step.type === "module" && !!session.notes?.[step.id]?.trim();
          const moduleNum = steps.filter((s) => s.type === "module").indexOf(step as Extract<typeof step, { type: "module" }>) + 1;

          return (
            <button key={step.id}
              onClick={() => {
                step.type === "module" ? onJumpToModule(step.id) : onJumpToQuiz(step.id);
                onClose?.();
              }}
              className="w-full text-left px-4 py-3 flex items-start gap-3 transition-all"
              style={{
                background: isActive ? "var(--accent-bg)" : "transparent",
                borderLeft: `3px solid ${isActive ? "var(--accent)" : "transparent"}`,
              }}
            >
              <BadgeIcon done={isDone} active={isActive} />
              <div className="min-w-0 flex-1">
                {step.type === "module" ? (
                  <>
                    <p className="text-xs mb-0.5" style={{ color: isActive ? "var(--accent)" : "var(--text-3)" }}>
                      Module {moduleNum} · {step.estimatedMinutes} min
                    </p>
                    <p className="text-sm leading-snug font-medium truncate"
                      style={{ color: isDone ? "var(--text-3)" : isActive ? "var(--text-1)" : "var(--text-2)" }}>
                      {step.label}
                    </p>
                    {hasNote && (
                      <p className="text-xs mt-0.5" style={{ color: "var(--accent)" }}>📝 Has notes</p>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-xs mb-0.5" style={{ color: isActive ? "var(--accent)" : "var(--text-3)" }}>Quiz</p>
                    <p className="text-sm font-medium" style={{ color: isDone ? "var(--text-3)" : isActive ? "var(--text-1)" : "var(--text-2)" }}>
                      {isDone ? `${session.quizScores[step.id]} / 4 correct` : "Quick Check"}
                    </p>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t space-y-2" style={{ borderColor: "var(--border)" }}>
        <button
          onClick={onShowProgress}
          className="w-full py-2 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
          style={{ background: "var(--accent-bg)", border: "1px solid var(--accent)44", color: "var(--accent-text)" }}>
          <span>📊</span> My Progress
        </button>

        <button onClick={onChangeLevel}
          className="w-full py-2 rounded-xl text-sm font-medium transition-all"
          style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-2)" }}>
          ↕ Change Learning Level
        </button>
      </div>
    </div>
  );
}

export default function CourseSidebar(props: Props) {
  const { drawerOpen, onDrawerClose, ...rest } = props;

  return (
    <>
      {/* Desktop: always visible */}
      <aside className="hidden lg:flex flex-col h-screen sticky top-0 shrink-0"
        style={{ width: 280, background: "var(--bg-sidebar)", borderRight: "1px solid var(--border)" }}>
        <SidebarContent {...rest} />
      </aside>

      {/* Mobile: drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onDrawerClose}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" />
            <motion.aside key="dw"
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 left-0 h-full z-50 lg:hidden flex flex-col"
              style={{ width: 300, background: "var(--bg-sidebar)", borderRight: "1px solid var(--border)" }}>
              <SidebarContent {...rest} onClose={onDrawerClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
