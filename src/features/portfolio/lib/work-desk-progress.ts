const ENTRANCE_START = 0.02;
const WALK_IN_END = 0.08;
const ENTRANCE_END = 0.22;
const EXIT_START = 0.72;
const WALK_OUT_START = 0.86;
const EXIT_END = 0.96;
const TYPING_CYCLES = 5;

type WorkDeskPose = {
  deskFrame: number;
  walk: { direction: "enter" | "exit"; progress: number; frame: number } | null;
};

export function getWorkDeskPose(progress: number): WorkDeskPose {
  const clamped = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;

  if (clamped < ENTRANCE_START) return { deskFrame: 0, walk: null };
  if (clamped < WALK_IN_END) {
    const walkProgress = (clamped - ENTRANCE_START) / (WALK_IN_END - ENTRANCE_START);
    return {
      deskFrame: 0,
      walk: { direction: "enter", progress: walkProgress, frame: Math.floor(walkProgress * 16) % 8 },
    };
  }
  if (clamped < ENTRANCE_END) {
    const entranceProgress = (clamped - WALK_IN_END) / (ENTRANCE_END - WALK_IN_END);
    return { deskFrame: 3 + Math.min(7, Math.floor(entranceProgress * 8)), walk: null };
  }
  if (clamped < EXIT_START) {
    const typingProgress = (clamped - ENTRANCE_END) / (EXIT_START - ENTRANCE_END);
    return { deskFrame: 11 + (Math.floor(typingProgress * TYPING_CYCLES * 8) % 8), walk: null };
  }
  if (clamped < WALK_OUT_START) {
    const standingProgress = (clamped - EXIT_START) / (WALK_OUT_START - EXIT_START);
    return { deskFrame: 19 + Math.min(6, Math.floor(standingProgress * 7)), walk: null };
  }
  if (clamped < EXIT_END) {
    const walkProgress = (clamped - WALK_OUT_START) / (EXIT_END - WALK_OUT_START);
    return {
      deskFrame: 29,
      walk: { direction: "exit", progress: walkProgress, frame: Math.floor(walkProgress * 16) % 8 },
    };
  }
  return { deskFrame: 29, walk: null };
}
