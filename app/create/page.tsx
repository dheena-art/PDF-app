import { AppShell } from "@/components/layout/AppShell";
import { CreateSessionForm } from "@/components/preparation/CreateSessionForm";

export default function CreateSessionPage() {
  return (
    <AppShell
      title="Create Preparation Pack"
      subtitle="Provide your experiment details, upload a text-based PDF or paste notes, and choose your study style."
    >
      <CreateSessionForm />
    </AppShell>
  );
}
