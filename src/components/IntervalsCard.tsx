"use client";

import { useState, type CSSProperties } from "react";
import { FOCUS_PRESETS, STRETCH_PRESETS } from "@/data/stretches";

interface IntervalsCardProps {
  focusMinutes: number;
  stretchMinutes: number;
  isRunning: boolean;
  autoStart: boolean;
  soundEnabled: boolean;
  volume: number;
  onUpdateFocusMinutes: (value: number | string) => void;
  onUpdateStretchMinutes: (value: number | string) => void;
  onToggleAutoStart: (checked: boolean) => void;
  onChangeVolumePercent: (percent: number) => void;
  onTestReminder: () => void;
}

const primarySliderStyle = {
  "--slider-color": "var(--sp-primary)",
} as CSSProperties;

const accentSliderStyle = {
  "--slider-color": "var(--sp-accent)",
} as CSSProperties;

export function IntervalsCard({
  focusMinutes,
  stretchMinutes,
  isRunning,
  autoStart,
  soundEnabled,
  volume,
  onUpdateFocusMinutes,
  onUpdateStretchMinutes,
  onToggleAutoStart,
  onChangeVolumePercent,
  onTestReminder,
}: IntervalsCardProps) {
  const [focusDraft, setFocusDraft] = useState<string | null>(null);
  const [stretchDraft, setStretchDraft] = useState<string | null>(null);

  const volumePercent = Math.round(volume * 100);

  return (
    <section
      aria-label="Timer intervals and preferences"
      className="sp-card rounded-3xl p-5 sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted">
            Timer Intervals
          </h2>
          {isRunning ? (
            <p className="mt-0.5 text-[11px] font-medium text-muted">
              Edits apply on your next session or reset
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onTestReminder}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-text transition-colors duration-150 hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-85"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Test Reminder
        </button>
      </div>

      {/* Focus Duration */}
      <div className="mb-5">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <label htmlFor="focus-input" className="font-semibold text-fg">
            Remind me to stretch every
          </label>
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-bold text-primary-text tabular-nums">
            {focusMinutes} min
          </span>
        </div>

        <div className="mb-3 grid grid-cols-4 gap-1.5">
          {FOCUS_PRESETS.map((preset) => {
            const active = preset === focusMinutes;
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFocusDraft(null);
                  onUpdateFocusMinutes(preset);
                }}
                className={`min-h-[36px] cursor-pointer rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-line bg-surface-soft text-muted hover:bg-surface-hover hover:text-fg"
                }`}
              >
                {preset}m
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <input
            aria-label="Focus duration slider in minutes"
            type="range"
            min={1}
            max={120}
            value={Math.min(120, focusMinutes)}
            style={primarySliderStyle}
            onChange={(e) => {
              setFocusDraft(null);
              onUpdateFocusMinutes(e.target.value);
            }}
            className="sp-slider w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          />
          <div className="sp-inset flex shrink-0 items-center rounded-xl px-2 py-1 transition-colors focus-within:border-primary/60">
            <input
              id="focus-input"
              type="number"
              min={1}
              max={180}
              value={focusDraft ?? String(focusMinutes)}
              onFocus={() => setFocusDraft(String(focusMinutes))}
              onChange={(e) => {
                const raw = e.target.value;
                setFocusDraft(raw);
                const parsed = Number(raw);
                if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 180) {
                  onUpdateFocusMinutes(parsed);
                }
              }}
              onBlur={() => {
                if (focusDraft !== null) {
                  onUpdateFocusMinutes(focusDraft);
                  setFocusDraft(null);
                }
              }}
              className="w-11 rounded-lg bg-transparent py-0.5 text-center text-xs font-bold text-fg tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <span className="pr-0.5 text-[11px] font-medium text-muted">m</span>
          </div>
        </div>
      </div>

      {/* Stretch Duration */}
      <div className="mb-5">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <label htmlFor="stretch-input" className="font-semibold text-fg">
            Stretch break duration
          </label>
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-bold text-accent-text tabular-nums">
            {stretchMinutes} min
          </span>
        </div>

        <div className="mb-3 grid grid-cols-4 gap-1.5">
          {STRETCH_PRESETS.map((preset) => {
            const active = preset === stretchMinutes;
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setStretchDraft(null);
                  onUpdateStretchMinutes(preset);
                }}
                className={`min-h-[36px] cursor-pointer rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-surface-soft text-muted hover:bg-surface-hover hover:text-fg"
                }`}
              >
                {preset}m
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <input
            aria-label="Stretch duration slider in minutes"
            type="range"
            min={1}
            max={30}
            value={stretchMinutes}
            style={accentSliderStyle}
            onChange={(e) => {
              setStretchDraft(null);
              onUpdateStretchMinutes(e.target.value);
            }}
            className="sp-slider w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          />
          <div className="sp-inset flex shrink-0 items-center rounded-xl px-2 py-1 transition-colors focus-within:border-accent/60">
            <input
              id="stretch-input"
              type="number"
              min={1}
              max={30}
              value={stretchDraft ?? String(stretchMinutes)}
              onFocus={() => setStretchDraft(String(stretchMinutes))}
              onChange={(e) => {
                const raw = e.target.value;
                setStretchDraft(raw);
                const parsed = Number(raw);
                if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 30) {
                  onUpdateStretchMinutes(parsed);
                }
              }}
              onBlur={() => {
                if (stretchDraft !== null) {
                  onUpdateStretchMinutes(stretchDraft);
                  setStretchDraft(null);
                }
              }}
              className="w-11 rounded-lg bg-transparent py-0.5 text-center text-xs font-bold text-fg tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <span className="pr-0.5 text-[11px] font-medium text-muted">m</span>
          </div>
        </div>
      </div>

      {/* Auto-start Switch & Chime Volume */}
      <div className="space-y-4 border-t border-line pt-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span
              id="autostart-label"
              className="block text-xs font-semibold text-fg"
            >
              Auto-start next phase
            </span>
            <span className="text-[11px] font-medium text-muted">
              Flow seamlessly between focus and breaks
            </span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={autoStart}
            aria-labelledby="autostart-label"
            onClick={() => onToggleAutoStart(!autoStart)}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              autoStart
                ? "border-primary bg-primary"
                : "border-line-strong bg-surface-soft"
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                autoStart ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor="volume-range"
            className="text-xs font-semibold text-fg"
          >
            Chime volume
          </label>
          <div className="flex items-center gap-2.5">
            <input
              id="volume-range"
              type="range"
              min={0}
              max={100}
              value={volumePercent}
              style={primarySliderStyle}
              onChange={(e) => onChangeVolumePercent(Number(e.target.value))}
              className="sp-slider w-28 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            />
            <span className="w-9 text-right text-xs font-bold text-muted tabular-nums">
              {soundEnabled ? `${volumePercent}%` : "Off"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
