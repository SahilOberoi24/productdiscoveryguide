export type Level = 1 | 2 | 3 | 4 | 5;

export type LevelPath = "beginner" | "intermediate" | "advanced";

export type DiagramType =
  | "dvf-venn"
  | "ost-tree"
  | "dual-track"
  | "interview-questions"
  | "assumption-matrix"
  | "discovery-funnel"
  | "continuous-discovery"
  | "double-diamond";

export interface Module {
  id: string;
  path: LevelPath[];
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sections: Section[];
}

export interface Section {
  heading?: string;
  body: string;
  callout?: {
    type: "insight" | "warning" | "stat" | "example";
    text: string;
  };
  diagram?: DiagramType;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  afterModuleId: string;
  path: LevelPath[];
  title: string;
  questions: QuizQuestion[];
}

export interface UserSession {
  level: Level;
  path: LevelPath;
  currentModuleIndex: number;
  currentQuizId: string | null;
  completedModuleIds: string[];
  quizScores: Record<string, number>;
  notes: Record<string, string>; // moduleId → note text
  completed: boolean;
  startedAt: string;
}
