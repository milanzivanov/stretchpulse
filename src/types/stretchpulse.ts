export type TimerMode = "focus" | "stretch";

export type ThemeMode = "light" | "dark";

export type NotificationStatus =
  | "unsupported"
  | "default"
  | "granted"
  | "denied";

export interface StretchMove {
  readonly name: string;
  readonly duration: string;
  readonly target: string;
  readonly desc: string;
}

export interface DailyStats {
  stretchesDone: number;
  focusBlocks: number;
  stretchMinutesTotal: number;
}

export interface PersistedStats extends DailyStats {
  date: string;
}

export interface PersistedState {
  focusMinutes: number;
  stretchMinutes: number;
  autoStart: boolean;
  soundEnabled: boolean;
  volume: number;
  theme?: ThemeMode;
  stats: PersistedStats;
}

export interface ModalState {
  open: boolean;
  isTest: boolean;
}
