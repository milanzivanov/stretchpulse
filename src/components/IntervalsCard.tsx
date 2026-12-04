"use client";

import { useState } from "react";
import { FOCUS_PRESETS, STRETCH_PRESETS } from "@/data/stretches";

interface IntervalsCardProps {
  focusMinutes: number;
  stretchMinutes: number;
  autoStart: boolean;
  volume: number;
  onUpdateFocusMinutes: (value: number | string) => void;
  onUpdateStretchMinutes: (value: number | string) => void;
  onToggleAutoStart: (checked: boolean) => void;
  onChangeVolumePercent: (percent: number) => void;
  onTestReminder: () => void;
}

export function IntervalsCard({
  focusMinutes,
  stretchMinutes,
  autoStart,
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
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Timer Intervals
        </h2>
        <button
          type="button"
          onClick={onTestReminder}
          className="cursor-pointer rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
        >
          Test Reminder
        </button>
      </div>

      {/* Focus Duration */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <label htmlFor="focus-input" className="font-medium text-slate-300">
            Remind me to stretch every
          </label>
          <span className="font-semibold text-indigo-400">
            {focusMinutes} min
          </span>
        </div>
        <div className="mb-2 flex flex-wrap gap-1.5">
          {FOCUS_PRESETS.map((preset) => {
            const active = preset === focusMinutes;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setFocusDraft(null);
                  onUpdateFocusMinutes(preset);
                }}
                className={
                  active
                    ? "cursor-pointer rounded-lg border border-indigo-500 bg-indigo-500/20 px-2.5 py-1 text-xs font-semibold text-indigo-300"
                    : "cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-700"
                }
              >
                {preset}m
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <input
            aria-label="Focus duration slider in minutes"
            type="range"
            min={1}
            max={120}
            value={Math.min(120, focusMinutes)}
            onChange={(e) => {
              setFocusDraft(null);
              onUpdateFocusMinutes(e.target.value);
            }}
            className="h-1.5 w-full cursor-pointer accent-indigo-500"
          />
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
            className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-center text-xs font-semibold text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Stretch Duration */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <label htmlFor="stretch-input" className="font-medium text-slate-300">
            Stretch break duration
          </label>
          <span className="font-semibold text-emerald-400">
            {stretchMinutes} min
          </span>
        </div>
        <div className="mb-2 flex flex-wrap gap-1.5">
          {STRETCH_PRESETS.map((preset) => {
            const active = preset === stretchMinutes;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setStretchDraft(null);
                  onUpdateStretchMinutes(preset);
                }}
                className={
                  active
                    ? "cursor-pointer rounded-lg border border-emerald-500 bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-300"
                    : "cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-700"
                }
              >
                {preset}m
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <input
            aria-label="Stretch duration slider in minutes"
            type="range"
            min={1}
            max={30}
            value={stretchMinutes}
            onChange={(e) => {
              setStretchDraft(null);
              onUpdateStretchMinutes(e.target.value);
            }}
            className="h-1.5 w-full cursor-pointer accent-emerald-500"
          />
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
            className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-center text-xs font-semibold text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Auto-start & Volume */}
      <div className="space-y-3 border-t border-slate-800 pt-4">
        <label className="flex cursor-pointer items-center justify-between text-xs text-slate-300">
          <span>Auto-start next phase</span>
          <input
            type="checkbox"
            checked={autoStart}
            onChange={(e) => onToggleAutoStart(e.target.checked)}
            className="h-4 w-4 cursor-pointer rounded border-slate-700 bg-slate-950 accent-indigo-500"
          />
        </label>
        <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
          <label htmlFor="volume-range">Chime volume</label>
          <input
            id="volume-range"
            type="range"
            min={0}
            max={100}
            value={volumePercent}
            onChange={(e) => onChangeVolumePercent(Number(e.target.value))}
            className="h-1.5 w-28 cursor-pointer accent-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}
