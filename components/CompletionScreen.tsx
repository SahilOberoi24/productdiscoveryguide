"use client";

import { motion } from "framer-motion";
import { LevelPath, UserSession } from "@/lib/types";
import { pathLabel } from "@/lib/guide";

const NEXT_LEVEL: Record<LevelPath, LevelPath | null> = {
  beginner: "intermediate",
  intermediate: "advanced",
  advanced: null,
};

const PATH_TAKEAWAYS: Record<LevelPath, string[]> = {
  beginner: [
    "Discovery is about validating the problem before building the solution.",
    "The three pillars — Desirability, Viability, Feasibility — must all be true.",
    "Behaviour-based interview questions outperform opinion-based ones every time.",
    "5 customer interviews surface ~85% of key patterns in a user segment.",
  ],
  intermediate: [
    "The Opportunity Solution Tree connects outcomes → opportunities → solutions → experiments.",
    "Continuous discovery means at least one structured customer conversation per week.",
    "Jobs-to-be-Done: users hire products to make progress — understand the job, not the feature.",
    "Analysis paralysis is solved by an explicit decision gate, not more research.",
  ],
  advanced: [
    "Test your riskiest assumptions first — not your easiest ones.",
    "Political discovery and research theater undermine trust in the process over time.",
    "Discovery culture survives through rituals and systems, not individual motivation.",
    "AI accelerates synthesis but cannot replace the human judgment of a skilled interviewer.",
  ],
};

interface Props {
  session: UserSession;
  onRestart: () => void;
  onNextLevel: (path: LevelPath) => void;
}

export default function CompletionScreen({ session, onRestart, onNextLevel }: Props) {
  const totalQuestions = Object.values(session.quizScores).reduce((a, b) => a + b, 0);
  const nextPath = NEXT_LEVEL[session.path];
  const takeaways = PATH_TAKEAWAYS[session.path];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="text-center mb-10">
        <div className="w-20 h-20 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-4xl mx-auto mb-5">
          🏆
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          {pathLabel(session.path)} Path Complete
        </h2>
        <p className="text-slate-400 text-sm">
          You answered {totalQuestions} questions across all quizzes.
        </p>
      </div>

      <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 mb-8">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Key Takeaways
        </h3>
        <ul className="space-y-3">
          {takeaways.map((t, i) => (
            <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
              <span className="text-indigo-400 font-bold shrink-0 mt-0.5">→</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {nextPath && (
          <button
            onClick={() => onNextLevel(nextPath)}
            className="px-7 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-semibold transition-all duration-200"
          >
            Level Up → {pathLabel(nextPath)}
          </button>
        )}
        <button
          onClick={onRestart}
          className="px-7 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 rounded-xl font-semibold transition-all duration-200"
        >
          Start Over
        </button>
      </div>
    </motion.div>
  );
}
