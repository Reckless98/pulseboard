"use client";

import { format, parseISO } from "date-fns";
import { AlertCircle, Clock3, MapPin, Trophy } from "lucide-react";
import { BlockerFeed } from "@/components/blocker-feed";
import { PulseLineChart } from "@/components/charts/pulse-line-chart";
import { MetricCard } from "@/components/metric-card";
import { PageShell } from "@/components/site/page-shell";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";
import {
  getDailyPulseSeries,
  getLatestCheckIn,
  getMemberAverageEnergy,
  getMemberHistory,
  getMemberStreak,
  getRecentBlockers,
  moodMeta,
} from "@/lib/pulse";

export function MemberDetailView({ memberId }: { memberId: string }) {
  const { teamMembers, checkIns } = usePulseboardData();
  const member = teamMembers.find((entry) => entry.id === memberId);

  if (!member) {
    return null;
  }

  const history = getMemberHistory(checkIns, member.id);
  const pulseSeries = getDailyPulseSeries(history, 1, 30);
  const latest = getLatestCheckIn(checkIns, member.id);
  const blockers = getRecentBlockers(history, [member], 5);

  return (
    <PageShell
      eyebrow={member.department}
      title={member.name}
      description={`${member.role} in ${member.location}. ${member.focus} is the current focus area in the demo workspace.`}
    >
      <section className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
        <Card className="surface-strong">
          <CardContent className="space-y-5 p-0">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20 rounded-[1.8rem]">
                <AvatarImage src={member.avatarUrl} alt={member.name} />
                <AvatarFallback name={member.name} />
              </Avatar>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight">{member.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="outline">
                    <MapPin className="mr-1 h-3.5 w-3.5" />
                    {member.location}
                  </Badge>
                  <Badge variant="outline">{member.timezone}</Badge>
                </div>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-border bg-background/75 p-4">
              <p className="text-sm font-semibold text-ink-soft">Latest pulse</p>
              <div className="mt-2 flex items-center gap-3">
                <div className="text-3xl">{latest ? moodMeta[latest.mood].emoji : "🙂"}</div>
                <div>
                  <p className="font-semibold">{latest ? moodMeta[latest.mood].label : "Steady"}</p>
                  <p className="text-sm text-muted-foreground">
                    {latest ? `${latest.energy}/5 energy` : "No recent check-in"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-5 sm:grid-cols-3">
          <MetricCard
            label="30-day entries"
            value={`${history.length}`}
            detail="Check-ins captured"
            icon={Clock3}
          />
          <MetricCard
            label="7-day avg"
            value={`${getMemberAverageEnergy(checkIns, member.id, 7)}/5`}
            detail="Average energy"
            icon={Trophy}
          />
          <MetricCard
            label="Streak"
            value={`${getMemberStreak(checkIns, member.id)}`}
            detail="Consecutive days checked in"
            icon={AlertCircle}
          />
        </section>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="surface-strong">
          <CardHeader>
            <CardTitle>Pulse history</CardTitle>
            <CardDescription>Energy and mood blended across the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <PulseLineChart data={pulseSeries} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent check-ins</CardTitle>
            <CardDescription>Wins, moods, and the shape of the last few days.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[...history].reverse().slice(0, 6).map((item) => (
              <div key={item.id} className="rounded-[1.4rem] border border-border bg-background/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">
                    {moodMeta[item.mood].emoji} {moodMeta[item.mood].label}
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
                    {format(parseISO(item.date), "MMM d")}
                  </p>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Energy {item.energy}/5</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.wins}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <BlockerFeed items={blockers} />
      </section>
    </PageShell>
  );
}
