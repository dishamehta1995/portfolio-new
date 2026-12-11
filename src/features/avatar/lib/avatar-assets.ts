export const AVATAR_ASSETS = {
  // Idle uses the first greeting-wave frame; working poses reuse center gaze assets.
  idle: "/avatars/disha/16-center-mid-wave-1.png",
  neutral: "/avatars/disha/16-center-mid-wave-1.png",
  typing: "/avatars/disha/12-center-mid-down.png",
  focused: "/avatars/disha/12-center-mid-down.png",

  // Cursor gaze grid: 3 horizontal zones × 5 vertical zones.
  farLeftDown: "/avatars/disha/01-far-left-down.png",
  farLeftMidDown: "/avatars/disha/02-far-left-mid-down.png",
  farLeftMid: "/avatars/disha/03-far-left-mid.png",
  farLeftMidUp: "/avatars/disha/04-far-left-mid-up.png",
  farLeftUp: "/avatars/disha/05-far-left-up.png",

  farRightDown: "/avatars/disha/06-far-right-down.png",
  farRightMidDown: "/avatars/disha/07-far-right-mid-down.png",
  farRightMid: "/avatars/disha/08-far-right-mid.png",
  farRightMidUp: "/avatars/disha/09-far-right-mid-up.png",
  farRightUp: "/avatars/disha/10-far-right-up.png",

  centerDown: "/avatars/disha/11-center-down.png",
  centerMidDown: "/avatars/disha/12-center-mid-down.png",
  centerMid: "/avatars/disha/16-center-mid-wave-1.png",
  centerMidUp: "/avatars/disha/14-center-mid-up.png",
  centerUp: "/avatars/disha/15-center-up.png",

  // Five consecutive greeting-wave frames.
  wave1: "/avatars/disha/16-center-mid-wave-1.png",
  wave2: "/avatars/disha/17-center-mid-wave-2.png",
  wave3: "/avatars/disha/18-center-mid-wave-3.png",
  wave4: "/avatars/disha/19-center-mid-wave-4.png",
  wave5: "/avatars/disha/20-center-mid-wave-5.png",
} as const;

export type AvatarState = keyof typeof AVATAR_ASSETS;

export const GAZE_ASSETS = [
  "farLeftDown",
  "farLeftMidDown",
  "farLeftMid",
  "farLeftMidUp",
  "farLeftUp",
  "centerDown",
  "centerMidDown",
  "neutral",
  "centerMidUp",
  "centerUp",
  "farRightDown",
  "farRightMidDown",
  "farRightMid",
  "farRightMidUp",
  "farRightUp",
] as const satisfies readonly AvatarState[];

export const WAVE_ASSETS = ["wave1", "wave2", "wave3", "wave4", "wave5"] as const satisfies readonly AvatarState[];
export const WAVE_PRELOAD_ASSETS = WAVE_ASSETS.filter(
  (state) => AVATAR_ASSETS[state] !== AVATAR_ASSETS.idle,
);

export const ASSET_LABELS: Record<AvatarState, string> = {
  idle: "Idle / Center",
  neutral: "Center",
  typing: "Typing / Working",
  focused: "Focused / Working",
  farLeftDown: "Far Left / Down",
  farLeftMidDown: "Far Left / Mid Down",
  farLeftMid: "Far Left",
  farLeftMidUp: "Far Left / Mid Up",
  farLeftUp: "Far Left / Up",
  centerDown: "Center / Down",
  centerMidDown: "Center / Mid Down",
  centerMid: "Center",
  centerMidUp: "Center / Mid Up",
  centerUp: "Center / Up",
  farRightDown: "Far Right / Down",
  farRightMidDown: "Far Right / Mid Down",
  farRightMid: "Far Right",
  farRightMidUp: "Far Right / Mid Up",
  farRightUp: "Far Right / Up",
  wave1: "Say Hi — Wave 1",
  wave2: "Say Hi — Wave 2",
  wave3: "Say Hi — Wave 3",
  wave4: "Say Hi — Wave 4",
  wave5: "Say Hi — Wave 5",
};
