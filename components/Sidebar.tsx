"use client";

import { motion, AnimatePresence } from "framer-motion";
import { UserSession } from "@/lib/types";
import { getStepList, pathLabel } from "@/lib/guide";

interface Props {
  open: boolean;
  onClose: () => void;
  session: UserSession;
  onJumpToModule: (moduleId: string) => void;
  onJumpToQuiz: (quizId: string) => void;
  onChangeLevel: () => void;
}

export default function Sidebar({ open, onClose, session, onJumpToModule, onJumpToQuiz, onChangeLevel }: Props) {
  const steps = getStepList(session.path);

  const activeId = session.currentQuizId
    ? session.currentQuizId
    : steps.find(
        (s) => s.type === "module" && steps.filter((x) => x.type === "module").indexOf(s) === session.currentModuleIndex
      )?.id;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed top-0 left-0 h-full w-72 bg-[#0f0f18] border-r border-slate-800 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Current Path</p>
                <p className="text-white font-semibold">{pathLabel(session.path)}</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Step list */}
            <div className="flex-1 overflow-y-auto py-3">
              {steps.map((step, i) => {
                const isActive = step.id === activeId;
                const isDone =
                  step.type === "module"
                    ? session.completedModuleIds.includes(step.id)
                    : step.id in session.quizScores;

                return (
                  <button
                    key={step.id}
                    onClick={() => {
                      if (step.type === "module") onJumpToModule(step.id);
                      else onJumpToQuiz(step.id);
                      onClose();
                    }}
                    className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors hover:bg-slate-800/60 ${
                      isActive ? "bg-indigo-500/10 border-l-2 border-indigo-500" : "border-l-2 border-transparent"
                    }`}
                  >
                    {/* Status dot */}
                    <span
                      className={`mt-1 shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs transition-colors ${
                        isDone
                          ? "bg-emerald-500/20 border border-emerald-500/60 text-emerald-400"
                          : isActive
                          ? "bg-indigo-500/20 border border-indigo-500/60 text-indigo-400"
                          : "bg-slate-800 border border-slate-700 text-slate-600"
                      }`}
                    >
                      {isDone ? "✓" : isActive ? "▶" : ""}
                    </span>

                    <div className="min-w-0">
                      {step.type === "module" ? (
                        <>
                          <p className={`text-xs mb-0.5 ${isActive ? "text-indigo-400" : "text-slate-500"}`}>
                            Module {steps.filter((s) => s.type === "module").indexOf(step) + 1}
                          </p>
                          <p className={`text-sm leading-snug truncate ${isActive ? "text-white font-medium" : isDone ? "text-slate-400" : "text-slate-300"}`}>
                            {step.label}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">{step.estimatedMinutes} min</p>
                        </>
                      ) : (
                        <>
                          <p className={`text-xs mb-0.5 ${isActive ? "text-indigo-400" : "text-slate-500"}`}>
                            Quiz
                          </p>
                          <p className={`text-sm ${isActive ? "text-white font-medium" : isDone ? "text-slate-400" : "text-slate-300"}`}>
                            {step.label}
                          </p>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Change Level */}
            <div className="p-4 border-t border-slate-800">
              <button
                onClick={() => { onChangeLevel(); onClose(); }}
                className="w-full py-2.5 rounded-xl border border-slate-700 hover:border-indigo-500/50 text-slate-400 hover:text-indigo-300 text-sm font-medium transition-all"
              >
                ↕ Change Level
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
