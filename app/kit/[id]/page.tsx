"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FilePlus2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PrepKitView } from "@/components/preparation/PrepKitView";
import { useLabReady } from "@/components/providers/LabReadyProvider";

function PrepKitContent() {
  const params = useParams<{ id: string }>();
  const { sessions, hydrated } = useLabReady();

  const session = sessions.find((s) => s.id === params.id);

  if (!hydrated) {
    return (
      <AppShell title="Loading Preparation Kit..." subtitle="Reading saved session...">
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-8 text-sm text-[#5A606B]">
          Loading preparation pack...
        </div>
      </AppShell>
    );
  }

  if (!session) {
    return (
      <AppShell
        title="Preparation Pack Not Found"
        subtitle="This session may have been deleted or cleared from browser storage."
      >
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-8 text-center space-y-4">
          <p className="text-sm text-[#5A606B]">
            Choose an existing session or create a new preparation pack.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/sessions"
              className="rounded border border-[#D4D0C5] bg-[#FAF9F5] px-4 py-2 text-xs font-medium text-[#141619]"
            >
              View Saved Sessions
            </Link>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-[#B7F34D]"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              Create New Pack
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={session.title} subtitle={session.experimentName}>
      <PrepKitView session={session} />
    </AppShell>
  );
}

export default function PrepKitPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F5F0] p-8 text-sm text-[#5A606B]">
          Loading preparation pack...
        </div>
      }
    >
      <PrepKitContent />
    </Suspense>
  );
}
