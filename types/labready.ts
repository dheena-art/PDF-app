export type ExplanationStyle =
  | "simple-english"
  | "detailed-english"
  | "tamil-english";

export type PrepDepth = "quick-revision" | "complete-prep";

export type VivaDifficulty =
  | "basic"
  | "intermediate"
  | "conceptual"
  | "application";

export interface SourceCitation {
  id: string;
  pageNumber: number | null;
  snippet: string;
  verified: boolean;
  statusNote: string;
  isAiElaboration?: boolean;
}

export interface ConceptItem {
  id: string;
  term: string;
  explanation: string;
  example: string;
  citation: SourceCitation;
}

export interface ApparatusItem {
  id: string;
  name: string;
  purpose: string;
  inSource: boolean;
  citation: SourceCitation;
}

export interface ProcedureStep {
  stepNumber: number;
  instruction: string;
  sourceSupported: boolean;
  note?: string;
  citation: SourceCitation;
}

export interface FormulaItem {
  id: string;
  title: string;
  expression: string;
  symbols: { symbol: string; meaning: string }[];
  units: string;
  citation: SourceCitation;
}

export interface VivaQuestion {
  id: string;
  difficulty: VivaDifficulty;
  topicTag: string;
  question: string;
  hint: string;
  modelAnswer: string;
  keyPoints: string[];
  citation: SourceCitation;
}

export interface PrepKit {
  overview: {
    whatIsIt: string;
    whyPerformed: string;
    basicConcept: string;
    citations: SourceCitation[];
  };
  concepts: ConceptItem[];
  apparatus: ApparatusItem[];
  procedure: ProcedureStep[];
  formulas: FormulaItem[];
  importantPoints: {
    frequentlyConfused: string[];
    commonMistakes: string[];
    keyTakeaways: string[];
  };
  vivaQuestions: VivaQuestion[];
}

export type VivaOutcome = "correct" | "partial" | "missed";

export interface VivaEvaluation {
  outcome: VivaOutcome;
  correctPoints: string[];
  missingPoints: string[];
  betterAnswer: string;
  sourcePage: number | null;
  sourceVerified: boolean;
  evaluatedAt: string;
}

export interface VivaProgress {
  completedQuestionIds: string[];
  missedQuestionIds: string[];
  attemptsByQuestion: Record<
    string,
    {
      studentAnswer: string;
      evaluation: VivaEvaluation;
      attemptsCount: number;
    }
  >;
}

export interface PrepSession {
  id: string;
  title: string;
  subject: string;
  experimentName: string;
  sourceType: "pdf" | "notes" | "demo";
  sourceName: string;
  sourcePreview?: string;
  pageCount: number;
  explanationStyle: ExplanationStyle;
  prepDepth: PrepDepth;
  isDemoData: boolean;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  kit: PrepKit;
  vivaProgress: VivaProgress;
}

export interface ActivityEntry {
  id: string;
  type: "created" | "studied" | "viva" | "renamed";
  sessionId: string;
  message: string;
  timestamp: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  semester: string;
  branch: string;
  signedIn: boolean;
}

export interface AppSettings {
  defaultStyle: ExplanationStyle;
  defaultDepth: PrepDepth;
  showSourceProofDetails: boolean;
}

export interface WeakTopicItem {
  id: string;
  sessionId: string;
  sessionTitle: string;
  subject: string;
  questionId: string;
  question: string;
  topicTag: string;
  status: "needs-revision" | "mastered";
  suggestedSection: string;
  lastPracticedAt: string;
}
