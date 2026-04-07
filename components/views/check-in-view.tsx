"use client";

import { CheckInForm } from "@/components/check-in-form";
import { PageShell } from "@/components/site/page-shell";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";

export function CheckInView() {
  const { teamMembers, settings, submitCheckIn } = usePulseboardData();

  return (
    <PageShell
      eyebrow="Daily check-in"
      title="A quick pulse before the day runs away with itself."
      description="Capture energy, mood, blockers, and a small win. Everything updates locally in the demo so you can move from check-in to dashboard without losing the thread."
    >
      <CheckInForm members={teamMembers} settings={settings} onSubmit={submitCheckIn} />
    </PageShell>
  );
}
