"use client";

import type { StretchMove } from "@/types/stretchpulse";

interface StretchGuideCardProps {
  move: StretchMove;
  currentIndex: number;
  totalCount: number;
  onNextStretch: () => void;
}

export function StretchGuideCard({
  move,
  currentIndex,
  totalCount,
  onNextStretch,
}: StretchGuideCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Quick Stretch Guide
        </h2>
        <button
          type="button"
          onClick={onNextStretch}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          Next Move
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
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-base font-bold text-emerald-400">
            {move.name}
          </span>
          <span className="shrink-0 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
            {move.duration}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-300">{move.desc}</p>
        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Target: {move.target}</span>
          <span>
            {currentIndex + 1} / {totalCount}
          </span>
        </div>
      </div>
    </div>
  );
}
