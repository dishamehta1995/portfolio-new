export const AVATAR_ASSETS = {
  idle: "/avatars/disha/01-idle.png",
  neutral: "/avatars/disha/01-idle.png",
  lookLeft: "/avatars/disha/02-look-left.png",
  lookUpLeft: "/avatars/disha/16-look-up-left-fixed.png",
  lookLeftDownMid: "/avatars/disha/17-look-left-down-mid-fixed.png",
  lookUp: "/avatars/disha/03-look-up.png",
  lookUpRight: "/avatars/disha/04-look-up-right-a.png",
  lookRight: "/avatars/disha/05-look-right.png",
  lookDown: "/avatars/disha/08-look-down.png",
  lookDownLeft: "/avatars/disha/09-look-down-left.png",
  blink: "/avatars/disha/10-blink.png",
  waveStart: "/avatars/disha/11-wave-start.png",
  waveEnd: "/avatars/disha/13-wave-end.png",
  typing: "/avatars/disha/14-typing.png",
  focused: "/avatars/disha/15-focused.png",
} as const;

export type AvatarState = keyof typeof AVATAR_ASSETS;

export const GAZE_ASSETS = [
  "lookLeft",
  "lookUpLeft",
  "lookLeftDownMid",
  "lookUp",
  "lookUpRight",
  "lookRight",
  "lookDown",
  "lookDownLeft",
  "neutral",
  "blink",
] as const satisfies readonly AvatarState[];

export const ASSET_LABELS: Record<AvatarState, string> = {
  idle: "Idle / Neutral",
  neutral: "Back to Neutral",
  lookLeft: "Look Left",
  lookUpLeft: "Look Up Left",
  lookLeftDownMid: "Look Left / Down",
  lookUp: "Look Up",
  lookUpRight: "Look Up Right — A",
  lookRight: "Look Right",
  lookDown: "Look Down",
  lookDownLeft: "Look Down Left",
  blink: "Blink",
  waveStart: "Say Hi — Start",
  waveEnd: "Say Hi — End",
  typing: "Typing / Working",
  focused: "Focused / Working",
};
