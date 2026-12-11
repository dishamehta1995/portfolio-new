import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const mapperSource = await readFile(new URL("./gaze-mapper.ts", import.meta.url), "utf8");
const mapperJs = ts.transpileModule(mapperSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const mapperUrl = `data:text/javascript;base64,${Buffer.from(mapperJs).toString("base64")}`;
const { getGazeState, isGazeStateChanged } = await import(mapperUrl);

const pointAt = (degrees) => {
  const radians = (degrees * Math.PI) / 180;
  return getGazeState(Math.cos(radians), Math.sin(radians));
};

test("the hero center maps to neutral", () => {
  assert.equal(getGazeState(0, 0), "neutral");
});

test("the center dead zone remains neutral", () => {
  assert.equal(getGazeState(0.1, -0.1), "neutral");
});

const directions = [
  ["left", -1, 0, "farLeftMid"],
  ["right", 1, 0, "farRightMid"],
  ["up", 0, -1, "centerUp"],
  ["down", 0, 1, "centerDown"],
  ["up-left", -1, -1, "farLeftUp"],
  ["up-right", 1, -1, "farRightUp"],
];

for (const [direction, x, y, expected] of directions) {
  test(`the ${direction} direction maps correctly`, () => {
    assert.equal(getGazeState(x, y), expected);
  });
}

test("lower-left gaze transitions through the intermediate pose", () => {
  assert.equal(pointAt(125), "farLeftDown");
  assert.equal(pointAt(150), "farLeftMidDown");
  assert.equal(pointAt(170), "farLeftMid");
});

test("angles near the horizontal and vertical boundaries map consistently", () => {
  assert.equal(pointAt(22.4), "farRightMidDown");
  assert.equal(pointAt(22.6), "farRightMidDown");
  assert.equal(pointAt(67.4), "farRightDown");
  assert.equal(pointAt(-22.4), "farRightMidUp");
  assert.equal(pointAt(-22.6), "farRightMidUp");
});

test("identical gaze states do not request an update", () => {
  const state = getGazeState(-0.8, 0);
  const repeatedState = getGazeState(-0.9, 0);

  assert.equal(isGazeStateChanged(state, repeatedState), false);
  assert.equal(isGazeStateChanged(state, "lookRight"), true);
});
