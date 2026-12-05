export const AVATAR_ASSETS = {
  idle: "/avatars/disha/01-idle.png",
  waveStart: "/avatars/disha/02-wave-start.png",
  wave: "/avatars/disha/03-wave.png",
  waveEnd: "/avatars/disha/04-wave-end.png",
  neutral: "/avatars/disha/05-neutral.png",
  lookLeft: "/avatars/disha/06-look-left.png",
  lookUpLeft: "/avatars/disha/07-look-up-left.png",
  lookUp: "/avatars/disha/08-look-up.png",
  lookUpRight: "/avatars/disha/09-look-up-right.png",
  lookRight: "/avatars/disha/10-look-right.png",
  lookDownRight: "/avatars/disha/11-look-down-right.png",
  lookDown: "/avatars/disha/12-look-down.png",
  lookDownLeft: "/avatars/disha/13-look-down-left.png",
  typing: "/avatars/disha/14-typing.png",
  focused: "/avatars/disha/15-focused.png",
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