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

test("the hero center maps to neutral", () => {
  assert.equal(getGazeState(0, 0), "neutral");
});

test("the center dead zone remains neutral", () => {
  assert.equal(getGazeState(0.1, -0.1), "neutral");
});

const directions = [
  ["left", -1, 0, "lookLeft"],
  ["right", 1, 0, "lookRight"],
  ["up", 0, -1, "lookUp"],
  ["down", 0, 1, "lookDown"],
  ["up-left", -1, -1, "lookUpLeft"],
  ["up-right", 1, -1, "lookUpRight"],
  ["down-left", -1, 1, "lookDownLeft"],
  ["down-right", 1, 1, "lookDownRight"],
];

for (const [direction, x, y, expected] of directions) {
  test(`the ${direction} direction maps correctly`, () => {
    assert.equal(getGazeState(x, y), expected);
  });
}

test("angles near gaze boundaries map to the nearest sector", () => {
  const pointAt = (degrees) => {
    const radians = (degrees * Math.PI) / 180;
    return getGazeState(Math.cos(radians), Math.sin(radians));
  };

  assert.equal(pointAt(22.4), "lookRight");
  assert.equal(pointAt(22.6), "lookDownRight");
  assert.equal(pointAt(67.4), "lookDownRight");
  assert.equal(pointAt(67.6), "lookDown");
  assert.equal(pointAt(-22.4), "lookRight");
  assert.equal(pointAt(-22.6), "lookUpRight");
});

test("identical gaze states do not request an update", () => {
  const state = getGazeState(-0.8, 0);
  const repeatedState = getGazeState(-0.9, 0);

  assert.equal(isGazeStateChanged(state, repeatedState), false);
  assert.equal(isGazeStateChanged(state, "lookRight"), true);
});
