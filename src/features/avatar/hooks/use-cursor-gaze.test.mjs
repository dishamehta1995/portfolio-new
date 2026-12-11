import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("./use-cursor-gaze.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const library = ts.transpileModule(
  await readFile(new URL("../lib/hero-gaze.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } },
).outputText;
const gaze = await import(`data:text/javascript;base64,${Buffer.from(library).toString("base64")}`);

function harness(enabled = true) {
  const frames = [];
  const callbacks = new Map();
  const regionListeners = new Map();
  const windowListeners = new Map();
  let time = 0, id = 0, cleanup;
  const region = {
    querySelector: () => ({ getBoundingClientRect: () => ({
      left: 0, top: 0, width: 500, height: 562.5,
    }) }),
    addEventListener: (type, handler) => regionListeners.set(type, handler),
    removeEventListener: (type) => regionListeners.delete(type),
  };
  const exports = {};
  runInNewContext(compiled, {
    exports,
    document: { getElementById: () => region },
    window: {
      requestAnimationFrame: (callback) => {
        callbacks.set(++id, callback);
        return id;
      },
      cancelAnimationFrame: (id) => callbacks.delete(id),
      addEventListener: (type, handler) => windowListeners.set(type, handler),
      removeEventListener: (type) => windowListeners.delete(type),
    },
    require: (name) => {
      if (name === "../lib/hero-gaze") return gaze;
      assert.equal(name, "react");
      return {
        useState: () => [17, (frame) => frames.push({ frame, time })],
        useEffect: (effect) => { cleanup = effect(); },
      };
    },
  });
  exports.useCursorGaze(enabled);
  return {
    frames, callbacks, regionListeners, windowListeners,
    move: (x, y, pointerType = "mouse") => regionListeners.get("pointermove")?.({
      clientX: 240 + x * 400, clientY: 135 + y * 281.25, pointerType,
    }),
    leave: () => regionListeners.get("pointerleave")?.(),
    cleanup: () => cleanup?.(),
    advance: (duration, interval = 16) => {
      const end = time + duration;
      while (time < end) {
        time = Math.min(end, time + interval);
        const pending = [...callbacks.values()];
        callbacks.clear();
        pending.forEach((callback) => callback(time));
      }
    },
  };
}

test("brief cursor excursions are damped instead of changing poses", () => {
  const h = harness();
  h.advance(200);
  h.move(1, 0);
  h.advance(16);
  h.move(0, 0);
  h.advance(600);
  assert.deepEqual(h.frames, []);
  assert.equal(h.callbacks.size, 0);
  h.cleanup();
});

test("a stationary cursor settles to its target with complete neighboring transitions", () => {
  for (const interval of [8, 16, 33]) {
    const h = harness();
    h.move(1, -1);
    h.advance(1000, interval);
    assert.equal(h.frames.at(-1).frame, 6);
    assert.ok(h.frames.at(-1).time < 600);
    let previous = 17;
    for (const [index, { frame, time }] of h.frames.entries()) {
      assert.ok(Math.abs(frame % 7 - previous % 7) <= 1);
      assert.ok(Math.abs(Math.floor(frame / 7) - Math.floor(previous / 7)) <= 1);
      if (index > 0) assert.ok(time - h.frames[index - 1].time >= gaze.HERO_GAZE_BLEND_MS);
      previous = frame;
    }
    assert.equal(h.callbacks.size, 0);
    h.leave();
    h.advance(600, interval);
    assert.equal(h.frames.at(-1).frame, 17);
    assert.equal(h.callbacks.size, 0);
    h.cleanup();
  }
});

test("touch, disabled tracking, and cleanup never leave a follow loop running", () => {
  const disabled = harness(false);
  disabled.move(1, 1);
  assert.equal(disabled.callbacks.size, 0);
  assert.equal(disabled.frames.at(-1).frame, 17);
  const active = harness();
  active.move(1, 1, "touch");
  assert.equal(active.callbacks.size, 0);
  active.move(1, 1);
  assert.equal(active.callbacks.size, 1);
  active.cleanup();
  assert.equal(active.callbacks.size, 0);
  assert.equal(active.regionListeners.size, 0);
  assert.equal(active.windowListeners.size, 0);
});
