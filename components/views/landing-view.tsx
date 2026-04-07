"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlarmClockCheck,
  ArrowRight,
  CalendarRange,
  ChartLine,
  MessageSquareWarning,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PulseLineChart } from "@/components/charts/pulse-line-chart";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";
import {
  getAveragePulse,
  getCompletionRate,
  getDailyPulseSeries,
  getRecentBlockers,
  getReportSummary,
} from "@/lib/pulse";

const featureCards = [
  {
    icon: AlarmClockCheck,
    title: "Fast daily pulse",
    body: "A check-in flow that stays light enough for busy mornings and still captures the mood behind the work.",
  },
  {
    icon: MessageSquareWarning,
    title: "Blocker visibility",
    body: "See the issues that keep repeating across the team instead of waiting for the retro to piece them together.",
  },
  {
    icon: ShieldCheck,
    title: "Anonymous option",
    body: "Let people raise tension honestly without turning the pulse board into performative status theatre.",
  },
  {
    icon: CalendarRange,
    title: "Weekly and monthly reports",
    body: "Digest cards, trend arrows, and exportable summaries that give people-ops a usable story, not raw noise.",
  },
];

const proofCards = [
  {
    name: "Maya, Product Lead",
    quote: "PulseBoard gave us a morning read on morale without asking people to write essays before standup.",
  },
  {
    name: "Elena, People Ops",
    quote: "The blocker feed makes it obvious when one rough dependency is hitting half the team at once.",
  },
  {
    name: "Noah, Engineering Manager",
    quote: "I check the dashboard before Slack. It tells me where the quiet pressure is building.",
  },
];

export function LandingView() {
  const { teamMembers, checkIns } = usePulseboardData();
  const pulseSeries = getDailyPulseSeries(checkIns, teamMembers.length, 14);
  const weeklySummary = getReportSummary(checkIns, teamMembers, 7, "Weekly");
  const blockerCount = getRecentBlockers(checkIns, teamMembers, 5).length;

  return (
    <PageShell
      eyebrow="People ops / HR-tech"
      title="A friendlier way to read the room before the room goes quiet."
      description="PulseBoard helps remote and hybrid teams share energy, mood, wins, and blockers in under half a minute. Managers get the signal they need without turning the day into another reporting ritual."
      actions={
        <>
          <Button asChild size="lg">
            <Link href="/check-in">
              Start a check-in
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/dashboard">View dashboard</Link>
          </Button>
        </>
      }
    >
      <section className="grid gap-5 lg:grid-cols-3">
        <MetricCard
          label="7-day pulse"
          value={`${getAveragePulse(checkIns, 7)}`}
          detail="Average pulse score across the last week"
          icon={ChartLine}
          trend={weeklySummary.pulseDelta}
        />
        <MetricCard
          label="Participation"
          value={`${getCompletionRate(checkIns, teamMembers.length, 7)}%`}
          detail="Check-ins completed across the team"
          icon={UsersRound}
          trend={weeklySummary.completionDelta}
        />
        <MetricCard
          label="Active blockers"
          value={`${blockerCount}`}
          detail="Recent blockers surfaced before the retro"
          icon={MessageSquareWarning}
          trend={weeklySummary.blockerDelta * -1}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <Card className="surface-strong h-full overflow-hidden">
            <CardHeader>
              <CardTitle>Morning pulse, at a glance</CardTitle>
              <CardDescription>
                A warm dashboard that people leads and managers actually want to open before the first meeting.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.5rem] bg-background/75 p-4">
                  <p className="text-sm font-semibold text-ink-soft">Today&apos;s read</p>
                  <p className="mt-2 text-3xl font-semibold">74 pulse</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Calm momentum overall, with a few blocker clusters hiding in release work.
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-background/75 p-4">
                  <p className="text-sm font-semibold text-ink-soft">Top signal</p>
                  <p className="mt-2 text-lg font-semibold">Review queue pressure</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    It keeps showing up across engineering, design, and people-ops workflows.
                  </p>
                </div>
              </div>
              <PulseLineChart data={pulseSeries} />
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Built for the real check-in moment</CardTitle>
                <CardDescription>
                  Use PulseBoard for distributed standups, people-ops rituals, or weekly manager reviews.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {["Daily standups", "Manager 1:1 prep", "People-ops reporting", "Hybrid squads", "Async teams"].map(
                  (item) => (
                    <Badge key={item} variant="outline">
                      {item}
                    </Badge>
                  ),
                )}
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
          >
            <Card className="surface-strong">
              <CardHeader>
                <CardTitle>Social proof mockups</CardTitle>
                <CardDescription>Fictional team leads, realistic reactions.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {proofCards.map((item) => (
                  <div key={item.name} className="rounded-[1.4rem] border border-border bg-background/70 p-4">
                    <p className="text-sm leading-6 text-muted-foreground">&ldquo;{item.quote}&rdquo;</p>
                    <p className="mt-3 text-sm font-semibold">{item.name}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {featureCards.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 * index, ease: "easeOut" }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="mb-3 inline-flex rounded-2xl bg-panel-strong p-3 text-amber-strong">
                  <feature.icon className="h-5 w-5" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.body}</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </section>
    </PageShell>
  );
}
