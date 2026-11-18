/*
 * The npm stamp the deploy scripts keep in a release's .release (src/build-info.mjs and
 * scripts/npm-stamp.mjs), without the network: the registry is a fake fetch or the fixture.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  compareVersions,
  findRoot,
  loadBuildInfo,
  npmBehind,
  npmStamp,
  npmStates,
  packageNames,
  packageVersions,
  parseNpmStamp,
} from "../src/build-info.mjs";

const FIXTURE = fileURLToPath(new URL("fixtures/npm-published.json", import.meta.url));
const SCRIPT = fileURLToPath(new URL("../scripts/npm-stamp.mjs", import.meta.url));
const ROOT = findRoot(fileURLToPath(new URL(".", import.meta.url)));
const NAMES = packageNames(ROOT);

/** A registry where every package's latest is `version`, published at `time`. */
const registry =
  (version, time = "2026-11-18T18:45:00Z") =>
  async () =>
    new Response(JSON.stringify({ "dist-tags": { latest: version }, time: { [version]: time } }), {
      status: 200,
    });
const offline = async () => {
  throw new TypeError("fetch failed");
};
const quiet = () => {};
const stampOf = async (fetchImpl) =>
  npmStamp((await npmStates(NAMES, { fetchImpl, warn: quiet })).npm);

test("the stamp: every package by name with the version npm has", async () => {
  assert.equal(await stampOf(registry("1.2.0")), NAMES.map((n) => `${n}@1.2.0`).join(" "));
  assert.equal(
    npmStamp({
      "@vol-a/react": { state: "absent" },
      "@vol-a/core": { state: "published", version: "1.1.1", time: "2026-11-16T00:00:00Z" },
    }),
    "@vol-a/core@1.1.1 @vol-a/react@-",
  );
});

test("the same npm versions give the same stamp, the publication time does not count", async () => {
  assert.equal(
    await stampOf(registry("1.1.1", "2026-11-16T10:00:00Z")),
    await stampOf(registry("1.1.1", "2026-11-16T10:00:00Z")),
  );
  assert.equal(
    await stampOf(registry("1.1.1", "2026-11-16T10:00:00Z")),
    await stampOf(registry("1.1.1", "2026-11-17T10:00:00Z")),
  );
});

test("a new version on npm gives another stamp", async () => {
  assert.notEqual(await stampOf(registry("1.1.1")), await stampOf(registry("1.2.0")));
  const fixture = npmStamp((await npmStates(NAMES, { source: FIXTURE })).npm);
  assert.notEqual(fixture, await stampOf(registry("1.1.0")));
  assert.match(fixture, /@vol-a\/react@-/); // null in the fixture: not on npm
});

test("an unreachable registry gives one stable stamp, `unknown`", async () => {
  const hang = (_url, { signal }) =>
    new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
  const down = await stampOf(offline);
  assert.equal(down, "unknown");
  assert.equal(await stampOf(offline), down);
  assert.equal(
    npmStamp((await npmStates(NAMES, { fetchImpl: hang, timeoutMs: 20, warn: quiet })).npm),
    down,
  );
  assert.equal(npmStamp((await npmStates(NAMES, { source: "off" })).npm), down);
  // one package without an answer is no answer: half a stamp would rebuild on every flake
  let n = 0;
  const flaky = async (...args) => (n++ === 0 ? offline() : registry("1.2.0")(...args));
  assert.equal(await stampOf(flaky), down);
  assert.equal(npmStamp({}), down);
});

test("a stamp read back; `unknown` and garbage are null", () => {
  assert.deepEqual(parseNpmStamp("@vol-a/core@1.2.0 @vol-a/react@-\n"), {
    "@vol-a/core": "1.2.0",
    "@vol-a/react": null,
  });
  assert.equal(parseNpmStamp("unknown"), null);
  assert.equal(parseNpmStamp(""), null);
  assert.equal(parseNpmStamp(undefined), null);
  assert.equal(parseNpmStamp("core"), null);
});

test("versions compare by x.y.z", () => {
  assert.equal(compareVersions("1.2.0", "1.1.1"), 1);
  assert.equal(compareVersions("1.1.1", "1.2.0"), -1);
  assert.equal(compareVersions("1.10.0", "1.9.9"), 1);
  assert.equal(compareVersions("1.2.0", "1.2.0"), 0);
  assert.equal(compareVersions("2.0.0-rc.1", "2.0.0"), 0);
});

test("npmBehind: the packages the repository has newer than npm, none for `unknown`", () => {
  const versions = { "@vol-a/core": "1.2.0", "@vol-a/react": "1.2.0", "@vol-a/cli": "1.2.0" };
  assert.deepEqual(npmBehind(versions, "@vol-a/cli@1.2.0 @vol-a/core@1.1.1 @vol-a/react@-"), [
    { name: "@vol-a/core", version: "1.2.0", npm: "1.1.1" },
    { name: "@vol-a/react", version: "1.2.0", npm: null },
  ]);
  assert.deepEqual(
    npmBehind(versions, "@vol-a/cli@1.2.0 @vol-a/core@1.2.0 @vol-a/react@1.3.0"),
    [],
  );
  assert.deepEqual(npmBehind(versions, "unknown"), []);
});

test("SITE_NPM_RECORD: the build writes the stamp of what it read", async () => {
  const dir = mkdtempSync(join(tmpdir(), "npm-stamp-"));
  try {
    const file = join(dir, "npm");
    const info = await loadBuildInfo({
      root: ROOT,
      env: { SITE_NPM: FIXTURE, SITE_NPM_RECORD: file },
    });
    assert.equal(readFileSync(file, "utf8"), `${npmStamp(info.npm)}\n`);
    await loadBuildInfo({ root: ROOT, env: { SITE_NPM: "off", SITE_NPM_RECORD: file } });
    assert.equal(readFileSync(file, "utf8"), "unknown\n");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("scripts/npm-stamp.mjs prints the stamp and the packages behind it", async () => {
  const run = (env, ...args) =>
    execFileSync(process.execPath, [SCRIPT, ...args], {
      encoding: "utf8",
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
  assert.equal(run({ SITE_NPM: "off" }), "unknown\n");
  assert.equal(
    run({ SITE_NPM: FIXTURE }),
    `${npmStamp((await npmStates(NAMES, { source: FIXTURE })).npm)}\n`,
  );
  const versions = packageVersions(ROOT);
  const current = Object.entries(versions)
    .map(([n, v]) => `${n}@${v}`)
    .join(" ");
  assert.equal(run({}, "--behind", current), "");
  assert.equal(run({}, "--behind", "unknown"), "");
  const older = Object.keys(versions)
    .map((n) => `${n}@0.0.1`)
    .join(" ");
  assert.equal(
    run({}, "--behind", older),
    Object.entries(versions)
      .map(([n, v]) => `${n} ${v} 0.0.1\n`)
      .join(""),
  );
  assert.throws(() => run({}, "--nope"), /status 2|usage/);
});
