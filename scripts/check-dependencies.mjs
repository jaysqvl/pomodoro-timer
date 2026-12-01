import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"));

test("the old CRA, Webpack development server and SVG optimizer are absent", () => {
  const retired = /(?:^|\/)node_modules\/(?:react-scripts|cra-template|webpack|webpack-dev-server|webpack-dev-middleware|@svgr\/webpack|svgo)$/;
  assert.deepEqual(Object.keys(lock.packages).filter((path) => retired.test(path)), []);
});

test("Vite and Vitest run the versions pinned in the npm lockfile", () => {
  for (const name of ["vite", "vitest"]) {
    assert.equal(require(`${name}/package.json`).version, lock.packages[`node_modules/${name}`].version);
  }
});
