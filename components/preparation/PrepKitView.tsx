"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  FlaskConical,
  ListChecks,
  Mic,
  Sigma,
  Wrench
} from "lucide-react";
import { PrepSession } from "@/types/labready";
import { SourceProofBadge } from "@/components/ui/SourceProofBadge";
import { useLabReady } from "@/components/providers/LabReadyProvider";

export function PrepKitView({ session }: { session: PrepSession }) {
  const { toggleSessionComplete, settings } = useLabReady();
  const { kit } = session;

  return (
    <div className="space-y-6">
      {/* Top Meta & Demo Label */}
      <div className="rounded-lg border border-[#E2DFD6] bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#5A606B]">
              {session.subject}
            </span>
            <span className="rounded border border-[#E2DFD6] bg-[#F6F5F0] px-2 py-0.5 font-mono text-[11px] text-[#474D57]">
              {session.explanationStyle}
            </span>
            <span className="rounded border border-[#E2DFD6] bg-[#F6F5F0] px-2 py-0.5 font-mono text-[11px] text-[#474D57]">
              {session.prepDepth}
            </span>
            {session.isDemoData && (
              <span className="rounded border border-[#E7D49A] bg-[#FEF8E2] px-2 py-0.5 font-mono text-[11px] text-[#6B4E08]">
                Demo / Sample Kit
              </span>
            )}
          </div>
          <div className="text-xs text-[#5A606B]">
            Source: <strong className="text-[#141619]">{session.sourceName}</strong> ({session.pageCount} page{session.pageCount === 1 ? "" : "s"})
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleSessionComplete(session.id)}
            className={`inline-flex items-center gap-1.5 rounded border px-3 py-2 text-xs font-medium transition-colors ${
              session.completed
                ? "border-[#CBE68E] bg-[#EFFAD3] text-[#274005]"
                : "border-[#D4D0C5] bg-[#FAF9F5] text-[#141619] hover:bg-[#EEEDE7]"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {session.completed ? "Marked Complete" : "Mark as Completed"}
          </button>

          <Link
            href={`/viva/${session.id}`}
            className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-white hover:bg-[#23272E]"
          >
            <Mic className="h-3.5 w-3.5 text-[#B7F34D]" />
            Enter Viva Arena
          </Link>
        </div>
      </div>

      {/* Section Jump Bar */}
      <nav
        aria-label="Preparation kit sections"
        className="flex flex-wrap gap-2 rounded-lg border border-[#E2DFD6] bg-[#FAF9F5] p-3"
      >
        {[
          { id: "overview", label: "1. Overview" },
          { id: "concepts", label: "2. Concepts" },
          { id: "apparatus", label: "3. Apparatus" },
          { id: "procedure", label: "4. Procedure" },
          { id: "formulas", label: "5. Formulas" },
          { id: "important", label: "6. Important Points" },
          { id: "viva", label: "7. Viva Questions" }
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="rounded border border-[#D4D0C5] bg-white px-2.5 py-1 text-xs font-medium text-[#3C414A] hover:border-[#131518] hover:text-[#141619]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* 1. Experiment Overview */}
      <section id="overview" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
          <FlaskConical className="h-4 w-4 text-[#141619]" />
          01 · Experiment Overview
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded border border-[#ECEAE2] bg-[#FAF9F5] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A606B]">
              What is this experiment?
            </h3>
            <p className="text-sm text-[#141619] mt-2 leading-relaxed">
              {kit.overview.whatIsIt}
            </p>
          </div>
          <div className="rounded border border-[#ECEAE2] bg-[#FAF9F5] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A606B]">
              Why is it performed?
            </h3>
            <p className="text-sm text-[#141619] mt-2 leading-relaxed">
              {kit.overview.whyPerformed}
            </p>
          </div>
          <div className="rounded border border-[#ECEAE2] bg-[#FAF9F5] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A606B]">
              Basic Concept
            </h3>
            <p className="text-sm text-[#141619] mt-2 leading-relaxed">
              {kit.overview.basicConcept}
            </p>
          </div>
        </div>
        {kit.overview.citations.map((c) => (
          <SourceProofBadge
            key={c.id}
            citation={c}
            defaultExpanded={settings.showSourceProofDetails}
          />
        ))}
      </section>

      {/* 2. Important Concepts */}
      <section id="concepts" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
          <BookMarked className="h-4 w-4 text-[#141619]" />
          02 · Important Concepts
        </div>
        <div className="space-y-4">
          {kit.concepts.map((concept) => (
            <div
              key={concept.id}
              className="rounded border border-[#E2DFD6] bg-[#FAF9F5] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-lg font-semibold text-[#141619]">
                  {concept.term}
                </h3>
                {concept.citation.isAiElaboration && (
                  <span className="font-mono text-[10px] uppercase tracking-wider rounded border border-[#D4D0C5] bg-white px-2 py-0.5 text-[#5A606B]">
                    AI Study Explanation
                  </span>
                )}
              </div>
              <p className="text-sm text-[#2A2E35] mt-1.5 leading-relaxed">
                {concept.explanation}
              </p>
              <p className="text-xs text-[#5A606B] mt-2">
                <strong className="text-[#141619]">Example:</strong> {concept.example}
              </p>
              <SourceProofBadge citation={concept.citation} />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Apparatus & Materials */}
      <section id="apparatus" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
          <Wrench className="h-4 w-4 text-[#141619]" />
          03 · Apparatus &amp; Materials
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {kit.apparatus.map((item) => (
            <div
              key={item.id}
              className="rounded border border-[#E2DFD6] bg-[#FAF9F5] p-4"
            >
              <div className="text-sm font-semibold text-[#141619]">
                {item.name}
              </div>
              <p className="text-xs text-[#5A606B] mt-1 leading-relaxed">
                {item.purpose}
              </p>
              <SourceProofBadge citation={item.citation} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Procedure */}
      <section id="procedure" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
          <ListChecks className="h-4 w-4 text-[#141619]" />
          04 · Procedure
        </div>
        <ol className="space-y-3">
          {kit.procedure.map((step) => (
            <li
              key={step.stepNumber}
              className={`rounded border p-4 ${
                step.sourceSupported
                  ? "border-[#E2DFD6] bg-[#FAF9F5]"
                  : "border-[#E7D49A] bg-[#FEF8E2]"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#131518] font-mono text-xs font-semibold text-white">
                  {step.stepNumber}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#141619] leading-relaxed">
                    {step.instruction}
                  </p>
                  {!step.sourceSupported && step.note && (
                    <p className="mt-1 font-mono text-[11px] text-[#6B4E08]">
                      {step.note}
                    </p>
                  )}
                  <SourceProofBadge citation={step.citation} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Formulas & Calculations */}
      <section id="formulas" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
          <Sigma className="h-4 w-4 text-[#141619]" />
          05 · Formulas &amp; Calculations
        </div>
        <div className="space-y-4">
          {kit.formulas.map((f) => (
            <div
              key={f.id}
              className="rounded border border-[#E2DFD6] bg-[#FAF9F5] p-4"
            >
              <div className="text-sm font-semibold text-[#141619]">{f.title}</div>
              <div className="mt-2 rounded border border-[#23272E] bg-[#131518] px-4 py-3 font-code text-sm text-[#B7F34D] overflow-x-auto">
                {f.expression}
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {f.symbols.map((s) => (
                  <div key={s.symbol} className="text-xs text-[#3C414A]">
                    <span className="font-mono font-semibold text-[#141619]">
                      {s.symbol}
                    </span>{" "}
                    — {s.meaning}
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs text-[#5A606B]">
                <strong className="text-[#141619]">Units:</strong> {f.units}
              </div>
              <SourceProofBadge citation={f.citation} />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Important Points */}
      <section id="important" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
          <AlertTriangle className="h-4 w-4 text-[#141619]" />
          06 · Important Points &amp; Lab Precautions
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded border border-[#E2DFD6] bg-[#FAF9F5] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A606B] mb-2">
              Frequently Confused
            </h3>
            <ul className="space-y-2 text-xs text-[#141619] leading-relaxed list-disc pl-4">
              {kit.importantPoints.frequentlyConfused.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-[#F0D9B5] bg-[#FEF9EF] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7C4A03] mb-2">
              Common Mistakes
            </h3>
            <ul className="space-y-2 text-xs text-[#141619] leading-relaxed list-disc pl-4">
              {kit.importantPoints.commonMistakes.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-[#CBE68E] bg-[#EFFAD3] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#274005] mb-2">
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-xs text-[#141619] leading-relaxed list-disc pl-4">
              {kit.importantPoints.keyTakeaways.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Viva Questions Preview */}
      <section id="viva" className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            <Mic className="h-4 w-4 text-[#141619]" />
            07 · Viva Questions ({kit.vivaQuestions.length})
          </div>
          <Link
            href={`/viva/${session.id}`}
            className="inline-flex items-center gap-2 rounded bg-[#B7F34D] px-3.5 py-2 text-xs font-semibold text-[#131518] hover:bg-[#A6E637]"
          >
            Practice Interactive Viva
          </Link>
        </div>

        <div className="space-y-3">
          {kit.vivaQuestions.map((q, idx) => (
            <details
              key={q.id}
              className="rounded border border-[#E2DFD6] bg-[#FAF9F5] p-4 group"
            >
              <summary className="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#5A606B]">
                    Q{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[#141619]">
                    {q.question}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider rounded border border-[#D4D0C5] bg-white px-2 py-0.5 text-[#474D57]">
                  {q.difficulty}
                </span>
              </summary>
              <div className="mt-3 pt-3 border-t border-[#E2DFD6] text-sm text-[#2A2E35] leading-relaxed">
                <strong className="text-[#141619]">Model Answer:</strong>{" "}
                {q.modelAnswer}
                <SourceProofBadge citation={q.citation} />
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
