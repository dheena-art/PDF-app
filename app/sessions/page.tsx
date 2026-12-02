"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Edit3,
  FilePlus2,
  Mic,
  Search,
  Trash2,
  X
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useLabReady } from "@/components/providers/LabReadyProvider";

export default function SavedSessionsPage() {
  const { sessions, renameSession, deleteSession } = useLabReady();
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");

  const subjects = useMemo(
    () => Array.from(new Set(sessions.map((s) => s.subject))).sort(),
    [sessions]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter((s) => {
      if (subjectFilter && s.subject !== subjectFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.subject.toLowerCase().includes(q) ||
        s.experimentName.toLowerCase().includes(q)
      );
    });
  }, [sessions, query, subjectFilter]);

  function startRename(id: string, currentTitle: string) {
    setEditingId(id);
    setDraftTitle(currentTitle);
  }

  function saveRename(id: string) {
    if (draftTitle.trim()) {
      renameSession(id, draftTitle);
    }
    setEditingId(null);
  }

  return (
    <AppShell
      title="Saved Preparation Packs"
      subtitle="Search by subject, rename sessions, reopen study kits, or continue practicing viva questions."
      actions={
        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded bg-[#B7F34D] px-3.5 py-2 text-xs font-semibold text-[#131518] hover:bg-[#A6E637]"
        >
          <FilePlus2 className="h-3.5 w-3.5" />
          New Prep Pack
        </Link>
      }
    >
      <div className="space-y-5">
        {/* Search & Filter Bar */}
        <div className="rounded-lg border border-[#E2DFD6] bg-white p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#737985] absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by experiment name or subject..."
              className="w-full rounded border border-[#D4D0C5] pl-9 pr-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
            />
          </div>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter by subject"
            className="rounded border border-[#D4D0C5] bg-white px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
          >
            <option value="">All Subjects</option>
            {subjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </div>

        {/* Sessions List */}
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#CBC7BC] bg-white p-10 text-center space-y-3">
            <p className="text-sm text-[#5A606B]">
              {sessions.length === 0
                ? "You have no saved preparation packs yet."
                : "No preparation packs match your search filter."}
            </p>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-[#B7F34D]"
            >
              Create Preparation Pack
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((session) => {
              const isEditing = editingId === session.id;
              return (
                <div
                  key={session.id}
                  className="rounded-lg border border-[#E2DFD6] bg-white p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#5A606B]">
                        {session.subject}
                      </span>
                      {session.isDemoData && (
                        <span className="rounded border border-[#E2DFD6] bg-[#F6F5F0] px-1.5 py-0.5 font-mono text-[10px] text-[#5A606B]">
                          Demo
                        </span>
                      )}
                      {session.completed && (
                        <span className="rounded border border-[#CBE68E] bg-[#EFFAD3] px-1.5 py-0.5 font-mono text-[10px] text-[#274005]">
                          Completed
                        </span>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={draftTitle}
                          onChange={(e) => setDraftTitle(e.target.value)}
                          className="rounded border border-[#131518] px-2.5 py-1 text-sm w-full max-w-md focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => saveRename(session.id)}
                          aria-label="Save name"
                          className="p-1.5 rounded bg-[#131518] text-[#B7F34D]"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          aria-label="Cancel rename"
                          className="p-1.5 rounded border border-[#D4D0C5] text-[#5A606B]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <Link
                        href={`/kit/${session.id}`}
                        className="block font-editorial text-lg font-semibold text-[#141619] hover:underline mt-1"
                      >
                        {session.title}
                      </Link>
                    )}

                    <div className="text-xs text-[#5A606B] mt-1">
                      Source: {session.sourceName} · Updated{" "}
                      {new Date(session.updatedAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Link
                      href={`/kit/${session.id}`}
                      className="rounded border border-[#D4D0C5] bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#141619] hover:bg-[#EEEDE7]"
                    >
                      Open Kit
                    </Link>
                    <Link
                      href={`/viva/${session.id}`}
                      className="inline-flex items-center gap-1.5 rounded bg-[#131518] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#23272E]"
                    >
                      <Mic className="h-3.5 w-3.5 text-[#B7F34D]" />
                      Practice
                    </Link>
                    <button
                      type="button"
                      onClick={() => startRename(session.id, session.title)}
                      title="Rename pack"
                      className="rounded border border-[#D4D0C5] bg-white p-1.5 text-[#5A606B] hover:text-[#141619]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSession(session.id)}
                      title="Delete pack"
                      className="rounded border border-[#D4D0C5] bg-white p-1.5 text-[#5A606B] hover:text-red-700 hover:border-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
