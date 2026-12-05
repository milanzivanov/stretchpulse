"use client";

import { useEffect, useRef } from "react";
import type { StretchMove } from "@/types/stretchpulse";

interface StretchModalProps {
  open: boolean;
  isTest: boolean;
  move: StretchMove;
  onStartStretch: () => void;
  onSnooze: () => void;
  onClose: () => void;
}

export function StretchModal({
  open,
  isTest,
  move,
  onStartStretch,
  onSnooze,
  onClose,
}: StretchModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const primaryButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousActive = document.activeElement as HTMLElement | null;
    primaryButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousActive?.focus?.();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stretch-modal-title"
      aria-describedby="stretch-modal-subtitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      style={{ backgroundColor: "var(--sp-scrim)" }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
    >
      <div
        ref={dialogRef}
        className="sp-card relative w-full max-w-md rounded-3xl p-6 sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close stretch reminder"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-muted transition-colors duration-150 hover:bg-surface-hover hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="pulse-stretch mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent-text">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22c4-3 8-6.5 8-12a8 8 0 1 0-16 0c0 5.5 4 9 8 12Z" />
            <path d="M12 13V7" />
            <path d="m9 10 3-3 3 3" />
          </svg>
        </div>

        <h3
          id="stretch-modal-title"
          className="text-center font-serif text-2xl font-semibold text-fg"
        >
          Time to Stand Up &amp; Stretch
        </h3>
        <p
          id="stretch-modal-subtitle"
          className="mt-1.5 text-center text-sm leading-relaxed text-muted"
        >
          {isTest
            ? "Preview of your stretch reminder. Here is a calming move to try right now."
            : "Your focus block is complete. Give your posture and breathing a mindful reset."}
        </p>

        <div className="sp-inset mt-5 rounded-2xl p-4 sm:p-5">
          <div className="mb-2 flex items-start justify-between gap-2">
            <span className="font-serif text-base font-semibold text-fg">
              {move.name}
            </span>
            <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-text tabular-nums">
              {move.duration}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted">{move.desc}</p>
          <p className="mt-2.5 text-xs font-semibold text-accent-text">
            Target: {move.target}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            ref={primaryButtonRef}
            type="button"
            onClick={onStartStretch}
            className="sp-btn-accent min-h-[46px] flex-1 cursor-pointer rounded-2xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-90"
          >
            Got It — Stretching Now
          </button>
          <button
            type="button"
            onClick={onSnooze}
            className="sp-inset min-h-[46px] cursor-pointer rounded-2xl px-4 py-2.5 text-sm font-semibold text-fg transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-85"
          >
            Snooze 5m
          </button>
        </div>
      </div>
    </div>
  );
}
