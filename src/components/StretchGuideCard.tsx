"use client";

import type { StretchMove } from "@/types/stretchpulse";

interface StretchGuideCardProps {
  moves: readonly StretchMove[];
  currentIndex: number;
  onPrevStretch: () => void;
  onNextStretch: () => void;
  onSelectStretch: (index: number) => void;
}

export function StretchGuideCard({
  moves,
  currentIndex,
  onPrevStretch,
  onNextStretch,
  onSelectStretch,
}: StretchGuideCardProps) {
  const move = moves[currentIndex];

  return (
    <section
      aria-label="Quick stretch guide"
      className="sp-card rounded-3xl p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted">
            Quick Stretch Guide
          </h2>
          <p className="mt-0.5 text-[11px] font-medium text-muted" aria-live="polite">
            Move {currentIndex + 1} of {moves.length} &middot; Up next for your break
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrevStretch}
            aria-label="Previous stretch move"
            className="sp-inset inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-fg transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-80"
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
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onNextStretch}
            aria-label="Next stretch move"
            className="sp-inset inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-fg transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-80"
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
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="sp-inset rounded-2xl p-4 sm:p-5">
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg font-semibold leading-snug text-fg">
            {move.name}
          </h3>
          <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent-text tabular-nums">
            {move.duration}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-muted">{move.desc}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text">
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
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {move.target}
          </span>

          {/* Direct move selector dots with >=28px hit areas */}
          <div
            className="-mr-1.5 flex items-center"
            role="group"
            aria-label="Choose a stretch move"
          >
            {moves.map((item, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onSelectStretch(idx)}
                  aria-label={`Select stretch ${idx + 1}: ${item.name}`}
                  aria-pressed={active}
                  className="group inline-flex min-h-[28px] min-w-[28px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                      active
                        ? "w-5 bg-accent"
                        : "w-2.5 bg-line-strong group-hover:bg-accent/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
