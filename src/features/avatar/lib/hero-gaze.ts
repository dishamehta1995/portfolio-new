export const HERO_GAZE_SPRITES = [
  "/avatars/disha/Hero/Slice 1.png",
  "/avatars/disha/Hero/Slice 2.png",
  "/avatars/disha/Hero/Slice 3.png",
  "/avatars/disha/Hero/Slice 4.png",
  "/avatars/disha/Hero/Slice 5.png",
] as const;
export const HERO_NEUTRAL_IMAGE = "/avatars/disha/Hero/hero-neutral-approved.png";
export const HERO_NEUTRAL_BLINK_SPRITE = "/avatars/disha/Hero/hero-neutral-blink.png";
export const HERO_NEUTRAL_FRAME = 17;
export const HERO_GAZE_STEP_MS = 120;
export const HERO_GAZE_BLEND_MS = 110;
export const HERO_GAZE_FOLLOW_MS = 85;

const ROW_LABELS = ["up", "slightly up", "level", "slightly down", "down"];
const COLUMN_LABELS = ["far left", "left", "slightly left", "center", "slightly right", "right", "far right"];

export function heroGazeLabel(frame: number) {
  return `${COLUMN_LABELS[frame % 7]}, ${ROW_LABELS[Math.floor(frame / 7)]}`;
}

function axis(value: number, radius: number, previous: number) {
  const scaled = Math.max(-1, Math.min(1, value)) * radius + radius;
  const next = Math.round(scaled);
  return Math.abs(scaled - previous) < 0.62 ? previous : next;
}

export function getHeroGaze(x: number, y: number, previous = HERO_NEUTRAL_FRAME) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new RangeError("Hero gaze coordinates must be finite.");
  }
  return axis(y, 2, Math.floor(previous / 7)) * 7 + axis(x, 3, previous % 7);
}

export function stepHeroGaze(current: number, target: number) {
  const row = Math.floor(current / 7);
  const column = current % 7;
  return (row + Math.sign(Math.floor(target / 7) - row)) * 7
    + column + Math.sign(target % 7 - column);
}
