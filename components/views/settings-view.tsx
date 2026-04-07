"use client";

import { BellRing, MessageSquareText, Shield, TimerReset } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { usePulseboardData } from "@/hooks/use-pulseboard-data";

export function SettingsView() {
  const { settings, updateSettings } = usePulseboardData();

  return (
    <PageShell
      eyebrow="Team settings"
      title="Tune the ritual without making it feel heavy."
      description="Adjust the demo workspace schedule, anonymity defaults, and notification preferences. Settings persist in local browser storage so the demo keeps its shape."
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card className="surface-strong">
          <CardHeader>
            <CardTitle>Check-in schedule</CardTitle>
            <CardDescription>Choose when PulseBoard should feel present in the day.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="schedule">Default reminder window</Label>
              <select
                id="schedule"
                value={settings.schedule}
                onChange={(event) =>
                  updateSettings({
                    schedule: event.target.value as typeof settings.schedule,
                  })
                }
                className="flex h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm font-medium shadow-[var(--shadow-card)]"
              >
                <option value="morning">Morning startup</option>
                <option value="after-standup">After standup</option>
                <option value="end-of-day">End of day reflection</option>
              </select>
            </div>

            <div className="rounded-[1.4rem] border border-border bg-background/70 p-4">
              <div className="flex items-start gap-3">
                <TimerReset className="mt-1 h-5 w-5 text-amber-strong" />
                <div>
                  <p className="font-semibold">Keep the ritual predictable</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    The best pulse routines feel like part of the team&apos;s normal cadence, not another tool shouting for attention.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Anonymity policy</CardTitle>
            <CardDescription>Set the emotional safety railings before you need them.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-start justify-between gap-4 rounded-[1.4rem] border border-border bg-background/70 p-4">
              <div>
                <Label htmlFor="anonymity-default" className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-amber-strong" />
                  Anonymous by default
                </Label>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  New check-ins start anonymous so raising blockers feels safer for the team.
                </p>
              </div>
              <Switch
                id="anonymity-default"
                checked={settings.anonymityDefault}
                onCheckedChange={(checked) => updateSettings({ anonymityDefault: checked })}
              />
            </div>
            <div className="flex items-start justify-between gap-4 rounded-[1.4rem] border border-border bg-background/70 p-4">
              <div>
                <Label htmlFor="manager-trend">Managers can still see trends</Label>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Team trend lines stay visible even when names are hidden from the blocker feed.
                </p>
              </div>
              <Switch
                id="manager-trend"
                checked={settings.managerTrendView}
                onCheckedChange={(checked) => updateSettings({ managerTrendView: checked })}
              />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Notification preferences</CardTitle>
            <CardDescription>Keep reminders useful and digest-style updates clean.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                key: "emailDigest" as const,
                title: "Email digest",
                description: "Send a short written summary with pulse, completion, and blockers.",
                icon: BellRing,
              },
              {
                key: "slackNudges" as const,
                title: "Slack nudge",
                description: "Remind teammates who missed the check-in window without blasting the whole channel.",
                icon: MessageSquareText,
              },
              {
                key: "fridaySummary" as const,
                title: "Friday wrap-up",
                description: "Package the weekly arc into a lightweight people-ops summary.",
                icon: TimerReset,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-start justify-between gap-4 rounded-[1.4rem] border border-border bg-background/70 p-4"
              >
                <div>
                  <Label htmlFor={item.key} className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-amber-strong" />
                    {item.title}
                  </Label>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </div>
                <Switch
                  id={item.key}
                  checked={settings[item.key]}
                  onCheckedChange={(checked) =>
                    updateSettings({ [item.key]: checked } as Partial<typeof settings>)
                  }
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="surface-strong">
          <CardHeader>
            <CardTitle>Workspace note</CardTitle>
            <CardDescription>Everything here is client-side for the demo.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-6 text-muted-foreground">
              Settings persist in <code>localStorage</code>, which makes the demo feel real without adding backend auth or team provisioning.
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              That keeps the portfolio focused on product feel, reporting surfaces, and the human side of the workflow.
            </p>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
