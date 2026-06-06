"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Level, LevelPath, UserSession } from "@/lib/types";
import { createSession, saveSession, loadSession, clearSession } from "@/lib/session";
import { getModulesForPath, getQuizzesForPath, getQuizAfterModule, totalSteps, pathLabel, getStepList } from "@/lib/guide";
import type { Quiz } from "@/lib/types";
import ProgressBar from "./ProgressBar";
import LevelSelector from "./LevelSelector";
import ModuleView from "./ModuleView";
import QuizView from "./QuizView";
import CompletionScreen from "./CompletionScreen";
import CourseSidebar from "./CourseSidebar";
import LevelChangeModal from "./LevelChangeModal";
import ThemeToggle from "./ThemeToggle";
import LandingPage from "./LandingPage";
import ProgressSummary from "./ProgressSummary";

type Screen = "landing" | "guide" | "complete";

export default function GuideApp() {
  const [screen, setScreen]           = useState<Screen>("landing");
  const [session, setSession]         = useState<UserSession | null>(null);
  const [savedSession, setSavedSession] = useState<UserSession | null>(null);
  const [drawerOpen, setDrawerOpen]         = useState(false);
  const [levelModal, setLevelModal]         = useState(false);
  const [progressOpen, setProgressOpen]     = useState(false);

  useEffect(() => {
    const saved = loadSession();
    if (saved) setSavedSession(saved);
  }, []);

  function persist(s: UserSession) { setSession(s); saveSession(s); }

  function resumeSession() {
    if (!savedSession) return;
    setSession(savedSession);
    setScreen(savedSession.completed ? "complete" : "guide");
  }

  function startSession(level: Level) {
    const s = createSession(level);
    persist(s); setSavedSession(null); setScreen("guide");
  }

  function handleRestart() {
    clearSession(); setSession(null); setSavedSession(null); setScreen("landing");
  }

  function handleNextLevel(path: LevelPath) {
    const map: Record<LevelPath, Level> = { beginner: 3, intermediate: 4, advanced: 5 };
    startSession(map[path]);
  }

  function handleLevelChange(level: Level) {
    setLevelModal(false); startSession(level);
  }

  function jumpToModule(moduleId: string) {
    if (!session) return;
    const modules = getModulesForPath(session.path);
    const idx = modules.findIndex((m) => m.id === moduleId);
    if (idx === -1) return;
    persist({ ...session, currentModuleIndex: idx, currentQuizId: null });
  }

  function jumpToQuiz(quizId: string) {
    if (!session) return;
    const quizzes = getQuizzesForPath(session.path);
    const quiz    = quizzes.find((q) => q.id === quizId);
    const modules = getModulesForPath(session.path);
    const midx    = quiz ? modules.findIndex((m) => m.id === quiz.afterModuleId) : -1;
    persist({ ...session, currentQuizId: quizId, currentModuleIndex: midx !== -1 ? midx : session.currentModuleIndex });
  }

  function saveNote(moduleId: string, note: string) {
    if (!session) return;
    persist({ ...session, notes: { ...session.notes, [moduleId]: note } });
  }

  // ── Guide ────────────────────────────────────────────────────────────────
  if ((screen === "guide" || screen === "complete") && session) {
    const modules       = getModulesForPath(session.path);
    const steps         = totalSteps(session.path);
    const completedCount = session.completedModuleIds.length + Object.keys(session.quizScores).length;

    const sidebarProps = {
      session, onJumpToModule: jumpToModule, onJumpToQuiz: jumpToQuiz,
      onChangeLevel: () => setLevelModal(true),
      onShowProgress: () => setProgressOpen(true),
      drawerOpen, onDrawerClose: () => setDrawerOpen(false),
    };

    let mainContent: React.ReactNode = null;

    if (screen === "complete") {
      mainContent = (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <CompletionScreen session={session} onRestart={handleRestart} onNextLevel={handleNextLevel} />
        </div>
      );
    } else if (session.currentQuizId) {
      const quizzes: Quiz[] = getQuizzesForPath(session.path);
      const quiz = quizzes.find((q) => q.id === session.currentQuizId);
      if (quiz) {
        mainContent = (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
            <QuizView quiz={quiz} onComplete={(score) => {
              const updated: UserSession = { ...session, quizScores: { ...session.quizScores, [quiz.id]: score }, currentQuizId: null };
              const afterIdx = modules.findIndex((m) => m.id === quiz.afterModuleId);
              const nextIdx  = (afterIdx !== -1 ? afterIdx : session.currentModuleIndex) + 1;
              if (nextIdx >= modules.length) { updated.completed = true; persist(updated); setScreen("complete"); }
              else { updated.currentModuleIndex = nextIdx; persist(updated); }
            }} />
          </div>
        );
      }
    } else {
      const module     = modules[session.currentModuleIndex];
      const isLastMod  = session.currentModuleIndex === modules.length - 1;
      const quiz       = module ? getQuizAfterModule(module.id, session.path) : null;

      function completeModule() {
        const already  = session!.completedModuleIds.includes(module.id);
        const updated: UserSession = {
          ...session!, completedModuleIds: already ? session!.completedModuleIds : [...session!.completedModuleIds, module.id],
        };
        if (quiz)          { updated.currentQuizId = quiz.id; persist(updated); }
        else if (isLastMod){ updated.completed = true; persist(updated); setScreen("complete"); }
        else               { updated.currentModuleIndex = session!.currentModuleIndex + 1; persist(updated); }
      }

      function skipToQuiz() {
        if (!quiz || !session) return;
        const already  = session.completedModuleIds.includes(module.id);
        persist({ ...session, completedModuleIds: already ? session.completedModuleIds : [...session.completedModuleIds, module.id], currentQuizId: quiz.id });
      }

      if (module) {
        mainContent = (
          <div className="flex-1 overflow-y-auto px-6 py-10">
            <ModuleView
              key={module.id}
              module={module}
              moduleNumber={session.currentModuleIndex + 1}
              totalModules={modules.length}
              hasQuiz={!!quiz}
              note={session.notes?.[module.id] ?? ""}
              onComplete={completeModule}
              onSkipToQuiz={quiz ? skipToQuiz : undefined}
              onNoteSave={(note) => saveNote(module.id, note)}
            />
          </div>
        );
      }
    }

    return (
      <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg)" }}>
        {/* Persistent sidebar (desktop) + drawer (mobile) */}
        <CourseSidebar {...sidebarProps} />

        {/* Main area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top bar */}
          <header className="shrink-0 flex items-center gap-3 px-5 py-3 border-b"
            style={{ background: "var(--bg-sidebar)", borderColor: "var(--border)" }}>
            {/* Hamburger (mobile only) */}
            <button onClick={() => setDrawerOpen(true)}
              className="lg:hidden flex flex-col gap-1 w-8 h-8 items-center justify-center rounded-lg"
              style={{ background: "var(--bg)" }} aria-label="Open table of contents">
              <span className="w-4 h-0.5 rounded" style={{ background: "var(--text-3)" }} />
              <span className="w-4 h-0.5 rounded" style={{ background: "var(--text-3)" }} />
              <span className="w-3 h-0.5 rounded self-start ml-0.5" style={{ background: "var(--text-3)" }} />
            </button>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-3)" }}>
              <span>Product Discovery</span>
              <span>›</span>
              <span className="font-semibold" style={{ color: "var(--text-2)" }}>{pathLabel(session.path)}</span>
            </div>

            <div className="flex-1" />

            {/* Progress (desktop) */}
            <div className="hidden sm:block w-32">
              <ProgressBar current={completedCount} total={steps} />
            </div>

            <ThemeToggle />

            {/* Level badge */}
            <button onClick={() => setLevelModal(true)}
              className="text-xs font-semibold px-2.5 py-1 rounded-lg transition-all"
              style={{ background: "var(--accent-bg)", color: "var(--accent-text)", border: "1px solid var(--accent)55" }}>
              Level {session.level}
            </button>
          </header>

          {/* Scrollable content */}
          <AnimatePresence mode="wait">
            <motion.div key={session.currentQuizId ?? `m${session.currentModuleIndex}`}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex-1 overflow-y-auto">
              {mainContent}
            </motion.div>
          </AnimatePresence>
        </div>

        <LevelChangeModal open={levelModal} currentLevel={session.level}
          onConfirm={handleLevelChange} onCancel={() => setLevelModal(false)} />

        {/* ProgressSummary at root level — outside any stacking context */}
        <ProgressSummary
          open={progressOpen}
          session={session}
          onClose={() => setProgressOpen(false)}
        />
      </div>
    );
  }

  // ── Landing ──────────────────────────────────────────────────────────────
  return (
    <LandingPage
      savedSession={savedSession}
      onSelect={startSession}
      onResume={resumeSession}
      onDismissResume={() => setSavedSession(null)}
    />
  );
}
