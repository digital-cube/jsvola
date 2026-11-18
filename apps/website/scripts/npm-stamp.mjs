#!/usr/bin/env node
/*
 * The npm stamp of src/build-info.mjs, for deploy/website/stage.sh and prod.sh. Needs Node only
 * (no pnpm install): the scripts run it before they decide whether to build.
 *
 *   node apps/website/scripts/npm-stamp.mjs
 *       prints the stamp of the registry now: `@vol-a/cli@1.2.0 @vol-a/client@1.2.0 …`, or
 *       `unknown` when the registry did not answer for every package. SITE_NPM and
 *       SITE_NPM_TIMEOUT_MS are read as the build reads them (a fixture path relative to
 *       apps/website), so a fixture stands in for a changed registry.
 *
 *   node apps/website/scripts/npm-stamp.mjs --behind '<stamp>'
 *       prints one line per package whose version in this checkout is newer than the stamp says
 *       npm has (`<name> <version> <npm version or ->`); nothing when none is, or for `unknown`.
 *
 * Always exits 0 unless the arguments are wrong (2): a registry that does not answer is a stamp.
 */
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  findRoot,
  npmBehind,
  npmStamp,
  npmStates,
  packageNames,
  packageVersions,
} from "../src/build-info.mjs";

const app = dirname(dirname(fileURLToPath(import.meta.url)));
const root = findRoot(app);
const [flag, stamp, ...rest] = process.argv.slice(2);

if (flag === undefined) {
  process.chdir(app);
  const { npm } = await npmStates(packageNames(root), {
    source: process.env.SITE_NPM,
    timeoutMs: Number(process.env.SITE_NPM_TIMEOUT_MS) || 5000,
  });
  console.log(npmStamp(npm));
} else if (flag === "--behind" && stamp !== undefined && rest.length === 0) {
  for (const p of npmBehind(packageVersions(root), stamp))
    console.log(`${p.name} ${p.version} ${p.npm ?? "-"}`);
} else {
  console.error("usage: npm-stamp.mjs [--behind '<stamp>']");
  process.exit(2);
}
