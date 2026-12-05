"use client";

import { Header } from "@/components/Header";
import { IntervalsCard } from "@/components/IntervalsCard";
import { StretchGuideCard } from "@/components/StretchGuideCard";
import { StretchModal } from "@/components/StretchModal";
import { TimerCard } from "@/components/TimerCard";
import { ToastBanner } from "@/components/ToastBanner";
import { STRETCHES } from "@/data/stretches";
import { useStretchPulse } from "@/hooks/useStretchPulse";

export function StretchPulseApp() {
  const { state, currentStretch, actions } = useStretchPulse();
  const isFocus = state.mode === "focus";

  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg text-fg">
      {/* Subtle phase-reactive ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[440px] transition-opacity duration-500"
        style={{
          background: isFocus
            ? "radial-gradient(ellipse 75% 60% at 50% -10%, var(--sp-glow-focus), transparent 75%)"
            : "radial-gradient(ellipse 75% 60% at 50% -10%, var(--sp-glow-stretch), transparent 75%)",
        }}
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <Header
          mode={state.mode}
          theme={state.theme}
          soundEnabled={state.soundEnabled}
          notificationStatus={state.notificationStatus}
          onToggleTheme={actions.toggleTheme}
          onToggleSound={actions.toggleSound}
          onRequestNotifications={actions.requestNotifications}
        />

        <ToastBanner
          message={state.toastMessage}
          onDismiss={actions.dismissToast}
        />

        <main className="grid flex-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <TimerCard
            mode={state.mode}
            remainingSeconds={state.remainingSeconds}
            totalSeconds={state.totalSeconds}
            isRunning={state.isRunning}
            stats={state.stats}
            onSelectMode={(mode) => actions.selectMode(mode, false)}
            onToggleStartPause={actions.toggleStartPause}
            onReset={actions.resetTimer}
            onSkip={actions.skipPhase}
          />

          <aside className="flex flex-col gap-6 lg:col-span-5">
            <StretchGuideCard
              moves={STRETCHES}
              currentIndex={state.stretchIndex}
              onPrevStretch={actions.prevStretch}
              onNextStretch={actions.nextStretch}
              onSelectStretch={actions.selectStretch}
            />

            <IntervalsCard
              focusMinutes={state.focusMinutes}
              stretchMinutes={state.stretchMinutes}
              isRunning={state.isRunning}
              autoStart={state.autoStart}
              soundEnabled={state.soundEnabled}
              volume={state.volume}
              onUpdateFocusMinutes={actions.updateFocusMinutes}
              onUpdateStretchMinutes={actions.updateStretchMinutes}
              onToggleAutoStart={actions.setAutoStart}
              onChangeVolumePercent={actions.setVolumePercent}
              onTestReminder={actions.testReminder}
            />
          </aside>
        </main>

        <footer className="mt-8 border-t border-line pt-4 text-center text-xs font-medium text-muted">
          Gentle posture breaks keep focus sustainable. Move at your own pace.
        </footer>
      </div>

      <StretchModal
        open={state.modal.open}
        isTest={state.modal.isTest}
        move={currentStretch}
        onStartStretch={actions.startStretchFromModal}
        onSnooze={actions.snoozeFromModal}
        onClose={actions.closeModal}
      />
    </div>
  );
}
