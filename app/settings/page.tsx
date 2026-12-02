"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Shield, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useLabReady } from "@/components/providers/LabReadyProvider";
import {
  EXPLANATION_STYLE_OPTIONS,
  PREP_DEPTH_OPTIONS
} from "@/lib/data/demoPacks";
import { ExplanationStyle, PrepDepth } from "@/types/labready";

export default function SettingsPage() {
  const {
    profile,
    settings,
    updateProfile,
    updateSettings,
    resetDemoData,
    clearAllUserData
  } = useLabReady();

  const [name, setName] = useState(profile.name);
  const [semester, setSemester] = useState(profile.semester);
  const [branch, setBranch] = useState(profile.branch);
  const [defaultStyle, setDefaultStyle] = useState<ExplanationStyle>(
    settings.defaultStyle
  );
  const [defaultDepth, setDefaultDepth] = useState<PrepDepth>(
    settings.defaultDepth
  );
  const [showProof, setShowProof] = useState(settings.showSourceProofDetails);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({ name: name.trim() || profile.name, semester, branch });
    updateSettings({
      defaultStyle,
      defaultDepth,
      showSourceProofDetails: showProof
    });
    setSavedMsg("Preferences saved to browser storage.");
    setTimeout(() => setSavedMsg(null), 2500);
  }

  return (
    <AppShell
      title="Settings & Privacy"
      subtitle="Manage your default study preferences, browser storage, and data transparency."
    >
      <div className="space-y-6">
        <form
          onSubmit={handleSave}
          className="rounded-lg border border-[#E2DFD6] bg-white p-6 space-y-5"
        >
          <div className="font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            Student Profile &amp; Study Defaults
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                Student Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded border border-[#D4D0C5] px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                Semester
              </label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full rounded border border-[#D4D0C5] px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                Branch
              </label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full rounded border border-[#D4D0C5] px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                Default Explanation Style
              </label>
              <select
                value={defaultStyle}
                onChange={(e) =>
                  setDefaultStyle(e.target.value as ExplanationStyle)
                }
                className="w-full rounded border border-[#D4D0C5] bg-white px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              >
                {EXPLANATION_STYLE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                Default Preparation Depth
              </label>
              <select
                value={defaultDepth}
                onChange={(e) => setDefaultDepth(e.target.value as PrepDepth)}
                className="w-full rounded border border-[#D4D0C5] bg-white px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              >
                {PREP_DEPTH_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-[#141619]">
            <input
              type="checkbox"
              checked={showProof}
              onChange={(e) => setShowProof(e.target.checked)}
              className="h-4 w-4 accent-[#131518]"
            />
            Expand Source Proof citation snippets by default in Prep Kits
          </label>

          {savedMsg && (
            <div className="flex items-center gap-2 rounded border border-[#CBE68E] bg-[#EFFAD3] px-3 py-2 text-xs text-[#274005]">
              <CheckCircle2 className="h-4 w-4" />
              {savedMsg}
            </div>
          )}

          <button
            type="submit"
            className="rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-[#B7F34D] hover:bg-[#23272E]"
          >
            Save Preferences
          </button>
        </form>

        {/* Privacy & Data Controls */}
        <section className="rounded-lg border border-[#E2DFD6] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            <Shield className="h-4 w-4 text-[#141619]" />
            Data Storage &amp; Privacy
          </div>
          <p className="text-sm text-[#3C414A] leading-relaxed">
            In Milestone 1, all preparation packs, viva attempts, and profile settings are stored locally inside your browser&apos;s <code className="font-mono text-xs bg-[#F6F5F0] px-1 py-0.5 rounded">localStorage</code>. Nothing is sent to external AI servers yet. When Gemini API integration is added in Milestone 3, requests will run through secure server-side API routes without exposing keys in browser code.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setSavedMsg("Sample engineering lab packs restored.");
              }}
              className="inline-flex items-center gap-2 rounded border border-[#D4D0C5] bg-[#FAF9F5] px-3.5 py-2 text-xs font-medium text-[#141619] hover:bg-[#EEEDE7]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Sample Demo Packs
            </button>

            <button
              type="button"
              onClick={() => {
                clearAllUserData();
                setSavedMsg("All saved preparation packs cleared.");
              }}
              className="inline-flex items-center gap-2 rounded border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear All Local Sessions
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
