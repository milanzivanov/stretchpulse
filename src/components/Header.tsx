"use client";

import type { NotificationStatus, TimerMode } from "@/types/stretchpulse";

interface HeaderProps {
  mode: TimerMode;
  soundEnabled: boolean;
  notificationStatus: NotificationStatus;
  onToggleSound: () => void;
  onRequestNotifications: () => void;
}

function getNotificationLabel(status: NotificationStatus): string {
  switch (status) {
    case "granted":
      return "Desktop On";
    case "denied":
      return "Alerts Blocked";
    case "unsupported":
      return "In-App Alerts";
    case "default":
      return "Enable Alerts";
  }
}

export function Header({
  mode,
  soundEnabled,
  notificationStatus,
  onToggleSound,
  onRequestNotifications,
}: HeaderProps) {
  const isFocus = mode === "focus";
  const notifLabel = getNotificationLabel(notificationStatus);

  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div
          className={
            isFocus
              ? "flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30 transition-colors"
              : "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30 transition-colors"
          }
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="5" r="2" />
            <path d="M12 7v6l4 2" />
            <path d="M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            StretchUp
          </h1>
          <p className="text-xs text-slate-400">
            Pomodoro-style focus &amp; stretch reminder
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
          title="Toggle sound chime"
        >
          {soundEnabled ? (
            <svg
              className="h-3.5 w-3.5 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          ) : (
            <svg
              className="h-3.5 w-3.5 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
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
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border bg-slate-900 px-3 py-2 text-xs font-medium transition hover:bg-slate-800 ${notificationStatus === "granted"
              ? "border-emerald-500/40 text-emerald-300"
              : "border-slate-800 text-slate-200"
            }`}
          title="Enable browser notifications"
        >
          <svg
            className="h-3.5 w-3.5 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <span>{notifLabel}</span>
        </button>
      </div>
    </header>
  );
}
