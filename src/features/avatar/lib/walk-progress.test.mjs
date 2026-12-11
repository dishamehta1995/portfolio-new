import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("./walk-progress.ts", import.meta.url), "utf8");
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleUrl = `data:text/javascript;base64,${Buffer.from(javascript).toString("base64")}`;
const { advanceWalkPhaseByScroll, clampWalkProgress, getWalkFrameIndex } = await import(moduleUrl);

test("scroll progress is clamped and handles non-finite values", () => {
  assert.equal(clampWalkProgress(-1), 0);
  assert.equal(clampWalkProgress(0.5), 0.5);
  assert.equal(clampWalkProgress(2), 1);
  assert.equal(clampWalkProgress(Number.NaN), 0);
});

test("progress cycles through frames 61–68 and wraps back to frame 61", () => {
  assert.equal(getWalkFrameIndex(0, 8), 0);
  assert.equal(getWalkFrameIndex(0.124, 8), 0);
  assert.equal(getWalkFrameIndex(0.125, 8), 1);
  assert.equal(getWalkFrameIndex(0.25, 8), 2);
  assert.equal(getWalkFrameIndex(0.875, 8), 7);
  assert.equal(getWalkFrameIndex(0.999, 8), 7);
  assert.equal(getWalkFrameIndex(1, 8), 0);
  assert.equal(getWalkFrameIndex(0.5, 0), 0);
});

test("the desktop walk advances every 2% and loops every 16%", () => {
  const frameIndex = (progress) => getWalkFrameIndex(progress, 8, 6.25);

  assert.equal(frameIndex(0), 0);
  assert.equal(frameIndex(0.019), 0);
  assert.equal(frameIndex(0.02), 1);
  assert.equal(frameIndex(0.04), 2);
  assert.equal(frameIndex(0.06), 3);
  assert.equal(frameIndex(0.14), 7);
  assert.equal(frameIndex(0.16), 0);
  assert.equal(frameIndex(0.18), 1);
  assert.equal(frameIndex(0.32), 0);
  assert.equal(frameIndex(0.96), 0);
  assert.equal(frameIndex(0.98), 1);
  assert.equal(frameIndex(1), 0);
});

test("walking phase advances forward by scroll distance in either direction", () => {
  let phase = 0;
  phase = advanceWalkPhaseByScroll(phase, 0.02, 8, 6.25);
  assert.equal(getWalkFrameIndex(phase / 8, 8), 1);

  phase = advanceWalkPhaseByScroll(phase, -0.02, 8, 6.25);
  assert.equal(getWalkFrameIndex(phase / 8, 8), 2);
});

test("the avatar entrance advances a frame every 2% of its scroll range", () => {
  const phaseAt = (progress) => advanceWalkPhaseByScroll(0, progress, 8, 6.25);

  assert.equal(getWalkFrameIndex(phaseAt(0.009) / 8, 8), 0);
  assert.equal(getWalkFrameIndex(phaseAt(0.019) / 8, 8), 0);
  assert.equal(getWalkFrameIndex(phaseAt(0.02) / 8, 8), 1);
  assert.equal(getWalkFrameIndex(phaseAt(0.04) / 8, 8), 2);
});
