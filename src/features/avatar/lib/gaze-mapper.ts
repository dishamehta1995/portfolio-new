import type { AvatarState } from "./avatar-assets";

export type GazeState = Extract<
  AvatarState,
  | "farLeftDown"
  | "farLeftMidDown"
  | "farLeftMid"
  | "farLeftMidUp"
  | "farLeftUp"
  | "centerDown"
  | "centerMidDown"
  | "centerMidUp"
  | "centerUp"
  | "farRightDown"
  | "farRightMidDown"
  | "farRightMid"
  | "farRightMidUp"
  | "farRightUp"
> | "neutral";

export function isGazeStateChanged(current: GazeState, next: GazeState): boolean {
  return current !== next;
}

/**
 * Maps pointer coordinates normalized around the avatar's center (-1..1)
 * into the supplied 3-column × 5-row gaze asset grid.
 *
 * X: far-left | center | far-right
 * Y: up | mid-up | mid | mid-down | down
 */
export function getGazeState(
  normalizedX: number,
  normalizedY: number,
): GazeState {
  const x = Math.max(-1, Math.min(1, normalizedX));
  const y = Math.max(-1, Math.min(1, normalizedY));

  const column = x < -0.34 ? "farLeft" : x > 0.34 ? "farRight" : "center";

  if (y < -0.60) return column === "center" ? "centerUp" : column === "farLeft" ? "farLeftUp" : "farRightUp";
  if (y < -0.20) return column === "center" ? "centerMidUp" : column === "farLeft" ? "farLeftMidUp" : "farRightMidUp";
  if (y < 0.20) return column === "center" ? "neutral" : column === "farLeft" ? "farLeftMid" : "farRightMid";
  if (y < 0.60) return column === "center" ? "centerMidDown" : column === "farLeft" ? "farLeftMidDown" : "farRightMidDown";
  return column === "center" ? "centerDown" : column === "farLeft" ? "farLeftDown" : "farRightDown";
}
