import { Level, LevelPath, UserSession } from "./types";

const SESSION_KEY = "pd_guide_session";

export function getLevelPath(level: Level): LevelPath {
  if (level <= 2) return "beginner";
  if (level === 3) return "intermediate";
  return "advanced";
}

export function createSession(level: Level): UserSession {
  return {
    level,
    path: getLevelPath(level),
    currentModuleIndex: 0,
    currentQuizId: null,
    completedModuleIds: [],
    quizScores: {},
    notes: {},
    completed: false,
    startedAt: new Date().toISOString(),
  };
}

export function saveSession(session: UserSession): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadSession(): UserSession | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as UserSession;
    // backfill notes for sessions saved before this field existed
    if (!s.notes) s.notes = {};
    return s;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
}
