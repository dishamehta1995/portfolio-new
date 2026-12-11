import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("./work-desk-progress.ts", import.meta.url), "utf8");
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleUrl = `data:text/javascript;base64,${Buffer.from(javascript).toString("base64")}`;
const { getWorkDeskPose } = await import(moduleUrl);

test("entrance walking keeps the desk empty and cycles all eight full-body poses", () => {
  assert.deepEqual(getWorkDeskPose(0.019), { deskFrame: 0, walk: null });
  assert.deepEqual(getWorkDeskPose(0.02).walk, { direction: "enter", progress: 0, frame: 0 });
  for (let step = 0; step < 16; step++) {
    const pose = getWorkDeskPose(0.02 + ((step + 0.5) / 16) * 0.06);
    assert.equal(pose.deskFrame, 0);
    assert.equal(pose.walk.direction, "enter");
    assert.equal(pose.walk.frame, step % 8);
    assert.ok(pose.walk.progress > 0 && pose.walk.progress < 1);
  }
});

test("arrival hands off to the intact standing and sitting frames, not clipped walking cells", () => {
  assert.deepEqual(getWorkDeskPose(0.08), { deskFrame: 3, walk: null });
  for (let frame = 0; frame < 8; frame++) {
    assert.deepEqual(getWorkDeskPose(0.08 + ((frame + 0.5) / 8) * 0.14), {
      deskFrame: frame + 3, walk: null,
    });
  }
});

test("typing repeats only frames 12 through 19 for five cycles", () => {
  assert.deepEqual(getWorkDeskPose(0.22), { deskFrame: 11, walk: null });
  for (let step = 0; step < 40; step++) {
    assert.deepEqual(getWorkDeskPose(0.22 + ((step + 0.5) / 40) * 0.5), {
      deskFrame: 11 + (step % 8), walk: null,
    });
  }
});

test("getting up hands off to an independent exit walk over the empty desk", () => {
  assert.deepEqual(getWorkDeskPose(0.72), { deskFrame: 19, walk: null });
  for (let frame = 0; frame < 7; frame++) {
    assert.equal(getWorkDeskPose(0.72 + ((frame + 0.5) / 7) * 0.14).deskFrame, 19 + frame);
  }
  assert.deepEqual(getWorkDeskPose(0.86).walk, { direction: "exit", progress: 0, frame: 0 });
  for (let step = 0; step < 16; step++) {
    const pose = getWorkDeskPose(0.86 + ((step + 0.5) / 16) * 0.1);
    assert.equal(pose.deskFrame, 29);
    assert.equal(pose.walk.direction, "exit");
    assert.equal(pose.walk.frame, step % 8);
  }
  assert.deepEqual(getWorkDeskPose(0.96), { deskFrame: 29, walk: null });
  assert.deepEqual(getWorkDeskPose(1), { deskFrame: 29, walk: null });
  assert.deepEqual(getWorkDeskPose(2), { deskFrame: 29, walk: null });
});

test("reverse scrolling retraces the exit, typing, entrance, and empty desk", () => {
  assert.deepEqual([1, 0.9, 0.8, 0.5, 0.11, 0.05, 0].map(progress => {
    const pose = getWorkDeskPose(progress);
    return pose.walk?.direction ?? pose.deskFrame;
  }), [29, "exit", 23, 17, 4, "enter", 0]);
  assert.deepEqual(getWorkDeskPose(-1), { deskFrame: 0, walk: null });
  assert.deepEqual(getWorkDeskPose(Number.NaN), { deskFrame: 0, walk: null });
  assert.deepEqual(getWorkDeskPose(Number.POSITIVE_INFINITY), { deskFrame: 0, walk: null });
});
