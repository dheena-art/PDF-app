"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  FileUp,
  XCircle
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { FileValidationResult, validatePdfFile } from "@/lib/validation/prep";

export default function UploadInspectorPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validation, setValidation] = useState<FileValidationResult | null>(null);
  const [simulatedScanCheck, setSimulatedScanCheck] = useState<
    "idle" | "text-pdf" | "scanned-pdf"
  >("idle");

  function handleInspect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    const res = validatePdfFile(file);
    setValidation(res);
    if (!res.valid) {
      setSimulatedScanCheck("idle");
    } else if (res.warning) {
      setSimulatedScanCheck("scanned-pdf");
    } else {
      setSimulatedScanCheck("text-pdf");
    }
  }

  return (
    <AppShell
      title="PDF Upload & Document Inspector"
      subtitle="Check whether your lab manual PDF meets size, type, and text-readiness requirements."
      actions={
        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded bg-[#B7F34D] px-3.5 py-2 text-xs font-semibold text-[#131518] hover:bg-[#A6E637]"
        >
          Go to Create Prep Pack
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="space-y-6">
        <section className="rounded-lg border border-[#E2DFD6] bg-white p-6 space-y-4">
          <div className="font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            File Validation &amp; Scanned Document Check
          </div>
          <p className="text-sm text-[#5A606B] leading-relaxed">
            LabReady supports text-based PDF files up to 10 MB. In Milestone 2, PDF.js will extract text page by page while preserving exact page numbers for Source Proof. Use this interface to test file validation now.
          </p>

          <label
            htmlFor="inspector-file"
            className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D4D0C5] bg-[#FAF9F5] px-6 py-10 text-center cursor-pointer hover:border-[#131518]"
          >
            <FileUp className="h-8 w-8 text-[#5A606B]" />
            <span className="mt-2 text-sm font-semibold text-[#141619]">
              {selectedFile ? selectedFile.name : "Select any file to validate"}
            </span>
            <span className="mt-1 text-xs text-[#5A606B]">
              Try a valid .pdf, an unsupported file (.png/.docx), or a file with &ldquo;scan&rdquo; in its name
            </span>
            <input
              id="inspector-file"
              type="file"
              onChange={handleInspect}
              className="sr-only"
            />
          </label>

          {validation && !validation.valid && (
            <div className="rounded border border-red-200 bg-red-50 p-4 flex items-start gap-3">
              <XCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-red-900">
                  Unsupported or Invalid File
                </div>
                <p className="text-xs text-red-800 mt-1">{validation.error}</p>
              </div>
            </div>
          )}

          {validation && validation.valid && (
            <div className="space-y-3">
              <div className="rounded border border-[#CBE68E] bg-[#EFFAD3] p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#274005] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[#141619]">
                    File Passed Validation
                  </div>
                  <p className="text-xs text-[#3C414A] mt-1">
                    {validation.fileName} ({validation.fileSizeLabel}) · Ready for page-by-page extraction in Milestone 2.
                  </p>
                </div>
              </div>

              {simulatedScanCheck === "scanned-pdf" && (
                <div className="rounded border border-[#E7D49A] bg-[#FEF8E2] p-4 flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-[#7C4A03] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#6B4E08]">
                      Possible Scanned / Image-Only PDF Detected
                    </div>
                    <p className="text-xs text-[#6B4E08] mt-1 leading-relaxed">
                      Scanned PDFs store page images instead of selectable text. Instead of displaying broken characters, LabReady will ask you to paste notes directly or upload a text-selectable PDF.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <section className="rounded-lg border border-[#E2DFD6] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            <FileSearch className="h-4 w-4 text-[#141619]" />
            Why Page-by-Page Extraction Matters
          </div>
          <p className="text-sm text-[#3C414A] leading-relaxed">
            When Milestone 2 connects PDF.js, every extracted paragraph stays tagged with its original PDF page number. That lets Milestone 3 verify that every formula, apparatus item, and viva answer truly exists on the page cited.
          </p>
        </section>
      </div>
    </AppShell>
  );
}
