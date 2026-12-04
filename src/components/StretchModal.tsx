"use client";

import { useEffect } from "react";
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
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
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
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/40 bg-slate-900 p-6 shadow-2xl">
        <div className="pulse-stretch mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
            <line x1="6" y1="1" x2="6" y2="4" />
            <line x1="10" y1="1" x2="10" y2="4" />
            <line x1="14" y1="1" x2="14" y2="4" />
          </svg>
        </div>

        <h3
          id="stretch-modal-title"
          className="text-center text-xl font-bold text-white"
        >
          Time to Stand Up &amp; Stretch!
        </h3>
        <p className="mt-1 text-center text-sm text-slate-300">
          {isTest
            ? "Preview of your stretch reminder! Here is a quick move to try."
            : "Your focus block is complete. Give your body a quick reset."}
        </p>

        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-emerald-400">
              {move.name}
            </span>
            <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
              {move.duration}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{move.desc}</p>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onStartStretch}
            className="flex-1 cursor-pointer rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Got It — Stretching Now
          </button>
          <button
            type="button"
            onClick={onSnooze}
            className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            Snooze 5m
          </button>
        </div>
      </div>
    </div>
  );
}
