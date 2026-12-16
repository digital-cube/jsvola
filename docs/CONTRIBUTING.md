# Contributing to JSVola

## Dev setup

Node 24+ (CI tests on 24 and 26; the Docker image and the release build on Node 26), pnpm 11
(`corepack enable`; Node 25+ ships no corepack: `npm install -g corepack` first), Docker or podman.

```sh
pnpm install
cp .env.example .env              # the defaults match compose.yaml
docker compose up -d              # PostgreSQL 16 + Redis 7; the init script also creates vola_test
pnpm db:migrate && pnpm db:migrate:test
pnpm dev                          # @vol-a/server from source (tsx watch), http://localhost:8300/vola
pnpm dev:worker                   # the worker, in a second terminal
pnpm vola create-tenant --slug acme --name "Acme Inc"
pnpm vola create-key --tenant acme --name local --env test
```

`.env` is not loaded automatically: export the variables (`set -a; . ./.env; set +a`) or rely on
the defaults. The examples site: `cd apps/examples && pnpm dev` (Vite on :5174, proxying
`/vola` to :8300 — `VOLA_SERVER` to change it) or `pnpm --filter @vol-a/examples build` and `VOLA_UI_DIR=apps/examples/dist`.

## Repository layout

[ARCHITECTURE.md § 1](ARCHITECTURE.md#1-repository-layout). Packages resolve each other from
source through the `@vol-a/source` export condition (`tsx --conditions=@vol-a/source`, the
Vitest config), so no build is needed between edits; `pnpm build` produces `dist/` for the
image, the E2E suite and npm.

## Running checks

| | |
|---|---|
| `pnpm lint` / `pnpm format` | Biome (`biome.json`) |
| `pnpm typecheck` | `tsc --noEmit` in every package |
| `pnpm build` | Turbo, dependency order |
| `pnpm test` | Vitest; `@vol-a/server` and `@vol-a/cli` run every suite twice, on PostgreSQL at `VOLA_DATABASE_URL_TEST` (migrated) and on a temporary SQLite file (`VOLA_TEST_DIALECT=postgres\|sqlite` for one), and need Redis at `VOLA_REDIS_URL` for the keyring, worker and `subscribe` suites |
| `pnpm test:cov` | the same with coverage; CI enforces ≥ 80 % lines per package (HTML in `packages/*/coverage/`) |
| `pnpm test:full` | `test:cov` and `test:e2e` in one go, with one merged coverage report — [§ The full suite](#the-full-suite) |
| `pnpm test:e2e` | builds the packages (Turbo), then starts the built server on a free port against the compose databases — or targets a running one with `VOLA_E2E_URL` |
| `pnpm --filter @vol-a/server test -- test/files.test.ts` | one file |
| `node tools/check-links.mjs` | every relative link and anchor in the Markdown documents resolves |
| `pnpm -r --filter './packages/*' exec pnpm pack --dry-run` | what each public package would publish |

The OCR tests need `tesseract` with `eng`, `srp`, `deu` and `pdftoppm` (poppler-utils) on the
machine, as CI installs them; without tesseract the "OCR with tesseract" suite is skipped. The
suites that need Redis (keyrings, the worker, OCR, the queued audit, `subscribe` across
processes, the Redis event bus) **fail** with `VOLA_REDIS_URL is needed for …` when
`VOLA_REDIS_URL` is unset or unreachable: run them with Redis, as CI does.

### The full suite

`pnpm test:full` (`node tools/test-full.mjs`) is the whole suite as one command: every
workspace's `test:cov` (`@vol-a/server` and `@vol-a/cli` on PostgreSQL **and** SQLite), then
`test:e2e`, then every workspace's coverage merged into **`coverage/coverage.json`** at the
repository root (git-ignored), with a per-package table at the end. It is what the thilo
board's Testing engine runs: [`thilo.toml`](../thilo.toml) `[testing]` has
`command = "sh tools/test-full.sh"` (the same, after putting the newest Node ≥ 24 from
`$NVM_DIR` on `PATH` when there is none) and `coverage_json = "coverage/coverage.json"`.

- **Needs**: `pnpm install`, and the PostgreSQL and Redis of `compose.yaml`
  (`docker compose up -d postgres redis`). The URLs come from the environment, then `.env`,
  then `.env.example`; when either service does not answer, the command says which and exits
  `2` before running anything. The OCR suites want `tesseract` and `pdftoppm` as above.
- **Exit status**: `0` only when every suite passed and every package met its coverage
  threshold (as in CI); otherwise the first failing step's status. The coverage file is written
  either way (`reportOnFailure` in each Vitest config), so a red run still has numbers.
- **Coverage file**: coverage.py's JSON format (`files`, `totals`, line numbers per file —
  what the thilo runner reads), built from Vitest's `coverage-final.json` with istanbul's line
  rule, plus `packages` with each package's totals (and Vitest's own lines / statements /
  functions / branches percentages, the ones the thresholds check).
- **Workers**: `VOLA_TEST_WORKERS=4` (or `off` for one worker without file parallelism, `auto`
  for Vitest's default) becomes `--maxWorkers=4` on every Vitest run. A thilo test ticket's
  `workers` arrives as pytest-xdist's `-n 4` in `PYTEST_ADDOPTS`, which is read the same way.
  The database suites run their files one at a time regardless (`fileParallelism: false`).
- `--no-e2e` (or `VOLA_TEST_E2E=0`) skips the E2E step.

### Tests on each database

`@vol-a/server` and `@vol-a/cli` run every suite as two Vitest projects: `server` / `cli` on
PostgreSQL at `VOLA_DATABASE_URL_TEST` (migrated by `pnpm db:migrate:test`), and
`server-sqlite` / `cli-sqlite` on a SQLite file in the temporary directory, created and
migrated for the run and removed after it. `VOLA_TEST_DIALECT` runs one of them:

```sh
pnpm test                                                    # both databases (compose up)
VOLA_TEST_DIALECT=postgres pnpm test                         # PostgreSQL only
VOLA_TEST_DIALECT=sqlite pnpm test                           # SQLite only: needs no PostgreSQL
VOLA_TEST_DIALECT=sqlite pnpm --filter @vol-a/server test -- test/sqlite.test.ts   # one file, one database
pnpm --filter @vol-a/server test:pg                          # the same as scripts of the server package
pnpm --filter @vol-a/server test:sqlite
```

The SQLite run still needs Redis for the suites above. `VOLA_REDIS_URL=… VOLA_TEST_DIALECT=sqlite
pnpm --filter @vol-a/server test` with no PostgreSQL reachable passes (35 files, 545 tests; the
CLI's: 5 files, 31 tests).
A test of a feature only PostgreSQL has is skipped on SQLite by name
(`describe.skipIf(onSqlite)`); `test/sqlite.test.ts` holds what only SQLite has (the FTS5
index, two connections and a second process writing to one file). A change to the database
layer goes through the dialect seam (`db/dialect.ts`, `db/postgres.ts`, `db/sqlite.ts`,
[ARCHITECTURE.md § 3](ARCHITECTURE.md#3-database-schema-postgresql-or-sqlite--drizzle) and
[§ 5](ARCHITECTURE.md#stageupload--finalizeupload)) and is tested on
both. The guide for running on SQLite is [SQLITE.md](SQLITE.md).

### E2E

`packages/e2e` drives the **built** server over HTTP: files, folders, tus with `tus-js-client`,
the WebSocket, shares, encryption, the SDK, the examples site. `VOLA_E2E_URL=http://localhost:8300/vola`
points it at a running server (the `docker-compose.yaml` stack, a staging host); it creates
`e2e-…` tenants and never deletes data, so staging, not production.

## Docker locally

```sh
docker build -t jsvola:dev .
VOLA_IMAGE=jsvola:dev docker compose -f docker-compose.yaml up -d --wait
curl localhost:8300/vola/health/ready
VOLA_E2E_URL=http://localhost:8300/vola pnpm test:e2e
docker compose -f docker-compose.yaml down -v
```

## Changing things

- **A route**: the Zod schema in `@vol-a/core` first (body and answer), then the service in
  `packages/server/src/services`, then the route, then the `@vol-a/client` method and the
  table in [API.md](API.md). A new error code goes into `@vol-a/core`'s constants and the table
  in API.md.
- **The schema**: edit both `packages/server/src/db/schema-postgres.ts` and `schema-sqlite.ts`
  (a type-level check in `schema-sqlite.ts` fails the type check when their row types differ),
  then `pnpm db:generate` writes one migration into `packages/server/drizzle/` and one into
  `packages/server/drizzle-sqlite/`; `pnpm db:migrate && pnpm db:migrate:test` applies the
  PostgreSQL one, the server and the SQLite tests apply the other. Migrations are additive in 1.x.
- **A variable**: `config.ts`, `.env.example`, `docker-compose.yaml`, the table in
  [DEPLOYMENT.md](DEPLOYMENT.md#environment-variables), `turbo.json`'s `globalEnv` if tests
  read it.
- **The vocabulary**: `lookups.yaml` and `i18n/translations.csv`, then `pnpm vola lookups validate`.
- **Documents**: every relative link must resolve (`node tools/check-links.mjs` runs in CI);
  the README's `curl` examples are meant to be run against the compose stack as they stand.
- User-visible changes get a line under `## [Unreleased]` in [CHANGELOG.md](../CHANGELOG.md).

## Commits and pull requests

- [Conventional Commits](https://www.conventionalcommits.org/): `feat: …`, `fix: …`, `docs: …`,
  `ci: …`, `refactor: …`, `test: …`.
- Open the PR against `main`. CI must be green: *Lint, type check, build, test* (with the pack
  dry-run and the link check) and *Docker image + E2E against docker-compose.yaml*.

## Releasing

All `@vol-a/*` packages, `apps/examples`, `packages/e2e` and the image share one version; the
tag must equal it.

1. Bump `version` in the root `package.json`, every `packages/*/package.json` and
   `apps/examples/package.json` to the same `X.Y.Z` (and `CLI_VERSION` in
   `packages/cli/src/program.ts`).
2. Move the `[Unreleased]` entries of `CHANGELOG.md` under `## [X.Y.Z] - <date>` and update
   the compare links at the bottom.
3. Merge to `main`, then tag that commit: `git tag vX.Y.Z && git push origin vX.Y.Z`.

The *Release* workflow (`.github/workflows/release.yml`) then checks that every package version
equals the tag, runs lint, typecheck, build and the unit tests, does `pnpm pack --dry-run` of
every public package, pushes `ghcr.io/digital-cube/jsvola:X.Y.Z` (and `X.Y`, `X`, `latest`;
`edge` on every push to `main`) with provenance, creates the GitHub release with the changelog
section as notes, and publishes `@vol-a/core`, `@vol-a/lookups`, `@vol-a/server`, `@vol-a/client`,
`@vol-a/react` and `@vol-a/cli` to npm with `--provenance`. The npm step needs the **`NPM_TOKEN`**
repository secret — an npm token (a granular token with write access to the `vol-a`
organisation and 2FA bypass) of an account that may publish to the `@vol-a` scope (the `vola`
scope on npm is taken, so the organisation is `vol-a`, like the site vol-a.com) —
and is skipped with a warning when the secret is absent, so a tag without it still produces
the image and the GitHub release. `packages/e2e` and `apps/examples` are `private` and never
published.

The image is built once per architecture, each on a GitHub runner of that architecture — the
jobs *Docker image (linux/amd64)* on `ubuntu-latest` and *Docker image (linux/arm64)* on
`ubuntu-24.04-arm`; nothing is emulated — and pushed by digest with its SBOM and provenance.
*Docker image → ghcr.io* then publishes the two as one manifest list under the tags, checks that
the list holds both architectures and the attestations of each, and signs the digest of the
list (the one a tag resolves to) with GitHub's build provenance. The GitHub release and npm wait
for that job: the image first, then npm. To check a published image:

```sh
docker buildx imagetools inspect ghcr.io/digital-cube/jsvola:X.Y.Z   # linux/amd64, linux/arm64, an attestation manifest for each
gh attestation verify oci://ghcr.io/digital-cube/jsvola:X.Y.Z --repo digital-cube/jsvola
```

When one architecture fails for a reason that is not the code (a runner, the network), *Re-run
failed jobs* on the run repeats that architecture and the jobs that wait for it; the other
architecture is not built again. The workflow can also be run by hand on a branch (*Run
workflow* in the Actions tab, or `gh workflow run release.yml --ref <branch>`): that builds and
pushes the image only, as `:<branch>` and `:sha-<short>` — the way to try a change to the
workflow or the `Dockerfile` on both architectures before it is merged.

After the tag, the deploys, in this order:

4. **The examples stack, any time after the merge.** It builds `@vol-a/server`, `@vol-a/cli` and
   `apps/examples` from the checkout and never reads npm, so it does not wait for the workflow:
   `deploy/examples/prod.sh` on the production VM (and the stage compose checkout,
   [EXAMPLES-SITE.md](EXAMPLES-SITE.md#stage-deploy)).
5. **Wait for the Release workflow** (`gh run watch` on the tag's run, or the Actions tab) until
   its *npm* job is green, and for npm to show the version:
   `npm view @vol-a/core version` prints `X.Y.Z` (do the same for any package you doubt).
6. **Then the website**: `deploy/website/stage.sh`, check `https://stage.vol-a.com/`, then
   `deploy/website/prod.sh` ([DEPLOYMENT.md](DEPLOYMENT.md#the-website)). The Packages table and
   the "on npm" column are read from the registry when the site is built, so a site built
   before step 5 shows `X.Y.Z` beside the previous version "on npm". The scripts say so: a run
   that builds while the repository is ahead of npm ends with a `WARNING` (exit code still 0).
   Running the script again after the publication is enough — it notices that npm changed and
   rebuilds the same commit, no `--force` needed.
