"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  RotateCcw,
  Send
} from "lucide-react";
import { PrepSession, VivaDifficulty, VivaEvaluation } from "@/types/labready";
import { evaluateDemoVivaAnswer } from "@/lib/viva/evaluator";
import { useLabReady } from "@/components/providers/LabReadyProvider";
import { SourceProofBadge } from "@/components/ui/SourceProofBadge";

const DIFFICULTY_ORDER: Record<VivaDifficulty, number> = {
  basic: 1,
  intermediate: 2,
  conceptual: 3,
  application: 4
};

export function VivaArenaView({ session }: { session: PrepSession }) {
  const { recordVivaAttempt } = useLabReady();

  const orderedQuestions = useMemo(
    () =>
      [...session.kit.vivaQuestions].sort(
        (a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty]
      ),
    [session.kit.vivaQuestions]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerText, setAnswerText] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [evaluation, setEvaluation] = useState<VivaEvaluation | null>(null);

  const currentQuestion = orderedQuestions[currentIndex];
  const completedCount = session.vivaProgress.completedQuestionIds.length;
  const missedCount = session.vivaProgress.missedQuestionIds.length;

  function selectQuestion(index: number) {
    setCurrentIndex(index);
    setAnswerText("");
    setShowHint(false);
    setRevealed(false);
    setEvaluation(null);
  }

  function handleEvaluate(e: React.FormEvent) {
    e.preventDefault();
    if (!currentQuestion || !answerText.trim()) return;
    const result = evaluateDemoVivaAnswer(currentQuestion, answerText);
    setEvaluation(result);
    recordVivaAttempt({
      sessionId: session.id,
      questionId: currentQuestion.id,
      studentAnswer: answerText.trim(),
      evaluation: result
    });
  }

  function handleRetry() {
    setAnswerText("");
    setEvaluation(null);
    setRevealed(false);
  }

  if (!currentQuestion) {
    return (
      <div className="rounded-lg border border-[#E2DFD6] bg-white p-8 text-center">
        No viva questions found in this preparation pack.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress & Controls Header */}
      <div className="rounded-lg border border-[#23272E] bg-[#131518] text-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#B7F34D]">
            Interactive Viva Practice · {session.subject}
          </div>
          <h2 className="font-editorial text-xl font-semibold mt-1">
            {session.title}
          </h2>
          <p className="text-xs text-[#A5ACB8] mt-1">
            Practiced: {completedCount}/{orderedQuestions.length} · Marked for revision: {missedCount}
          </p>
        </div>

        <Link
          href={`/kit/${session.id}`}
          className="inline-flex items-center gap-2 rounded border border-[#323741] bg-[#1C1F24] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#242830] shrink-0"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#B7F34D]" />
          Back to Prep Kit
        </Link>
      </div>

      {/* Question Stepper */}
      <div className="flex flex-wrap items-center gap-2">
        {orderedQuestions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isMissed = session.vivaProgress.missedQuestionIds.includes(q.id);
          const isDone = session.vivaProgress.completedQuestionIds.includes(q.id);

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => selectQuestion(idx)}
              className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-mono transition-colors ${
                isCurrent
                  ? "border-[#131518] bg-[#131518] text-white"
                  : isMissed
                    ? "border-[#E7D49A] bg-[#FEF8E2] text-[#6B4E08]"
                    : isDone
                      ? "border-[#CBE68E] bg-[#EFFAD3] text-[#274005]"
                      : "border-[#D4D0C5] bg-white text-[#474D57] hover:border-[#131518]"
              }`}
            >
              Q{idx + 1} · {q.difficulty}
            </button>
          );
        })}
      </div>

      {/* Main Question Card */}
      <section className="rounded-lg border border-[#E2DFD6] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#131518] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#B7F34D]">
              Question {currentIndex + 1} of {orderedQuestions.length}
            </span>
            <span className="rounded border border-[#D4D0C5] bg-[#FAF9F5] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#474D57]">
              {currentQuestion.difficulty}
            </span>
          </div>
          <span className="text-xs font-mono text-[#5A606B]">
            Topic: {currentQuestion.topicTag}
          </span>
        </div>

        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#141619] leading-snug">
          {currentQuestion.question}
        </h3>

        {/* Hint & Reveal Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded border border-[#D4D0C5] bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#141619] hover:bg-[#EEEDE7]"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {showHint ? "Hide Hint" : "Show Optional Hint"}
          </button>

          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded border border-[#D4D0C5] bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#141619] hover:bg-[#EEEDE7]"
          >
            <Eye className="h-3.5 w-3.5" />
            {revealed ? "Hide Model Answer" : "Reveal Model Answer"}
          </button>
        </div>

        {showHint && (
          <div className="rounded border border-[#D4D0C5] bg-[#FAF9F5] p-3.5 text-xs text-[#3C414A]">
            <strong className="text-[#141619]">Hint:</strong> {currentQuestion.hint}
          </div>
        )}

        {revealed && !evaluation && (
          <div className="rounded border border-[#CBE68E] bg-[#EFFAD3] p-4 text-sm text-[#141619]">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#274005] mb-1">
              Reference Model Answer
            </div>
            <p className="leading-relaxed">{currentQuestion.modelAnswer}</p>
            <SourceProofBadge citation={currentQuestion.citation} />
          </div>
        )}

        {/* Answer Form */}
        <form onSubmit={handleEvaluate} className="space-y-3">
          <label
            htmlFor="viva-answer"
            className="block text-sm font-medium text-[#141619]"
          >
            Your Viva Answer
          </label>
          <textarea
            id="viva-answer"
            rows={4}
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="Explain your answer clearly in your own words, just like you would to your lab examiner..."
            className="w-full rounded border border-[#D4D0C5] bg-white px-3.5 py-2.5 text-sm text-[#141619] placeholder:text-[#8E94A0] focus:border-[#131518] focus:outline-none leading-relaxed"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-[#5A606B]">
              Practice rubric check only — this is a study aid, not an official examination grade.
            </p>
            <div className="flex items-center gap-2">
              {evaluation && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 rounded border border-[#D4D0C5] bg-white px-3.5 py-2 text-xs font-medium text-[#141619] hover:bg-[#FAF9F5]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry Question
                </button>
              )}
              <button
                type="submit"
                disabled={!answerText.trim()}
                className="inline-flex items-center gap-2 rounded bg-[#B7F34D] px-4 py-2 text-xs font-semibold text-[#131518] hover:bg-[#A6E637] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                Check Answer
              </button>
            </div>
          </div>
        </form>

        {/* Rubric Feedback */}
        {evaluation && (
          <div className="border-t border-[#E2DFD6] pt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {evaluation.outcome === "correct" ? (
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#CBE68E] bg-[#EFFAD3] px-3 py-1 text-xs font-semibold text-[#274005]">
                    <CheckCircle2 className="h-4 w-4" />
                    Strong Answer
                  </span>
                ) : evaluation.outcome === "partial" ? (
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#E7D49A] bg-[#FEF8E2] px-3 py-1 text-xs font-semibold text-[#6B4E08]">
                    <AlertCircle className="h-4 w-4" />
                    Partially Covered — Needs Key Detail
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-800">
                    <AlertCircle className="h-4 w-4" />
                    Needs Revision — Marked in Weak Topics
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-[#5A606B]">
                {evaluation.sourcePage
                  ? `Reference: Page ${evaluation.sourcePage}`
                  : "Not found in uploaded material"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded border border-[#CBE68E] bg-[#F7FCEB] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#274005] mb-2">
                  What Was Correct
                </h4>
                {evaluation.correctPoints.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-[#141619] list-disc pl-4">
                    {evaluation.correctPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#5A606B]">
                    Core rubric points were not yet detected in this response.
                  </p>
                )}
              </div>

              <div className="rounded border border-[#E7D49A] bg-[#FEF9EF] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B4E08] mb-2">
                  Missing Important Points
                </h4>
                {evaluation.missingPoints.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-[#141619] list-disc pl-4">
                    {evaluation.missingPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#274005]">
                    All key rubric points were covered!
                  </p>
                )}
              </div>
            </div>

            <div className="rounded border border-[#E2DFD6] bg-[#FAF9F5] p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5A606B] mb-1.5">
                Better Example Answer
              </h4>
              <p className="text-sm text-[#141619] leading-relaxed">
                {evaluation.betterAnswer}
              </p>
              <SourceProofBadge citation={currentQuestion.citation} />
            </div>

            <div className="flex justify-end">
              {currentIndex < orderedQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => selectQuestion(currentIndex + 1)}
                  className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-white hover:bg-[#23272E]"
                >
                  Next Question
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  href="/progress"
                  className="inline-flex items-center gap-2 rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-white hover:bg-[#23272E]"
                >
                  View Weak-Topic Summary
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
