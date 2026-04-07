import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { SparklineChart } from "@/components/charts/sparkline-chart";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { moodMeta } from "@/lib/pulse";
import type { MoodId, TeamMember } from "@/lib/types";

interface TeamMemberCardProps {
  member: TeamMember;
  latestMood: MoodId;
  latestEnergy: number;
  avgEnergy: number;
  streak: number;
  sparkline: { date: string; value: number }[];
}

export function TeamMemberCard({
  member,
  latestMood,
  latestEnergy,
  avgEnergy,
  streak,
  sparkline,
}: TeamMemberCardProps) {
  const mood = moodMeta[latestMood];

  return (
    <Link href={`/team/${member.id}`} className="group block">
      <Card className="h-full transition-transform duration-200 group-hover:-translate-y-1">
        <CardContent className="space-y-4 p-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-14 w-14">
                <AvatarImage src={member.avatarUrl} alt={member.name} />
                <AvatarFallback name={member.name} />
              </Avatar>
              <div>
                <h3 className="font-semibold tracking-tight">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              {mood.emoji} {mood.label}
            </Badge>
            <Badge variant="outline">{member.timezone}</Badge>
          </div>

          <SparklineChart data={sparkline} />

          <div className="grid grid-cols-3 gap-3 text-sm">
            <div>
              <p className="text-ink-soft">Today</p>
              <p className="mt-1 font-semibold">{latestEnergy}/5</p>
            </div>
            <div>
              <p className="text-ink-soft">7-day avg</p>
              <p className="mt-1 font-semibold">{avgEnergy}/5</p>
            </div>
            <div>
              <p className="text-ink-soft">Streak</p>
              <p className="mt-1 inline-flex items-center gap-1 font-semibold">
                <Clock3 className="h-3.5 w-3.5" />
                {streak} days
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
