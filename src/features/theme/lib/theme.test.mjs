import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import ts from "typescript";

const themeSource = await readFile(new URL("./theme.ts", import.meta.url), "utf8");
const themeJs = ts.transpileModule(themeSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const themeUrl = `data:text/javascript;base64,${Buffer.from(themeJs).toString("base64")}`;
const { THEME_INITIALIZATION_SCRIPT, THEME_STORAGE_KEY } = await import(themeUrl);

function initializeTheme(preference, initialTheme = "light") {
  const root = {
    dataset: { theme: initialTheme },
    removeAttribute(attribute) {
      if (attribute === "data-theme") delete this.dataset.theme;
    },
  };
  const context = {
    document: { documentElement: root },
    window: { localStorage: { getItem: () => preference } },
    console: { error: () => {} },
  };

  runInNewContext(THEME_INITIALIZATION_SCRIPT, context);
  return root.dataset.theme;
}

test("the pre-hydration initializer applies a saved light or dark preference", () => {
  assert.equal(initializeTheme("dark"), "dark");
  assert.equal(initializeTheme("light"), "light");
  assert.equal(THEME_STORAGE_KEY, "portfolio-theme");
});

test("the pre-hydration initializer leaves system preference in control when unset", () => {
  assert.equal(initializeTheme(null), undefined);
});
