import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("./use-neutral-blink.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

function harness(enabled = true) {
  const phases = [];
  const timers = new Map();
  let time = 0, id = 0, effectCleanup, intersect, visibilityChanged;
  const document = {
    visibilityState: "visible",
    getElementById: () => ({}),
    addEventListener: (_, callback) => { visibilityChanged = callback; },
    removeEventListener: () => { visibilityChanged = undefined; },
  };
  const exports = {};
  runInNewContext(compiled, {
    exports, document,
    Math: { random: () => 0 },
    window: {
      setTimeout: (callback, delay) => {
        timers.set(++id, { at: time + delay, callback });
        return id;
      },
      clearTimeout: (timer) => timers.delete(timer),
    },
    IntersectionObserver: class {
      constructor(callback) { intersect = callback; }
      observe() {}
      disconnect() { intersect = undefined; }
    },
    require: (name) => {
      assert.equal(name, "react");
      return {
        useState: () => [0, (phase) => phases.push(phase)],
        useEffect: (effect) => { effectCleanup = effect(); },
      };
    },
  });
  exports.useNeutralBlink(enabled);
  return {
    phases, timers,
    intersect: (isIntersecting) => intersect?.([{ isIntersecting }]),
    visible: (visible) => {
      document.visibilityState = visible ? "visible" : "hidden";
      visibilityChanged?.();
    },
    cleanup: () => effectCleanup?.(),
    advance: (duration) => {
      const end = time + duration;
      while (timers.size) {
        const [nextId, next] = [...timers].sort((a, b) => a[1].at - b[1].at)[0];
        if (next.at > end) break;
        time = next.at;
        timers.delete(nextId);
        next.callback();
      }
      time = end;
    },
  };
}

test("neutral blink waits, closes, opens, then schedules another blink", () => {
  const h = harness();
  assert.equal(h.timers.size, 0);
  h.intersect(true);
  h.advance(2999);
  assert.equal(h.phases.at(-1), 0);
  h.advance(1);
  assert.equal(h.phases.at(-1), 1);
  h.advance(35);
  assert.equal(h.phases.at(-1), 2);
  h.advance(60);
  assert.equal(h.phases.at(-1), 1);
  h.advance(50);
  assert.deepEqual(h.phases.slice(-4), [1, 2, 1, 0]);
  assert.equal(h.timers.size, 1);
  h.cleanup();
});

test("disabled blinking never starts and cleanup cancels a closing blink", () => {
  const disabled = harness(false);
  disabled.advance(10000);
  assert.deepEqual(disabled.phases, [0]);
  assert.equal(disabled.timers.size, 0);
  const active = harness();
  active.intersect(true);
  active.advance(3000);
  active.cleanup();
  active.advance(10000);
  assert.equal(active.phases.at(-1), 0);
  assert.equal(active.timers.size, 0);
});

test("offscreen and hidden tabs cancel the blink and resume with a fresh delay", () => {
  const h = harness();
  h.intersect(true);
  h.advance(3035);
  assert.equal(h.phases.at(-1), 2);
  h.intersect(false);
  h.advance(10000);
  assert.equal(h.phases.at(-1), 0);
  assert.equal(h.timers.size, 0);
  h.intersect(true);
  h.advance(2999);
  assert.equal(h.phases.at(-1), 0);
  h.advance(1);
  assert.equal(h.phases.at(-1), 1);
  h.visible(false);
  h.advance(10000);
  assert.equal(h.phases.at(-1), 0);
  assert.equal(h.timers.size, 0);
  h.visible(true);
  h.advance(3000);
  assert.equal(h.phases.at(-1), 1);
  h.cleanup();
});
