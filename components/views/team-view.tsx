"use client";

import { HeartPulse, MapPinned, Sparkle, UsersRound } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PageShell } from "@/components/site/page-shell";
import { TeamMemberCard } from "@/components/team-member-card";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";
import {
  getAveragePulse,
  getLatestCheckIn,
  getMemberAverageEnergy,
  getMemberSparkline,
  getMemberStreak,
} from "@/lib/pulse";

export function TeamView() {
  const { teamMembers, checkIns } = usePulseboardData();
  const attentionCount = teamMembers.filter((member) => {
    const latest = getLatestCheckIn(checkIns, member.id);
    return latest && (latest.mood === "stretched" || latest.mood === "drained");
  }).length;

  return (
    <PageShell
      eyebrow="Team directory"
      title="Every teammate, with their recent pulse in context."
      description="Use the team grid to spot who is humming, who is stretched, and who might need support before the next 1:1 lands."
    >
      <section className="grid gap-5 lg:grid-cols-4">
        <MetricCard
          label="Team size"
          value={`${teamMembers.length}`}
          detail="Demo workspace members"
          icon={UsersRound}
        />
        <MetricCard
          label="Average pulse"
          value={`${getAveragePulse(checkIns, 14)}`}
          detail="Across the last two weeks"
          icon={HeartPulse}
        />
        <MetricCard
          label="Needs attention"
          value={`${attentionCount}`}
          detail="Latest mood came in stretched or drained"
          icon={Sparkle}
        />
        <MetricCard
          label="Time zones"
          value={`${new Set(teamMembers.map((member) => member.timezone)).size}`}
          detail="Distributed across the demo team"
          icon={MapPinned}
        />
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {teamMembers.map((member) => {
          const latest = getLatestCheckIn(checkIns, member.id);

          return (
            <TeamMemberCard
              key={member.id}
              member={member}
              latestMood={latest?.mood ?? "steady"}
              latestEnergy={latest?.energy ?? 3}
              avgEnergy={getMemberAverageEnergy(checkIns, member.id, 7)}
              streak={getMemberStreak(checkIns, member.id)}
              sparkline={getMemberSparkline(checkIns, member.id, 14)}
            />
          );
        })}
      </section>
    </PageShell>
  );
}
