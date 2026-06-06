"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Quiz, QuizQuestion } from "@/lib/types";

// Fisher-Yates shuffle — returns a new array, never mutates
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Shuffle a question's options and update the correct index to match
function shuffleQuestion(q: QuizQuestion): QuizQuestion {
  const correctValue = q.options[q.correct]; // capture the right answer text
  const shuffledOptions = shuffle(q.options);
  return {
    ...q,
    options: shuffledOptions,
    correct: shuffledOptions.indexOf(correctValue), // recompute index by value
  };
}

interface Props {
  quiz: Quiz;
  onComplete: (score: number) => void;
}

function QuestionCard({
  question,
  qIndex,
  total,
  onAnswer,
}: {
  question: QuizQuestion;
  qIndex: number;
  total: number;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    setTimeout(() => onAnswer(i === question.correct), 1000);
  }

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">
        Question {qIndex + 1} of {total}
      </p>
      <p className="text-white text-lg font-medium mb-6 leading-snug">{question.question}</p>

      <div className="space-y-3 mb-6">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.correct;
          const isSelected = i === selected;

          let style =
            "border border-slate-700 bg-slate-800/60 text-slate-300 hover:border-indigo-400 hover:text-white cursor-pointer";
          if (answered && isCorrect)
            style = "border border-emerald-500 bg-emerald-500/20 text-white cursor-default";
          else if (answered && isSelected && !isCorrect)
            style = "border border-rose-500 bg-rose-500/20 text-white cursor-default";
          else if (answered)
            style = "border border-slate-700 bg-slate-800/40 text-slate-500 cursor-default";

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-sm leading-snug transition-all duration-200 ${style}`}
            >
              <span className="font-semibold mr-2 text-slate-500">
                {["A", "B", "C", "D"][i]}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`rounded-xl px-4 py-3 text-sm leading-relaxed border ${
              selected === question.correct
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                : "bg-rose-500/10 border-rose-500/40 text-rose-300"
            }`}
          >
            <span className="font-semibold mr-1">
              {selected === question.correct ? "✓ Correct." : "✗ Not quite."}
            </span>
            {question.explanation}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function QuizView({ quiz, onComplete }: Props) {
  // Shuffle once on mount — stable for this attempt, different next time
  const [questions] = useState<QuizQuestion[]>(() =>
    shuffle(quiz.questions).map(shuffleQuestion)
  );

  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleAnswer(correct: boolean) {
    const newScore = correct ? score + 1 : score;
    if (qIndex + 1 >= questions.length) {
      setScore(newScore);
      setFinished(true);
    } else {
      setScore(newScore);
      setQIndex((i) => i + 1);
    }
  }

  const total = questions.length;
  const pct = Math.round((score / total) * 100);

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto text-center"
      >
        <div className="mb-6">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 ${
              pct >= 75 ? "bg-emerald-500/20 border border-emerald-500/40" : "bg-amber-500/20 border border-amber-500/40"
            }`}
          >
            {pct >= 75 ? "🎯" : "📚"}
          </div>
          <h3 className="text-xl font-bold text-white mb-1">
            {score} / {total} correct
          </h3>
          <p className="text-slate-400 text-sm">
            {pct >= 75
              ? "Well done — you're solid on this section."
              : "Review the module again and you'll nail it."}
          </p>
        </div>
        <button
          onClick={() => onComplete(score)}
          className="px-7 py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-semibold transition-all duration-200"
        >
          Continue →
        </button>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-500/20 border border-indigo-500/40 rounded-full mb-4">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-indigo-300 text-xs font-semibold uppercase tracking-wide">Quick Check</span>
        </div>
        <h2 className="text-xl font-bold text-white">{quiz.title}</h2>
      </div>

      <AnimatePresence mode="wait">
        <QuestionCard
          key={qIndex}
          question={questions[qIndex]}
          qIndex={qIndex}
          total={total}
          onAnswer={handleAnswer}
        />
      </AnimatePresence>
    </div>
  );
}
