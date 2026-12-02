"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore
} from "react";
import {
  ActivityEntry,
  AppSettings,
  PrepSession,
  StudentProfile,
  VivaEvaluation,
  WeakTopicItem
} from "@/types/labready";
import {
  DEFAULT_APP_SETTINGS,
  DEFAULT_DEMO_ACTIVITY,
  DEFAULT_STUDENT_PROFILE,
  deriveWeakTopics,
  localPrepStore
} from "@/lib/storage/localStore";
import { SAMPLE_DEMO_SESSIONS } from "@/lib/data/demoPacks";

interface StoreSnapshot {
  hydrated: boolean;
  sessions: PrepSession[];
  activity: ActivityEntry[];
  profile: StudentProfile;
  settings: AppSettings;
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  hydrated: false,
  sessions: SAMPLE_DEMO_SESSIONS,
  activity: DEFAULT_DEMO_ACTIVITY,
  profile: DEFAULT_STUDENT_PROFILE,
  settings: DEFAULT_APP_SETTINGS
};

let cachedSnapshot: StoreSnapshot | null = null;
const listeners = new Set<() => void>();

function emitStoreChange() {
  cachedSnapshot = null;
  for (const listener of listeners) {
    listener();
  }
}

function subscribeStore(listener: () => void) {
  listeners.add(listener);
  const onStorage = () => emitStoreChange();
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getClientSnapshot(): StoreSnapshot {
  if (cachedSnapshot) return cachedSnapshot;
  cachedSnapshot = {
    hydrated: true,
    sessions: localPrepStore.loadSessions(),
    activity: localPrepStore.loadActivity(),
    profile: localPrepStore.loadProfile(),
    settings: localPrepStore.loadSettings()
  };
  return cachedSnapshot;
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

interface LabReadyContextValue {
  hydrated: boolean;
  sessions: PrepSession[];
  activity: ActivityEntry[];
  profile: StudentProfile;
  settings: AppSettings;
  weakTopics: WeakTopicItem[];
  addSession: (session: PrepSession) => void;
  renameSession: (id: string, newTitle: string) => void;
  deleteSession: (id: string) => void;
  toggleSessionComplete: (id: string) => void;
  recordVivaAttempt: (params: {
    sessionId: string;
    questionId: string;
    studentAnswer: string;
    evaluation: VivaEvaluation;
  }) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetDemoData: () => void;
  clearAllUserData: () => void;
}

const LabReadyContext = createContext<LabReadyContextValue | null>(null);

export function LabReadyProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const pushActivity = useCallback(
    (entry: Omit<ActivityEntry, "id" | "timestamp">) => {
      const current = localPrepStore.loadActivity();
      const nextEntry: ActivityEntry = {
        ...entry,
        id: `act-${Date.now()}`,
        timestamp: new Date().toISOString()
      };
      localPrepStore.saveActivity([nextEntry, ...current].slice(0, 25));
    },
    []
  );

  const addSession = useCallback(
    (session: PrepSession) => {
      const current = localPrepStore.loadSessions();
      localPrepStore.saveSessions([session, ...current]);
      pushActivity({
        type: "created",
        sessionId: session.id,
        message: `Created prep pack "${session.title}" (${session.subject})`
      });
      emitStoreChange();
    },
    [pushActivity]
  );

  const renameSession = useCallback(
    (id: string, newTitle: string) => {
      const trimmed = newTitle.trim();
      if (!trimmed) return;
      const current = localPrepStore.loadSessions();
      const next = current.map((s) =>
        s.id === id
          ? { ...s, title: trimmed, updatedAt: new Date().toISOString() }
          : s
      );
      localPrepStore.saveSessions(next);
      pushActivity({
        type: "renamed",
        sessionId: id,
        message: `Renamed prep pack to "${trimmed}"`
      });
      emitStoreChange();
    },
    [pushActivity]
  );

  const deleteSession = useCallback((id: string) => {
    const current = localPrepStore.loadSessions();
    localPrepStore.saveSessions(current.filter((s) => s.id !== id));
    emitStoreChange();
  }, []);

  const toggleSessionComplete = useCallback(
    (id: string) => {
      const current = localPrepStore.loadSessions();
      let targetTitle = "";
      let nextStatus = false;
      const next = current.map((s) => {
        if (s.id !== id) return s;
        targetTitle = s.title;
        nextStatus = !s.completed;
        return { ...s, completed: nextStatus, updatedAt: new Date().toISOString() };
      });
      localPrepStore.saveSessions(next);
      if (targetTitle) {
        pushActivity({
          type: "studied",
          sessionId: id,
          message: nextStatus
            ? `Marked "${targetTitle}" as completed`
            : `Reopened "${targetTitle}" for revision`
        });
      }
      emitStoreChange();
    },
    [pushActivity]
  );

  const recordVivaAttempt = useCallback(
    (params: {
      sessionId: string;
      questionId: string;
      studentAnswer: string;
      evaluation: VivaEvaluation;
    }) => {
      const current = localPrepStore.loadSessions();
      let sessionTitle = "";
      const next = current.map((s) => {
        if (s.id !== params.sessionId) return s;
        sessionTitle = s.title;
        const prevAttempt = s.vivaProgress.attemptsByQuestion[params.questionId];
        const completedSet = new Set(s.vivaProgress.completedQuestionIds);
        const missedSet = new Set(s.vivaProgress.missedQuestionIds);

        if (params.evaluation.outcome === "correct") {
          completedSet.add(params.questionId);
          missedSet.delete(params.questionId);
        } else {
          missedSet.add(params.questionId);
          completedSet.add(params.questionId);
        }

        return {
          ...s,
          updatedAt: new Date().toISOString(),
          vivaProgress: {
            completedQuestionIds: Array.from(completedSet),
            missedQuestionIds: Array.from(missedSet),
            attemptsByQuestion: {
              ...s.vivaProgress.attemptsByQuestion,
              [params.questionId]: {
                studentAnswer: params.studentAnswer,
                evaluation: params.evaluation,
                attemptsCount: (prevAttempt?.attemptsCount ?? 0) + 1
              }
            }
          }
        };
      });

      localPrepStore.saveSessions(next);
      if (sessionTitle) {
        pushActivity({
          type: "viva",
          sessionId: params.sessionId,
          message: `Practiced viva question in "${sessionTitle}" (${params.evaluation.outcome})`
        });
      }
      emitStoreChange();
    },
    [pushActivity]
  );

  const updateProfile = useCallback((patch: Partial<StudentProfile>) => {
    const current = localPrepStore.loadProfile();
    localPrepStore.saveProfile({ ...current, ...patch });
    emitStoreChange();
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    const current = localPrepStore.loadSettings();
    localPrepStore.saveSettings({ ...current, ...patch });
    emitStoreChange();
  }, []);

  const resetDemoData = useCallback(() => {
    localPrepStore.resetToDemo();
    emitStoreChange();
  }, []);

  const clearAllUserData = useCallback(() => {
    localPrepStore.clearAllSessions();
    emitStoreChange();
  }, []);

  const weakTopics = useMemo(
    () => deriveWeakTopics(snapshot.sessions),
    [snapshot.sessions]
  );

  const value: LabReadyContextValue = {
    hydrated: snapshot.hydrated,
    sessions: snapshot.sessions,
    activity: snapshot.activity,
    profile: snapshot.profile,
    settings: snapshot.settings,
    weakTopics,
    addSession,
    renameSession,
    deleteSession,
    toggleSessionComplete,
    recordVivaAttempt,
    updateProfile,
    updateSettings,
    resetDemoData,
    clearAllUserData
  };

  return (
    <LabReadyContext.Provider value={value}>{children}</LabReadyContext.Provider>
  );
}

export function useLabReady() {
  const ctx = useContext(LabReadyContext);
  if (!ctx) {
    throw new Error("useLabReady must be used inside LabReadyProvider");
  }
  return ctx;
}
