"use client";

import type {
  NotificationStatus,
  ThemeMode,
  TimerMode,
} from "@/types/stretchpulse";

interface HeaderProps {
  mode: TimerMode;
  theme: ThemeMode;
  soundEnabled: boolean;
  notificationStatus: NotificationStatus;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onRequestNotifications: () => void;
}

function getNotificationLabel(status: NotificationStatus): string {
  switch (status) {
    case "granted":
      return "Alerts On";
    case "denied":
      return "Blocked";
    case "unsupported":
      return "In-App";
    case "default":
      return "Alerts";
  }
}

export function Header({
  mode,
  theme,
  soundEnabled,
  notificationStatus,
  onToggleTheme,
  onToggleSound,
  onRequestNotifications,
}: HeaderProps) {
  const isFocus = mode === "focus";
  const notifLabel = getNotificationLabel(notificationStatus);

  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
      <div className="flex items-center gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 ${
            isFocus
              ? "border-primary/25 bg-primary-soft text-primary-text"
              : "border-accent/25 bg-accent-soft text-accent-text"
          }`}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
            <path d="M12 2v1.5" />
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-xl font-semibold tracking-tight text-fg sm:text-2xl">
              StretchPulse
            </h1>
            <span
              className={`hidden items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide sm:inline-flex ${
                isFocus
                  ? "bg-primary-soft text-primary-text"
                  : "bg-accent-soft text-accent-text"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isFocus ? "bg-primary" : "bg-accent-bright"
                }`}
              />
              {isFocus ? "Focus Rhythm" : "Move & Reset"}
            </span>
          </div>
          <p className="text-xs font-medium text-muted">
            Mindful focus intervals &amp; guided desk stretches
          </p>
        </div>
      </div>

      <nav
        aria-label="Workspace preferences"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={theme === "dark"}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className="sp-card inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-fg transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:opacity-85"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <svg
              className="h-4 w-4 text-warm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            <svg
              className="h-4 w-4 text-primary-text"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
          <span className="hidden sm:inline">
            {theme === "dark" ? "Light" : "Dark"}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="sp-card inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-fg transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:opacity-85"
          title="Toggle sound chime"
        >
          {soundEnabled ? (
            <svg
              className="h-4 w-4 text-accent-text"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg
              className="h-4 w-4 text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
          <span>{soundEnabled ? "Sound On" : "Muted"}</span>
        </button>

        <button
          type="button"
          onClick={onRequestNotifications}
          className={`sp-card inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:opacity-85 ${
            notificationStatus === "granted"
              ? "border-accent/40 text-accent-text"
              : "text-fg"
          }`}
          title="Enable desktop browser notifications"
        >
          <svg
            className={`h-4 w-4 ${
              notificationStatus === "granted"
                ? "text-accent-text"
                : "text-muted"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <span>{notifLabel}</span>
        </button>
      </nav>
    </header>
  );
}
