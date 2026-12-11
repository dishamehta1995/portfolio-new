import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const source = await readFile(new URL("./AvatarExperienceView.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    jsx: ts.JsxEmit.ReactJSX,
  },
}).outputText;

function render(environment, debug, overrides = {}) {
  const exports = {};
  const button = ({ children, className }) => createElement("button", { className }, children);
  const dependencies = {
    "next/image": { default: ({ src, style }) => createElement("img", { src, style }) },
    "@/components/ui/Button": { Button: button },
    "@/components/ui/IconButton": { IconButton: button },
    "../lib/hero-gaze": {
      HERO_GAZE_SPRITE: "/atlas.png",
      HERO_NEUTRAL_IMAGE: "/neutral.png",
      HERO_NEUTRAL_BLINK_SPRITE: "/blink.png",
      HERO_NEUTRAL_FRAME: 17,
      HERO_GAZE_BLEND_MS: 80,
      heroGazeLabel: (frame) => `Pose ${frame}`,
    },
  };
  runInNewContext(compiled, {
    exports,
    process: { env: { NODE_ENV: environment } },
    require: (name) => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name),
  });
  return renderToStaticMarkup(createElement(exports.AvatarExperienceView, {
    debug,
    activeFrame: 17,
    gazeEnabled: true,
    loadSprite: true,
    spriteReady: true,
    spriteError: false,
    loadBlink: true,
    blinkReady: true,
    blinkError: false,
    blinkPhase: 0,
    ...overrides,
  }));
}

test("production omits preview, replay, and playground even when debug is enabled", () => {
  const html = render("production", true);
  assert.doesNotMatch(html, /Preview states|Hide controls|avatar-controls|Replay hello|debug-panel/);
  assert.match(html, /avatar-interaction-surface/);
  assert.match(html, /Move your cursor around me/);
});

test("development retains preview and all 35 playground poses without the old greeting", () => {
  const html = render("development", false);
  assert.match(html, /Preview states/);
  assert.doesNotMatch(html, /Replay hello/);
  assert.doesNotMatch(html, /debug-panel/);
  assert.match(render("development", true), /STATE PLAYGROUND/);
  assert.equal((render("development", true).match(/class="debug-state/g) || []).length, 35);
});

test("neutral stays visible until the atlas loads and when its request fails", () => {
  const loading = render("production", false, { spriteReady: false });
  assert.match(loading, /src="\/neutral.png" style="visibility:visible"/);
  assert.match(loading, /src="\/atlas.png"/);
  assert.doesNotMatch(loading, /class="avatar-gaze-sprite"/);
  const failed = render("production", false, { spriteError: true });
  assert.match(failed, /src="\/neutral.png" style="visibility:visible"/);
  assert.match(failed, /Cursor animation could not load/);
  assert.doesNotMatch(failed, /class="avatar-gaze-sprite"/);
  assert.doesNotMatch(render("production", false, { loadSprite: false }), /src="\/atlas.png"/);
});

test("ready sprite renders the selected cell fully visible without an initial fade", () => {
  const html = render("production", false, { activeFrame: 34 });
  assert.match(html, /src="\/neutral.png" style="visibility:hidden"/);
  assert.match(html, /class="avatar-gaze-sprite"/);
  assert.match(html, /class="avatar-gaze-pose" data-frame="34"/);
  assert.match(html, /background-position:100% 100%/);
  assert.doesNotMatch(html, /avatar-gaze-pose-in|avatar-gaze-pose-out/);
});

test("eyelid overlay is restricted to a ready, interactive neutral pose", () => {
  assert.match(render("production", false, { blinkPhase: 2 }), /class="avatar-neutral-blink" data-phase="2"/);
  for (const overrides of [
    { activeFrame: 18 }, { gazeEnabled: false }, { blinkReady: false },
    { blinkError: true }, { spriteReady: false }, { loadBlink: false },
  ]) {
    assert.doesNotMatch(render("production", false, { blinkPhase: 2, ...overrides }), /class="avatar-neutral-blink"/);
  }
  assert.doesNotMatch(render("production", true, { blinkPhase: 2 }), /class="avatar-neutral-blink"/);
  assert.doesNotMatch(render("production", false), /class="avatar-neutral-blink"/);
  assert.match(render("production", false, { blinkError: true }), /Blink animation could not load/);
});
