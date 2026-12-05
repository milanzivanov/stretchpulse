"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  DEFAULT_FOCUS_MINUTES,
  DEFAULT_STRETCH_MINUTES,
  DEFAULT_VOLUME,
  SNOOZE_MINUTES,
  STRETCHES,
} from "@/data/stretches";
import { getAudioContext, playChime } from "@/lib/audio";
import { clampNumber, formatTime } from "@/lib/format";
import {
  getNotificationStatus,
  requestNotificationPermission,
  sendBrowserNotification,
} from "@/lib/notifications";
import { loadPersistedState, savePersistedState } from "@/lib/storage";
import type {
  DailyStats,
  ModalState,
  NotificationStatus,
  ThemeMode,
  TimerMode,
} from "@/types/stretchpulse";

export interface StretchPulseState {
  mode: TimerMode;
  theme: ThemeMode;
  focusMinutes: number;
  stretchMinutes: number;
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  autoStart: boolean;
  soundEnabled: boolean;
  volume: number;
  stretchIndex: number;
  stats: DailyStats;
  toastMessage: string | null;
  modal: ModalState;
  notificationStatus: NotificationStatus;
}

const SERVER_SNAPSHOT: StretchPulseState = {
  mode: "focus",
  theme: "light",
  focusMinutes: DEFAULT_FOCUS_MINUTES,
  stretchMinutes: DEFAULT_STRETCH_MINUTES,
  remainingSeconds: DEFAULT_FOCUS_MINUTES * 60,
  totalSeconds: DEFAULT_FOCUS_MINUTES * 60,
  isRunning: false,
  autoStart: true,
  soundEnabled: true,
  volume: DEFAULT_VOLUME,
  stretchIndex: 0,
  stats: {
    stretchesDone: 0,
    focusBlocks: 0,
    stretchMinutesTotal: 0,
  },
  toastMessage: null,
  modal: {
    open: false,
    isTest: false,
  },
  notificationStatus: "default",
};

type Listener = () => void;

const listeners = new Set<Listener>();
let clientSnapshot: StretchPulseState | null = null;

function initClientSnapshot(): StretchPulseState {
  const saved = loadPersistedState();
  const focusMinutes = saved?.focusMinutes ?? DEFAULT_FOCUS_MINUTES;
  const stretchMinutes = saved?.stretchMinutes ?? DEFAULT_STRETCH_MINUTES;
  const prefersDark =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme: ThemeMode =
    saved?.theme ?? (prefersDark ? "dark" : SERVER_SNAPSHOT.theme);

  return {
    ...SERVER_SNAPSHOT,
    theme: initialTheme,
    focusMinutes,
    stretchMinutes,
    totalSeconds: focusMinutes * 60,
    remainingSeconds: focusMinutes * 60,
    autoStart: saved?.autoStart ?? SERVER_SNAPSHOT.autoStart,
    soundEnabled: saved?.soundEnabled ?? SERVER_SNAPSHOT.soundEnabled,
    volume: saved?.volume ?? SERVER_SNAPSHOT.volume,
    stats: saved?.stats ?? SERVER_SNAPSHOT.stats,
    notificationStatus: getNotificationStatus(),
  };
}

function getSnapshot(): StretchPulseState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  if (clientSnapshot === null) {
    clientSnapshot = initClientSnapshot();
  }
  return clientSnapshot;
}

function getServerSnapshot(): StretchPulseState {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function persist(next: StretchPulseState): void {
  savePersistedState({
    focusMinutes: next.focusMinutes,
    stretchMinutes: next.stretchMinutes,
    autoStart: next.autoStart,
    soundEnabled: next.soundEnabled,
    volume: next.volume,
    theme: next.theme,
    stats: next.stats,
  });
}

function setState(
  updater: (prev: StretchPulseState) => StretchPulseState,
  shouldPersist = false,
): StretchPulseState {
  const prev = getSnapshot();
  const next = updater(prev);
  clientSnapshot = next;
  if (shouldPersist) {
    persist(next);
  }
  emit();
  return next;
}

function handlePhaseComplete(): void {
  const prev = getSnapshot();

  if (prev.mode === "focus") {
    const nextStretchIndex = (prev.stretchIndex + 1) % STRETCHES.length;
    const nextMove = STRETCHES[nextStretchIndex];
    const stretchSeconds = prev.stretchMinutes * 60;

    setState(
      (curr) => ({
        ...curr,
        mode: "stretch",
        totalSeconds: stretchSeconds,
        remainingSeconds: stretchSeconds,
        isRunning: curr.autoStart,
        stretchIndex: nextStretchIndex,
        stats: {
          ...curr.stats,
          focusBlocks: curr.stats.focusBlocks + 1,
        },
        toastMessage: `Focus complete! Time for a ${curr.stretchMinutes}-minute stretch break.`,
        modal: { open: true, isTest: false },
      }),
      true,
    );

    if (prev.autoStart) {
      getAudioContext();
    }
    playChime("stretch", prev.soundEnabled, prev.volume);
    sendBrowserNotification(
      "Time to Stand Up & Stretch!",
      `Try: ${nextMove.name} (${prev.stretchMinutes}m break)`,
    );
  } else {
    const focusSeconds = prev.focusMinutes * 60;

    setState(
      (curr) => ({
        ...curr,
        mode: "focus",
        totalSeconds: focusSeconds,
        remainingSeconds: focusSeconds,
        isRunning: curr.autoStart,
        stats: {
          ...curr.stats,
          stretchesDone: curr.stats.stretchesDone + 1,
          stretchMinutesTotal:
            curr.stats.stretchMinutesTotal + curr.stretchMinutes,
        },
        toastMessage: "Great stretch! Back to focus mode.",
        modal: { open: false, isTest: false },
      }),
      true,
    );

    if (prev.autoStart) {
      getAudioContext();
    }
    playChime("focus", prev.soundEnabled, prev.volume);
    sendBrowserNotification(
      "Stretch Break Complete",
      "Ready to jump back into focus!",
    );
  }
}

function tick(): void {
  const curr = getSnapshot();
  if (!curr.isRunning) {
    return;
  }
  if (curr.remainingSeconds > 0) {
    setState((prev) => ({
      ...prev,
      remainingSeconds: prev.remainingSeconds - 1,
    }));
  } else {
    handlePhaseComplete();
  }
}

export const stretchPulseActions = {
  toggleTheme(): void {
    setState(
      (prev) => ({
        ...prev,
        theme: prev.theme === "light" ? "dark" : "light",
      }),
      true,
    );
  },

  toggleStartPause(): void {
    const curr = getSnapshot();
    if (curr.isRunning) {
      setState((prev) => ({ ...prev, isRunning: false }));
    } else {
      getAudioContext();
      setState((prev) => ({ ...prev, isRunning: true }));
    }
  },

  resetTimer(): void {
    setState((prev) => {
      const mins =
        prev.mode === "focus" ? prev.focusMinutes : prev.stretchMinutes;
      const total = mins * 60;
      return {
        ...prev,
        isRunning: false,
        totalSeconds: total,
        remainingSeconds: total,
      };
    });
  },

  selectMode(mode: TimerMode, autoRun = false): void {
    if (autoRun) {
      getAudioContext();
    }
    setState((prev) => {
      const mins = mode === "focus" ? prev.focusMinutes : prev.stretchMinutes;
      const total = mins * 60;
      return {
        ...prev,
        mode,
        isRunning: autoRun,
        totalSeconds: total,
        remainingSeconds: total,
      };
    });
  },

  skipPhase(): void {
    const curr = getSnapshot();
    const nextMode: TimerMode = curr.mode === "focus" ? "stretch" : "focus";

    if (nextMode === "stretch") {
      playChime("stretch", curr.soundEnabled, curr.volume);
    }

    setState((prev) => {
      const mins =
        nextMode === "focus" ? prev.focusMinutes : prev.stretchMinutes;
      const total = mins * 60;
      return {
        ...prev,
        mode: nextMode,
        isRunning: false,
        totalSeconds: total,
        remainingSeconds: total,
        modal:
          nextMode === "stretch" ? { open: true, isTest: false } : prev.modal,
      };
    });
  },

  toggleSound(): void {
    const curr = getSnapshot();
    const nextEnabled = !curr.soundEnabled;
    setState((prev) => ({ ...prev, soundEnabled: nextEnabled }), true);
    if (nextEnabled) {
      playChime("focus", true, curr.volume);
    }
  },

  async requestNotifications(): Promise<void> {
    const status = getNotificationStatus();

    if (status === "unsupported") {
      setState((prev) => ({
        ...prev,
        notificationStatus: "unsupported",
        toastMessage:
          "Desktop notifications aren't supported here — in-page alerts and sound are active.",
      }));
      return;
    }

    if (status === "granted") {
      sendBrowserNotification("StretchPulse", "Desktop alerts are active!");
      setState((prev) => ({
        ...prev,
        notificationStatus: "granted",
        toastMessage: "Desktop notifications are active!",
      }));
      return;
    }

    const permission = await requestNotificationPermission();
    if (permission === "granted") {
      sendBrowserNotification(
        "StretchPulse",
        "You'll get desktop alerts when it's time to stretch!",
      );
      setState((prev) => ({
        ...prev,
        notificationStatus: "granted",
        toastMessage: "Desktop notifications enabled!",
      }));
    } else if (permission === "unsupported") {
      setState((prev) => ({
        ...prev,
        notificationStatus: "unsupported",
        toastMessage:
          "In-page popups and sound chimes are active for reminders.",
      }));
    } else {
      setState((prev) => ({
        ...prev,
        notificationStatus: permission,
        toastMessage:
          "Desktop alerts were blocked; in-page popups and sound chimes remain active.",
      }));
    }
  },

  testReminder(): void {
    const curr = getSnapshot();
    playChime("stretch", curr.soundEnabled, curr.volume);
    sendBrowserNotification(
      "StretchPulse Test",
      "Time to stand up and stretch!",
    );
    setState((prev) => ({
      ...prev,
      modal: { open: true, isTest: true },
    }));
  },

  updateFocusMinutes(value: number | string): void {
    const clamped = clampNumber(value, 1, 180, DEFAULT_FOCUS_MINUTES);
    setState((prev) => {
      const shouldResetClock = prev.mode === "focus" && !prev.isRunning;
      const total = shouldResetClock ? clamped * 60 : prev.totalSeconds;
      return {
        ...prev,
        focusMinutes: clamped,
        totalSeconds: total,
        remainingSeconds: shouldResetClock ? total : prev.remainingSeconds,
      };
    }, true);
  },

  updateStretchMinutes(value: number | string): void {
    const clamped = clampNumber(value, 1, 30, DEFAULT_STRETCH_MINUTES);
    setState((prev) => {
      const shouldResetClock = prev.mode === "stretch" && !prev.isRunning;
      const total = shouldResetClock ? clamped * 60 : prev.totalSeconds;
      return {
        ...prev,
        stretchMinutes: clamped,
        totalSeconds: total,
        remainingSeconds: shouldResetClock ? total : prev.remainingSeconds,
      };
    }, true);
  },

  setAutoStart(autoStart: boolean): void {
    setState((prev) => ({ ...prev, autoStart }), true);
  },

  setVolumePercent(percent: number): void {
    const clamped = Math.max(0, Math.min(100, percent));
    setState((prev) => ({ ...prev, volume: clamped / 100 }), true);
  },

  prevStretch(): void {
    setState((prev) => ({
      ...prev,
      stretchIndex: (prev.stretchIndex - 1 + STRETCHES.length) % STRETCHES.length,
    }));
  },

  nextStretch(): void {
    setState((prev) => ({
      ...prev,
      stretchIndex: (prev.stretchIndex + 1) % STRETCHES.length,
    }));
  },

  selectStretch(index: number): void {
    if (index < 0 || index >= STRETCHES.length) {
      return;
    }
    setState((prev) => ({
      ...prev,
      stretchIndex: index,
    }));
  },

  startStretchFromModal(): void {
    const curr = getSnapshot();
    getAudioContext();

    if (curr.mode !== "stretch") {
      const total = curr.stretchMinutes * 60;
      setState((prev) => ({
        ...prev,
        mode: "stretch",
        totalSeconds: total,
        remainingSeconds: total,
        isRunning: true,
        modal: { open: false, isTest: false },
      }));
    } else {
      setState((prev) => ({
        ...prev,
        isRunning: true,
        modal: { open: false, isTest: false },
      }));
    }
  },

  snoozeFromModal(): void {
    getAudioContext();
    const snoozeSeconds = SNOOZE_MINUTES * 60;
    setState((prev) => ({
      ...prev,
      mode: "focus",
      totalSeconds: snoozeSeconds,
      remainingSeconds: snoozeSeconds,
      isRunning: true,
      modal: { open: false, isTest: false },
      toastMessage: `Snoozed for ${SNOOZE_MINUTES} minutes.`,
    }));
  },

  closeModal(): void {
    setState((prev) => ({
      ...prev,
      modal: { open: false, isTest: false },
    }));
  },

  dismissToast(): void {
    setState((prev) => ({ ...prev, toastMessage: null }));
  },
};

export function useStretchPulse() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  // Manage 1-second timer interval while running
  useEffect(() => {
    if (!state.isRunning) {
      return;
    }
    const intervalId = window.setInterval(tick, 1000);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [state.isRunning]);

  // Keep document title synchronized with live countdown
  useEffect(() => {
    const timeStr = formatTime(state.remainingSeconds);
    const phaseLabel = state.mode === "focus" ? "Focus" : "Stretch";
    document.title = `${timeStr} — ${phaseLabel} | StretchPulse`;
  }, [state.remainingSeconds, state.mode]);

  // Subtle keyboard shortcuts (Space = start/pause, R = reset)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (state.modal.open || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        tag === "BUTTON" ||
        tag === "A" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        stretchPulseActions.toggleStartPause();
      } else if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        stretchPulseActions.resetTimer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [state.modal.open]);

  return {
    state,
    currentStretch: STRETCHES[state.stretchIndex],
    actions: stretchPulseActions,
  };
}
