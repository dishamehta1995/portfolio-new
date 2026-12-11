import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("./hero-gaze.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { getHeroGaze, stepHeroGaze } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("hero maps all seven horizontal and five vertical targets to the correct atlas cell", () => {
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      assert.equal(getHeroGaze((col - 3) / 3, (row - 2) / 2), row * 7 + col);
    }
  }
  assert.equal(getHeroGaze(-5, 5), 28);
  assert.equal(getHeroGaze(5, -5), 6);
});

test("neutral dead zone and hysteresis prevent cursor jitter at pose boundaries", () => {
  assert.equal(getHeroGaze(0.1, -0.1), 17);
  assert.equal(getHeroGaze(0.18, 0), 17);
  const right = getHeroGaze(0.22, 0);
  assert.equal(right, 18);
  assert.equal(getHeroGaze(0.15, 0, right), right);
  assert.equal(getHeroGaze(0.12, 0, right), 17);
});

test("large gaze changes traverse neighboring cells and return to neutral without wrapping", () => {
  for (let start = 0; start < 35; start++) {
    for (const target of [0, 6, 17, 28, 34]) {
      let frame = start;
      for (let steps = 0; frame !== target && steps < 7; steps++) {
        const next = stepHeroGaze(frame, target);
        assert.ok(Math.abs(next % 7 - frame % 7) <= 1);
        assert.ok(Math.abs(Math.floor(next / 7) - Math.floor(frame / 7)) <= 1);
        frame = next;
      }
      assert.equal(frame, target);
      assert.equal(stepHeroGaze(frame, target), target);
    }
  }
});
