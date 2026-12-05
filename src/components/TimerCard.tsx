"use client";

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

const DIAL_RADIUS = 104;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

const DIAL_TICKS = Array.from({ length: 60 }, (_, index) => {
  const angle = (index / 60) * 2 * Math.PI - Math.PI / 2;
  const isMajor = index % 5 === 0;
  const inner = isMajor ? 116 : 119;
  const outer = 123;
  return {
    id: index,
    isMajor,
    x1: Number((130 + Math.cos(angle) * inner).toFixed(2)),
    y1: Number((130 + Math.sin(angle) * inner).toFixed(2)),
    x2: Number((130 + Math.cos(angle) * outer).toFixed(2)),
    y2: Number((130 + Math.sin(angle) * outer).toFixed(2)),
  };
});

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
  const strokeDashoffset = DIAL_CIRCUMFERENCE * (1 - progress);
  const completedPercent = Math.round((1 - progress) * 100);

  const startPauseLabel = isRunning
    ? "Pause"
    : remainingSeconds < totalSeconds
      ? "Resume"
      : "Start";

  const subtext = isFocus
    ? isRunning
      ? "Deep focus in progress"
      : "Press Start when you're ready"
    : isRunning
      ? "Breathe slowly & move gently"
      : "Stand up and shake out tension";

  return (
    <section className="lg:col-span-7" aria-label="Pomodoro stretch timer">
      <div className="sp-card relative overflow-hidden rounded-3xl p-5 sm:p-8">
        {/* Segmented Mode Switcher */}
        <div
          role="group"
          aria-label="Session phase"
          className="sp-inset mx-auto mb-7 grid max-w-md grid-cols-2 gap-1.5 rounded-2xl p-1.5"
        >
          <button
            type="button"
            aria-pressed={isFocus}
            onClick={() => onSelectMode("focus")}
            className={`inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              isFocus
                ? "sp-btn-primary bg-primary text-white"
                : "text-muted hover:bg-surface-hover hover:text-fg"
            }`}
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
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Focus Session
          </button>

          <button
            type="button"
            aria-pressed={!isFocus}
            onClick={() => onSelectMode("stretch")}
            className={`inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              !isFocus
                ? "sp-btn-accent bg-accent text-white"
                : "text-muted hover:bg-surface-hover hover:text-fg"
            }`}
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
              <path d="M12 22c4-3 8-6.5 8-12a8 8 0 1 0-16 0c0 5.5 4 9 8 12Z" />
              <path d="M12 13V7" />
              <path d="m9 10 3-3 3 3" />
            </svg>
            Stretch Break
          </button>
        </div>

        {/* Circular Watch-Craft Dial */}
        <div className="relative mx-auto mb-7 flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          {/* Calm breathing halo only during active Stretch Break */}
          {!isFocus && isRunning ? (
            <div
              aria-hidden="true"
              className="pulse-stretch pointer-events-none absolute inset-3 rounded-full bg-accent-soft blur-xl"
            />
          ) : null}

          <svg
            className="relative h-full w-full"
            viewBox="0 0 260 260"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="sp-focus-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="var(--sp-primary-bright)" />
                <stop offset="100%" stopColor="var(--sp-primary-hover)" />
              </linearGradient>
              <linearGradient
                id="sp-stretch-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="var(--sp-accent-bright)" />
                <stop offset="100%" stopColor="var(--sp-accent)" />
              </linearGradient>
            </defs>

            {/* Outer precision ticks */}
            <g className="text-line-strong">
              {DIAL_TICKS.map((tick) => (
                <line
                  key={tick.id}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke="currentColor"
                  strokeWidth={tick.isMajor ? 1.8 : 1}
                  strokeLinecap="round"
                  opacity={tick.isMajor ? 0.75 : 0.35}
                />
              ))}
            </g>

            {/* Soft inner disc */}
            <circle
              cx="130"
              cy="130"
              r="91"
              fill="var(--sp-surface-soft)"
              stroke="var(--sp-border)"
              strokeWidth="1"
            />

            {/* Progress track */}
            <circle
              cx="130"
              cy="130"
              r={DIAL_RADIUS}
              fill="none"
              stroke="var(--sp-ring-track)"
              strokeWidth="10"
            />

            {/* Active progress arc */}
            <circle
              cx="130"
              cy="130"
              r={DIAL_RADIUS}
              fill="none"
              stroke={
                isFocus
                  ? "url(#sp-focus-gradient)"
                  : "url(#sp-stretch-gradient)"
              }
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={DIAL_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 130 130)"
              className="ring-transition"
            />
          </svg>

          {/* Center Readout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <span
              className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${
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
              {isFocus ? "Focus" : "Stretch"}
            </span>

            <div
              aria-live="off"
              className="font-serif text-5xl font-semibold tracking-tight text-fg tabular-nums sm:text-6xl"
            >
              {timeDisplay}
            </div>

            <p className="mt-2 max-w-[165px] text-xs font-medium leading-snug text-muted">
              {subtext}
            </p>

            {completedPercent > 0 ? (
              <span className="mt-1.5 text-[11px] font-semibold text-muted/85 tabular-nums">
                {completedPercent}% elapsed
              </span>
            ) : null}
          </div>
        </div>

        {/* Primary Controls */}
        <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onToggleStartPause}
            className={`inline-flex min-h-[48px] min-w-[152px] cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-90 ${
              isFocus
                ? "sp-btn-primary bg-primary hover:bg-primary-hover focus-visible:ring-primary"
                : "sp-btn-accent bg-accent hover:bg-accent-hover focus-visible:ring-accent"
            }`}
          >
            {isRunning ? (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="6" y="4" width="4" height="16" rx="1.2" />
                <rect x="14" y="4" width="4" height="16" rx="1.2" />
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
            className="sp-inset inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-fg transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-85"
          >
            <svg
              className="h-4 w-4 text-muted"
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
            className="sp-inset inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-fg transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-85"
            title="Switch phase immediately"
          >
            <svg
              className="h-4 w-4 text-muted"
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

        <p className="mb-6 hidden text-center text-[11px] font-medium text-muted sm:block">
          Shortcuts:{" "}
          <kbd className="rounded-md border border-line bg-surface-soft px-1.5 py-0.5 font-sans text-[10px] font-semibold text-fg">
            Space
          </kbd>{" "}
          play/pause &middot;{" "}
          <kbd className="rounded-md border border-line bg-surface-soft px-1.5 py-0.5 font-sans text-[10px] font-semibold text-fg">
            R
          </kbd>{" "}
          reset
        </p>

        {/* Today's Rhythm Stats */}
        <div className="border-t border-line pt-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
              Today&apos;s Rhythm
            </span>
            <span className="text-[11px] font-medium text-muted">
              Resets daily
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="sp-inset flex flex-col items-center rounded-2xl p-3.5 text-center">
              <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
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
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="font-serif text-2xl font-semibold text-fg tabular-nums">
                {stats.stretchesDone}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-muted">
                Stretches
              </div>
            </div>

            <div className="sp-inset flex flex-col items-center rounded-2xl p-3.5 text-center">
              <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary-text">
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
                  <rect x="3" y="4" width="18" height="18" rx="3" />
                  <path d="M8 12h8" />
                  <path d="M12 8v8" />
                </svg>
              </div>
              <div className="font-serif text-2xl font-semibold text-fg tabular-nums">
                {stats.focusBlocks}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-muted">
                Focus Blocks
              </div>
            </div>

            <div className="sp-inset flex flex-col items-center rounded-2xl p-3.5 text-center">
              <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-warm-soft text-warm">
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
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
              </div>
              <div className="font-serif text-2xl font-semibold text-fg tabular-nums">
                {stats.stretchMinutesTotal}m
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-muted">
                Stretch Time
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
