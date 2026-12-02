"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, UserCheck } from "lucide-react";
import { useLabReady } from "@/components/providers/LabReadyProvider";

export default function AuthPage() {
  const router = useRouter();
  const { profile, updateProfile } = useLabReady();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [semester, setSemester] = useState(profile.semester);
  const [branch, setBranch] = useState(profile.branch);
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    updateProfile({
      name: name.trim(),
      email: email.trim(),
      semester,
      branch,
      signedIn: true
    });
    setSavedNotice(true);
    setTimeout(() => router.push("/dashboard"), 500);
  }

  return (
    <div className="min-h-screen bg-[#F6F5F0] flex flex-col justify-center px-5 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A606B] hover:text-[#141619]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to LabReady
        </Link>

        <div className="rounded-lg border border-[#E2DFD6] bg-white p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#131518] text-[#B7F34D] font-mono text-xs font-bold">
                LR
              </span>
              <div>
                <h1 className="font-editorial text-xl font-semibold">
                  {mode === "signin" ? "Student Sign In" : "Create Student Profile"}
                </h1>
                <p className="text-xs text-[#5A606B]">
                  Local Milestone 1 profile (Supabase auth connects in Milestone 4)
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 rounded border border-[#D4D0C5] bg-[#F6F5F0] p-0.5">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`rounded py-1.5 text-xs font-medium ${
                mode === "signin" ? "bg-[#131518] text-white" : "text-[#5A606B]"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded py-1.5 text-xs font-medium ${
                mode === "signup" ? "bg-[#131518] text-white" : "text-[#5A606B]"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded border border-[#D4D0C5] px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#141619] mb-1">
                College Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded border border-[#D4D0C5] px-3 py-2 text-sm focus:border-[#131518] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#141619] mb-1">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full rounded border border-[#D4D0C5] px-2.5 py-2 text-sm bg-white focus:border-[#131518] focus:outline-none"
                >
                  <option>Semester 1</option>
                  <option>Semester 2</option>
                  <option>Semester 3</option>
                  <option>Semester 4</option>
                </select>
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

            {savedNotice && (
              <div className="flex items-center gap-2 rounded border border-[#CBE68E] bg-[#EFFAD3] px-3 py-2 text-xs text-[#274005]">
                <CheckCircle2 className="h-4 w-4" />
                Signed in locally. Opening your dashboard...
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded bg-[#131518] px-4 py-2.5 text-sm font-semibold text-[#B7F34D] hover:bg-[#23272E]"
            >
              <UserCheck className="h-4 w-4" />
              {mode === "signin" ? "Continue to Workspace" : "Create Local Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
