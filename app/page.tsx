import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Mic,
  ShieldCheck,
  Target
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#141619]">
      {/* Header */}
      <header className="border-b border-[#E2DFD6] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#131518] text-[#B7F34D] font-mono text-xs font-bold">
              LR
            </span>
            <span className="font-semibold tracking-tight text-lg">LabReady</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-[#474D57]">
            <Link href="/dashboard" className="hover:text-[#141619]">
              Dashboard
            </Link>
            <Link href="/create" className="hover:text-[#141619]">
              Create Pack
            </Link>
            <Link href="/viva" className="hover:text-[#141619]">
              Viva Arena
            </Link>
            <Link href="/sessions" className="hover:text-[#141619]">
              Saved Sessions
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="rounded border border-[#D4D0C5] bg-white px-3.5 py-2 text-xs font-medium text-[#141619] hover:bg-[#FAF9F5]"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="rounded bg-[#131518] px-4 py-2 text-xs font-semibold text-[#B7F34D] hover:bg-[#23272E]"
            >
              Open Workspace
            </Link>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="bg-[#131518] text-white border-b border-[#23272E]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded border border-[#2D323B] bg-[#1C1F24] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B7F34D]">
              Engineering Practical &amp; Viva Companion
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Upload your lab manual. Understand the experiment. Prepare your viva.
            </h1>
            <p className="text-base sm:text-lg text-[#B0B6C2] max-w-2xl leading-relaxed">
              Built for first- and second-year engineering students. Turn dense lab PDFs into clear concepts, verified source references, and focused viva practice—so you walk into the lab confidently.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded bg-[#B7F34D] px-5 py-3 text-sm font-semibold text-[#131518] hover:bg-[#A6E637] transition-colors"
              >
                Create Preparation Pack
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded border border-[#323741] bg-[#1C1F24] px-5 py-3 text-sm font-medium text-white hover:bg-[#242830] transition-colors"
              >
                Explore Demo Workspace
              </Link>
            </div>
          </div>

          {/* Notebook Specimen Card */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#2C313A] bg-[#1A1D22] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#2A2E35] pb-3">
                <span className="font-mono text-xs text-[#B7F34D]">
                  SPECIMEN · SOURCE PROOF
                </span>
                <span className="font-mono text-[11px] text-[#9097A3]">
                  BEE_Lab_Manual.pdf
                </span>
              </div>
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wider text-[#8E95A2] font-mono">
                  Verified Claim
                </div>
                <p className="text-sm text-[#EAECEF] leading-relaxed">
                  &ldquo;An ammeter has low internal resistance and is wired in series with the load resistor.&rdquo;
                </p>
              </div>
              <div className="rounded border border-[#303923] bg-[#1E2616] p-3 text-xs text-[#D9F99D]">
                <div className="flex items-center gap-1.5 font-mono text-[11px] mb-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Page 2 · Exact Snippet Verified
                </div>
                <span className="text-[#C2DE91] italic">
                  &ldquo;Connect the ammeter in series with the load resistor and the voltmeter across its terminals.&rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="max-w-2xl mb-10">
          <div className="font-mono text-xs uppercase tracking-wider text-[#5A606B]">
            Focused Lab Workflow
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
            Not a generic chatbot. A structured laboratory notebook.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: BookOpen,
              title: "7-Part Prep Kit",
              desc: "Overview, concepts, apparatus, source-checked procedure, formulas with units, pitfalls, and tiered viva questions."
            },
            {
              icon: FileSearch,
              title: "Source Proof",
              desc: "Every factual claim links to a page number and snippet, clearly separating source facts from AI notes."
            },
            {
              icon: Mic,
              title: "Viva Arena",
              desc: "One question at a time—from basic to application—with hints, rubric feedback, and model answers."
            },
            {
              icon: Target,
              title: "Weak-Spot Tracker",
              desc: "Tracks missed viva concepts across sessions so you know exactly what to revise before your practical."
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-[#E2DFD6] bg-white p-5 space-y-2.5"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E2DFD6] bg-[#FAF9F5] text-[#141619]">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="font-semibold text-base text-[#141619]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5A606B] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer Note */}
      <footer className="border-t border-[#E2DFD6] bg-white py-6 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5A606B]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#141619]" />
            <span>
              Milestone 1 Foundation: Sample prep packs and local browser persistence active.
            </span>
          </div>
          <Link href="/dashboard" className="font-medium text-[#141619] underline underline-offset-4">
            Go to Student Dashboard
          </Link>
        </div>
      </footer>
    </div>
  );
}
