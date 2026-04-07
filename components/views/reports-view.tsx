"use client";

import { ArrowDownRight, ArrowUpRight, FileText, TrendingUp } from "lucide-react";
import { ReportBarChart } from "@/components/charts/report-bar-chart";
import { MetricCard } from "@/components/metric-card";
import { PageShell } from "@/components/site/page-shell";
import { ReportExport } from "@/components/report-export";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";
import { getDailyPulseSeries, getReportSummary } from "@/lib/pulse";

function SummarySection({
  label,
  days,
}: {
  label: string;
  days: number;
}) {
  const { teamMembers, checkIns } = usePulseboardData();
  const summary = getReportSummary(checkIns, teamMembers, days, label);
  const series = getDailyPulseSeries(checkIns, teamMembers.length, days);

  return (
    <div className="space-y-6">
      <section className="grid gap-5 lg:grid-cols-4">
        <MetricCard label="Pulse" value={`${summary.pulse}`} detail="Weighted mood and energy" icon={TrendingUp} trend={summary.pulseDelta} />
        <MetricCard
          label="Completion"
          value={`${summary.completionRate}%`}
          detail="Team participation rate"
          icon={FileText}
          trend={summary.completionDelta}
        />
        <MetricCard label="Avg energy" value={`${summary.avgEnergy}/5`} detail="Across the full period" icon={ArrowUpRight} trend={summary.avgEnergyDelta} />
        <MetricCard label="Blockers" value={`${summary.blockerCount}`} detail="Logged this period" icon={ArrowDownRight} trend={summary.blockerDelta * -1} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="surface-strong">
          <CardHeader>
            <CardTitle>{label} trend digest</CardTitle>
            <CardDescription>Pulse and completion, side by side, so the trend reads clearly.</CardDescription>
          </CardHeader>
          <CardContent>
            <ReportBarChart data={series} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{label} narrative summary</CardTitle>
            <CardDescription>{summary.sentimentLabel}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-[1.4rem] border border-border bg-background/70 p-4">
              <p className="text-sm font-semibold text-ink-soft">Top blockers</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {summary.topBlockers.map((item) => (
                  <span key={item} className="rounded-full bg-panel-strong px-3 py-1 text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-[1.4rem] border border-border bg-background/70 p-4">
              <p className="text-sm leading-6 text-muted-foreground">{summary.sentimentLabel}</p>
            </div>
            <ReportExport
              filename={`pulseboard-${label.toLowerCase().replace(/\s+/g, "-")}-summary.txt`}
              summary={summary.exportSummary}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

export function ReportsView() {
  return (
    <PageShell
      eyebrow="Reports"
      title="Turn daily check-ins into a report someone can actually use."
      description="Weekly and monthly report views combine pulse, completion, blocker themes, and exportable summaries so managers and people-ops leads can share a clean readout."
    >
      <Tabs defaultValue="weekly">
        <TabsList>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>
        <TabsContent value="weekly">
          <SummarySection label="Weekly" days={7} />
        </TabsContent>
        <TabsContent value="monthly">
          <SummarySection label="Monthly" days={30} />
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
