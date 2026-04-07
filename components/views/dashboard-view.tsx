"use client";

import Link from "next/link";
import { ChartColumnIncreasing, HeartHandshake, NotebookPen, Users } from "lucide-react";
import { BlockerFeed } from "@/components/blocker-feed";
import { CalendarHeatmap } from "@/components/calendar-heatmap";
import { MoodDistributionChart } from "@/components/charts/mood-distribution-chart";
import { PulseLineChart } from "@/components/charts/pulse-line-chart";
import { MetricCard } from "@/components/metric-card";
import { PageShell } from "@/components/site/page-shell";
import { TeamMemberCard } from "@/components/team-member-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";
import {
  getAverageEnergy,
  getAveragePulse,
  getCompletionRate,
  getDailyPulseSeries,
  getLatestCheckIn,
  getMemberAverageEnergy,
  getMemberSparkline,
  getMemberStreak,
  getMoodDistribution,
  getRecentBlockers,
  getReportSummary,
} from "@/lib/pulse";

export function DashboardView() {
  const { teamMembers, checkIns } = usePulseboardData();
  const pulseSeries = getDailyPulseSeries(checkIns, teamMembers.length, 30);
  const moodDistribution = getMoodDistribution(checkIns, 7);
  const blockers = getRecentBlockers(checkIns, teamMembers, 6);
  const weeklySummary = getReportSummary(checkIns, teamMembers, 7, "Weekly");

  return (
    <PageShell
      eyebrow="Manager dashboard"
      title="See the team pulse before it turns into guesswork."
      description="Track average energy, sentiment drift, anonymous blockers, and daily completion from one dashboard. It is the morning scan that saves you from reading between Slack lines."
      actions={
        <>
          <Button asChild variant="outline">
            <Link href="/reports">Open reports</Link>
          </Button>
          <Button asChild>
            <Link href="/check-in">Add today&apos;s check-in</Link>
          </Button>
        </>
      }
    >
      <section className="grid gap-5 lg:grid-cols-4">
        <MetricCard
          label="Weekly pulse"
          value={`${getAveragePulse(checkIns, 7)}`}
          detail="Weighted mood + energy score"
          icon={HeartHandshake}
          trend={weeklySummary.pulseDelta}
        />
        <MetricCard
          label="Average energy"
          value={`${getAverageEnergy(checkIns, 7)}/5`}
          detail="Across the last seven days"
          icon={ChartColumnIncreasing}
          trend={weeklySummary.avgEnergyDelta}
        />
        <MetricCard
          label="Participation"
          value={`${getCompletionRate(checkIns, teamMembers.length, 7)}%`}
          detail="Team check-in completion rate"
          icon={Users}
          trend={weeklySummary.completionDelta}
        />
        <MetricCard
          label="Blockers logged"
          value={`${blockers.length}`}
          detail="Recent blockers still worth a look"
          icon={NotebookPen}
          trend={weeklySummary.blockerDelta * -1}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="surface-strong">
          <CardHeader>
            <CardTitle>Team pulse over time</CardTitle>
            <CardDescription>
              The trend line balances energy and mood so pattern changes are easier to spot than with either metric alone.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PulseLineChart data={pulseSeries} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Last 7-day mood split</CardTitle>
            <CardDescription>Quick read on whether the team feels bright, steady, mixed, or stretched.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <MoodDistributionChart data={moodDistribution} />
            <div className="space-y-3">
              {moodDistribution.map((entry) => (
                <div key={entry.mood} className="rounded-[1.3rem] border border-border bg-background/70 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">
                      {entry.emoji} {entry.mood}
                    </p>
                    <p className="text-sm font-semibold">{entry.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <CalendarHeatmap data={pulseSeries} />
        <BlockerFeed items={blockers} />
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Team snapshot</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Mood dots, recent sparkline, and streaks for every teammate in the demo workspace.
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link href="/team">View full team</Link>
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
        </div>
      </section>
    </PageShell>
  );
}
