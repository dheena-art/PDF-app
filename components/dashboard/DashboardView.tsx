"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FilePlus2,
  Mic,
  RotateCcw
} from "lucide-react";
import { useLabReady } from "@/components/providers/LabReadyProvider";

export function DashboardView() {
  const { sessions, activity, profile, weakTopics, resetDemoData } = useLabReady();

  const completedCount = sessions.filter((s) => s.completed).length;
  const totalVivaQuestions = sessions.reduce(
    (sum, s) => sum + s.kit.vivaQuestions.length,
    0
  );
  const practicedVivaCount = sessions.reduce(
    (sum, s) => sum + s.vivaProgress.completedQuestionIds.length,
    0
  );
  const weakNeedsRevision = weakTopics.filter(
    (w) => w.status === "needs-revision"
  );

  const vivaPercentage =
    totalVivaQuestions > 0
      ? Math.round((practicedVivaCount / totalVivaQuestions) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Welcome / Action Banner */}
      <section className="rounded-lg border border-[#23272E] bg-[#131518] text-white p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#B7F34D]">
            Practical Readiness Workspace
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
            Welcome back, {profile.name.split(" ")[0]}
          </h2>
          <p className="text-sm text-[#A5ACB8] mt-1.5 max-w-xl">
            Prepare each lab experiment with verified source references and practice your viva before walking into the laboratory.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded bg-[#B7F34D] px-4 py-2.5 text-sm font-semibold text-[#131518] hover:bg-[#A6E637] transition-colors"
          >
            <FilePlus2 className="h-4 w-4" />
            Create New Prep Pack
          </Link>
          {sessions[0] && (
            <Link
              href={`/viva/${sessions[0].id}`}
              className="inline-flex items-center gap-2 rounded border border-[#323741] bg-[#1C1F24] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#242830] transition-colors"
            >
              <Mic className="h-4 w-4 text-[#B7F34D]" />
              Practice Viva
            </Link>
          )}
        </div>
      </section>

      {/* Key Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
          <div className="text-xs font-medium text-[#5A606B] uppercase tracking-wider">
            Prep Sessions
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold font-mono">{sessions.length}</span>
            <span className="text-xs text-[#5A606B]">Saved locally</span>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
          <div className="text-xs font-medium text-[#5A606B] uppercase tracking-wider">
            Completed Labs
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold font-mono">{completedCount}</span>
            <span className="inline-flex items-center gap-1 text-xs text-[#274005] bg-[#EFFAD3] px-2 py-0.5 rounded font-mono">
              <CheckCircle2 className="h-3 w-3" />
              Ready
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
          <div className="text-xs font-medium text-[#5A606B] uppercase tracking-wider">
            Viva Practice
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold font-mono">
              {practicedVivaCount}/{totalVivaQuestions}
            </span>
            <span className="text-xs font-mono text-[#5A606B]">{vivaPercentage}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded bg-[#ECEAE2] overflow-hidden">
            <div
              className="h-full bg-[#131518]"
              style={{ width: `${vivaPercentage}%` }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-[#E2DFD6] bg-white p-4">
          <div className="text-xs font-medium text-[#5A606B] uppercase tracking-wider">
            Weak Topics to Revise
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold font-mono">
              {weakNeedsRevision.length}
            </span>
            <Link
              href="/progress"
              className="text-xs font-medium text-[#141619] underline underline-offset-4 hover:text-[#3F6212]"
            >
              Review
            </Link>
          </div>
        </div>
      </section>

      {sessions.length === 0 ? (
        /* Empty State for new users or cleared workspace */
        <section className="rounded-lg border border-dashed border-[#CBC7BC] bg-white p-10 text-center">
          <BookOpen className="h-8 w-8 mx-auto text-[#5A606B]" />
          <h3 className="font-editorial text-xl font-semibold mt-3">
            No preparation packs yet
          </h3>
          <p className="text-sm text-[#5A606B] mt-1.5 max-w-md mx-auto">
            Upload a text-based PDF lab manual or paste your experiment notes to build your first structured study kit and viva deck.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#23272E]"
            >
              <FilePlus2 className="h-4 w-4 text-[#B7F34D]" />
              Create First Prep Pack
            </Link>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-2 rounded border border-[#D4D0C5] bg-[#FAF9F5] px-4 py-2.5 text-sm font-medium text-[#141619] hover:bg-[#EEEDE7]"
            >
              <RotateCcw className="h-4 w-4" />
              Restore Sample Lab Packs
            </button>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Preparation Sessions */}
          <section className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight">
                Recent Preparation Sessions
              </h3>
              <Link
                href="/sessions"
                className="text-xs font-medium text-[#5A606B] hover:text-[#141619] inline-flex items-center gap-1"
              >
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {sessions.slice(0, 4).map((session) => {
                const qTotal = session.kit.vivaQuestions.length;
                const qDone = session.vivaProgress.completedQuestionIds.length;
                return (
                  <div
                    key={session.id}
                    className="rounded-lg border border-[#E2DFD6] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:border-[#C5C1B5] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#5A606B]">
                          {session.subject}
                        </span>
                        {session.isDemoData && (
                          <span className="rounded border border-[#E2DFD6] bg-[#F6F5F0] px-1.5 py-0.5 font-mono text-[10px] text-[#5A606B]">
                            Sample Demo
                          </span>
                        )}
                        {session.completed && (
                          <span className="rounded border border-[#CBE68E] bg-[#EFFAD3] px-1.5 py-0.5 font-mono text-[10px] text-[#274005]">
                            Completed
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/kit/${session.id}`}
                        className="block font-editorial text-lg font-semibold text-[#141619] hover:underline mt-1 truncate"
                      >
                        {session.title}
                      </Link>
                      <div className="text-xs text-[#5A606B] mt-1">
                        Source: {session.sourceName} · Viva: {qDone}/{qTotal} practiced
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        href={`/kit/${session.id}`}
                        className="rounded border border-[#D4D0C5] bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#141619] hover:bg-[#EEEDE7]"
                      >
                        Study Kit
                      </Link>
                      <Link
                        href={`/viva/${session.id}`}
                        className="rounded bg-[#131518] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#23272E]"
                      >
                        Viva Arena
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right Column: Weak Topics + Recent Activity */}
          <aside className="space-y-6">
            <section className="rounded-lg border border-[#E2DFD6] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold">Weak Topics to Revise</h3>
                <Link
                  href="/progress"
                  className="text-xs text-[#5A606B] hover:text-[#141619]"
                >
                  All
                </Link>
              </div>
              {weakNeedsRevision.length === 0 ? (
                <p className="text-xs text-[#5A606B] leading-relaxed">
                  No missed viva topics right now. Practice in Viva Arena to surface concepts that need another pass.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {weakNeedsRevision.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="rounded border border-[#F0D9B5] bg-[#FEF9EF] p-3"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#7C4A03]">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {item.topicTag}
                      </div>
                      <p className="text-xs text-[#141619] mt-1 line-clamp-2">
                        {item.question}
                      </p>
                      <Link
                        href={`/viva/${item.sessionId}`}
                        className="inline-block text-[11px] font-medium text-[#141619] underline mt-1.5"
                      >
                        Retry in Viva Arena
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-lg border border-[#E2DFD6] bg-white p-4 sm:p-5">
              <h3 className="text-sm font-semibold mb-3">Recent Activity</h3>
              {activity.length === 0 ? (
                <p className="text-xs text-[#5A606B]">No activity recorded yet.</p>
              ) : (
                <ul className="space-y-3">
                  {activity.slice(0, 5).map((entry) => (
                    <li key={entry.id} className="flex items-start gap-2.5">
                      <Clock className="h-3.5 w-3.5 text-[#737985] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-[#141619] leading-snug">
                          {entry.message}
                        </p>
                        <span className="font-mono text-[10px] text-[#737985]">
                          {new Date(entry.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
