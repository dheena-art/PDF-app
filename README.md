# LabReady

> *"Upload your lab manual. Understand the experiment. Prepare your viva. Walk into the lab confidently."*

**LabReady** is an engineering laboratory and viva preparation workspace built for first- and second-year engineering students.

---

## Current Milestone: Milestone 1 — Product Foundation

Implemented in Milestone 1:
- **Next.js App Router + TypeScript + Tailwind CSS** foundation with `lucide-react` icons.
- **Minimal Engineering Lab Notebook UI** (graphite/ink navigation, warm neutral reading paper, electric-lime accents).
- **10 Core Routes**:
  - `/` — Landing page
  - `/auth` — Student sign-in / sign-up profile setup (local mode)
  - `/dashboard` — Personalized student dashboard with stats, recent sessions, weak topics, and activity
  - `/create` — Create Preparation Pack workflow (subject, experiment, PDF upload or pasted notes, explanation style, depth)
  - `/upload` — PDF Upload & Document Inspector (file validation and scanned-PDF warnings)
  - `/kit/[id]` — 7-section AI Preparation Kit with Source Proof citations
  - `/viva` and `/viva/[id]` — Interactive Viva Arena with hints, model answer reveal, and transparent rubric feedback
  - `/progress` — Weak-Topic Tracker and cross-session progress
  - `/sessions` — Saved Preparation Packs (search, filter, rename, reopen, delete)
  - `/settings` — Study defaults, privacy explanation, and local data reset controls
- **Local Browser Persistence (`localStorage`)** behind a clean storage layer ready for Supabase in Milestone 4.

---

## Project Structure

- `app/` — All Next.js App Router pages (`page.tsx`, `dashboard/`, `create/`, `upload/`, `kit/[id]/`, `viva/`, `progress/`, `sessions/`, `settings/`, `auth/`).
- `components/` — Reusable UI and feature components (`layout/`, `dashboard/`, `preparation/`, `viva/`, `providers/`, `ui/`).
- `lib/` — Pure application logic (`data/demoPacks.ts`, `storage/localStore.ts`, `validation/prep.ts`, `viva/evaluator.ts`).
- `types/` — Shared TypeScript interfaces (`labready.ts`).

---

## Running Locally

1. Open a terminal inside the `labready` folder:
   ```bash
   cd c:\Users\dheen\.gemini\labready
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   *(If PowerShell blocks `npm`, use `npm.cmd run dev`.)*
3. Open **http://localhost:3000** in your browser.

---

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Roadmap

- **Milestone 2**: Real PDF upload and page-by-page text extraction using PDF.js.
- **Milestone 3**: Server-side Google Gemini integration with structured JSON validation and citation verification.
- **Milestone 4**: Supabase authentication, PostgreSQL persistence, and Row Level Security.
- **Milestone 5**: PWA support, accessibility audit, and deployment preparation.
