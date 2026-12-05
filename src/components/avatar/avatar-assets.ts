export const AVATAR_ASSETS = {
  idle: "/avatars/disha/01-idle.png",
  neutral: "/avatars/disha/01-idle.png",
  lookLeft: "/avatars/disha/02-look-left.png",
  lookUp: "/avatars/disha/03-look-up.png",
  lookUpRight: "/avatars/disha/04-look-up-right-a.png",
  lookUpRightB: "/avatars/disha/06-look-up-right-b.png",
  lookUpRightC: "/avatars/disha/07-look-up-right-c.png",
  lookRight: "/avatars/disha/05-look-right.png",
  lookDown: "/avatars/disha/08-look-down.png",
  lookDownLeft: "/avatars/disha/09-look-down-left.png",
  blink: "/avatars/disha/10-blink.png",
  waveStart: "/avatars/disha/11-wave-start.png",
  waveMid: "/avatars/disha/12-wave-mid.png",
  waveEnd: "/avatars/disha/13-wave-end.png",
  typing: "/avatars/disha/14-typing.png",
  focused: "/avatars/disha/15-focused.png",
} as const;

export type AvatarState = keyof typeof AVATAR_ASSETS;

export const GAZE_ASSETS = [
  "lookLeft",
  "lookUp",
  "lookUpRight",
  "lookUpRightB",
  "lookUpRightC",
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
  lookUp: "Look Up",
  lookUpRight: "Look Up Right — A",
  lookUpRightB: "Look Up Right — B",
  lookUpRightC: "Look Up Right — C",
  lookRight: "Look Right",
  lookDown: "Look Down",
  lookDownLeft: "Look Down Left",
  blink: "Blink",
  waveStart: "Say Hi — Start",
  waveMid: "Say Hi — Wave",
  waveEnd: "Say Hi — End",
  typing: "Typing / Working",
  focused: "Focused / Working",
};
