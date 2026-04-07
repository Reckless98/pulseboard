import { defaultTeamSettings } from "@/lib/mock-data";
import type { CheckIn, TeamSettings } from "@/lib/types";

const CHECK_INS_KEY = "pulseboard:demo-checkins";
const SETTINGS_KEY = "pulseboard:settings";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function readStoredCheckIns(): CheckIn[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CHECK_INS_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as CheckIn[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeStoredCheckIns(checkIns: CheckIn[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(CHECK_INS_KEY, JSON.stringify(checkIns));
}

export function readStoredSettings(): TeamSettings {
  if (!canUseStorage()) {
    return defaultTeamSettings;
  }

  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);

    if (!raw) {
      return defaultTeamSettings;
    }

    return {
      ...defaultTeamSettings,
      ...(JSON.parse(raw) as Partial<TeamSettings>),
    };
  } catch {
    return defaultTeamSettings;
  }
}

export function writeStoredSettings(settings: TeamSettings) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
