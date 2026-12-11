export function clampWalkProgress(progress: number) {
  return Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
}

export function getWalkFrameIndex(progress: number, frameCount: number, cyclesPerScroll = 1) {
  if (frameCount < 1) return 0;
  const clampedProgress = clampWalkProgress(progress);
  if (clampedProgress === 1) return 0;
  return Math.floor(clampedProgress * frameCount * cyclesPerScroll + 1e-9) % frameCount;
}

export function advanceWalkPhaseByScroll(phase: number, progressDelta: number, frameCount: number, cyclesPerScroll: number) {
  if (frameCount < 1) return 0;
  const distance = Number.isFinite(progressDelta) ? Math.abs(progressDelta) : 0;
  const currentPhase = ((phase % frameCount) + frameCount) % frameCount;
  return (currentPhase + distance * frameCount * cyclesPerScroll) % frameCount;
}
