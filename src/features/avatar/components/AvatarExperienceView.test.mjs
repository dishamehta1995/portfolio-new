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

function render(environment, debug) {
  const exports = {};
  const button = ({ children }) => createElement("button", null, children);
  const dependencies = {
    "next/image": { default: () => null },
    "@/components/ui/Button": { Button: button },
    "@/components/ui/IconButton": { IconButton: button },
    "../lib/avatar-assets": {
      AVATAR_ASSETS: { idle: "/avatar.png" },
      ASSET_LABELS: { idle: "Center" },
      WAVE_PRELOAD_ASSETS: [],
    },
  };
  runInNewContext(compiled, {
    exports,
    process: { env: { NODE_ENV: environment } },
    require: (name) => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name),
  });
  return renderToStaticMarkup(createElement(exports.AvatarExperienceView, {
    mode: "interactive",
    debug,
    activeState: "idle",
    gazeEnabled: true,
    preloadWaveAssets: false,
  }));
}

test("production omits preview, replay, and playground even when debug is enabled", () => {
  const html = render("production", true);
  assert.doesNotMatch(html, /Preview states|Hide controls|avatar-controls|Replay hello|debug-panel/);
  assert.match(html, /avatar-interaction-surface/);
  assert.match(html, /Move your cursor around me/);
});

test("development retains preview, replay, and the optional playground", () => {
  const html = render("development", false);
  assert.match(html, /Preview states/);
  assert.match(html, /avatar-controls/);
  assert.match(html, /Replay hello/);
  assert.doesNotMatch(html, /debug-panel/);
  assert.match(render("development", true), /STATE PLAYGROUND/);
});
