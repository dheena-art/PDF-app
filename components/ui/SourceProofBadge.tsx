"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, FileSearch, ChevronDown, ChevronUp } from "lucide-react";
import { SourceCitation } from "@/types/labready";

export function SourceProofBadge({
  citation,
  defaultExpanded = false
}: {
  citation: SourceCitation;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const isNotFound = citation.snippet === "Not found in your uploaded material.";

  return (
    <div className="mt-2.5 border-t border-[#ECEAE2] pt-2">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#474D57] hover:text-[#141619] transition-colors"
      >
        {citation.verified ? (
          <span className="inline-flex items-center gap-1 rounded border border-[#CBE68E] bg-[#EFFAD3] px-2 py-0.5 font-mono text-[11px] text-[#274005]">
            <CheckCircle2 className="h-3 w-3" />
            {citation.pageNumber ? `p. ${citation.pageNumber}` : "Source"} · Verified
          </span>
        ) : isNotFound ? (
          <span className="inline-flex items-center gap-1 rounded border border-[#E2DFD6] bg-[#F3F1EB] px-2 py-0.5 font-mono text-[11px] text-[#5A606B]">
            <AlertCircle className="h-3 w-3" />
            Not in uploaded material
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded border border-[#E7D49A] bg-[#FEF8E2] px-2 py-0.5 font-mono text-[11px] text-[#6B4E08]">
            <FileSearch className="h-3 w-3" />
            {citation.pageNumber ? `p. ${citation.pageNumber} · Demo` : "Unverified note"}
          </span>
        )}
        <span className="text-[#5A606B]">{citation.statusNote}</span>
        {expanded ? (
          <ChevronUp className="h-3.5 w-3.5 text-[#5A606B]" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-[#5A606B]" />
        )}
      </button>

      {expanded && (
        <div className="mt-2 rounded border border-[#E2DFD6] bg-[#FAF9F5] px-3 py-2 text-xs text-[#3C414A]">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6D737E] mb-1">
            Source Evidence Snippet
          </div>
          <p className="leading-relaxed italic">
            &ldquo;{citation.snippet}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
