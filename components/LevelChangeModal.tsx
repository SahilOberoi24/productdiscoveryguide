"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Level } from "@/lib/types";

const LEVELS: { value: Level; label: string; path: string; description: string }[] = [
  { value: 1, label: "1", path: "Explorer",     description: "Brand new to product discovery" },
  { value: 2, label: "2", path: "Learner",       description: "Heard the term, never practised" },
  { value: 3, label: "3", path: "Practitioner",  description: "Runs interviews occasionally" },
  { value: 4, label: "4", path: "Strategist",    description: "Solid practitioner, want to sharpen" },
  { value: 5, label: "5", path: "Expert",        description: "Senior PM, advanced frameworks" },
];

interface Props {
  open: boolean;
  currentLevel: Level;
  onConfirm: (level: Level) => void;
  onCancel: () => void;
}

export default function LevelChangeModal({ open, currentLevel, onConfirm, onCancel }: Props) {
  const [selected, setSelected] = useState<Level>(currentLevel);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-[#0f0f18] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
              <h3 className="text-white font-bold text-lg mb-1">Change Learning Level</h3>
              <p className="text-slate-400 text-sm mb-6">
                Your current progress will be reset. Pick a new level to start fresh.
              </p>

              <div className="space-y-2 mb-6">
                {LEVELS.map(({ value, label, path, description }) => (
                  <button
                    key={value}
                    onClick={() => setSelected(value)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl border transition-all text-left ${
                      selected === value
                        ? "border-indigo-500 bg-indigo-500/10 text-white"
                        : "border-slate-700 bg-slate-800/40 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-base shrink-0 ${
                        selected === value ? "bg-indigo-500 text-white" : "bg-slate-700 text-slate-400"
                      }`}
                    >
                      {label}
                    </span>
                    <div>
                      <p className="text-sm font-medium leading-none mb-0.5">{path} Path</p>
                      <p className="text-xs text-slate-500">{description}</p>
                    </div>
                    {value === currentLevel && (
                      <span className="ml-auto text-xs text-slate-500 shrink-0">current</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onCancel}
                  className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => onConfirm(selected)}
                  disabled={selected === currentLevel}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-semibold transition-colors"
                >
                  Switch Level
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
