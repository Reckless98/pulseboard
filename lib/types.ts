export type MoodId = "buzzing" | "steady" | "pensive" | "stretched" | "drained";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  location: string;
  timezone: string;
  focus: string;
  avatarUrl: string;
}

export interface CheckIn {
  id: string;
  memberId: string;
  date: string;
  energy: number;
  mood: MoodId;
  blocker: string;
  wins: string;
  anonymous: boolean;
}

export type CheckInSchedule = "morning" | "after-standup" | "end-of-day";

export interface TeamSettings {
  schedule: CheckInSchedule;
  anonymityDefault: boolean;
  managerTrendView: boolean;
  emailDigest: boolean;
  slackNudges: boolean;
  fridaySummary: boolean;
}

export interface DailyPulsePoint {
  date: string;
  label: string;
  pulse: number;
  energy: number;
  moodScore: number;
  completionRate: number;
}

export interface BlockerFeedItem {
  id: string;
  date: string;
  label: string;
  blocker: string;
  mood: MoodId;
  memberId: string;
}

export interface ReportSummary {
  label: string;
  periodDays: number;
  pulse: number;
  pulseDelta: number;
  completionRate: number;
  completionDelta: number;
  avgEnergy: number;
  avgEnergyDelta: number;
  blockerCount: number;
  blockerDelta: number;
  topBlockers: string[];
  sentimentLabel: string;
  exportSummary: string;
}
