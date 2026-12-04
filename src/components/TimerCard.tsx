"use client";

import { RING_CIRCUMFERENCE, RING_RADIUS } from "@/data/stretches";
import { formatTime } from "@/lib/format";
import type { DailyStats, TimerMode } from "@/types/stretchpulse";

interface TimerCardProps {
  mode: TimerMode;
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  stats: DailyStats;
  onSelectMode: (mode: TimerMode) => void;
  onToggleStartPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function TimerCard({
  mode,
  remainingSeconds,
  totalSeconds,
  isRunning,
  stats,
  onSelectMode,
  onToggleStartPause,
  onReset,
  onSkip,
}: TimerCardProps) {
  const isFocus = mode === "focus";
  const timeDisplay = formatTime(remainingSeconds);
  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  const startPauseLabel = isRunning
    ? "Pause"
    : remainingSeconds < totalSeconds
      ? "Resume"
      : "Start";

  const subtext = isFocus
    ? isRunning
      ? "Next stretch reminder counting down"
      : "Press Start to begin focus"
    : "Stand up, breathe & move gently";

  return (
    <section className="lg:col-span-7">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl transition-colors sm:p-7">
        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Timer mode"
          className="mb-6 flex items-center justify-center gap-2 rounded-xl bg-slate-950/70 p-1.5 ring-1 ring-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isFocus}
            onClick={() => onSelectMode("focus")}
            className={
              isFocus
                ? "flex-1 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow transition"
                : "flex-1 cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold text-slate-400 transition hover:text-white"
            }
          >
            Focus Session
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isFocus}
            onClick={() => onSelectMode("stretch")}
            className={
              !isFocus
                ? "flex-1 cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow transition"
                : "flex-1 cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold text-slate-400 transition hover:text-white"
            }
          >
            Stretch Break
          </button>
        </div>

        {/* Circular Timer */}
        <div className="relative mx-auto mb-6 flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
          <svg
            className="h-full w-full -rotate-90 transform"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <circle
              cx="110"
              cy="110"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-slate-800/90"
            />
            <circle
              cx="110"
              cy="110"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className={`ring-transition ${
                isFocus ? "text-indigo-500" : "text-emerald-400"
              }`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className={
                isFocus
                  ? "mb-1.5 inline-flex items-center rounded-full bg-indigo-500/15 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-300"
                  : "mb-1.5 inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-emerald-300"
              }
            >
              {isFocus ? "Focus" : "Stretch Break"}
            </span>
            <div
              aria-live="off"
              className="text-5xl font-extrabold tracking-tight text-white tabular-nums sm:text-6xl"
            >
              {timeDisplay}
            </div>
            <p className="mt-1.5 text-xs text-slate-400">{subtext}</p>
          </div>
        </div>

        {/* Primary Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onToggleStartPause}
            className={
              isFocus
                ? "inline-flex min-w-[136px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-[0.98]"
                : "inline-flex min-w-[136px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500 active:scale-[0.98]"
            }
          >
            {isRunning ? (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            )}
            <span>{startPauseLabel}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
            title="Switch phase immediately"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
            <span>{isFocus ? "Stretch Now" : "Back to Focus"}</span>
          </button>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-3 border-t border-slate-800 pt-5 text-center">
          <div className="rounded-xl bg-slate-950/60 p-3">
            <div className="text-xl font-bold text-emerald-400 tabular-nums">
              {stats.stretchesDone}
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-400">
              Stretches Done
            </div>
          </div>
          <div className="rounded-xl bg-slate-950/60 p-3">
            <div className="text-xl font-bold text-indigo-400 tabular-nums">
              {stats.focusBlocks}
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-400">
              Focus Blocks
            </div>
          </div>
          <div className="rounded-xl bg-slate-950/60 p-3">
            <div className="text-xl font-bold text-amber-400 tabular-nums">
              {stats.stretchMinutesTotal}m
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-400">
              Stretch Time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
