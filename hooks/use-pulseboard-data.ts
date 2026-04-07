"use client";

import { useEffect, useMemo, useState } from "react";
import { demoCheckInHistory, defaultTeamSettings, teamMembers } from "@/lib/mock-data";
import { mergeCheckIns } from "@/lib/pulse";
import { readStoredCheckIns, readStoredSettings, writeStoredCheckIns, writeStoredSettings } from "@/lib/storage";
import type { CheckIn, MoodId, TeamSettings } from "@/lib/types";

interface SubmitCheckInInput {
  memberId: string;
  energy: number;
  mood: MoodId;
  blocker: string;
  wins: string;
  anonymous: boolean;
}

export function usePulseboardData() {
  const [storedCheckIns, setStoredCheckIns] = useState<CheckIn[]>([]);
  const [settings, setSettings] = useState<TeamSettings>(defaultTeamSettings);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setStoredCheckIns(readStoredCheckIns());
      setSettings(readStoredSettings());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const allCheckIns = useMemo(() => {
    return mergeCheckIns(demoCheckInHistory, storedCheckIns);
  }, [storedCheckIns]);

  function submitCheckIn(input: SubmitCheckInInput) {
    const date = new Date().toISOString().slice(0, 10);
    const nextCheckIn: CheckIn = {
      id: `local-${input.memberId}-${date}`,
      memberId: input.memberId,
      date,
      energy: input.energy,
      mood: input.mood,
      blocker: input.blocker.trim(),
      wins: input.wins.trim(),
      anonymous: input.anonymous,
    };

    setStoredCheckIns((current) => {
      const next = [
        ...current.filter(
          (item) => !(item.memberId === nextCheckIn.memberId && item.date === nextCheckIn.date),
        ),
        nextCheckIn,
      ].sort((a, b) => a.date.localeCompare(b.date) || a.memberId.localeCompare(b.memberId));
      writeStoredCheckIns(next);
      return next;
    });

    return nextCheckIn;
  }

  function updateSettings(patch: Partial<TeamSettings>) {
    setSettings((current) => {
      const next = {
        ...current,
        ...patch,
      };

      writeStoredSettings(next);
      return next;
    });
  }

  return {
    teamMembers,
    checkIns: allCheckIns,
    settings,
    submitCheckIn,
    updateSettings,
  };
}
