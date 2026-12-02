"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  FilePlus2,
  FileUp,
  FolderArchive,
  LayoutDashboard,
  Menu,
  Mic,
  Settings,
  Target,
  UserCheck,
  X
} from "lucide-react";
import { useLabReady } from "@/components/providers/LabReadyProvider";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/create", label: "Create Prep Pack", icon: FilePlus2 },
  { href: "/upload", label: "PDF Inspector", icon: FileUp },
  { href: "/sessions", label: "Saved Sessions", icon: FolderArchive },
  { href: "/viva", label: "Viva Arena", icon: Mic },
  { href: "/progress", label: "Weak Topics", icon: Target },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({
  title,
  subtitle,
  actions,
  children
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { profile, sessions } = useLabReady();
  const [mobileOpen, setMobileOpen] = useState(false);

  const latestKitHref = sessions[0] ? `/kit/${sessions[0].id}` : "/create";

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6F5F0] text-[#141619]">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between bg-[#131518] text-white px-4 py-3 border-b border-[#2A2E35] sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#B7F34D] text-[#131518] font-mono text-xs font-bold">
            LR
          </span>
          <span className="font-semibold tracking-tight">LabReady</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation"
          className="p-1.5 rounded border border-[#2A2E35] text-neutral-200 hover:bg-[#1C1F24]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`${
          mobileOpen ? "fixed inset-0 z-40 flex" : "hidden"
        } lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 flex-col bg-[#131518] text-[#EAECEF] border-r border-[#2A2E35]`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#23272E]">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#B7F34D] text-[#131518] font-mono text-xs font-bold tracking-tight">
              LR
            </span>
            <div>
              <div className="font-semibold tracking-tight text-white leading-none">
                LabReady
              </div>
              <div className="font-mono text-[10px] text-[#9097A3] mt-1 uppercase tracking-wider">
                Lab Notebook
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 text-neutral-400 hover:text-white"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 pt-4 pb-2">
          <Link
            href="/create"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full rounded bg-[#B7F34D] px-3.5 py-2.5 text-sm font-semibold text-[#131518] hover:bg-[#A6E637] transition-colors"
          >
            <FilePlus2 className="h-4 w-4" />
            New Prep Pack
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-[#1E2229] text-white font-medium border-l-2 border-[#B7F34D]"
                    : "text-[#A0A7B3] hover:bg-[#1A1D23] hover:text-white"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-[#B7F34D]" : "text-[#7A818D]"}`} />
                {item.label}
              </Link>
            );
          })}

          <Link
            href={latestKitHref}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors ${
              pathname.startsWith("/kit")
                ? "bg-[#1E2229] text-white font-medium border-l-2 border-[#B7F34D]"
                : "text-[#A0A7B3] hover:bg-[#1A1D23] hover:text-white"
            }`}
          >
            <BookOpen
              className={`h-4 w-4 ${
                pathname.startsWith("/kit") ? "text-[#B7F34D]" : "text-[#7A818D]"
              }`}
            />
            Latest Prep Kit
          </Link>
        </nav>

        <div className="border-t border-[#23272E] p-4 space-y-3">
          <div className="rounded border border-[#2A2E35] bg-[#1A1D22] p-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#B7F34D]">
              <Compass className="h-3 w-3" />
              Milestone 1 · Demo Mode
            </div>
            <p className="text-[11px] text-[#9BA1AD] mt-1 leading-snug">
              Uses realistic sample packs &amp; browser storage. Live PDF.js &amp; Gemini connect in Milestones 2–3.
            </p>
          </div>

          <Link
            href="/auth"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded px-2 py-1.5 hover:bg-[#1C1F24] transition-colors"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#252932] text-[#B7F34D]">
              <UserCheck className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-medium text-white truncate">
                {profile.signedIn ? profile.name : "Sign in"}
              </div>
              <div className="text-[11px] text-[#8E95A2] truncate">
                {profile.signedIn ? `${profile.semester} · ${profile.branch}` : "Local student session"}
              </div>
            </div>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="border-b border-[#E2DFD6] bg-white px-5 py-5 sm:px-8">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-[#5A606B] mt-1">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex items-center gap-2.5 shrink-0">{actions}</div>}
          </div>
        </div>

        <main className="flex-1 px-5 py-6 sm:px-8 sm:py-8">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
