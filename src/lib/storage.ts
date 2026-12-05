import { STORAGE_KEY } from "@/data/stretches";
import type { DailyStats, PersistedState, ThemeMode } from "@/types/stretchpulse";

export interface LoadedPreferences {
  focusMinutes?: number;
  stretchMinutes?: number;
  autoStart?: boolean;
  soundEnabled?: boolean;
  volume?: number;
  theme?: ThemeMode;
  stats?: DailyStats;
}

export function loadPersistedState(): LoadedPreferences | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return null;
    }

    const data = parsed as Partial<PersistedState>;
    const loaded: LoadedPreferences = {};

    if (
      typeof data.focusMinutes === "number" &&
      data.focusMinutes >= 1 &&
      data.focusMinutes <= 180
    ) {
      loaded.focusMinutes = data.focusMinutes;
    }

    if (
      typeof data.stretchMinutes === "number" &&
      data.stretchMinutes >= 1 &&
      data.stretchMinutes <= 30
    ) {
      loaded.stretchMinutes = data.stretchMinutes;
    }

    if (typeof data.autoStart === "boolean") {
      loaded.autoStart = data.autoStart;
    }

    if (typeof data.soundEnabled === "boolean") {
      loaded.soundEnabled = data.soundEnabled;
    }

    if (
      typeof data.volume === "number" &&
      data.volume >= 0 &&
      data.volume <= 1
    ) {
      loaded.volume = data.volume;
    }

    if (data.theme === "light" || data.theme === "dark") {
      loaded.theme = data.theme;
    }

    if (
      data.stats &&
      typeof data.stats === "object" &&
      data.stats.date === new Date().toDateString()
    ) {
      loaded.stats = {
        stretchesDone:
          typeof data.stats.stretchesDone === "number"
            ? data.stats.stretchesDone
            : 0,
        focusBlocks:
          typeof data.stats.focusBlocks === "number"
            ? data.stats.focusBlocks
            : 0,
        stretchMinutesTotal:
          typeof data.stats.stretchMinutesTotal === "number"
            ? data.stats.stretchMinutesTotal
            : 0,
      };
    }

    return loaded;
  } catch {
    return null;
  }
}

export function savePersistedState(
  state: Omit<PersistedState, "stats"> & { stats: DailyStats },
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const payload: PersistedState = {
      focusMinutes: state.focusMinutes,
      stretchMinutes: state.stretchMinutes,
      autoStart: state.autoStart,
      soundEnabled: state.soundEnabled,
      volume: state.volume,
      theme: state.theme,
      stats: {
        date: new Date().toDateString(),
        stretchesDone: state.stats.stretchesDone,
        focusBlocks: state.stats.focusBlocks,
        stretchMinutesTotal: state.stats.stretchMinutesTotal,
      },
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}
