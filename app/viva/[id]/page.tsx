"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { useLabReady } from "@/components/providers/LabReadyProvider";
import { VivaArenaView } from "@/components/viva/VivaArenaView";

function VivaSessionContent() {
  const params = useParams<{ id: string }>();
  const { sessions, hydrated } = useLabReady();
  const session = sessions.find((s) => s.id === params.id);

  if (!hydrated) {
    return (
      <AppShell title="Viva Arena" subtitle="Loading session...">
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-8 text-sm text-[#5A606B]">
          Loading Viva Arena...
        </div>
      </AppShell>
    );
  }

  if (!session) {
    return (
      <AppShell
        title="Viva Session Not Found"
        subtitle="Select another preparation session to practice."
      >
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-8 text-center space-y-3">
          <p className="text-sm text-[#5A606B]">
            We could not find that preparation pack.
          </p>
          <Link
            href="/sessions"
            className="inline-block rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-white"
          >
            Browse Saved Sessions
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Viva Arena"
      subtitle={`Practicing ${session.title} (${session.subject})`}
    >
      <VivaArenaView session={session} />
    </AppShell>
  );
}

export default function VivaSessionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F5F0] p-8 text-sm text-[#5A606B]">
          Loading Viva Arena...
        </div>
      }
    >
      <VivaSessionContent />
    </Suspense>
  );
}
