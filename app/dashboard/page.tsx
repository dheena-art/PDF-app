import { AppShell } from "@/components/layout/AppShell";
import { DashboardView } from "@/components/dashboard/DashboardView";

export default function DashboardPage() {
  return (
    <AppShell
      title="Student Dashboard"
      subtitle="Track your lab preparation sessions, viva readiness, and weak topics to revise."
    >
      <DashboardView />
    </AppShell>
  );
}
