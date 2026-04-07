import Link from "next/link";
import { format, parseISO } from "date-fns";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { moodMeta } from "@/lib/pulse";
import type { BlockerFeedItem } from "@/lib/types";

export function BlockerFeed({ items }: { items: BlockerFeedItem[] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent blockers</CardTitle>
        <CardDescription>The latest friction points across the team, with anonymous check-ins preserved.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-[1.4rem] border border-border/70 bg-background/80 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline">
                  {moodMeta[item.mood].emoji} {moodMeta[item.mood].label}
                </Badge>
                <p className="text-sm font-semibold">{item.label}</p>
              </div>
              <p className="text-xs font-medium text-muted-foreground">
                {format(parseISO(item.date), "MMM d")}
              </p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.blocker}</p>
            <Link
              href={`/team/${item.memberId}`}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-strong"
            >
              View teammate context
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
