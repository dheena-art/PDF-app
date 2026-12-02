"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Info, Target } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useLabReady } from "@/components/providers/LabReadyProvider";

export default function ProgressPage() {
  const { sessions, weakTopics } = useLabReady();

  const needsRevision = weakTopics.filter((t) => t.status === "needs-revision");
  const mastered = weakTopics.filter((t) => t.status === "mastered");

  return (
    <AppShell
      title="Progress & Weak-Topic Tracker"
      subtitle="See which concepts are solid and which viva questions need another pass before lab day."
    >
      <div className="space-y-6">
        <div className="rounded-lg border border-[#D4D0C5] bg-[#FAF9F5] p-4 flex items-start gap-2.5 text-xs text-[#474D57]">
          <Info className="h-4 w-4 text-[#141619] shrink-0 mt-0.5" />
          <span>
            Practice tracking helps you identify revision priorities. LabReady practice feedback is a self-study aid and is never an official examination score.
          </span>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
            <div className="text-xs text-[#5A606B] uppercase tracking-wider">
              Topics Answered Correctly
            </div>
            <div className="text-2xl font-mono font-semibold mt-1 text-[#274005]">
              {mastered.length}
            </div>
          </div>
          <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
            <div className="text-xs text-[#5A606B] uppercase tracking-wider">
              Needs Revision
            </div>
            <div className="text-2xl font-mono font-semibold mt-1 text-[#7C4A03]">
              {needsRevision.length}
            </div>
          </div>
          <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
            <div className="text-xs text-[#5A606B] uppercase tracking-wider">
              Active Prep Sessions
            </div>
            <div className="text-2xl font-mono font-semibold mt-1">
              {sessions.length}
            </div>
          </div>
        </div>

        {/* Needs Improvement */}
        <section className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7C4A03]">
            <AlertTriangle className="h-4 w-4" />
            Topics Needing Improvement ({needsRevision.length})
          </div>

          {needsRevision.length === 0 ? (
            <div className="rounded border border-[#ECEAE2] bg-[#FAF9F5] p-5 text-sm text-[#5A606B]">
              No missed questions right now. Practice questions in Viva Arena to track weak concepts automatically.
            </div>
          ) : (
            <div className="space-y-3">
              {needsRevision.map((item) => (
                <div
                  key={item.id}
                  className="rounded border border-[#E7D49A] bg-[#FEF9EF] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] text-[#6B4E08]">
                      {item.subject} · {item.topicTag}
                    </div>
                    <div className="text-sm font-medium text-[#141619]">
                      {item.question}
                    </div>
                    <div className="text-xs text-[#5A606B]">
                      Suggested revision: <strong>{item.suggestedSection}</strong> in {item.sessionTitle}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/kit/${item.sessionId}#concepts`}
                      className="rounded border border-[#D4D0C5] bg-white px-3 py-1.5 text-xs font-medium text-[#141619] hover:bg-[#FAF9F5]"
                    >
                      Revise Notes
                    </Link>
                    <Link
                      href={`/viva/${item.sessionId}`}
                      className="rounded bg-[#131518] px-3 py-1.5 text-xs font-semibold text-[#B7F34D]"
                    >
                      Retry Viva
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Mastered Topics */}
        <section className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#274005]">
            <CheckCircle2 className="h-4 w-4" />
            Topics Answered Correctly ({mastered.length})
          </div>

          {mastered.length === 0 ? (
            <p className="text-sm text-[#5A606B]">
              Questions you answer accurately in Viva Arena will appear here.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mastered.map((item) => (
                <div
                  key={item.id}
                  className="rounded border border-[#CBE68E] bg-[#F7FCEB] p-4 space-y-1"
                >
                  <div className="font-mono text-[11px] text-[#274005]">
                    {item.subject} · {item.topicTag}
                  </div>
                  <div className="text-sm font-medium text-[#141619]">
                    {item.question}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Session Progress Breakdown */}
        <section className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            <Target className="h-4 w-4 text-[#141619]" />
            Progress Across Preparation Sessions
          </div>
          {sessions.length === 0 ? (
            <p className="text-sm text-[#5A606B]">No sessions saved yet.</p>
          ) : (
            <div className="space-y-3">
              {sessions.map((s) => {
                const total = s.kit.vivaQuestions.length;
                const done = s.vivaProgress.completedQuestionIds.length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                return (
                  <div key={s.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#141619]">
                        {s.title} <span className="text-[#5A606B]">({s.subject})</span>
                      </span>
                      <span className="font-mono text-[#5A606B]">
                        {done}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded bg-[#ECEAE2] overflow-hidden">
                      <div
                        className="h-full bg-[#131518]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
