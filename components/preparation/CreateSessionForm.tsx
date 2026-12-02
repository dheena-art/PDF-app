"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  FileUp,
  Loader2,
  Sparkles
} from "lucide-react";
import {
  ENGINEERING_SUBJECTS,
  EXPLANATION_STYLE_OPTIONS,
  PREP_DEPTH_OPTIONS,
  createNewDemoSession
} from "@/lib/data/demoPacks";
import { validatePdfFile, validatePrepSessionInput } from "@/lib/validation/prep";
import { useLabReady } from "@/components/providers/LabReadyProvider";
import { ExplanationStyle, PrepDepth } from "@/types/labready";

const SAMPLE_PASTED_NOTES = `Aim: To study the charging and discharging characteristics of an RC circuit and determine its time constant (tau = R * C).
Apparatus: DC Power Supply (10 V), Resistor (100 kOhm), Capacitor (100 uF), SPDT switch, Digital Voltmeter, Stopwatch.
Procedure: Connect R and C in series with the DC source through a two-way switch. Close switch to charge capacitor and note voltage across C every 5 seconds. Flip switch to discharge through R and record decaying voltage.`;

export function CreateSessionForm() {
  const router = useRouter();
  const { addSession, settings } = useLabReady();

  const [subject, setSubject] = useState(ENGINEERING_SUBJECTS[0]);
  const [experimentName, setExperimentName] = useState("");
  const [inputMode, setInputMode] = useState<"pdf" | "notes">("pdf");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [fileWarning, setFileWarning] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [explanationStyle, setExplanationStyle] = useState<ExplanationStyle>(
    settings.defaultStyle
  );
  const [prepDepth, setPrepDepth] = useState<PrepDepth>(settings.defaultDepth);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setPdfFile(file);
    setFileWarning(null);

    if (!file) return;
    const check = validatePdfFile(file);
    if (!check.valid && check.error) {
      setErrors((prev) => ({ ...prev, file: check.error! }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.file;
        return next;
      });
      if (check.warning) setFileWarning(check.warning);
    }
  }

  function handleLoadSample() {
    setSubject("Electronic Devices & Circuits");
    setExperimentName("RC Circuit Charging & Discharging Time Constant");
    setInputMode("notes");
    setNotes(SAMPLE_PASTED_NOTES);
    setErrors({});
    setFileWarning(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validation = validatePrepSessionInput({
      subject,
      experimentName,
      inputMode,
      file: pdfFile,
      notes
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsGenerating(true);

    // Brief realistic demo processing delay
    await new Promise((r) => setTimeout(r, 650));

    const newSession = createNewDemoSession({
      subject,
      experimentName,
      sourceType: inputMode,
      sourceName:
        inputMode === "pdf" && pdfFile ? pdfFile.name : "Pasted Lab Notes",
      notesPreview:
        inputMode === "notes"
          ? notes
          : `Uploaded PDF file: ${pdfFile?.name ?? "lab_manual.pdf"}`,
      explanationStyle,
      prepDepth
    });

    addSession(newSession);
    setIsGenerating(false);
    router.push(`/kit/${newSession.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honest Milestone 1 Notice */}
      <div className="rounded-lg border border-[#D4D0C5] bg-[#FAF9F5] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-xs text-[#3C414A] leading-relaxed">
          <strong className="text-[#141619]">Milestone 1 Demo Generation:</strong>{" "}
          This form validates your inputs and builds an interactive sample Preparation Kit saved to your browser. Real PDF page extraction (PDF.js) and Gemini AI grounding are added in Milestones 2 &amp; 3.
        </div>
        <button
          type="button"
          onClick={handleLoadSample}
          className="shrink-0 rounded border border-[#131518] bg-white px-3 py-1.5 text-xs font-medium text-[#131518] hover:bg-[#EEEDE7]"
        >
          Fill Sample Experiment
        </button>
      </div>

      {/* Step 1: Subject & Experiment */}
      <section className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A606B]">
          01 · Experiment Context
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-medium text-[#141619] mb-1.5"
            >
              Engineering Subject
            </label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded border border-[#D4D0C5] bg-white px-3 py-2 text-sm text-[#141619] focus:border-[#131518] focus:outline-none"
            >
              {ENGINEERING_SUBJECTS.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
            {errors.subject && (
              <p className="mt-1 text-xs text-red-700">{errors.subject}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="experimentName"
              className="block text-sm font-medium text-[#141619] mb-1.5"
            >
              Experiment or Topic Name
            </label>
            <input
              id="experimentName"
              type="text"
              value={experimentName}
              onChange={(e) => setExperimentName(e.target.value)}
              placeholder="e.g., Verification of Kirchhoff's Voltage Law"
              className="w-full rounded border border-[#D4D0C5] bg-white px-3 py-2 text-sm text-[#141619] placeholder:text-[#8E94A0] focus:border-[#131518] focus:outline-none"
            />
            {errors.experimentName && (
              <p className="mt-1 text-xs text-red-700">{errors.experimentName}</p>
            )}
          </div>
        </div>
      </section>

      {/* Step 2: Material Upload or Pasted Notes */}
      <section className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A606B]">
            02 · Source Material
          </div>
          <div className="inline-flex rounded border border-[#D4D0C5] bg-[#F6F5F0] p-0.5">
            <button
              type="button"
              onClick={() => setInputMode("pdf")}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-xs font-medium transition-colors ${
                inputMode === "pdf"
                  ? "bg-[#131518] text-white"
                  : "text-[#5A606B] hover:text-[#141619]"
              }`}
            >
              <FileUp className="h-3.5 w-3.5" />
              Upload PDF
            </button>
            <button
              type="button"
              onClick={() => setInputMode("notes")}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-xs font-medium transition-colors ${
                inputMode === "notes"
                  ? "bg-[#131518] text-white"
                  : "text-[#5A606B] hover:text-[#141619]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Paste Notes
            </button>
          </div>
        </div>

        {inputMode === "pdf" ? (
          <div>
            <label
              htmlFor="pdf-upload"
              className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D4D0C5] bg-[#FAF9F5] px-6 py-8 text-center cursor-pointer hover:border-[#131518] transition-colors"
            >
              <FileUp className="h-7 w-7 text-[#5A606B]" />
              <span className="mt-2 text-sm font-medium text-[#141619]">
                {pdfFile ? pdfFile.name : "Choose a text-based PDF lab manual"}
              </span>
              <span className="mt-1 text-xs text-[#5A606B]">
                PDF only · Max 10 MB · Scanned image-only PDFs are flagged clearly
              </span>
              <input
                id="pdf-upload"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {pdfFile && !errors.file && (
              <div className="mt-2 flex items-center gap-2 text-xs text-[#274005] bg-[#EFFAD3] border border-[#CBE68E] rounded px-3 py-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Validated <strong>{pdfFile.name}</strong> ({(pdfFile.size / 1024).toFixed(1)} KB)
                </span>
              </div>
            )}

            {fileWarning && (
              <div className="mt-2 flex items-start gap-2 text-xs text-[#6B4E08] bg-[#FEF8E2] border border-[#E7D49A] rounded px-3 py-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{fileWarning}</span>
              </div>
            )}

            {errors.file && (
              <div className="mt-2 flex items-start gap-2 text-xs text-red-800 bg-red-50 border border-red-200 rounded px-3 py-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errors.file}</span>
              </div>
            )}
          </div>
        ) : (
          <div>
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-[#141619] mb-1.5"
            >
              Paste Lab Manual Text or Lecture Notes
            </label>
            <textarea
              id="notes"
              rows={6}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste the Aim, Apparatus, Procedure, and Formula section from your manual..."
              className="w-full rounded border border-[#D4D0C5] bg-white px-3 py-2.5 text-sm text-[#141619] placeholder:text-[#8E94A0] focus:border-[#131518] focus:outline-none font-sans leading-relaxed"
            />
            <div className="mt-1 flex justify-between text-xs text-[#5A606B]">
              <span>Minimum 30 characters</span>
              <span className="font-mono">{notes.trim().length} chars</span>
            </div>
            {errors.notes && (
              <p className="mt-1 text-xs text-red-700">{errors.notes}</p>
            )}
          </div>
        )}
      </section>

      {/* Step 3: Explanation Style & Preparation Depth */}
      <section className="rounded-lg border border-[#E2DFD6] bg-white p-5 sm:p-6 space-y-5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A606B]">
          03 · Study Preferences
        </div>

        <div>
          <label className="block text-sm font-medium text-[#141619] mb-2">
            Explanation Language &amp; Style
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {EXPLANATION_STYLE_OPTIONS.map((opt) => {
              const selected = explanationStyle === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setExplanationStyle(opt.value)}
                  className={`text-left rounded border p-3.5 transition-colors ${
                    selected
                      ? "border-[#131518] bg-[#131518] text-white"
                      : "border-[#D4D0C5] bg-[#FAF9F5] text-[#141619] hover:border-[#8E94A0]"
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div
                    className={`text-xs mt-1 leading-snug ${
                      selected ? "text-[#C0C6D0]" : "text-[#5A606B]"
                    }`}
                  >
                    {opt.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#141619] mb-2">
            Preparation Depth
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PREP_DEPTH_OPTIONS.map((opt) => {
              const selected = prepDepth === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPrepDepth(opt.value)}
                  className={`text-left rounded border p-3.5 transition-colors ${
                    selected
                      ? "border-[#131518] bg-[#EFFAD3] text-[#141619]"
                      : "border-[#D4D0C5] bg-[#FAF9F5] text-[#141619] hover:border-[#8E94A0]"
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div className="text-xs text-[#474D57] mt-1 leading-snug">
                    {opt.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <p className="text-xs text-[#5A606B]">
          Saved automatically in browser storage so you can reopen or practice later.
        </p>
        <button
          type="submit"
          disabled={isGenerating}
          className="inline-flex items-center justify-center gap-2 rounded bg-[#B7F34D] px-5 py-3 text-sm font-semibold text-[#131518] hover:bg-[#A6E637] disabled:opacity-60 transition-colors"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Building Preparation Kit...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Preparation Kit
            </>
          )}
        </button>
      </div>
    </form>
  );
}
