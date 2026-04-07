import { format, parseISO, subDays } from "date-fns";
import { DEMO_REFERENCE_DATE } from "@/lib/mock-data";
import type {
  BlockerFeedItem,
  CheckIn,
  DailyPulsePoint,
  MoodId,
  ReportSummary,
  TeamMember,
} from "@/lib/types";

export const moodMeta: Record<
  MoodId,
  {
    label: string;
    emoji: string;
    score: number;
    accent: string;
    bg: string;
    description: string;
  }
> = {
  buzzing: {
    label: "Buzzing",
    emoji: "🤩",
    score: 5,
    accent: "text-amber-strong",
    bg: "bg-amber/20",
    description: "Strong momentum and headroom.",
  },
  steady: {
    label: "Steady",
    emoji: "🙂",
    score: 4,
    accent: "text-success",
    bg: "bg-mint/25",
    description: "Good pace with a manageable workload.",
  },
  pensive: {
    label: "Pensive",
    emoji: "😌",
    score: 3,
    accent: "text-lilac",
    bg: "bg-lilac/20",
    description: "Doing fine, but watching a few edges.",
  },
  stretched: {
    label: "Stretched",
    emoji: "😵",
    score: 2,
    accent: "text-warning",
    bg: "bg-amber/15",
    description: "Needs room or clarity soon.",
  },
  drained: {
    label: "Drained",
    emoji: "😮‍💨",
    score: 1,
    accent: "text-danger",
    bg: "bg-rose/20",
    description: "Running low and likely blocked.",
  },
};

export const moodOptions = (Object.keys(moodMeta) as MoodId[]).map((mood) => ({
  id: mood,
  ...moodMeta[mood],
}));

export function calculatePulseScore(energy: number, mood: MoodId) {
  return Math.round((((energy * 0.58 + moodMeta[mood].score * 0.42) - 1) / 4) * 100);
}

function round(value: number, digits = 0) {
  return Number(value.toFixed(digits));
}

function groupByDate(checkIns: CheckIn[]) {
  const groups = new Map<string, CheckIn[]>();

  for (const item of checkIns) {
    const existing = groups.get(item.date) ?? [];
    existing.push(item);
    groups.set(item.date, existing);
  }

  return groups;
}

export function mergeCheckIns(baseCheckIns: CheckIn[], localCheckIns: CheckIn[]) {
  const merged = new Map<string, CheckIn>();

  for (const item of [...baseCheckIns, ...localCheckIns]) {
    merged.set(`${item.memberId}:${item.date}`, item);
  }

  return Array.from(merged.values()).sort(
    (a, b) => a.date.localeCompare(b.date) || a.memberId.localeCompare(b.memberId),
  );
}

export function getLatestDate(checkIns: CheckIn[]) {
  return checkIns.reduce((latest, item) => {
    return item.date > latest ? item.date : latest;
  }, DEMO_REFERENCE_DATE);
}

export function getCheckInsForWindow(checkIns: CheckIn[], days: number, endDate = getLatestDate(checkIns)) {
  const start = format(subDays(parseISO(endDate), days - 1), "yyyy-MM-dd");
  return checkIns.filter((item) => item.date >= start && item.date <= endDate);
}

export function getDailyPulseSeries(
  checkIns: CheckIn[],
  memberCount: number,
  days = 30,
): DailyPulsePoint[] {
  const windowed = getCheckInsForWindow(checkIns, days);
  const grouped = groupByDate(windowed);

  return Array.from(grouped.entries())
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([date, items]) => {
      const pulse = items.reduce((sum, item) => sum + calculatePulseScore(item.energy, item.mood), 0) / items.length;
      const energy = items.reduce((sum, item) => sum + item.energy, 0) / items.length;
      const moodScore = items.reduce((sum, item) => sum + moodMeta[item.mood].score, 0) / items.length;

      return {
        date,
        label: format(parseISO(date), "MMM d"),
        pulse: round(pulse),
        energy: round(energy, 1),
        moodScore: round(moodScore, 1),
        completionRate: round((items.length / memberCount) * 100),
      };
    });
}

export function getMoodDistribution(checkIns: CheckIn[], days = 7) {
  const windowed = getCheckInsForWindow(checkIns, days);

  return moodOptions.map((mood) => ({
    mood: mood.label,
    emoji: mood.emoji,
    value: windowed.filter((item) => item.mood === mood.id).length,
    fill: mood.id === "buzzing"
      ? "#f4a65a"
      : mood.id === "steady"
        ? "#97c9b4"
        : mood.id === "pensive"
          ? "#b8add9"
          : mood.id === "stretched"
            ? "#d59d66"
            : "#e7b1a0",
  }));
}

export function getAverageEnergy(checkIns: CheckIn[], days = 7) {
  const windowed = getCheckInsForWindow(checkIns, days);

  if (windowed.length === 0) {
    return 0;
  }

  return round(windowed.reduce((sum, item) => sum + item.energy, 0) / windowed.length, 1);
}

export function getAveragePulse(checkIns: CheckIn[], days = 7) {
  const windowed = getCheckInsForWindow(checkIns, days);

  if (windowed.length === 0) {
    return 0;
  }

  return round(
    windowed.reduce((sum, item) => sum + calculatePulseScore(item.energy, item.mood), 0) /
      windowed.length,
  );
}

export function getCompletionRate(checkIns: CheckIn[], memberCount: number, days = 7) {
  const windowed = getCheckInsForWindow(checkIns, days);
  const expected = memberCount * days;

  if (expected === 0) {
    return 0;
  }

  return round((windowed.length / expected) * 100);
}

export function getRecentBlockers(
  checkIns: CheckIn[],
  members: TeamMember[],
  limit = 6,
): BlockerFeedItem[] {
  const memberMap = new Map(members.map((member) => [member.id, member]));

  return [...checkIns]
    .filter((item) => item.blocker.trim().length > 0)
    .sort((left, right) => right.date.localeCompare(left.date))
    .slice(0, limit)
    .map((item) => ({
      id: item.id,
      date: item.date,
      label: item.anonymous ? "Anonymous teammate" : memberMap.get(item.memberId)?.name ?? "Teammate",
      blocker: item.blocker,
      mood: item.mood,
      memberId: item.memberId,
    }));
}

export function getMemberHistory(checkIns: CheckIn[], memberId: string) {
  return checkIns.filter((item) => item.memberId === memberId);
}

export function getLatestCheckIn(checkIns: CheckIn[], memberId: string) {
  const history = getMemberHistory(checkIns, memberId);
  return history[history.length - 1];
}

export function getMemberSparkline(checkIns: CheckIn[], memberId: string, days = 14) {
  return getMemberHistory(checkIns, memberId)
    .slice(-days)
    .map((item) => ({
      date: item.date,
      value: calculatePulseScore(item.energy, item.mood),
    }));
}

export function getMemberAverageEnergy(checkIns: CheckIn[], memberId: string, days = 7) {
  const history = getMemberHistory(checkIns, memberId).slice(-days);

  if (history.length === 0) {
    return 0;
  }

  return round(history.reduce((sum, item) => sum + item.energy, 0) / history.length, 1);
}

export function getMemberStreak(checkIns: CheckIn[], memberId: string) {
  const history = getMemberHistory(checkIns, memberId);

  if (history.length === 0) {
    return 0;
  }

  const dates = new Set(history.map((item) => item.date));
  let streak = 0;
  let cursor = parseISO(history[history.length - 1].date);

  while (dates.has(format(cursor, "yyyy-MM-dd"))) {
    streak += 1;
    cursor = subDays(cursor, 1);
  }

  return streak;
}

const blockerThemes = [
  { label: "Review queue", tokens: ["review", "approval", "sign-off", "feedback", "merge"] },
  { label: "Cross-team dependencies", tokens: ["dependency", "cross-team", "api", "waiting"] },
  { label: "Spec clarity", tokens: ["scope", "decision", "clarity", "sign-off"] },
  { label: "Context switching", tokens: ["context", "support", "escalation", "focus"] },
  { label: "QA / release pressure", tokens: ["qa", "release", "bug", "window"] },
  { label: "Data follow-up", tokens: ["data", "metrics", "stale", "reporting"] },
];

export function getTopBlockerThemes(checkIns: CheckIn[], days = 30, limit = 3) {
  const counts = new Map<string, number>();
  const windowed = getCheckInsForWindow(checkIns, days).filter((item) => item.blocker.trim().length > 0);

  for (const item of windowed) {
    const lower = item.blocker.toLowerCase();
    let matched = false;

    for (const theme of blockerThemes) {
      if (theme.tokens.some((token) => lower.includes(token))) {
        counts.set(theme.label, (counts.get(theme.label) ?? 0) + 1);
        matched = true;
      }
    }

    if (!matched) {
      counts.set("Async alignment", (counts.get("Async alignment") ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .sort((left, right) => right[1] - left[1])
    .slice(0, limit)
    .map(([label]) => label);
}

function getCheckInsForRange(checkIns: CheckIn[], startDate: string, endDate: string) {
  return checkIns.filter((item) => item.date >= startDate && item.date <= endDate);
}

function getSentimentLabel(avgMoodScore: number) {
  if (avgMoodScore >= 4.5) return "Team momentum is bright and steady.";
  if (avgMoodScore >= 3.6) return "Energy looks healthy with a few edges to watch.";
  if (avgMoodScore >= 2.8) return "The team is mixed. Keep an eye on blocker follow-through.";
  return "The team is carrying strain. Clearing queue pressure should help first.";
}

export function getReportSummary(
  checkIns: CheckIn[],
  members: TeamMember[],
  days: number,
  label: string,
): ReportSummary {
  const endDate = getLatestDate(checkIns);
  const current = getCheckInsForWindow(checkIns, days, endDate);
  const previousEnd = format(subDays(parseISO(endDate), days), "yyyy-MM-dd");
  const previousStart = format(subDays(parseISO(previousEnd), days - 1), "yyyy-MM-dd");
  const previous = getCheckInsForRange(checkIns, previousStart, previousEnd);

  const pulse = current.length
    ? round(current.reduce((sum, item) => sum + calculatePulseScore(item.energy, item.mood), 0) / current.length)
    : 0;
  const previousPulse = previous.length
    ? round(previous.reduce((sum, item) => sum + calculatePulseScore(item.energy, item.mood), 0) / previous.length)
    : 0;
  const avgEnergy = current.length
    ? round(current.reduce((sum, item) => sum + item.energy, 0) / current.length, 1)
    : 0;
  const previousEnergy = previous.length
    ? round(previous.reduce((sum, item) => sum + item.energy, 0) / previous.length, 1)
    : 0;
  const completionRate = round((current.length / (members.length * days)) * 100);
  const previousCompletion = round((previous.length / (members.length * days)) * 100);
  const blockerCount = current.filter((item) => item.blocker.trim().length > 0).length;
  const previousBlockers = previous.filter((item) => item.blocker.trim().length > 0).length;
  const avgMoodScore = current.length
    ? current.reduce((sum, item) => sum + moodMeta[item.mood].score, 0) / current.length
    : 0;
  const topBlockers = getTopBlockerThemes(checkIns, days, 3);

  const exportSummary = [
    `PulseBoard ${label} summary`,
    `Pulse score: ${pulse} (${pulse - previousPulse >= 0 ? "+" : ""}${pulse - previousPulse} vs previous period)`,
    `Completion rate: ${completionRate}% (${completionRate - previousCompletion >= 0 ? "+" : ""}${completionRate - previousCompletion} pts)`,
    `Average energy: ${avgEnergy}/5`,
    `Blockers logged: ${blockerCount}`,
    `Top blocker themes: ${topBlockers.join(", ") || "None"}`,
    getSentimentLabel(avgMoodScore),
  ].join("\n");

  return {
    label,
    periodDays: days,
    pulse,
    pulseDelta: pulse - previousPulse,
    completionRate,
    completionDelta: completionRate - previousCompletion,
    avgEnergy,
    avgEnergyDelta: round(avgEnergy - previousEnergy, 1),
    blockerCount,
    blockerDelta: blockerCount - previousBlockers,
    topBlockers,
    sentimentLabel: getSentimentLabel(avgMoodScore),
    exportSummary,
  };
}
