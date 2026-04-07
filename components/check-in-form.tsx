"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { moodOptions } from "@/lib/pulse";
import { cn } from "@/lib/utils";
import type { MoodId, TeamMember, TeamSettings } from "@/lib/types";

interface CheckInFormProps {
  members: TeamMember[];
  settings: TeamSettings;
  onSubmit: (input: {
    memberId: string;
    energy: number;
    mood: MoodId;
    blocker: string;
    wins: string;
    anonymous: boolean;
  }) => void;
}

export function CheckInForm({ members, settings, onSubmit }: CheckInFormProps) {
  const [memberId, setMemberId] = useState(members[0]?.id ?? "");
  const [energy, setEnergy] = useState(4);
  const [mood, setMood] = useState<MoodId>("steady");
  const [blocker, setBlocker] = useState("");
  const [wins, setWins] = useState("");
  const [anonymous, setAnonymous] = useState(settings.anonymityDefault);
  const [submitted, setSubmitted] = useState(false);

  const selectedMember = useMemo(
    () => members.find((member) => member.id === memberId),
    [memberId, members],
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ memberId, energy, mood, blocker, wins, anonymous });
    setSubmitted(true);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="surface-strong">
        <CardHeader>
          <CardTitle>Today&apos;s 30-second check-in</CardTitle>
          <CardDescription>
            Quick enough for a morning ritual, detailed enough to catch blocker patterns before they linger.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="member">Who&apos;s checking in?</Label>
              <select
                id="member"
                value={memberId}
                onChange={(event) => setMemberId(event.target.value)}
                className="flex h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm font-medium shadow-[var(--shadow-card)]"
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name} · {member.role}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Energy level</Label>
                <span className="rounded-full bg-panel-strong px-3 py-1 text-sm font-semibold">
                  {energy}/5
                </span>
              </div>
              <Slider
                value={[energy]}
                min={1}
                max={5}
                step={1}
                onValueChange={(value) => setEnergy(value[0] ?? 4)}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Running on fumes</span>
                <span>Comfortably in flow</span>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Overall mood</Label>
              <div className="grid gap-3 sm:grid-cols-5">
                {moodOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMood(option.id)}
                    className={cn(
                      "rounded-[1.4rem] border px-3 py-4 text-left transition-all",
                      mood === option.id
                        ? "border-transparent bg-panel-strong shadow-[var(--shadow-card)]"
                        : "border-border bg-background hover:bg-panel",
                    )}
                  >
                    <div className="text-2xl">{option.emoji}</div>
                    <div className="mt-2 font-semibold">{option.label}</div>
                    <div className="mt-1 text-xs leading-5 text-muted-foreground">
                      {option.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="blocker">Anything slowing you down?</Label>
              <Textarea
                id="blocker"
                value={blocker}
                onChange={(event) => setBlocker(event.target.value)}
                placeholder="Optional. A blocker, dependency, or rough edge."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wins">Small win worth sharing</Label>
              <Textarea
                id="wins"
                value={wins}
                onChange={(event) => setWins(event.target.value)}
                placeholder="Optional. Close a loop, unblock a teammate, ship a polish pass."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-border bg-background/70 px-4 py-3">
              <div>
                <Label htmlFor="anonymous" className="flex items-center gap-2">
                  Anonymous mode
                  <span className="rounded-full bg-panel-strong px-2 py-0.5 text-[11px] font-semibold text-ink-soft">
                    visible in dashboard
                  </span>
                </Label>
                <p className="mt-1 text-sm text-muted-foreground">
                  Names are hidden from the blocker feed while still counting toward team trends.
                </p>
              </div>
              <Switch id="anonymous" checked={anonymous} onCheckedChange={setAnonymous} />
            </div>

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Save check-in
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>How it lands</CardTitle>
            <CardDescription>
              PulseBoard nudges after the team&apos;s <span className="font-semibold">{settings.schedule.replace("-", " ")}</span> rhythm and rolls blockers into the manager view.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[1.4rem] border border-border bg-background/70 p-4">
              <p className="text-sm font-semibold">{selectedMember?.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {selectedMember?.role} · {selectedMember?.location}
              </p>
              <div className="mt-4 flex items-center gap-3 rounded-[1.25rem] bg-panel p-3">
                <div className="text-3xl">
                  {moodOptions.find((option) => option.id === mood)?.emoji ?? "🙂"}
                </div>
                <div>
                  <p className="font-semibold">
                    {moodOptions.find((option) => option.id === mood)?.label}
                  </p>
                  <p className="text-sm text-muted-foreground">Energy {energy}/5</p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.4rem] border border-border bg-background/70 p-4 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Why managers like this</p>
              <p className="mt-2 leading-6">
                The form is light enough to keep participation high, but consistent enough to surface recurring friction and sentiment drift.
              </p>
            </div>
          </CardContent>
        </Card>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
            >
              <Card className="surface-strong">
                <CardContent className="flex items-start gap-4 p-0">
                  <div className="rounded-2xl bg-amber/20 p-3 text-amber-strong">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Check-in captured</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      It is now reflected across the dashboard, team cards, and reports using local browser storage for the demo.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
