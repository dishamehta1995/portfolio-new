import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const spriteSources = Array.from({ length: 5 }, (_, row) => `/gaze-${row}.png`);

async function compile(file) {
  const source = await readFile(new URL(file, import.meta.url), "utf8");
  return ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;
}

const compiled = await compile("./AvatarExperienceView.tsx");

function render(environment, debug, overrides = {}) {
  const exports = {};
  const button = ({ children, className }) => createElement("button", { className }, children);
  const dependencies = {
    "next/image": { default: ({ src, style }) => createElement("img", { src, style }) },
    "@/components/ui/Button": { Button: button },
    "@/components/ui/IconButton": { IconButton: button },
    "../lib/hero-gaze": {
      HERO_GAZE_SPRITES: spriteSources,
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

test("neutral stays visible while strips load and if any strip fails", () => {
  const loading = render("production", false, { spriteReady: false });
  assert.match(loading, /src="\/neutral.png" style="visibility:visible"/);
  assert.equal((loading.match(/src="\/gaze-\d.png"/g) || []).length, 5);
  assert.doesNotMatch(loading, /class="avatar-gaze-sprite"/);
  const failed = render("production", false, { spriteError: true });
  assert.match(failed, /src="\/neutral.png" style="visibility:visible"/);
  assert.match(failed, /Cursor animation could not load/);
  assert.doesNotMatch(failed, /class="avatar-gaze-sprite"/);
  assert.doesNotMatch(render("production", false, { loadSprite: false }), /src="\/gaze-\d.png"/);
});

test("ready sprite renders the selected cell fully visible without an initial fade", () => {
  const html = render("production", false, { activeFrame: 34 });
  assert.match(html, /src="\/neutral.png" style="visibility:hidden"/);
  assert.match(html, /class="avatar-gaze-sprite"/);
  assert.match(html, /class="avatar-gaze-pose" data-frame="34"/);
  assert.match(html, /background-position:100% 0%/);
  assert.doesNotMatch(html, /avatar-gaze-pose-in|avatar-gaze-pose-out/);
});

test("gaze rows select separate strips and columns stay within each strip", () => {
  for (let row = 0; row < 5; row += 1) {
    for (const [column, position] of [[0, 0], [3, 50], [6, 100]]) {
      const html = render("production", false, { activeFrame: row * 7 + column });
      assert.ok(html.includes(`background-image:url(&quot;/gaze-${row}.png&quot;)`));
      assert.ok(html.includes(`background-position:${position}% 0%`));
    }
  }
});

test("controller waits for all five distinct strips before enabling gaze", async () => {
  const exports = {};
  const state = [];
  let cursor = 0;
  let mountEffect;
  const dependencies = {
    react: {
      useState: (initial) => {
        const index = cursor++;
        if (!(index in state)) state[index] = initial;
        return [state[index], (update) => {
          state[index] = typeof update === "function" ? update(state[index]) : update;
        }];
      },
      useEffect: (effect) => { mountEffect ??= effect; },
    },
    "../lib/hero-gaze": { HERO_GAZE_SPRITES: spriteSources, HERO_NEUTRAL_FRAME: 17 },
    "../hooks/use-cursor-gaze": { useCursorGaze: () => 17 },
    "../hooks/use-reduced-motion": { useReducedMotion: () => false },
    "../hooks/use-neutral-blink": { useNeutralBlink: () => 0 },
    "./AvatarExperienceView": { AvatarExperienceView: () => null },
    "../styles/avatar.css": {},
  };
  runInNewContext(await compile("./AvatarExperience.tsx"), {
    exports,
    window: { matchMedia: () => ({
      matches: true, addEventListener() {}, removeEventListener() {},
    }) },
    require: (name) => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name),
  });
  const renderController = () => {
    cursor = 0;
    return exports.AvatarExperience().props;
  };
  renderController();
  mountEffect();
  let props = renderController();
  assert.equal(props.loadSprite, true);
  for (const source of spriteSources.slice(0, 4)) {
    props.onSpriteLoad(source);
    props = renderController();
    assert.equal(props.spriteReady, false);
    assert.equal(props.gazeEnabled, false);
  }
  props.onSpriteLoad(spriteSources[0]);
  props = renderController();
  assert.equal(props.spriteReady, false);
  props.onSpriteLoad(spriteSources[4]);
  props = renderController();
  assert.equal(props.spriteReady, true);
  assert.equal(props.gazeEnabled, true);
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
