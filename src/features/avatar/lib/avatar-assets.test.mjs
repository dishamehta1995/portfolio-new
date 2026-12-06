import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const assetsSource = await readFile(new URL("./avatar-assets.ts", import.meta.url), "utf8");
const assetsJs = ts.transpileModule(assetsSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const assetsUrl = `data:text/javascript;base64,${Buffer.from(assetsJs).toString("base64")}`;
const { AVATAR_ASSETS, WAVE_ASSETS, WAVE_PRELOAD_ASSETS } = await import(assetsUrl);

test("the wave preloader excludes the already-visible pose and deduplicates sources", () => {
  const expectedSources = [...new Set(WAVE_ASSETS.map((state) => AVATAR_ASSETS[state]))]
    .filter((source) => source !== AVATAR_ASSETS.idle);

  assert.deepEqual(
    WAVE_PRELOAD_ASSETS.map((state) => AVATAR_ASSETS[state]),
    expectedSources,
  );
});
