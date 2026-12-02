"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mic } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useLabReady } from "@/components/providers/LabReadyProvider";
import { VivaArenaView } from "@/components/viva/VivaArenaView";

export default function VivaIndexPage() {
  const { sessions, hydrated } = useLabReady();

  if (!hydrated) {
    return (
      <AppShell title="Viva Arena" subtitle="Loading practice sessions...">
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-8 text-sm text-[#5A606B]">
          Loading Viva Arena...
        </div>
      </AppShell>
    );
  }

  if (sessions.length === 0) {
    return (
      <AppShell
        title="Viva Arena"
        subtitle="Interactive one-question-at-a-time laboratory oral defense practice."
      >
        <div className="rounded-lg border border-dashed border-[#CBC7BC] bg-white p-10 text-center space-y-3">
          <Mic className="h-8 w-8 mx-auto text-[#5A606B]" />
          <h2 className="font-editorial text-xl font-semibold">
            No preparation packs available yet
          </h2>
          <p className="text-sm text-[#5A606B] max-w-md mx-auto">
            Create a preparation pack first so Viva Arena can generate source-grounded questions for your experiment.
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2.5 text-xs font-semibold text-[#B7F34D]"
          >
            Create Prep Pack <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </AppShell>
    );
  }

  const activeSession = sessions[0];

  return (
    <AppShell
      title="Viva Arena"
      subtitle="Answer one question at a time, check rubric feedback, and revise weak points."
    >
      <div className="space-y-6">
        {sessions.length > 1 && (
          <div className="rounded-lg border border-[#E2DFD6] bg-white p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#5A606B]">
              Practicing latest pack: <strong className="text-[#141619]">{activeSession.title}</strong>
            </span>
            <div className="flex flex-wrap gap-2">
              {sessions.slice(0, 4).map((s) => (
                <Link
                  key={s.id}
                  href={`/viva/${s.id}`}
                  className={`rounded border px-2.5 py-1 text-xs ${
                    s.id === activeSession.id
                      ? "border-[#131518] bg-[#131518] text-white"
                      : "border-[#D4D0C5] bg-[#FAF9F5] text-[#141619] hover:border-[#131518]"
                  }`}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        )}
        <VivaArenaView session={activeSession} />
      </div>
    </AppShell>
  );
}
