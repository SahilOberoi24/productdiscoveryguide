"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Level } from "@/lib/types";

const LEVELS: { value: Level; label: string; description: string }[] = [
  { value: 1, label: "1", description: "Completely new to product discovery" },
  { value: 2, label: "2", description: "Heard the term, but never practised it" },
  { value: 3, label: "3", description: "Run interviews occasionally, want a system" },
  { value: 4, label: "4", description: "Solid practitioner, want to sharpen judgment" },
  { value: 5, label: "5", description: "Senior PM — here to challenge assumptions" },
];

interface Props {
  onSelect: (level: Level) => void;
}

export default function LevelSelector({ onSelect }: Props) {
  const [selected, setSelected] = useState<Level | null>(null);
  const [hovered, setHovered] = useState<Level | null>(null);

  const active = hovered ?? selected;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-xl mx-auto"
    >
      <p className="text-slate-400 text-sm mb-6 text-center">
        Your answer shapes which modules and quizzes you get.
      </p>

      <div className="flex gap-3 justify-center mb-6">
        {LEVELS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setSelected(value)}
            onMouseEnter={() => setHovered(value)}
            onMouseLeave={() => setHovered(null)}
            className={`
              w-12 h-12 rounded-xl text-lg font-semibold border transition-all duration-200
              ${
                selected === value
                  ? "bg-indigo-500 border-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-slate-800/60 border-slate-700 text-slate-300 hover:border-indigo-400 hover:text-white"
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="h-12 flex items-center justify-center mb-8">
        {active && (
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-slate-300 text-sm text-center"
          >
            {LEVELS.find((l) => l.value === active)?.description}
          </motion.p>
        )}
      </div>

      <div className="flex justify-center">
        <button
          disabled={!selected}
          onClick={() => selected && onSelect(selected)}
          className="px-8 py-3 bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl font-semibold transition-all duration-200 disabled:cursor-not-allowed"
        >
          Start Learning →
        </button>
      </div>
    </motion.div>
  );
}
