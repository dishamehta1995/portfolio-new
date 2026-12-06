export const AVATAR_ASSETS = {
  idle: "/avatars/disha/13-center-mid.png",
  neutral: "/avatars/disha/13-center-mid.png",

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
  centerMid: "/avatars/disha/13-center-mid.png",
  centerMidUp: "/avatars/disha/14-center-mid-up.png",
  centerUp: "/avatars/disha/15-center-up.png",

  // Intro / working poses remain separate from cursor gaze.
  waveStart: "/avatars/disha/02-wave-start.png",
  waveEnd: "/avatars/disha/13-wave-end.png",
  typing: "/avatars/disha/12-center-mid-down.png",
  focused: "/avatars/disha/12-center-mid-down.png",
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

export const ASSET_LABELS: Record<AvatarState, string> = {
  idle: "Idle",
  neutral: "Center",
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
  waveStart: "Say Hi — Start",
  waveEnd: "Say Hi — End",
  typing: "Typing / Working",
  focused: "Focused / Working",
};
