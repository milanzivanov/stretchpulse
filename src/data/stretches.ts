import type { StretchMove } from "@/types/stretchpulse";

export const STRETCHES: readonly StretchMove[] = [
  {
    name: "Overhead Reach & Side Bend",
    duration: "30s",
    target: "Spine, shoulders & lats",
    desc: "Stand up, interlace your fingers, and press your palms toward the ceiling. Gently lean left for 15 seconds, then right for 15 seconds.",
  },
  {
    name: "Neck & Upper Trap Release",
    duration: "40s",
    target: "Neck & upper shoulders",
    desc: "Drop your right ear toward your right shoulder while keeping your left shoulder relaxed down. Hold 20 seconds, then switch sides.",
  },
  {
    name: "Doorway / Behind-Back Chest Opener",
    duration: "30s",
    target: "Chest & front shoulders",
    desc: "Clasp your hands behind your lower back, roll your shoulders back and down, and gently lift your hands away from your torso while breathing deeply.",
  },
  {
    name: "Standing Back Extension",
    duration: "25s",
    target: "Lower back & hip flexors",
    desc: "Place both hands on your lower back with fingers pointing down. Gently arch backward, looking slightly up to counter prolonged sitting.",
  },
  {
    name: "Wrist & Forearm Extensor Stretch",
    duration: "30s",
    target: "Wrists, forearms & hands",
    desc: "Extend one arm forward with palm up, use the other hand to gently pull fingers down toward the floor for 15 seconds. Switch arms.",
  },
  {
    name: "Seated Figure-4 Hip Stretch",
    duration: "40s",
    target: "Glutes & hips",
    desc: "Cross your right ankle over your left knee, sit tall, and hinge slightly forward from the hips until you feel a gentle stretch. Switch sides.",
  },
] as const;

export const FOCUS_PRESETS = [15, 25, 45, 60] as const;
export const STRETCH_PRESETS = [2, 3, 5, 10] as const;

export const RING_RADIUS = 96;
export const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export const STORAGE_KEY = "stretchpulse_v1";

export const DEFAULT_FOCUS_MINUTES = 25;
export const DEFAULT_STRETCH_MINUTES = 3;
export const DEFAULT_VOLUME = 0.7;
export const SNOOZE_MINUTES = 5;
