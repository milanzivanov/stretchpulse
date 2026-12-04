"use client";

interface ToastBannerProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastBanner({ message, onDismiss }: ToastBannerProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
        <span>{message}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
      >
        Dismiss
      </button>
    </div>
  );
}
