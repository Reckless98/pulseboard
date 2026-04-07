import { describe, expect, it } from "vitest";
import { demoCheckInHistory, teamMembers } from "../lib/mock-data";
import {
  getAveragePulse,
  getDailyPulseSeries,
  getReportSummary,
  getTopBlockerThemes,
  mergeCheckIns,
} from "../lib/pulse";
import type { CheckIn } from "../lib/types";

describe("pulse helpers", () => {
  it("builds a 30-day daily series sorted by date", () => {
    const series = getDailyPulseSeries(demoCheckInHistory, teamMembers.length, 30);

    expect(series).toHaveLength(30);
    expect(series[0]?.date < series[29]?.date).toBe(true);
    expect(series.every((point) => point.pulse >= 0 && point.pulse <= 100)).toBe(true);
  });

  it("merges local overrides by member and day", () => {
    const localCheckIn: CheckIn = {
      id: "local-maya-2026-04-07",
      memberId: "maya-chen",
      date: "2026-04-07",
      energy: 5,
      mood: "buzzing",
      blocker: "",
      wins: "Closed the weekly review loop.",
      anonymous: false,
    };

    const merged = mergeCheckIns(demoCheckInHistory, [localCheckIn]);
    const override = merged.find(
      (item) => item.memberId === localCheckIn.memberId && item.date === localCheckIn.date,
    );

    expect(override?.id).toBe(localCheckIn.id);
    expect(merged.length).toBeGreaterThanOrEqual(demoCheckInHistory.length);
  });

  it("returns stable blocker themes and report summaries", () => {
    const blockers = getTopBlockerThemes(demoCheckInHistory, 30, 3);
    const summary = getReportSummary(demoCheckInHistory, teamMembers, 7, "Weekly");

    expect(blockers).toHaveLength(3);
    expect(summary.label).toBe("Weekly");
    expect(summary.exportSummary).toContain("PulseBoard Weekly summary");
    expect(summary.completionRate).toBeGreaterThan(0);
  });

  it("keeps the average pulse within the expected range", () => {
    const pulse = getAveragePulse(demoCheckInHistory, 7);
    expect(pulse).toBeGreaterThanOrEqual(0);
    expect(pulse).toBeLessThanOrEqual(100);
  });
});
