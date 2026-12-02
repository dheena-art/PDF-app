import {
  ActivityEntry,
  AppSettings,
  PrepSession,
  StudentProfile,
  WeakTopicItem
} from "@/types/labready";
import { SAMPLE_DEMO_SESSIONS } from "@/lib/data/demoPacks";

const STORAGE_KEYS = {
  SESSIONS: "labready_sessions_v1",
  ACTIVITY: "labready_activity_v1",
  PROFILE: "labready_profile_v1",
  SETTINGS: "labready_settings_v1"
} as const;

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  name: "Aarav Kumar",
  email: "aarav.eng@student.edu",
  semester: "Semester 2",
  branch: "Electronics & Communication",
  signedIn: true
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  defaultStyle: "simple-english",
  defaultDepth: "complete-prep",
  showSourceProofDetails: true
};

export const DEFAULT_DEMO_ACTIVITY: ActivityEntry[] = [
  {
    id: "act-1",
    type: "viva",
    sessionId: "demo-ohms-law",
    message: "Practiced 2 viva questions in Ohm's Law & Series-Parallel Resistance",
    timestamp: "2026-12-02T09:30:00.000Z"
  },
  {
    id: "act-2",
    type: "studied",
    sessionId: "demo-titration",
    message: "Completed Redox Titration: Oxalic Acid vs KMnO₄ prep pack",
    timestamp: "2026-11-30T17:10:00.000Z"
  }
];

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const localPrepStore = {
  loadSessions(): PrepSession[] {
    if (typeof window === "undefined") return SAMPLE_DEMO_SESSIONS;
    const raw = window.localStorage.getItem(STORAGE_KEYS.SESSIONS);
    if (raw === null) {
      safeWrite(STORAGE_KEYS.SESSIONS, SAMPLE_DEMO_SESSIONS);
      return SAMPLE_DEMO_SESSIONS;
    }
    try {
      return JSON.parse(raw) as PrepSession[];
    } catch {
      return SAMPLE_DEMO_SESSIONS;
    }
  },

  saveSessions(sessions: PrepSession[]): void {
    safeWrite(STORAGE_KEYS.SESSIONS, sessions);
  },

  loadActivity(): ActivityEntry[] {
    if (typeof window === "undefined") return DEFAULT_DEMO_ACTIVITY;
    const raw = window.localStorage.getItem(STORAGE_KEYS.ACTIVITY);
    if (raw === null) {
      safeWrite(STORAGE_KEYS.ACTIVITY, DEFAULT_DEMO_ACTIVITY);
      return DEFAULT_DEMO_ACTIVITY;
    }
    try {
      return JSON.parse(raw) as ActivityEntry[];
    } catch {
      return DEFAULT_DEMO_ACTIVITY;
    }
  },

  saveActivity(entries: ActivityEntry[]): void {
    safeWrite(STORAGE_KEYS.ACTIVITY, entries.slice(0, 25));
  },

  loadProfile(): StudentProfile {
    return safeRead(STORAGE_KEYS.PROFILE, DEFAULT_STUDENT_PROFILE);
  },

  saveProfile(profile: StudentProfile): void {
    safeWrite(STORAGE_KEYS.PROFILE, profile);
  },

  loadSettings(): AppSettings {
    return safeRead(STORAGE_KEYS.SETTINGS, DEFAULT_APP_SETTINGS);
  },

  saveSettings(settings: AppSettings): void {
    safeWrite(STORAGE_KEYS.SETTINGS, settings);
  },

  resetToDemo(): {
    sessions: PrepSession[];
    activity: ActivityEntry[];
  } {
    safeWrite(STORAGE_KEYS.SESSIONS, SAMPLE_DEMO_SESSIONS);
    safeWrite(STORAGE_KEYS.ACTIVITY, DEFAULT_DEMO_ACTIVITY);
    return {
      sessions: SAMPLE_DEMO_SESSIONS,
      activity: DEFAULT_DEMO_ACTIVITY
    };
  },

  clearAllSessions(): void {
    safeWrite(STORAGE_KEYS.SESSIONS, []);
    safeWrite(STORAGE_KEYS.ACTIVITY, []);
  }
};

export function deriveWeakTopics(sessions: PrepSession[]): WeakTopicItem[] {
  const items: WeakTopicItem[] = [];

  for (const session of sessions) {
    for (const q of session.kit.vivaQuestions) {
      const attempt = session.vivaProgress.attemptsByQuestion[q.id];
      const isMissed = session.vivaProgress.missedQuestionIds.includes(q.id);
      const isCompleted = session.vivaProgress.completedQuestionIds.includes(q.id);

      if (isMissed) {
        items.push({
          id: `${session.id}-${q.id}`,
          sessionId: session.id,
          sessionTitle: session.title,
          subject: session.subject,
          questionId: q.id,
          question: q.question,
          topicTag: q.topicTag,
          status: "needs-revision",
          suggestedSection: "Important Concepts & Viva Notes",
          lastPracticedAt: attempt?.evaluation.evaluatedAt || session.updatedAt
        });
      } else if (isCompleted) {
        items.push({
          id: `${session.id}-${q.id}`,
          sessionId: session.id,
          sessionTitle: session.title,
          subject: session.subject,
          questionId: q.id,
          question: q.question,
          topicTag: q.topicTag,
          status: "mastered",
          suggestedSection: "Ready for Lab",
          lastPracticedAt: attempt?.evaluation.evaluatedAt || session.updatedAt
        });
      }
    }
  }

  return items;
}
