import { LevelPath, Module, Quiz } from "./types";
import { MODULES, QUIZZES } from "./content";

export function getModulesForPath(path: LevelPath): Module[] {
  return MODULES.filter((m) => m.path.includes(path));
}

export function getQuizzesForPath(path: LevelPath): Quiz[] {
  return QUIZZES.filter((q) => q.path.includes(path));
}

export function getQuizAfterModule(moduleId: string, path: LevelPath): Quiz | null {
  return QUIZZES.find((q) => q.afterModuleId === moduleId && q.path.includes(path)) ?? null;
}

export function totalSteps(path: LevelPath): number {
  return getModulesForPath(path).length + getQuizzesForPath(path).length;
}

export function pathLabel(path: LevelPath): string {
  return { beginner: "Foundations", intermediate: "Practitioner", advanced: "Strategist" }[path];
}

export type StepItem =
  | { type: "module"; id: string; label: string; estimatedMinutes: number }
  | { type: "quiz"; id: string; label: string; afterModuleId: string };

export function getStepList(path: LevelPath): StepItem[] {
  const modules = getModulesForPath(path);
  const steps: StepItem[] = [];
  for (const m of modules) {
    steps.push({ type: "module", id: m.id, label: m.title, estimatedMinutes: m.estimatedMinutes });
    const quiz = getQuizAfterModule(m.id, path);
    if (quiz) {
      steps.push({ type: "quiz", id: quiz.id, label: "Quick Check", afterModuleId: m.id });
    }
  }
  return steps;
}
