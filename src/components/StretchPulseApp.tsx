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

  return (
    <>
      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:py-8">
        <Header
          mode={state.mode}
          soundEnabled={state.soundEnabled}
          notificationStatus={state.notificationStatus}
          onToggleSound={actions.toggleSound}
          onRequestNotifications={actions.requestNotifications}
        />

        <ToastBanner
          message={state.toastMessage}
          onDismiss={actions.dismissToast}
        />

        <main className="grid gap-6 lg:grid-cols-12">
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
            <IntervalsCard
              focusMinutes={state.focusMinutes}
              stretchMinutes={state.stretchMinutes}
              autoStart={state.autoStart}
              volume={state.volume}
              onUpdateFocusMinutes={actions.updateFocusMinutes}
              onUpdateStretchMinutes={actions.updateStretchMinutes}
              onToggleAutoStart={actions.setAutoStart}
              onChangeVolumePercent={actions.setVolumePercent}
              onTestReminder={actions.testReminder}
            />

            <StretchGuideCard
              move={currentStretch}
              currentIndex={state.stretchIndex}
              totalCount={STRETCHES.length}
              onNextStretch={actions.nextStretch}
            />
          </aside>
        </main>
      </div>

      <StretchModal
        open={state.modal.open}
        isTest={state.modal.isTest}
        move={currentStretch}
        onStartStretch={actions.startStretchFromModal}
        onSnooze={actions.snoozeFromModal}
        onClose={actions.closeModal}
      />
    </>
  );
}
