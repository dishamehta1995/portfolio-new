export const AVATAR_ASSETS = {
  idle: "/avatars/disha/01-idle.webp",
  waveStart: "/avatars/disha/02-wave-start.webp",
  wave: "/avatars/disha/03-wave.webp",
  waveEnd: "/avatars/disha/04-wave-end.webp",
  neutral: "/avatars/disha/05-neutral.webp",
  lookLeft: "/avatars/disha/06-look-left.webp",
  lookUpLeft: "/avatars/disha/07-look-up-left.webp",
  lookUp: "/avatars/disha/08-look-up.webp",
  lookUpRight: "/avatars/disha/09-look-up-right.webp",
  lookRight: "/avatars/disha/10-look-right.webp",
  lookDownRight: "/avatars/disha/11-look-down-right.webp",
  lookDown: "/avatars/disha/12-look-down.webp",
  lookDownLeft: "/avatars/disha/13-look-down-left.webp",
  typing: "/avatars/disha/14-typing.webp",
  focused: "/avatars/disha/15-focused.webp",
} as const;

export type AvatarState = keyof typeof AVATAR_ASSETS;

export const GAZE_ASSETS = [
  "lookUpLeft",
  "lookUp",
  "lookUpRight",
  "lookLeft",
  "neutral",
  "lookRight",
  "lookDownLeft",
  "lookDown",
  "lookDownRight",
] as const satisfies readonly AvatarState[];

export const ASSET_LABELS: Record<AvatarState, string> = {
  idle: "Idle / Neutral",
  waveStart: "Say Hi — Start",
  wave: "Say Hi — Wave",
  waveEnd: "Say Hi — End",
  neutral: "Back to Neutral",
  lookLeft: "Look Left",
  lookUpLeft: "Look Up Left",
  lookUp: "Look Up",
  lookUpRight: "Look Up Right",
  lookRight: "Look Right",
  lookDownRight: "Look Down Right",
  lookDown: "Look Down",
  lookDownLeft: "Look Down Left",
  typing: "Typing / Working",
  focused: "Focused / Working",
};