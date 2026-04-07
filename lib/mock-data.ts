import { format, parseISO, subDays } from "date-fns";
import type { CheckIn, MoodId, TeamMember, TeamSettings } from "@/lib/types";

export const DEMO_REFERENCE_DATE = "2026-04-07";

export const teamMembers: TeamMember[] = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    role: "Staff Product Manager",
    department: "Product",
    location: "Singapore",
    timezone: "GMT+8",
    focus: "Roadmap clarity",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Maya%20Chen",
  },
  {
    id: "noah-alvarez",
    name: "Noah Alvarez",
    role: "Engineering Manager",
    department: "Engineering",
    location: "Austin, TX",
    timezone: "GMT-5",
    focus: "Platform reliability",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Noah%20Alvarez",
  },
  {
    id: "priya-shah",
    name: "Priya Shah",
    role: "Senior Designer",
    department: "Design",
    location: "London",
    timezone: "GMT+1",
    focus: "Design system cadence",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Priya%20Shah",
  },
  {
    id: "jordan-kim",
    name: "Jordan Kim",
    role: "Frontend Engineer",
    department: "Engineering",
    location: "Seoul",
    timezone: "GMT+9",
    focus: "UI polish and QA",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Jordan%20Kim",
  },
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    role: "People Ops Lead",
    department: "People",
    location: "Milan",
    timezone: "GMT+2",
    focus: "Onboarding flow",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Elena%20Rossi",
  },
  {
    id: "marcus-bell",
    name: "Marcus Bell",
    role: "Customer Success Manager",
    department: "Success",
    location: "Toronto",
    timezone: "GMT-4",
    focus: "Escalation handling",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Marcus%20Bell",
  },
  {
    id: "talia-brooks",
    name: "Talia Brooks",
    role: "Lifecycle Marketer",
    department: "Marketing",
    location: "Denver",
    timezone: "GMT-6",
    focus: "Launch support",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Talia%20Brooks",
  },
  {
    id: "hugo-martins",
    name: "Hugo Martins",
    role: "Data Analyst",
    department: "Ops",
    location: "Lisbon",
    timezone: "GMT+1",
    focus: "Survey instrumentation",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Hugo%20Martins",
  },
  {
    id: "avery-singh",
    name: "Avery Singh",
    role: "Backend Engineer",
    department: "Engineering",
    location: "Bangalore",
    timezone: "GMT+5:30",
    focus: "Automation backlog",
    avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=Avery%20Singh",
  },
];

export const defaultTeamSettings: TeamSettings = {
  schedule: "after-standup",
  anonymityDefault: true,
  managerTrendView: true,
  emailDigest: true,
  slackNudges: true,
  fridaySummary: true,
};

const blockerPool = [
  "Waiting on design sign-off before shipping the onboarding refresh.",
  "QA feedback landed late and it is compressing the release window.",
  "Cross-team API dependency is still missing one field for reporting.",
  "Context switching between support escalations and sprint work is dragging focus.",
  "Need a tighter decision on scope before I finish the weekly digest flow.",
  "Data from the last sync is slightly stale, so metrics need a second pass.",
  "Review queue is backing up and I cannot merge the final polish yet.",
];

const winsPool = [
  "Closed the mobile check-in loop and the flow now feels lighter.",
  "Wrapped a customer follow-up that unblocked a long-running edge case.",
  "Tidied the dashboard copy so the team summary reads more clearly.",
  "Shipped a small perf fix that made the charts feel snappier.",
  "Got alignment on the weekly report layout after one quick async pass.",
  "Reduced notification noise in the demo workspace without losing the signal.",
  "Finished the blocker taxonomy draft for people-ops review.",
];

function hashSeed(input: string) {
  return input.split("").reduce((acc, char) => {
    return (acc * 33 + char.charCodeAt(0)) % 1_000_003;
  }, 17);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function moodFromScore(score: number): MoodId {
  if (score >= 5) return "buzzing";
  if (score >= 4) return "steady";
  if (score >= 3) return "pensive";
  if (score >= 2) return "stretched";
  return "drained";
}

function pickFromPool(pool: string[], seed: number) {
  return pool[seed % pool.length];
}

function buildDemoHistory() {
  const history: CheckIn[] = [];
  const referenceDate = parseISO(DEMO_REFERENCE_DATE);

  for (const [memberIndex, member] of teamMembers.entries()) {
    for (let offset = 29; offset >= 0; offset -= 1) {
      const date = format(subDays(referenceDate, offset), "yyyy-MM-dd");
      const attendanceSeed = hashSeed(`${member.id}:${date}:attendance`);
      const shouldSkip = attendanceSeed % 11 === 0;

      if (shouldSkip) {
        continue;
      }

      const trend = Math.sin((memberIndex * 1.15 + offset) / 4.2);
      const noise = ((hashSeed(`${member.id}:${date}:noise`) % 100) / 100 - 0.5) * 1.3;
      const energy = clamp(Math.round(3.2 + trend + noise), 1, 5);
      const moodScore = clamp(Math.round(3.1 + trend * 0.9 + noise), 1, 5);
      const blockerSeed = hashSeed(`${member.id}:${date}:blocker`);
      const blocker =
        energy <= 2 || blockerSeed % 100 > 83
          ? pickFromPool(blockerPool, blockerSeed + memberIndex)
          : "";

      history.push({
        id: `${member.id}-${date}`,
        memberId: member.id,
        date,
        energy,
        mood: moodFromScore(moodScore),
        blocker,
        wins: pickFromPool(winsPool, hashSeed(`${member.id}:${date}:wins`)),
        anonymous: blocker.length > 0 && hashSeed(`${member.id}:${date}:anonymous`) % 8 === 0,
      });
    }
  }

  return history.sort((a, b) => a.date.localeCompare(b.date) || a.memberId.localeCompare(b.memberId));
}

export const demoCheckInHistory = buildDemoHistory();
