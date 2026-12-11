import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("./ScrollTextMotion.tsx", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

async function harness(reducedMotion = false) {
  const careerSection = {};
  const element = (career) => {
    const classes = new Set();
    return {
      classes,
      classList: {
        add: (name) => classes.add(name),
        remove: (name) => classes.delete(name),
      },
      closest: () => career ? careerSection : null,
    };
  };
  const heading = element(true);
  const paragraph = element(false);
  const tweens = [];
  const errors = [];
  let cleanup, revertMotion;
  const gsap = {
    registerPlugin() {},
    matchMedia: () => ({
      add: (_, setup) => { if (!reducedMotion) revertMotion = setup(); },
      revert: () => revertMotion?.(),
    }),
    fromTo: (target, from, to) => tweens.push({ target, from, to }),
  };
  const dependencies = {
    react: { useEffect: (effect) => { cleanup = effect(); } },
    gsap: { gsap },
    "gsap/ScrollTrigger": { ScrollTrigger: { sort() {}, refresh() {} } },
  };
  const exports = {};
  runInNewContext(compiled, {
    exports,
    document: { getElementById: () => ({ querySelectorAll: () => [heading, paragraph] }) },
    console: { error: (...args) => errors.push(args) },
    require: (name) => {
      assert.ok(Object.hasOwn(dependencies, name));
      return dependencies[name];
    },
  });
  exports.ScrollTextMotion();
  await new Promise(setImmediate);
  assert.deepEqual(errors, []);
  return { heading, paragraph, tweens, cleanup };
}

test("Career text reveals without an exit fade while other text still fades out", async () => {
  const h = await harness();
  const careerTweens = h.tweens.filter(({ target }) => target === h.heading);
  assert.equal(careerTweens.length, 1);
  assert.equal(careerTweens[0].to["--scroll-text-opacity"], 1);
  const otherTweens = h.tweens.filter(({ target }) => target === h.paragraph);
  assert.equal(otherTweens.length, 2);
  assert.equal(otherTweens[1].to["--scroll-text-opacity"], 0);
  assert.ok(h.heading.classes.has("portfolio-scroll-text"));
  h.cleanup();
  assert.equal(h.heading.classes.size, 0);
  assert.equal(h.paragraph.classes.size, 0);
});

test("reduced motion leaves text unanimated and visible without motion classes", async () => {
  const h = await harness(true);
  assert.equal(h.tweens.length, 0);
  assert.equal(h.heading.classes.size, 0);
  assert.equal(h.paragraph.classes.size, 0);
  h.cleanup();
});
