import type { AvatarState } from "./avatar-assets";

export type GazeState = Extract<
  AvatarState,
  | "lookLeft"
  | "lookUpLeft"
  | "lookUp"
  | "lookUpRight"
  | "lookRight"
  | "lookDown"
  | "lookDownLeft"
> | "neutral";

export function isGazeStateChanged(current: GazeState, next: GazeState): boolean {
  return current !== next;
}

export function getGazeState(
  normalizedX: number,
  normalizedY: number,
): GazeState {
  const deadZone = 0.16;
  if (Math.hypot(normalizedX, normalizedY) < deadZone) return "neutral";

  // Positive Y means the pointer is below the avatar center.
  const angle = Math.atan2(normalizedY, normalizedX) * (180 / Math.PI);

  // The new asset pack has no dedicated up-left or down-right pose.
  // Map those sectors to the closest available supplied gaze.
  if (angle >= -22.5 && angle < 22.5) return "lookRight";
  if (angle >= 22.5 && angle < 67.5) return "lookDown";
  if (angle >= 67.5 && angle < 112.5) return "lookDown";
  if (angle >= 112.5 && angle < 157.5) return "lookDownLeft";
  if (angle >= 157.5 || angle < -157.5) return "lookLeft";
  if (angle >= -157.5 && angle < -112.5) return "lookUpLeft";
  if (angle >= -112.5 && angle < -67.5) return "lookUp";
  return "lookUpRight";
}
