# Changelog

All notable changes to JSVola. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). Every `@vol-a/*` package (named `@vola/*` up to 1.0.0) and the
Docker image share one version.

## [Unreleased]

## [1.7.0] - 2026-12-30

**On `@jsudc/*` 0.26.** Since 1.6.0: `@vol-a/server`, `@vol-a/client` and `@vol-a/react` are
built on `@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.26.0 (were 0.25.0);
`@vol-a/react`'s `@jsudc/*` peer ranges are `^0.26.0` and **no longer accept `@jsudc` 0.25**. No
code of the packages had to change: 0.26 is the planner of `@jsudc/react` alone, and vola draws
no planner. Nothing changes on the wire, in the CLI, in configuration or in the database: no
migration. An application that embeds `@vol-a/react` moves its own `@jsudc/core` and
`@jsudc/react` to `^0.26.0` in the same step (or stays on `@vol-a/react` 1.6.0); every other
consumer upgrades as usual.

### Changed

- **`@jsudc/*` 0.26** (`@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.26.0, were 0.25.0) in
  `@vol-a/server`, `@vol-a/client`, `@vol-a/react`, the examples site and the website. For vola
  that means:
  - no new action, route, capability or view key: `@jsudc/core` and `@jsudc/server` 0.26.0 are
    0.25.0's code with another version number. The startup check of `@jsudc/server` still refuses
    a `lookup` without a target collection, so `@vol-a/server` keeps running it itself without
    the `lookups.yaml` vocabulary lookups (`udc/links.ts`), and there is still no transport for
    `capabilities.subscribe`; vola's own subscribe stays
    ([docs/REALTIME.md](docs/REALTIME.md));
  - `@vol-a/react`'s file browser is a table (`VolaFilesTable`), which 0.26 does not touch;
  - `@jsudc/react/styles.css` 0.26 still reads `--color-border-strong` without defining it, so
    `@vol-a/react/styles.css` keeps defining it (since 1.6.0). An application that uses
    `@jsudc/react` without `@vol-a/react`'s sheet still sets it itself.
- **`@vol-a/react`'s `@jsudc/core` and `@jsudc/react` peer ranges are `^0.26.0`** (were
  `^0.25.0`, which is not accepted any more): `@jsudc/react` 0.26 asks for `@jsudc/core`
  `^0.26.0`, so the two move together. An application embedding `@vol-a/react` upgrades them with
  it (`pnpm add @vol-a/react@^1.7.0 @jsudc/core@^0.26.0 @jsudc/react@^0.26.0`); one that cannot
  move yet stays on `@vol-a/react` 1.6.0 with `@jsudc` 0.25. Apart from that range the peers of
  `@jsudc/react` 0.26 are 0.25's: nothing new to install.
- **What `@jsudc` 0.26 brings to an application that embeds `@vol-a/react`.** Nothing in vola's
  own components; it shows only where the application draws a planner of its own
  (`@jsudc/react/planner`), on the web:
  - additions, each off until the host sets it: a panel of the host's under the grid
    (`planner.dock`); drags from and to the host's own elements with a carried card (`preview` on
    `usePlannerDraggable`, `disabled` on `usePlannerDropTarget`), onto a row's head
    (`rowHeadDrop`) and of things that are no row of the collection (`onOutsideDrop`,
    `canDropOutside`, `dragPayload`, `rowDragPayload`); "Move to…" onto nobody
    (`moveToUnplaced`) and for a row the grid does not draw (`PlannerHandle.openMoveTo`);
    planners of different collections on the same days (`<UdcPlannerLink>`, `planner.head`); row
    heads with columns and a width of their own (`renderCorner`, `rowHeadScroll`,
    `rowHeadWidth`, `rowHeadResize`); `cellProps`, `pan`, `PlannerView.visible` and `atToday`,
    and new `--udc-planner-*` tokens;
  - **visible changes without any new option:** `onViewChange` is also called while the Week
    scrolls, at most once a frame and only when `visible` or `atToday` changes; a drag scrolls
    the strip only while the pointer is over the grid; "Move to…" keeps the focus in the grid
    after a choice of the unplaced entry, and for an item with no row value, where none is
    offered, waits for a choice; a press on a `usePlannerDraggable` element selects no text and
    starts no native drag of a link in it;
  - TypeScript and tests that build `@jsudc/react`'s objects by hand add the new members:
    `openMoveTo` and `openDropTo` on `PlannerHandle`, `visible` and `atToday` on `PlannerView`.
- The tutorial program (`apps/tutorial/ticket-desk`) is on `@jsudc/*` `^0.26.0`, with `@vol-a/*`
  1.7.0 tarballs built on 0.26.

## [1.6.0] - 2026-12-25

**On `@jsudc/*` 0.25.** Since 1.5.0: `@vol-a/server`, `@vol-a/client` and `@vol-a/react` are
built on `@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.25.0 (were 0.21.0);
`@vol-a/react`'s `@jsudc/*` peer ranges are `^0.25.0` and **no longer accept `@jsudc` 0.21**. No
TypeScript of the packages had to change: 0.22 to 0.25 are additive (view keys the `files` view
does not set, options, tokens and a column order for the data view); `@vol-a/react`'s stylesheet
gained one variable (see *Fixed*). Nothing changes on the wire, in
the CLI, in configuration or in the database: no migration. An application that embeds
`@vol-a/react` moves its own `@jsudc/core` and `@jsudc/react` to `^0.25.0` in the same step (or
stays on `@vol-a/react` 1.5.0); every other consumer upgrades as usual.

### Changed

- **`@jsudc/*` 0.25** (`@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.25.0, were 0.21.0) in
  `@vol-a/server`, `@vol-a/client`, `@vol-a/react`, the examples site and the website. For vola
  that means:
  - no new action, route or capability: `@jsudc/server` 0.25.0 is 0.21.0's code with another
    version number. Its startup check still refuses a `lookup` without a target collection, so
    `@vol-a/server` keeps running it itself without the `lookups.yaml` vocabulary lookups
    (`udc/links.ts`), and it still has no transport for `capabilities.subscribe`; vola's own
    subscribe stays ([docs/REALTIME.md](docs/REALTIME.md));
  - `@jsudc/core` adds optional keys to the view configuration, none with a default that is
    written: `describe` answers the same `view` for `files` as on 1.5.0;
  - `@vol-a/react`'s file browser keeps its own table (`VolaFilesTable`), registered as a
    `RendererDefinition`; the new `columnsMenuList` of that type and the renderer's new
    `columnOrder` are optional, and vola sets and reads neither.
- **`@vol-a/react`'s `@jsudc/core` and `@jsudc/react` peer ranges are `^0.25.0`** (were
  `^0.21.0`, which is not accepted any more; no `@vol-a/react` release takes 0.22, 0.23 or
  0.24): `@jsudc/react` 0.25 asks for `@jsudc/core` `^0.25.0`, so the two move together. An
  application embedding `@vol-a/react` upgrades them with it
  (`pnpm add @vol-a/react@^1.6.0 @jsudc/core@^0.25.0 @jsudc/react@^0.25.0`); one that cannot
  move yet stays on `@vol-a/react` 1.5.0 with `@jsudc` 0.21. Apart from that range the peers of
  `@jsudc/react` 0.25 are 0.21's: nothing new to install.
- **What `@jsudc` 0.22 to 0.25 bring to an application that embeds `@vol-a/react`.** Nothing in
  vola's own components; it shows in the application's own `<UdcDataView>`s, which move to 0.25
  with the peer range:
  - additions, each off until the view or the host asks for it. In the view: `page_size_pages`
    and a column's `cell_color` (0.22), `kanban_options.lanes.narrow` (0.23), `sort_indicator:
    user` (0.24), `column_order` and a column's `pin_above` (0.25). In React: the pager's options
    (`chrome.pager`), `height="content"`, `chrome="bare"` (0.22), `chrome.footerPlacement` and
    `height="fit"` (0.23), `footerPlacement: "after-rows"`, `selectControl` and
    `chrome.pagingToggleIcons` (0.24), columns the person arranges (`columnOrdering`,
    `columnOrder` / `onColumnOrderChange`) with drag handles in the columns menu once
    `@jsudc/react/columns-menu-dnd` is registered as `columnsMenuList` (0.25), and many new
    `--udc-*` tokens, each with the old look as its fallback;
  - **visible changes without any new option:** the pager has a compact layout when its own box
    is under 40rem wide and wraps instead of running off a phone's edge, its current page no
    longer fires `onPage`, and a gap in the page numbers is an icon (0.22); the toolbar's groups
    wrap as one row, an empty `toolbar-filters` group is not drawn and a host's slot is never
    wider than the row (0.23); under `column_resize: { layout: auto }` the second of two adjacent
    pinned columns follows the first one's width (0.25);
  - TypeScript and tests that build `@jsudc/react`'s objects by hand add the new members:
    `mode` on `DataViewHostCount` (0.22); `hidingEnabled`, `orderEnabled`, `move` and `setOrder`
    on `UdcTableColumns`, `pin` and `movable` on its items (0.25). `RendererEntry` and
    `RendererDefinition` are interfaces now, with the same members and the optional
    `columnsMenuList` (0.25).
- The tutorial program (`apps/tutorial/ticket-desk`) is on `@jsudc/*` `^0.25.0`, with `@vol-a/*`
  1.6.0 tarballs built on 0.25.

### Fixed

- **`@vol-a/react/styles.css` defines `--color-border-strong`, which `@jsudc/react/styles.css`
  0.25 reads and does not define.** Without it the border of `@jsudc/react`'s outline buttons is
  drawn in the text colour (the file browser's *Filter* button: near-black where 1.5.0 has light
  grey), in every application that takes the prebuilt sheet rather than `tokens.css` through
  Tailwind. The value is `@jsudc/react`'s own (`var(--border-strong)`, light and `.dark`), in the
  `theme` layer and without specificity, so a page that sets the variable keeps its own. An
  application that uses `@jsudc/react` without `@vol-a/react`'s sheet sets it itself.
- **The examples site keeps a key entered the moment the connection form appears.** The form
  copied the key in use into its field once more just after its first paint, so a key filled in
  before that (by a password manager, or by a test on a busy machine) was emptied again and
  *Connect* saved no key. It now follows the key and the server in use only when they change.
  This is what failed the CI run of `main` for 1.5.0, on Node 26 only. The examples site alone;
  nothing in the packages.

## [1.5.0] - 2026-12-18

**On `@jsudc/*` 0.21, and the first release for npm since 1.3.0.** `1.4.0` was tagged but
never published to npm (its section below says why), so this release carries all of it, and an
upgrade from 1.3.0 reads both sections. Since 1.4.0: `@vol-a/server`, `@vol-a/client` and
`@vol-a/react` are built on `@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.21.0 (were
0.19.0); `@vol-a/react`'s `@jsudc/*` peer ranges are `^0.21.0` and **no longer accept `@jsudc`
0.19** (nor 0.16, the range of 1.3.0). No code of vola had to change: 0.20 and 0.21 are additive
(the planner, the kanban, the chart, new parts of the UI kit, view keys the `files` view does
not set). One thing reaches the wire: `@jsudc` 0.20 has a new read action, `distinct`, so
`POST /vola/udc/distinct` now exists; the `menu` collection answers it and `files` refuses it.
Nothing changes in the CLI, in configuration or in the database: no migration. An application
that embeds `@vol-a/react` moves its own `@jsudc/core` and `@jsudc/react` to `^0.21.0` in the
same step (or stays on `@vol-a/react` 1.3.0); every other consumer upgrades as usual. Also in
this release: the worker no longer stalls on two OCR passes at once, and the release builds
the arm64 image on an arm64 runner.

### Added

- **`POST /vola/udc/distinct`: the values found in one field of a collection** (the `distinct`
  action of `@jsudc/core` and `@jsudc/server` 0.20; `vola.udc.distinct(…)` in `@vol-a/client`).
  It is a read: `files:read`, an admin key with `X-Tenant-Slug`, refused in-protocol like every
  other action ([API.md](docs/API.md#udc-collections)).
  - `menu` answers it (`capabilities.distinct: true`), over the rows its `list` serves:
    `{collection: "menu", field: "depth", counts: true}` →
    `{values: [{value: 0, count: 2}, …], has_null, null_count, truncated}`. The menu is not
    tenant data, and the action shows nothing `list` did not.
  - `files` does not (`capabilities.distinct: false`): the action answers `unsupported_op`, so
    no value of a tenant's files is counted outside `list` and its required `instance_type`
    filter. `@jsudc/react`'s `useUdcFieldValues` reads that flag and reports
    `supported: false` for `files` without sending a request.

### Changed

- **`@jsudc/*` 0.21** (`@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.21.0, were 0.19.0)
  in `@vol-a/server`, `@vol-a/client`, `@vol-a/react`, the examples site and the website. The
  `files` collection's rows, filters, cursors and `GET /vola/udc/subscribe` are as before. What
  the two releases bring is in the kanban (0.20: `buckets.width_px` and the widths as CSS
  variables, the lane-names column as one surface; 0.21: a card menu of the host's,
  `buckets.show_more`, `lanes.hide_empty: "no-value"`), in the planner (0.20: `barProps` /
  `cardProps`, bar and Day tokens; 0.21: a narrow layout under 768 px, touch drag, a host's
  toolbar, day heads, group heads and empty-cell text), in the chart (0.21: horizontal bars,
  `sort`, `value_labels`, `table_toggle`), in the data view (0.20: `toolbarBeforePaging`,
  `countUnfiltered` / `renderCount`, `useUdcFieldValues`, a "Reset to default" in the columns
  menu; 0.21: a selection the host holds, `required_markers`) and in `@jsudc/react/ui` (0.20:
  `Calendar`; 0.21: `Sheet`, `Stepper`, `Progress`, `FileDropzone`, submenus and radio items in
  `DropdownMenu`). For vola that means:
  - one new built-in action, `distinct` (0.20; see Added), a read behind `files:read`. 0.21
    adds none: what it adds to the core is view configuration, every key optional or with a
    default that keeps a 0.20 view as it was. The writes ask for `files:write` as before;
  - `describe` carries one more capability, `distinct` (`false` for `files`, `true` for
    `menu`);
  - `@jsudc/server` 0.21 is 0.20's code, and 0.20 only adds the `distinct` action and its
    answer in the built-in sources: its startup check still refuses a `lookup` without a
    target collection, so `@vol-a/server` keeps running it itself without the `lookups.yaml`
    vocabulary lookups (`udc/links.ts`);
  - `@jsudc/core` 0.21 widens some parsed types (`ChartOptions` has four more required keys,
    the parsed kanban and planner options and `TableHeaderSettings` one each,
    `lanes.hide_empty` is `boolean | "no-value"`). vola builds none of them by hand: its two
    views go through `ViewConfigSchema.parse(…)`, so nothing had to change.

  `@vol-a/react`'s file browser, which draws `@jsudc/react`'s data view with its own table
  (`VolaFilesTable`), looks and behaves as on 1.4.0: the `files` view sets none of the new
  keys, and the browser passes none of the new props. The one difference in the DOM: the
  kit's `Segmented` control (the Table · Cards switch of the toolbar, the switches of the
  filter builder) carries `data-part="segmented"` and `data-part="segmented-item"` and reads
  `--udc-segmented-*` tokens, each with the old value as its fallback, so it looks the same
  until a host sets one.

  `@jsudc/server` 0.21 still has no transport for `capabilities.subscribe` (its sources answer
  `subscribe: false`); vola's own subscribe stays ([docs/REALTIME.md](docs/REALTIME.md)).
- **`@vol-a/react`'s `@jsudc/core` and `@jsudc/react` peer ranges are `^0.21.0`** (were
  `^0.19.0` in 1.4.0, which is not on npm, and `^0.16.0` in 1.3.0; neither is accepted any
  more, and no `@vol-a/react` release takes 0.17, 0.18 or 0.20): `@jsudc/react` 0.21 asks for
  `@jsudc/core` `^0.21.0`, so the two move together. An application embedding `@vol-a/react`
  upgrades `@jsudc/core` and `@jsudc/react` to `^0.21.0` together with `@vol-a/react` 1.5.0
  (`pnpm add @vol-a/react@^1.5.0 @jsudc/core@^0.21.0 @jsudc/react@^0.21.0`); one that cannot
  move yet stays on `@vol-a/react` 1.3.0 with `@jsudc` 0.16. Apart from that range the peers of
  `@jsudc/react` 0.21 are 0.19's: nothing new to install.
- **What `@jsudc` 0.20 and 0.21 bring to an application that embeds `@vol-a/react`** (on top
  of 0.17 to 0.19, listed under 1.4.0). Nothing in vola's own components; the two releases show
  in the application's own `<UdcDataView>`s, which move to 0.21 with the peer range:
  - additions, each off until the view or the host asks for it: the options and props named
    above;
  - **visible changes without any new option:** a planner whose own width is under 768 px
    draws a narrow layout, the unplaced column stacked above the grid
    (`planner={{ narrowBelow: false }}` keeps the old one), and a finger held still for 300 ms
    on a planner bar or card drags it, where it only scrolled (0.21); a chart's read-out of a
    category point says "N rows in this category", where it said "at this instant" (0.21);
    Ctrl+Home / Ctrl+End in the kit's `Command` go to the first and the last item (0.21); the
    plain kanban's drag overlay is as wide as the card it lifts, and a
    `--udc-planner-bar-fg` / `-bg` a host sets now wins over every tone (0.20). vola draws no
    planner, kanban or chart, so none of them shows in the file browser;
  - TypeScript that writes `@jsudc/core`'s parsed types by hand (the ones named above) has to
    add the new keys or build the object with the schema's `parse(…)`; a view written as YAML
    or passed through `ViewConfigSchema` needs nothing.
- **The release builds the `linux/arm64` image on an arm64 runner, not under QEMU emulation.**
  The *Release* workflow built both architectures in one job on an amd64 runner; the emulated
  arm64 half could crash for reasons that had nothing to do with the code (`v1.4.0`: `qemu:
  uncaught target signal 4 (Illegal instruction)` in `pnpm install`), and because the GitHub
  release and npm wait for the image, the release then stopped until somebody re-ran the job.
  Now each architecture is built on a runner of its own (`ubuntu-latest`, `ubuntu-24.04-arm`)
  and pushed by digest, and a last job publishes the two as one manifest list under the same
  tags as before (`X.Y.Z`, `X.Y`, `X`, `latest`, `edge`, the branch, `sha-<short>`), after
  checking that both architectures and their SBOM and provenance attestations are in it;
  GitHub's build provenance is signed for the digest of that list, as it was. Nothing changes
  for whoever pulls the image. A failed architecture can be re-run alone
  ([CONTRIBUTING.md](docs/CONTRIBUTING.md#releasing)).
- The tutorial program (`apps/tutorial/ticket-desk`) is on `@jsudc/*` `^0.21.0`, with `@vol-a/*`
  1.5.0 tarballs built on 0.21. Its board, the one kanban in this repository, sets none of the
  new kanban options.

### Fixed

- **Two OCR passes at once no longer stall the worker on a four-core machine.** `tesseract`
  starts several OpenMP threads per process and the worker runs `VOLA_WORKER_CONCURRENCY` (2)
  jobs side by side; on four cores two passes fought over them, and a page that takes about a
  second took 18 to 60 (measured with tesseract 5.5, `eng+srp+deu`). Both worker slots were
  then busy, so every job queued behind — thumbnails included — waited, and `/thumb` kept
  answering `202` for that long. The worker now runs `tesseract` with `OMP_THREAD_LIMIT=1`;
  a pass on its own is as fast as before. An `OMP_THREAD_LIMIT` set in the worker's
  environment is passed through unchanged ([DEPLOYMENT.md](docs/DEPLOYMENT.md#ocr)).
- **The end-to-end suite waits for a thumbnail on a condition, and each run has a demo tenant
  of its own.** Tests only, nothing in the packages: the examples and the thumbnails suites
  poll until the thumbnail is there and give up five seconds before the test's own limit,
  saying how long they waited and the file's `processing_status` (each had a loop of its own,
  one of them 30 s long inside a 20 s test); the demo tenant is `demo-e2e-<run>` and is removed
  at teardown, so a second `pnpm test:e2e` on the same database no longer finds the first run's
  files without their blobs.

## [1.4.0] - 2026-12-16

**Tagged (`v1.4.0`) but not published to npm:** the Release run for the tag stopped at the
arm64 image, so the GitHub release and the npm publish were skipped and npm's `latest` stayed
1.3.0; 1.5.0 contains everything in this section.

**On `@jsudc/*` 0.19.** Since 1.3.0: `@vol-a/server`, `@vol-a/client` and `@vol-a/react` are
built on `@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.19.0 (were 0.16.0);
`@vol-a/react`'s `@jsudc/*` peer ranges are `^0.19.0` and **no longer accept `@jsudc` 0.16**.
No code of vola had to change: 0.17 and 0.18 add to `@jsudc`'s planner and kanban, which vola
does not draw, and 0.19 adds view options and host props to the data view, none of which the
`files` view or the file browser sets. Nothing changes on the wire, in the CLI, in configuration
or in the database: no migration. An application that embeds `@vol-a/react` moves its own
`@jsudc/core` and `@jsudc/react` to `^0.19.0` in the same step (or stays on `@vol-a/react`
1.3.0); every other consumer upgrades as usual.

### Changed

- **`@jsudc/*` 0.19** (`@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.19.0, were 0.16.0)
  in `@vol-a/server`, `@vol-a/client`, `@vol-a/react`, the examples site and the website.
  Nothing changes on the wire: the `files` collection's rows, filters, cursors and
  `GET /vola/udc/subscribe` are as before. What the three releases bring is in the planner (0.17:
  the Day over a range of days, `hideEmptyRows`, `renderCardActions`, `unplaced.side`,
  `focusRange`), in the kanban (0.18: columns that fold on the plain board, the column menu's
  Move left / Move right / Collapse, `bucketActions`, `data-landed`, `data-part` hooks; 0.19:
  `pendingMove`, a `canDrop` that answers `"warn"`) and in the data view and its table (0.19:
  the view keys `column_visibility`, `column_resize.layout`, `sort_cycle` and
  `search.debounce_ms`, a column's `hideable`, `hidden_by_default`, `max_width` and
  `row_height`, and the `UdcDataView` props `onCount`, `toolbarAfterSearch`, `emptyState` and
  `filtered`). For vola that means:
  - no new built-in action (`@jsudc/core`'s action set is 0.16's; what 0.19 adds to the core is
    view configuration, every key optional and absent from a parsed view that does not set it),
    so no new permission behind vola's auth: `mutate`, `mutate_many` and the other writes ask
    for `files:write` as before;
  - `@jsudc/server` 0.19 is 0.16's code (only its `@jsudc/core` peer range moved): its startup
    check still refuses a `lookup` without a target collection, so `@vol-a/server` keeps running
    it itself without the `lookups.yaml` vocabulary lookups (`udc/links.ts`).

  `@vol-a/react`'s file browser, which draws `@jsudc/react`'s data view with its own table
  (`VolaFilesTable`), looks and behaves as on 1.3.0. What it takes from `@jsudc/react` is the
  data view's toolbar, the filter builder, the UI kit and the `EmptyState` panel: the filter
  builder is 0.16's, and the `files` view sets none of the new keys, so no "Columns" button, no
  content-sized columns and the same header-click sort (ascending, descending, unsorted). The
  one difference in the DOM: the toolbar and its groups carry `data-part` (`toolbar`,
  `toolbar-start`, `toolbar-search`, `toolbar-filters`, `toolbar-info`, `toolbar-end`), which
  `@jsudc/react` documents as stable selectors for a host's CSS. The visible change of 0.19,
  the empty state of `@jsudc/react`'s own table drawn as a row inside the table under its
  header (it was a block under the table), does not reach the file browser, whose table is
  vola's: "No files" stays where it was.

  `@jsudc/server` 0.19 still has no transport for `capabilities.subscribe` (its sources answer
  `subscribe: false`), and its SSE change feed (`GET /udc/changes`, ids without rows) is as in
  0.16; vola does not use it: vola's own subscribe stays
  ([docs/REALTIME.md](docs/REALTIME.md)).
- **`@vol-a/react`'s `@jsudc/core` and `@jsudc/react` peer ranges are `^0.19.0`** (were
  `^0.16.0`; `@jsudc` 0.16 is **no longer accepted**, and no `@vol-a/react` release takes 0.17
  or 0.18): `@jsudc/react` 0.19 asks for `@jsudc/core` `^0.19.0`, so the two move together. An
  application embedding `@vol-a/react` upgrades `@jsudc/core` and `@jsudc/react` to `^0.19.0`
  together with `@vol-a/react` 1.4.0
  (`pnpm add @vol-a/react@^1.4.0 @jsudc/core@^0.19.0 @jsudc/react@^0.19.0`); one that cannot
  move yet stays on `@vol-a/react` 1.3.0. Apart from that range the peers of `@jsudc/react` 0.19
  are 0.16's: nothing new to install.
- **What `@jsudc` 0.17, 0.18 and 0.19 bring to an application that embeds `@vol-a/react`.**
  Nothing in vola's own components; the three releases show in the application's own
  `<UdcDataView>`s, which move to 0.19 with the peer range:
  - additions, each off until the view or the host asks for it: the planner's and the kanban's
    options named above; a "Table columns" menu to hide and show columns
    (`column_visibility`), columns sized by their content until the first drag
    (`column_resize.layout: auto`), a header click that never returns to unsorted
    (`sort_cycle: toggle`), a column's `max_width` and `row_height`; `onCount`,
    `toolbarAfterSearch`, `searchDebounceMs`, an `emptyState` the host draws, a cell's own
    trigger (`data-row-activate="false"`); `HoverCard` and `Command` in `@jsudc/react/ui`;
  - **one visible change without any new option (0.19):** a table drawn by `@jsudc/react`'s
    table renderer shows its empty state as a row inside the table, under the header row, where
    it was a block under the table. A view under `VolaProvider`'s default renderers is drawn by
    vola's table and is not affected; an application that passes `@jsudc/react`'s own table to
    `VolaProvider` (`renderers`) or draws views outside it sees it;
  - the search box's accessible name is `TBL_<COLLECTION>.SEARCH_LABEL` when the application's
    messages have that term, else `APP.SEARCH` as before (vola's messages do not add one for
    `files`);
  - the headless view model returns the renderer's count callback as `onRendererCount`
    (`onCount` stays as a deprecated alias), and the kit's `Popover` wraps Radix's
    `Popover.Root` with the same props.
- The tutorial program (`apps/tutorial/ticket-desk`) is on `@jsudc/*` `^0.19.0`, with `@vol-a/*`
  1.4.0 tarballs built on 0.19. Its board is the one kanban in this repository, and 0.18 shows
  there: Delete in a column's menu is always labelled "Delete bucket" and is disabled for a
  column that holds cards, with the reason as its tooltip (0.16 wrote the reason as the label).
  0.19 changes nothing on that board: it sets neither `pendingMove` nor a `canDrop` that warns.

## [1.3.0] - 2026-12-12

**On `@jsudc/*` 0.16 and Node 26.** Since 1.2.0: `@vol-a/server`, `@vol-a/client` and
`@vol-a/react` are built on `@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.16.0 (were
0.3.x); `@vol-a/react`'s `@jsudc/*` peer ranges are `^0.16.0` and **no longer accept `@jsudc`
0.2 or 0.3**; the build, CI and the Docker image are on Node 26 LTS while `engines.node` stays
`>=24`. Nothing changes on the wire, in the CLI, in configuration or in the database: no
migration. An application that embeds `@vol-a/react` moves its own `@jsudc/core` and
`@jsudc/react` to `^0.16.0` in the same step (or stays on `@vol-a/react` 1.2.0); every other
consumer upgrades as usual.

### Changed

- **`@jsudc/*` 0.16** (`@jsudc/core`, `@jsudc/react` and `@jsudc/server` 0.16.0, were 0.3.x)
  in `@vol-a/server`, `@vol-a/client`, `@vol-a/react`, the examples site and the website.
  Nothing changes on the wire: the `files` collection's rows, filters, cursors and
  `GET /vola/udc/subscribe` are as before. Two things vola had to follow:
  - the new built-in action `mutate_many` (0.5) is a write: behind vola's auth it needs
    `files:write` like `mutate` (no vola collection reports `capabilities.mutate_many`, so the
    dispatcher refuses it anyway);
  - `@jsudc/server`'s startup check still refuses a `lookup` without a target collection, so
    `@vol-a/server` keeps running it itself without the `lookups.yaml` vocabulary lookups
    (`udc/links.ts`).

  What an application sees in `@vol-a/react`'s file browser, which draws `@jsudc/react`'s data
  view: every column of the files table has a resize handle on the right edge of its header
  (0.16; a dragged width is kept in the browser, per collection), and a date value in the filter
  builder (`created_at`, …) is picked in a calendar instead of the browser's own date input
  (0.16). The filters sent and the rows shown are the same.

  `@jsudc/server` 0.16 still has no transport for `capabilities.subscribe` (its sources answer
  `subscribe: false`); since 0.5 it has an SSE change feed (`GET /udc/changes`, ids without
  rows), which vola does not use: vola's own subscribe stays
  ([docs/REALTIME.md](docs/REALTIME.md)).
- **`@vol-a/react`'s `@jsudc/core` and `@jsudc/react` peer ranges are `^0.16.0`** (were
  `^0.2.0 || ^0.3.0`; `@jsudc` 0.2 and 0.3 are **no longer accepted**): `@jsudc/react` 0.16
  asks for `@jsudc/core` `^0.16.0`, so the two move together. An application embedding
  `@vol-a/react` upgrades `@jsudc/core` and `@jsudc/react` to `^0.16.0` together with
  `@vol-a/react` 1.3.0 (`pnpm add @vol-a/react@^1.3.0 @jsudc/core@^0.16.0 @jsudc/react@^0.16.0`);
  one that cannot move yet stays on `@vol-a/react` 1.2.0. The new optional peers of
  `@jsudc/react` 0.16 need nothing new: `@vol-a/react` draws on its root, `/ui` and `/table`
  entries, whose `radix-ui`, `lucide-react` and `@tanstack/react-table` an application already
  installs (as before).
- **Node 26 LTS builds**: the Docker image (`ARG NODE_VERSION=26`; corepack, which Node 25+ no
  longer ships, comes from npm), the release workflow and every CI job other than the tests,
  which run on Node 24 and 26. `engines.node` stays `>=24` everywhere and `@types/node` stays
  `^24`: Node 24 LTS remains supported.
- The tutorial program (`apps/tutorial/ticket-desk`) is on `@jsudc/*` `^0.16.0`, with the
  Postgres helpers from `@jsudc/server/postgres` (moved there in 0.7) and `@vol-a/*` tarballs
  built on 0.16.

## [1.2.0] - 2026-11-18

**Access tokens: a user of the host application reads ITS rows, not the content.** A
multi-user host (an e-mail service whose attachment sent to five addresses is six rows of one
blob) no longer has to proxy every download through its backend nor hand a key to a browser:
its backend issues a short-lived, read-only token for named rows of `vola_file` (or one
instance), and the browser reads exactly those. Plus an optional audit event per download, and
tests that lock what content addressing already guaranteed. Minor: the API only grows; one
database migration (a new table) on both dialects, applied at start as always.

### Added

- **Access tokens** ([docs/API.md](docs/API.md#access-tokens)): the scope `access:grant`;
  `POST /access-tokens` `{file_ids (1–100) | instance, principal, expires_in?}` → `201 {id,
  token, expires_at}` — the token (`vola_at_…`) once, only its SHA-256 stored (new table
  `vola_access_token`); `DELETE /access-tokens/:id` revokes it (idempotent). The token is
  `Authorization: Bearer` on `GET|HEAD /files/:type/:id/:fileId` and `…/thumb/:size` ONLY:
  a row it does not name is `404` even when it shares the blob or the thumbnail; another
  tenant's `is_public` file is `404`; a soft-deleted row is `404`; an instance token covers the
  instance's rows as they are at each request; `Range`, `If-None-Match`, `HEAD` and the
  thumbnail's `202` work as with a key; `X-User-Id` is ignored (the principal is the token's).
  `keyring`, `caller` and `client` files answer `409 access_token_encryption_unsupported`.
  Every other route — UDC included — answers a token `401 unauthorized`, as does an
  unknown, expired or revoked token, or one whose issuing key was revoked. Expired tokens are
  deleted when the tenant issues its next one.
- **`VOLA_ACCESS_TOKEN_MAX_TTL_S`** (default 3600): the longest `expires_in`; more is `422`,
  none asked is 300 s.
- **`VOLA_FILE_DOWNLOADED`** ([docs/AUDIT.md](docs/AUDIT.md)), only with
  **`VOLA_AUDIT_DOWNLOADS=true`** (default off; set it on the server and the worker): a
  download that STARTS (a `GET` without `Range` or from byte 0) by API key, access token or
  share link, with `via`, `access_token_id` / `share_id` and the file facts; the actor is the
  token's principal or the usual `X-User-Id` / key rule. `HEAD`, `Range` continuations,
  `304`s and thumbnails are never recorded; neither are issuing and revoking tokens.
- **`@vol-a/client`**: `new VolaClient({accessToken, getAccessToken})` instead of `apiKey`
  (never both) — after a `401` on a route a token reads, `getAccessToken` is called once and
  the request repeated (concurrent `401`s share one call); `client.accessTokens.create()` /
  `.revoke()` for the host's backend. `@vol-a/core` has `AccessTokenCreateSchema`,
  `AccessTokenCreatedSchema`, `isAccessToken` and the constants. `VolaThumb` works on a token
  client; `VolaFileBrowser`, uploads, shares and keyrings need a key
  ([docs/REACT.md](docs/REACT.md#access-tokens)).
- Tests that lock existing behaviour (`packages/server/test/content-addressing.test.ts`): no
  route serves bytes by hash or storage path (every registered `GET`/`HEAD` probed with a
  stored file's hash and blob path), uploading stored content answers exactly like new
  content (`POST /files` and tus), and deleting or purging one row leaves the other rows of
  its blob readable while the purge of the last one removes the blob.

### Fixed

- The examples site's purge no longer soft-deletes a younger visitor's file with a folder past
  its age: a visitor folder is deleted only once it is empty (not recursively, deepest first),
  so another visitor's fresh upload in the shared `uploads` folder stays its full
  `VOLA_DEMO_TTL_HOURS`. The purge result gains `kept`, the folders left for a later run.

## [1.1.1] - 2026-11-16

**The first release on npm.** `@vol-a/core`, `@vol-a/lookups`, `@vol-a/server`,
`@vol-a/client`, `@vol-a/react` and `@vol-a/cli` are published to npm from this version on
(`pnpm add @vol-a/client`); 1.0.0, 1.0.1 and 1.1.0 exist only as tags, images and GitHub
releases. Since 1.1.0: `@jsudc/*` 0.3, one command for the whole test suite, a footer that
says which release and build a page is, and the production sites `https://vol-a.com` and
`https://examples.vol-a.com`. Nothing changes on the wire, in the CLI or in configuration.

### Added

- **`pnpm test:full`**: `test:cov` and `test:e2e` in one command with one merged coverage
  report (`tools/test-full.mjs`), the command `thilo.toml` `[testing]` names for the board's
  Testing engine ([docs/CONTRIBUTING.md](docs/CONTRIBUTING.md#the-full-suite)).
- **Production of the website**: `https://vol-a.com` is `apps/website`, built by
  `deploy/website/prod.sh` with its nginx vhost
  ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md#production-deploywebsiteprodsh)).
- **The website says how fresh it is.** The footer of every page, the docs' included, shows
  the version, the date of its release tag, when the site was built (UTC) and the commit;
  the Packages table has an *On npm* column with the date each package's newest version
  was published there, and that version when it is not the repository's (*not on npm yet*
  while a package has never been published). Read once per build
  (`apps/website/src/build-info.mjs`); the registry never fails the build, and `SITE_NPM=off`
  builds without asking it ([apps/website/README.md](apps/website/README.md#build-info-the-footer-line-and-on-npm)).
- **Running without the image is documented**: `node dist/server.js` and `node dist/worker.js`
  of a built checkout as two services, and what the image would otherwise set
  ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md#without-the-image-node-distserverjs-as-a-service)).
  `https://examples.vol-a.com`, the production examples site, runs that way
  (`deploy/examples/prod.sh`, two systemd user units); the website's "live examples" links
  now open it.

### Changed

- **`@jsudc/*` 0.3** (`@jsudc/core` 0.3.0, `@jsudc/server` 0.3.0, `@jsudc/react` 0.3.1, the
  lookups and `row_link` release) in `@vol-a/server`, `@vol-a/client`, `@vol-a/react`, the
  examples site and the website. Nothing changes on the wire: the `files` collection's rows,
  filters, cursors and `GET /vola/udc/subscribe` are as before. `@jsudc/server` 0.3 checks
  at startup that every `lookup` field names a served collection; vola's `kind`,
  `encryption` and `processing_status` are lookups into `lookups.yaml`, which name none, so
  `@vol-a/server` turns that check off and runs it itself without them (`udc/links.ts`):
  any other lookup or `row_link` of the registry still stops the start when it does not
  fit. `@jsudc/server` 0.3 still has no transport for `capabilities.subscribe`, so vola's
  own stays ([docs/REALTIME.md](docs/REALTIME.md)).
- **`@vol-a/react`'s `@jsudc/core` and `@jsudc/react` peer ranges are `^0.2.0 || ^0.3.0`**
  (were `^0.2.0`): an application embedding it can stay on `@jsudc/*` 0.2 or move to 0.3,
  with `@jsudc/react` and `@jsudc/core` from the same line. The tutorial program
  (`apps/tutorial/ticket-desk`) stays on 0.2, because its chapters show its
  `package.json`.

## [1.1.0] - 2026-11-15

**SQLite as a database option.** A small installation on one host can run vola on a single
SQLite file (`VOLA_DATABASE_URL=file:<path>`), with no database service and, if it does
without background jobs, no Redis. PostgreSQL stays the default and the full-featured option.
Every API route, answer and error code is the same on both. For the HTTP API, the CLI, the
image and their configuration, this release only adds things. Code that embeds
`@vol-a/server` and reaches into its database handle has two type changes, listed under
*Breaking for code that embeds the server* below. The version is still minor because no
`@vol-a/*` package had been published to npm before this release.

### Added

- **SQLite as a database option.** Set `VOLA_DATABASE_URL=file:<path>` (relative to the
  working directory), `file:///abs/path`, or `:memory:` for tests, in place of
  `postgresql://…`. The guide is
  **[docs/SQLITE.md](docs/SQLITE.md)**: which database fits, the quick start without Docker,
  embedding the plugin, the worker, backups, the limits. The features by database are also
  in the README. What SQLite gives:
  - Every feature of the API, with the same routes, answers and error codes: files, folders,
    versions, shares, tus uploads, the four encryption modes, UDC lists and `subscribe`,
    statistics, transfer, and the CLI (`vola migrate` creates and migrates the file).
  - The driver is Node's built-in `node:sqlite` (Node 24+), so there is no new dependency.
    The database runs in WAL mode with `foreign_keys = ON`. There is one writer at a time:
    every transaction is `BEGIN IMMEDIATE`, and the server's transactions take turns. Reads
    outside a transaction use a second, read-only connection.
  - **One server process per file.** Without Redis everything runs inline: thumbnails render
    on `/thumb`, and no OCR job is created. With `VOLA_REDIS_URL` set, **one worker process
    on the same host** opens the same file and runs thumbnail and OCR jobs as on PostgreSQL:
    - its writes are single statements, and tesseract runs with no transaction open;
    - a process waiting for the other's write lock waits on a timer, up to 10 s, instead of
      inside SQLite's `busy_timeout`, so it keeps serving;
    - the expired-upload sweep stays in the server, because the upload a tus `PATCH` streams
      into is guarded in the server's memory (`409 upload_locked`, as on PostgreSQL);
    - only `:memory:` refuses a worker: `VOLA_WORKER_ENABLED=true` with it is a configuration
      error.
  - **The OCR text search on SQLite** has the same API as on PostgreSQL. The `ocr` filter with
    words searches a contentless FTS5 index, `drizzle-sqlite/0001_ocr_fts.sql` (`unicode61`,
    `remove_diacritics 0`). Triggers keep the index in step with `vola_file_metadata`, and the
    migration indexes text already there.
    - Search rules: every word must occur, case-insensitively, with no stemming and no
      ranking. Diacritics are kept (`č` ≠ `c`), and the first 500 000 characters are indexed,
      as with `ocr_tsv`.
    - One difference: any character that is not a letter or a digit separates words
      (`e-mail` is `e` and `mail`).
    - The server quotes the words, so FTS5 syntax typed by a user is plain text. It refuses to
      open a SQLite database built without FTS5 (Node's built-in one has it).
  - Its own migration set, `packages/server/drizzle-sqlite/`, shipped in the package. The
    server applies it at start, and `vola migrate` by hand, as with the PostgreSQL set.
    `pnpm db:generate` writes both.

### Breaking for code that embeds the server

These are two exports of `@vol-a/server`. They do not affect the HTTP API, the CLI, the
image or the configuration.

- `DatabaseHandle` carries `dialect` instead of `pool` (node-postgres' `pg.Pool`).
- `Database` is drizzle's query builder without the driver: `PgDatabase<PgQueryResultHKT, …>`
  instead of `NodePgDatabase`, so its type no longer has `$client`.

Code that reached for `handle.pool` or `db.$client` uses `handle.db` for queries and
`handle.close()` on shutdown.

### Changed

- `VOLA_DATABASE_URL` / `VOLA_DATABASE_URL_TEST` accept `file:<path>` and `:memory:` next to
  `postgres(ql)://`. `connect(url)` picks the database from the URL scheme. Any other scheme
  throws a `ConfigError` that names the scheme and never the rest of the URL.
- `@vol-a/server`'s database layer goes through one dialect seam, `db/dialect.ts`, with
  `db/postgres.ts` and `db/sqlite.ts` behind it. What is not portable goes through the seam:
  the advisory lock on a content hash, unique-violation and lock-not-available errors,
  `count(*) filter`, JSON fields, `LIKE` / `ILIKE`, `FOR UPDATE NOWAIT`,
  `ON CONFLICT … DO NOTHING` and the OCR text match (`ocrMatch(words)`). `capabilities` says
  what a dialect has (`rowLocks`, `ocrSearch`). On PostgreSQL the SQL is the same as in 1.0.1.
- The tables exported from `db/schema.ts` are those of the database the process connected to
  (`db/schema-postgres.ts` or `db/schema-sqlite.ts`, with the same row types), so a process
  speaks one dialect.
- `resolveJobsMode`'s input takes `memoryDatabase`: an in-memory SQLite is always `sync`.
- The server and CLI test suites run on both databases (Vitest projects `server` /
  `server-sqlite`, `cli` / `cli-sqlite`). `VOLA_TEST_DIALECT=postgres|sqlite` runs one
  ([docs/CONTRIBUTING.md](docs/CONTRIBUTING.md#tests-on-each-database)).

## [1.0.1] - 2026-11-04

The packages are renamed from `@vola/*` to **`@vol-a/*`** — `@vol-a/core`, `@vol-a/lookups`,
`@vol-a/server`, `@vol-a/client`, `@vol-a/react`, `@vol-a/cli` — because the `vola` scope on npm
is taken; the npm organisation is `vol-a`, like the site vol-a.com. This is the first npm
publication (1.0.0 went out as the Docker image and the GitHub release only). Nothing else
changes: the CLI is still `vola`, the image is still `ghcr.io/digital-cube/jsvola`, the
variables `VOLA_*`, the `/vola` prefix, the `vola_*` tables and the `X-Vola-*` headers stay.

### Changed

- Every package name, import, `--filter` and the source export condition (`@vol-a/source`):
  replace `@vola/` with `@vol-a/` in an application's `package.json` and imports. The entries
  below 1.0.0 keep the names the packages had then.
- The tutorial's tarballs are `vol-a-core-1.0.1.tgz`, `vol-a-client-1.0.1.tgz` and
  `vol-a-react-1.0.1.tgz`; the chapters show the program with the new names.

## [1.0.0] - 2026-11-04

The first release: the TypeScript port of vola-spp, complete per [docs/PLAN.md](docs/PLAN.md)
— content-addressable, multi-tenant file storage with folders, versions, slugs, resumable
uploads, thumbnails, OCR, share links, statistics, admin transfer, live lists, encryption at
rest in four modes, a fetch SDK, React components, an examples site and one Docker image. Built
in eight phases, one ticket each; the detailed entries below follow them, newest first.

| phase | what | ticket |
|---|---|---|
| 1.1 | monorepo scaffold (pnpm, Turbo, Biome, Vitest), compose, Dockerfile, CI, health, `VOLA_*` config | TCKW73Q7EJ |
| 1.2 | tenants, API keys with scopes, auth, admin keys with `X-Tenant-Slug`, CLI, `/keys` | TCKMP7M57K |
| 2.1 | CAS storage: streaming upload with dedup, download with `Range`/`206` and `HEAD`, slugs, soft delete, purge | TCK5HPYMY2 |
| 2.2 | virtual folders, path routes, move and rename, version chains, visibility, anonymous `/public` | TCKM5DHJTH |
| 2.3 | resumable uploads: tus 1.0 at `/uploads` | TCKNPKC9XY |
| 3.1 | `@vola/lookups`, the UDC `files` collection, `/instance-types` | TCKUHMFRRQ |
| 3.2 | real-time: UDC `subscribe` over WebSocket | TCKFQMCFDT |
| 4.1 | BullMQ worker, processing jobs, thumbnails (images and PDF) with the `202` rule | TCKXQCJ2YY |
| 4.2 | OCR (tesseract + pdftoppm), `vola_file_metadata`, full-text filter | TCKPK3YTKR |
| 5.1 | share links (token, argon2 password, expiry, `max_downloads`, revoke, folder shares) and statistics | TCKKQHMDJT |
| 5.2 | admin transfer of instances between tenants, optional memento audit trail | TCK59T5P65 |
| 6.1 | encryption I: the `JSV` segmented format, a key per file, the `tenant` provider | TCKK5UTHJX |
| 6.2 | encryption II: the `keyring` (PIN) provider, unlock tokens, brute force, recovery, reset, encrypted folders | TCKFT692JH |
| 6.3 | encryption III: the `caller` provider, sealed resumable uploads, encrypted thumbnails and OCR, share grants, `client` blobs | TCKQ7JWCRJ |
| 7.1 | `@vola/client` | TCKX7RMHKF |
| 7.2 | `@vola/react` | TCK9NUHWW6 |
| 8.1 | `apps/examples` and the compose `demo` profile | TCKKR2PUDE |
| 8.2 | documentation, the release workflow, npm metadata | TCKT9JUU59 |

### Added

- **A tutorial on vol-a.com: a ticket desk on vola and memento, from an empty folder.** Seven steps,
  in English and Serbian, written from the history of `apps/tutorial/ticket-desk`; every command on
  the page was run as written (`apps/website/scripts/tutorial.mjs`). Code blocks of the site now keep
  their tabs, so a copied Makefile works.
- **`apps/website` (`@vola/website`, private): the website and documentation, for vol-a.com.**
  Astro with Starlight under the docs and Pagefind search; a home page of its own, dark first, in
  Archivo and JetBrains Mono, drawn from the product: a thumbnail going from 202 to 200, a byte
  ruler over a recorded `206`, a contact sheet of real renditions, the JSV v1 segment diagram.
  Every request and answer it shows is recorded (`scripts/capture.mjs`), every command was run,
  every program compiles against the workspace (`scripts/check-snippets.mjs`, part of
  `typecheck`). The Reference section and the changelog page are generated from `docs/` and
  `CHANGELOG.md`, and a broken link fails the build. Not part of the Docker image.
- `deploy/website/stage.sh` and `deploy/website/nginx/stage.vol-a.com.conf`: build-and-swap of the
  website at `https://stage.vol-a.com/`; `deploy/examples/nginx/examples.stage.vol-a.com.conf`:
  the examples stack's vhost, now in the repository and answering its own name only.
- **Documentation and release** (plan 8.2): `README.md` rewritten as the front page (what vola
  is, the quick start against `docker-compose.yaml` with `curl`, the packages, the documents);
  `docs/API.md` — every route with method, path, scope, body, answers and error codes, the
  `Range`/`HEAD`/`ETag` rules, the `202` thumbnail rules, tus, shares and grants, keyrings, UDC,
  the examples routes, and why there is no generated OpenAPI yet; `docs/ARCHITECTURE.md` —
  packages, schema, `stageUpload` → `finalizeUpload`, the CAS layout, the worker and its five
  jobs, the event bus and `subscribe`, encryption as a layer, transfer; `docs/CRYPTO.md`
  completed with a one-page summary (§ 0), the client-side rules and the departures from the
  Notes model (§ 14) and an operations checklist (§ 15), readable without
  `notes-crypto-for-vola.md`; `docs/DEPLOYMENT.md` — the image, the stack, every `VOLA_*`
  variable with its default, the key and pepper files (generate, back up apart, rotate, "without
  them encrypted files are lost"), volumes, the worker, a reverse proxy, backups of the database
  and `VOLA_STORAGE_PATH` together, upgrades; `docs/CLI.md` — every `vola` command;
  `docs/MIGRATION-FROM-VOLA-SPP.md` — old route → new route → `@vola/client` method, the auth
  differences, what stays (the `202` rule), no data migration, the checklist for the eight
  consumers; `docs/CONTRIBUTING.md`. `.github/workflows/release.yml`: on a `v*` tag — versions
  checked against the tag, lint / typecheck / build / tests, the link check and
  `pnpm pack --dry-run`, the image to ghcr.io with provenance, a GitHub release from this file,
  and `@vola/core`, `@vola/lookups`, `@vola/server`, `@vola/client`, `@vola/react`, `@vola/cli`
  published to npm with provenance (`NPM_TOKEN`). `tools/check-links.mjs` (every relative link
  and anchor of the Markdown documents; in CI), `pnpm pack:dry`, READMEs for `@vola/core`,
  `@vola/server` and `@vola/cli`, `repository.directory` / `files` / `exports` / `license` /
  `engines` on every public package.

- **The examples site** (plan 8.1, `apps/examples`, `@vola/examples`): a Vite + React 19 site on
  `@vola/react` and `@jsudc/react`, one page per capability over a demo instance — Browse
  (`VolaFileBrowser`, live, the folder in the URL), Upload (multipart under 1 MiB, resumable
  above it in 256 KiB chunks with progress, cancel and resume, a drop zone, the demo's
  limits), Thumbnails (every size × crop with each tile's state, Regenerate for the
  `202 → 200` sequence), Range & streaming (`<video>`/`<audio>` on `/public/:id`, a Range probe
  that shows the `206`), Share (`VolaShareDialog`, the last link), Encrypted files (`tenant`
  on seeded files; `keyring` behind `VolaPinGate` over the visitor's private folder with the
  unlock countdown), API (the routes and `curl` with the demo key), `/udc/:collection`; the
  sidebar from `menu.yaml` (the `menu` collection, a built-in copy without it), EN / SR,
  Settings (base URL, own key, instance, the visitor id with "New identity"). The visitor's
  key is read-only; a `demoFetch` sends every write to the server's write proxy. 48 tests.
- **`@vola/server`: the demo routes** (`VOLA_EXAMPLES=true`, `packages/server/src/examples/`):
  `GET /examples/config` hands out `VOLA_DEMO_API_KEY` (read-only), the demo instance, the
  limits and the features; `ANY /examples/write/<route>` replays a visitor's write
  (`X-User-Id: demo-…`) under `VOLA_DEMO_WRITE_KEY` after the policy — uploads (5 MiB, a
  type list enforced after the upload: a wrong type is purged and `415`), the resumable
  protocol (`Location` rewritten), a visitor's own files and folders (seeded ones `403`),
  shares (expiry capped at the TTL), the visitor's keyring — and a per-address rate limit
  (`429` + `Retry-After`); `POST /examples/regenerate/:fileId` drops a file's thumbnails
  (`StorageBackend.removeDerived`); the purge removes a visitor's keyrings (crypto-shred),
  files and folders after `VOLA_DEMO_TTL_HOURS` (`POST /examples/purge` for an admin). At
  startup the server creates the demo tenant and stores both keys (by hash, with their
  scopes), and refuses a visitor key that can write. `VOLA_UI_DIR` serves a built SPA at `/`
  and `/en/` with an `index.html` fallback (`installUi`); `VOLA_TRUST_PROXY`.
- **`@vola/cli`**: `vola demo-keys` (a key pair for `.env`) and `vola demo-seed` (uploads
  `apps/examples/assets` — ten generated files, `ASSETS.md` — into the demo instance over HTTP
  with `@vola/client`, an upsert per slug, media set `is_global_public`; the compose `seeder`).
- **Compose / image**: the image builds the site into `/app/ui` and carries the demo pack;
  `docker-compose.yaml` gains the examples variables, `VOLA_SECRETS_DIR` (the key and pepper
  files at `/run/secrets/vola`) and the `seeder` service under the `demo` profile.
- **E2E**: `packages/e2e/test/examples.e2e.ts` — the built site at `/` and every page,
  `/examples/config`, the seeder twice, the visitor's key, `202 → 200`, `206`, the proxy, and
  a server without `VOLA_EXAMPLES`; the suite's own server now runs with the examples on.

- **`@vola/react`** (plan 7.2): the React components an application embeds for the whole vola
  surface, on `@jsudc/react` (peer, with `@jsudc/core` and `@tanstack/react-query`; React 19).
  `<VolaProvider client locale="en|sr">` — the client, i18n (`VOLA_MESSAGES`, `en` and `sr`,
  overridable through `messages`), the UDC providers, the keyring store with its auto-lock, and
  the in-memory cache of decrypted `blob:` URLs. `<VolaFileBrowser instanceType instanceId
  folderPath? onOpen? columns? actions?>` — breadcrumbs, subfolders (open, rename, delete, new
  folder) and `<UdcDataView collection="files">` scoped to the instance and the folder through a
  `ScopedUdcClient` (every `list` ANDed with the scope), kept current through `/udc/subscribe`
  (`useFilesLive`: a cached row is patched in place, anything else refetches; reconnect with
  backoff), drawn by the package's `table` renderer (`VolaThumb` in the thumbnail column, the
  name as the open link, a row-actions menu: download, rename, move, delete, versions, share,
  visibility — each a dialog), the whole surface a drop zone. `useVolaUpload()` +
  `<VolaUploadButton>`/`<VolaUploadList>`: one multipart `POST` under
  `VOLA_RESUMABLE_THRESHOLD` (8 MiB), the resumable protocol above it with progress, cancel and
  resume (the fingerprint in `localStorage` survives a reload), an encryption select.
  `<VolaThumb file size crop?>`: fetched with the client's headers into a cached `blob:` URL;
  `202` is a placeholder retried with backoff and never cached, `failed`/`404` placeholders, a
  `423` locks the page, a change of `processing_status` asks again. `useVolaKeyring()` (status,
  setup, unlock, lock, changePin, recover, reset, deletePreview, stay, the auto-lock phase) and
  `<VolaPinGate>`: six-digit PIN fields, setup with the recovery key shown once behind a
  "saved" checkbox, `403 pin_wrong` with the attempts, `429 too_many_attempts` with a
  `retry_after` countdown and the fields disabled, `422 pin_invalid` by reason, recover (a new
  recovery key shown once), reset with the counts, the sentence about permanence and the word
  `RESET`; `<VolaKeyringStatus>` and `<VolaChangePinDialog>`. Auto-lock after `lockAfterMs`
  (120 s) + a 10 s countdown with "Stay unlocked", a slept tab locks at once, a tab hidden
  `awayMs` (30 s) locks on return, `pagehide` sends the beacon; a lock revokes every `blob:` URL
  and starts a new generation, so a late answer is dropped (`BlobCache`). `<VolaShareDialog
  file>`: password, expiry, most downloads, the link shown once with Copy, the note for an
  encrypted file (plaintext for the recipient, the secret only after `#`), list and revoke.
  Accessible dialogs (`VolaModal`: `role`, `aria-modal`, focus trap, Escape, overlay, focus
  restored) and menus (`VolaMenu`: `menu`/`menuitem`, arrows) without a dependency;
  `@vola/react/styles.css` on `@jsudc/react`'s tokens, no Tailwind in the package. 59 tests
  (Vitest + Testing Library against a fake `fetch` and a fake WebSocket), coverage ≥ 80 %.
  `packages/react/README.md` and `docs/REACT.md`.
- **`@vola/client`** (plan 7.1): the fetch SDK for every route, for Node 24+ and browsers,
  depending on `@vola/core` (and `@jsudc/core` for `vola.udc`) only, with an injectable `fetch`.
  `new VolaClient({ baseUrl, apiKey, userId?, tenantSlug?, fetch?, validate? })` with the groups
  `files` (upload from a `File`/`Blob`/`Uint8Array`/stream — streams are framed as multipart
  without buffering — download as a streaming `Response` with `Range`/`304`, `info`, `list`,
  `iterate`, `versions`, `patch`, `delete`, `purge`, `byPath`, `bySlug`, `putSlug`, `public`,
  `thumb` → `{status: "ready" | "generating" | "failed" | "not_modified"}`, `thumbUrl`),
  `folders`, `uploads` (`resumable()`: tus creation, `HEAD` for the offset, `PATCH` in chunks,
  progress, `AbortSignal`, a fingerprint store — `localStorage` in a browser, memory in Node, or
  injected — so an interrupted upload continues where the server stands; plus `create`,
  `status`, `append`, `abort`, `protocol`), `shares` (create/list/get/revoke, the recipient's
  `VolaClient.openShare(url)` that turns the `#<secret>` fragment into `X-Share-Secret`, folder
  `listing`, and `createCallerGrant` — the caller-made grant of a `caller` file, sealed with
  WebCrypto), `keyrings` (status/setup/changePin/recover/unlock/lock/close/reset/deletePreview,
  admin `statusOf`/`resetOf`; the unlock token lives in the instance's memory only, `lock()`
  ends and forgets it, `withUnlock(token)` derives a second instance, `lockOnUnload()` sends a
  `navigator.sendBeacon` to `/unlock/close` on `pagehide`), `stats`, `keys`, `admin.transfer`,
  `instanceTypes()`, `lookups()`, `live()`/`ready()`, and `udc` (an `UdcClient` on `/udc` with
  the same auth). Errors: `VolaError {status, code, message, retryAfter?, details, requestId}`,
  `VolaLockedError` for `423`, `VolaIntegrityError` for `409 vola_integrity`. `contentKey` is
  refused in a browser (`caller_key_from_browser`) before any request. Every answer is typed by
  its `@vola/core` schema; `validate: true` parses it. `packages/client/README.md` has an
  example per group and the vola-spp route → method migration table.
- `@vola/core`: `callerGrantAad(fileId)` and `CONTENT_KEY_BYTES` (the server's share service
  uses the former).
- E2E: `packages/e2e/test/client.e2e.ts` drives the built SDK against the built server (upload,
  `Range`, a resumable upload aborted mid-`PATCH` and resumed, the keyring flow, a share grant
  opened through its fragment URL, `caller` from Node); the E2E stack now writes a
  `VOLA_PEPPER_FILE` so keyrings work there.

- Encryption at rest, part III (plan 6.3, `docs/CRYPTO.md` § 9–13).
  - The **`caller` provider**: the file key is wrapped under a 32-byte key the caller sends in
    `X-Vola-Content-Key` on the upload and on every read (AAD `<file id>:key:caller:<tenant id>`,
    `fk_ct` 60 B); the server keeps nothing but the wrapped key, logs nothing of it (`LOG_REDACT`
    covers every place a library dumps request headers) and zeroes it when the response is out.
    Needs the new scope **`encryption:caller`** (`403` otherwise); a request with an `Origin`
    header is `400 caller_key_from_browser`; without the key `423 vola_locked`, with a wrong one
    `409 vola_integrity`; `info` / lists / UDC show the real name only with the key. Share and
    transfer are `409` (a caller may hand over its own `fk_share_ct`). `vola tenant-set
    --default-encryption caller` is allowed.
  - The **resumable upload is sealed segment by segment** as the bytes arrive, for `tenant`,
    `keyring` and `caller` (`services/upload-crypto.ts`): the part file is the `JSV` blob from
    byte 0, the incomplete last segment is kept sealed in `<id>.partial` under a nonce that is
    never reused (its own prefix and a write counter in `enc_state`), the blob hash runs along in
    an exportable SHA-256 midstate (`crypto/sha256.ts`), the sniffing head is sealed too; `HEAD`
    reports the plaintext offset, an interrupted PATCH resumes from the exact byte, nothing is
    read twice at completion. Every PATCH unwraps the key under the request's material
    (`X-Vola-Unlock` / `X-Vola-Content-Key` on each one). `Vola-File-Id` is on the `201` of an
    encrypted upload already (the id is in every AAD). A keyring policy that appears after an
    encrypted upload was created is `422` at completion.
  - **`client` mode** (`POST /uploads` with `encryption client` + `fk_ct` [+ `meta_ct`]
    pairs): the client seals the `JSV` blob itself against the `Vola-File-Id` of the creation,
    the server checks the structure (`422 client_blob_invalid`), stores key and blob opaque and
    serves the ciphertext back as is (`application/octet-stream`, `X-Vola-Encryption: client`,
    `Range` in ciphertext bytes). No thumbnail, OCR, share, rename (`409 client_opaque`) or
    transfer; never a tenant default; `422` on multipart. `EncryptionModes` gains `CLIENT`.
  - **Encrypted derivatives**: thumbnails and OCR of encrypted files are sealed siblings under
    the file key — `<blob>.enc-<file id>-thumb-<size>-<crop>` (AAD `<file id>:thumb:<size>:
    <crop>`) and `vola_file_metadata.ocr_ct` (AAD `<file id>:ocr`; `ocr_text` stays NULL, so an
    encrypted file is **not** in the full-text search). The worker renders and OCRs `tenant`
    files (it reads `VOLA_KEY_FILE`; `ProcessingWorkerOptions.crypto`), decrypting into memory
    and feeding `pdftoppm` / `tesseract` through stdin and stdout — nothing of the plaintext
    touches the disk; `keyring` and `caller` files render **inline in the request that holds the
    key** (never `202`), and get no OCR in v1.0 (documented why). `/thumb` of an encrypted file
    needs the key (`423` without), answers `Cache-Control: no-store` with an `ETag` of the file
    id, and is `404 no_thumbnail` above the new **`VOLA_ENC_INLINE_DERIVE_MAX_BYTES`** (default
    25 MiB). Purge and the crypto-shred remove the siblings.
  - The **share grant**: `POST /shares` of a `tenant` or `keyring` file (the latter under the
    owner's `X-Vola-Unlock`) wraps the file key under a 32-byte secret `S` (AAD `<share id>:key`,
    `fk_share_ct`) and answers `url = …/s/<token>#<S>`; `S` is never stored. The public download
    takes `X-Share-Secret` (`401 share_secret_required` without, `409 vola_integrity` wrong,
    then the decrypted stream with `Range` and `no-store`; password, expiry and `max_downloads`
    as before — a wrong secret is not a download). Revoking drops `fk_share_ct`. `ShareInfo`
    gains `encrypted`; `ShareCreate` takes `fk_share_ct` for a `caller` file.
  - `X-Vola-Encryption: <mode>` on every download of an encrypted file; `LOG_REDACT` exported
    from `@vola/server` for hosts that embed the plugin under their own logger.
  - Migration `0009_encryption_iii`: `vola_file_metadata.ocr_ct`, `client` in the
    `vola_file.encryption` CHECK.


- Encryption at rest, part II — the **`keyring` provider** (plan 6.2, `docs/CRYPTO.md` § 8;
  the thilo Notes model taken as it is). A keyring belongs to one principal (`X-User-Id`) of one
  tenant (`vola_keyring`, migration `0008_keyrings`; unique per live `(tenant_id, principal)`)
  and holds a 32-byte master key twice wrapped: under Argon2id(PIN, 16 B salt, pepper as the
  Argon2 `secret`; 64 MiB / t = 3 / p = 1, the parameters stored PER KEYRING in `kdf` so a raise
  needs no migration) and under a 160-bit base32 recovery key (8 × 4, shown once, typed input
  normalised: case, separators, `0 → O`, `1 → I`); AAD `<keyring id>:mk:pin` / `:mk:recovery`.
  The file key of a `keyring` file is wrapped under the master key (`fk_ct` 60 B, AAD
  `<file id>:key:keyring:<keyring id>`, `vola_file.keyring_id`). The pepper comes from
  `VOLA_PEPPER_FILE` (default `/run/secrets/vola.pepper`; key-file format, the first line
  active, rotate by prepending — a keyring moves to the active line at its next unlock;
  `vola pepper-generate`, `vola pepper-status`). Routes under `/keyrings` (scope
  `keyrings:write`, `400 user_required` without `X-User-Id`): `GET me/status` (does not extend
  the token), `POST me {pin}` → `201 {keyring_id, recovery_key}` (`409 keyring_exists`,
  `422 pin_invalid {reason: length | digits | trivial}` — six digits, no all-the-same, no run),
  `PUT me/pin` (re-wraps the master key only — `fk_ct` and blobs untouched — and drops every
  token), `POST me/recover {recovery_key, new_pin}` → a NEW recovery key (a wrong one is `403
  recovery_wrong` and never counts as a PIN attempt), `POST me/unlock {pin}` → `{token,
  expires_in}`, `DELETE me/unlock` and the API-key-less beacon alias `POST me/unlock/close
  {token}` (JSON or `text/plain`), `POST me/reset {confirm: "RESET"}` (the crypto-shred: every
  file under the keyring — versions, soft-deleted rows — storage first, then the rows, then
  the keyring, then every token; `500 blob_not_removed` keeps the rows of what failed),
  `GET me/delete-preview`; an admin key may read the status of and reset another principal
  (`/keyrings/by-principal/:principal/…`), never unlock. Unlock tokens (`services/unlock.ts`):
  32 random bytes base64url in Redis (`vola:unlock:<token>` → `{tenant_id, principal,
  keyring_id, mk}` with the master key wrapped under the active `VOLA_KEY_FILE` line, HKDF salt
  `vola-unlock-kek`, bound to the token; an index set per principal for `dropAll`), a sliding
  TTL `VOLA_UNLOCK_TTL_S` (default 150 s) refreshed by every request that carries
  `X-Vola-Unlock` — never a URL —, and one `423 vola_locked` for every missing, expired,
  foreign or wrong token. Brute force: the counter and `locked_until` in the keyring row
  (survive a restart), a per-principal mutex (`SET NX EX 15`; a second check in flight is
  `429` with `retry_after: 1`), the Notes table (1–2 free, 3 → 1 s, 4 → 5 s, 5–9 → 30 s,
  10 → 1 h, then doubling), `429 too_many_attempts` + `Retry-After` for the right PIN too
  while locked, `403 pin_wrong {attempts, retry_after}`, the right PIN clears the counter.
  Files: `encryption=keyring` on an upload (multipart, slug, tus) needs the owner's token
  (`423` before a byte is read); download, `info` and `PATCH {filename}` of a keyring file
  without it are `423`; REST lists, UDC rows and subscriptions keep the `<encrypted>` mask
  (a subscription reveals under the token of ITS OWN upgrade, never the uploader's — `decide`
  now runs under the subscription's context); another principal's token behaves as none; a
  `keyring` file can still not be shared, made globally public or thumbnailed, and an
  instance holding one is refused by `POST /admin/transfer` with
  `409 encrypted_transfer_unsupported` — by design, a keyring is one person's of one tenant.
  **Encrypted folders** are a policy: `PATCH /folders/… {default_keyring: "me" | null}` sets
  `default_keyring_id`, and every new upload into the folder or below it is a keyring file
  under that keyring (the uploader needs that keyring's token; an explicit other mode is `422`;
  the folder must be named before the `file` part like the `encryption` field; versions inherit
  through their parent; a tus upload reads the policy at creation and completion); moving a
  file never touches its crypto. `vola tenant-set --default-encryption keyring` is allowed.
  Audit events `VOLA_KEYRING_CREATED`, `_PIN_CHANGED`, `_RECOVERED`, `_RESET`, `_LOCKED_OUT`
  (`instance_type: vola_keyring`, ids and counts only); logs `vola_unlock_failed`,
  `vola_locked_out`, `vola_recovery_failed` with ids and counters; never a PIN, a recovery
  key, a token (a 16-hex fingerprint at most), a master key or a name. Without Redis, the
  pepper file or the key file the provider is `503 encryption_unavailable` (the start-up log
  says `no Redis: no keyring provider`); plain and `tenant` files are unaffected. `@vola/core`:
  `UNLOCK_HEADER`, `DEFAULT_UNLOCK_TTL_S`, `PIN_LENGTH`, the `*_CODE` constants, the keyring
  schemas, `FolderPatchSchema.default_keyring`; `@vola/server`: `src/crypto/keyring.ts`,
  `services/keyrings.ts`, `services/unlock.ts`, `routes/keyrings.ts`, `KeyringWrapProvider`,
  `LockedError`, `EncryptionService.assertUploadable` / `currentUnlock` / `unlocks`,
  `wrapNewKey` → `{fkCt, keyringId}`, `resolveMode(tenant, explicit, policyKeyringId)`,
  `effectiveKeyringId(OfPath)`, `setFolderKeyring`, `keyringPepperUsage`,
  `TenantContext.unlockToken`, `VolaPluginOptions.unlocks` / `keyrings`, `Config.pepperFile` /
  `unlockTtlS`; `@vola/cli`: `pepper-generate`, `pepper-status`. Tests:
  `test/keyring-crypto.test.ts` (unit), `test/keyrings.test.ts` (a real Redis, a fake clock for
  the lock-out table, a dump test that re-derives MK and FK and searches every column, the
  blob and Redis for them).

- Encryption at rest, part I (plan 6.1, `docs/CRYPTO.md`). A new crypto core
  (`@vola/server` `src/crypto/`, pure `node:crypto` AES-256-GCM, no I/O): the segmented blob
  format **`JSV` v1** — a 24-byte header (`"JSV"`, version, `segment_size` u32 — default 1 MiB,
  64 KiB … 64 MiB —, 8-byte random `nonce_prefix`, `plaintext_length` u64 or the "deferred"
  marker) and segments `ct ∥ tag` with nonce `prefix ∥ i` and AAD `header ∥ file_id ∥ i ∥ last`
  (∥ length on the last) — so truncation, an added or reordered segment, a changed header, an
  unknown version and a blob transplanted onto another file id all fail (`IntegrityError`), a
  `Range` decrypts only the segments it touches, and memory is one segment per request. The
  plaintext length of a streamed upload is derived from the ciphertext length and
  authenticated by the last segment's AAD (the header carries it when it was known, e.g. a
  resumable upload). `createEncryptStream`, `createDecryptStream` (reads the header and the
  needed span through a `CiphertextSource`, verifies the first segment before handing out the
  stream, dispatches on the version), `ciphertextRangeFor`, `sealMeta` / `openMeta`
  (`{filename, mime, metadata, sniffed}` under the file key, AAD `<file id>:meta`), the
  `WrapProvider` interface (`wrap` / `unwrap` with lazy `rewrapped`, AAD
  `<file id>:key:<mode>:<tenant id | keyring id>`) and the **`tenant` provider**:
  `VOLA_KEY_FILE` (default `/run/secrets/vola.key`; base64 32-byte lines, the first active),
  KEK = HKDF-SHA256(line, salt `vola-tenant-kek`, info = tenant id), `fk_ct` = `kid(4) ∥
  nonce ∥ ct ∥ tag` (64 B), unwrap tries the hinted line then every line and re-wraps under
  the active one (lazy rotation: prepend a line, old ones retire as files are read). A missing
  key file never stops the server: `503 encryption_unavailable` on encrypted uploads, downloads
  and `info` until it is there (re-read on change). `409 vola_integrity` with the one fixed
  sentence "The file could not be decrypted." for every integrity failure. Uploads
  (`POST /files`, `PUT …/slug/:slug`, the tus completion) take `encryption=tenant` from the
  `encryption` form field (before the `file` part), `X-Vola-Encryption`, the `encryption`
  `Upload-Metadata` pair, or the tenant's new `default_encryption` (migration
  `0007_encryption`, `vola tenant-set --slug <s> --default-encryption none|tenant`); the stream
  is plaintext → MIME sniff → encrypt → CAS, the row stores `<id>.bin` /
  `application/octet-stream` / `other` / `{}`, `encryption`, `enc_format = 1`, `fk_ct`, `meta_ct`,
  `size` = plaintext length and `hash` = hash of the CIPHERTEXT (no plaintext hash anywhere, no
  deduplication of encrypted files, no collision rename), the upload limit is measured on the
  plaintext, and the plaintext part file of a resumable upload is removed once the ciphertext
  is committed. Downloads of an encrypted file decrypt the requested range (`206` in plaintext
  coordinates), `ETag: "<file id>"`, `Cache-Control: no-store`, `X-Content-Type-Options:
  nosniff`, `inline` only for a PNG/JPEG/GIF/WebP the bytes identified, otherwise `attachment;
  filename*=` with the decrypted name. `…/info`, `GET /files/:type/:id`, `…/versions`, UDC
  `files` rows (list, read, subscribe) show the real name, type, extension, kind and metadata
  when the server holds the key (filters, sorts and cursors keep the `<encrypted>` mask); the
  plugin's `decorateRow` runs after. `PATCH {filename}` re-seals the metadata of an encrypted
  file. `POST /admin/transfer` and `vola transfer` re-wrap the key of every `tenant` file for the
  destination tenant inside the transaction (`503` without the key file, `409` for a key that
  does not open) and refuse only `keyring` / `caller` files with `409
  encrypted_transfer_unsupported`. The worker still skips encrypted files; `is_global_public`
  stays `409 encrypted_not_public`; logs and audit payloads never carry the name or type of an
  encrypted file. CLI: `vola keys-generate [--path]` (0600, refuses to overwrite),
  `vola keys-status [--path]` (files per key line, `NO LINE` warning for keys that are gone,
  never a key), `vola tenant-set`. `@vola/core`: `UPLOAD_ENCRYPTION_FIELD`,
  `ENCRYPTION_HEADER`, `INTEGRITY_ERROR_CODE` / `_MESSAGE`, `ENCRYPTION_UNAVAILABLE_CODE`,
  `ENCRYPTED_STORED_MIME`, `UPLOAD_META_KEYS.encryption`, `Tenant.default_encryption`;
  `@vola/server`: everything of `src/crypto/`, `EncryptionService` / `createEncryptionService` /
  `tenantKeyUsage` (`services/encryption.ts`), `VolaPluginOptions.encryption`, `Config.keyFile`,
  `FilesDeps.crypto`, `describeFile(s)`, `revealFile`, `StageOptions`, `EncryptedStage`,
  `sendEncryptedFile`, `ENCRYPTED_INLINE_MIMES`, `detectMimeDetailed`,
  `setTenantDefaultEncryption`. New document `docs/CRYPTO.md`. Phase 6.2 (`keyring`, above)
  and 6.3 (`caller`, encrypted thumbnails/OCR, share grant, segment-wise resumable) plug into
  the same format and interface; `caller` answers `501` today.

- Admin transfer and the memento audit trail (plan 5.2). `POST /admin/transfer` (scope
  `admin`, i.e. an admin key; `X-Tenant-Slug` ignored; `{from_tenant, to_tenant, instances:
  [{instance_type, instance_id}], user_map?, dry_run?}`) moves every row of the listed
  instances from one tenant to another in ONE transaction — `vola_file` (every version, the
  soft-deleted ones too), `vola_folder` (a path that already exists on the destination is
  merged into that folder: files, subfolders, share links and uploads re-pointed, the source
  row removed; a live source folder revives a deleted destination one), `vola_share_link`
  (tokens unchanged), `vola_processing_job`, `vola_file_metadata`, finished or expired
  `vola_upload` rows — then recomputes the statistics of both tenants (the source's instance
  snapshots dropped, the destination's computed) and publishes `purged` on the source
  tenant's event channel and `created` on the destination's. `user_map` rewrites
  `created_by` / `deleted_by` / `last_accessed_by` (files), `created_by` / `deleted_by`
  (folders) and `created_by` (shares) in one `CASE` per column. Answers the counts
  (`files`, `folders`, `merged_folders`, `shares`, `jobs`, `metadata`, `uploads`,
  `instances`, `dry_run`); idempotent (a repeat reports zeros); `dry_run` runs the same
  statements and rolls them back. Refusals before anything is written: `404 tenant_not_found`
  (the destination must exist — vola-spp created it; this port does not), `409
  encrypted_transfer_unsupported` for an instance holding an `encryption != none` file (the
  TODO for phase 6.1 TCKK5UTHJX, the `tenant` re-wrap, is in `services/transfer.ts`), `409
  uploads_in_progress` for a resumable upload still running (it is refused rather than moved:
  the client resuming it holds a source-tenant key). CLI `vola transfer --from <slug> --to
  <slug> --instance type:id [--instance …] [--user-map file.json] [--dry-run]` (announces
  the move through Redis when `VOLA_REDIS_URL` is set). Audit (decision 13): with
  `VOLA_MEMENTO_URL` + `VOLA_MEMENTO_API_KEY` (new, both or neither) the operations
  `VOLA_FILE_DELETED` (soft delete, every file of a recursive folder delete),
  `VOLA_FILE_PURGED`, `VOLA_FILE_VISIBILITY_CHANGED`, `VOLA_SHARE_CREATED`,
  `VOLA_SHARE_REVOKED`, `VOLA_KEY_CREATED`, `VOLA_KEY_REVOKED` (API and CLI) and
  `VOLA_INSTANCES_TRANSFERRED` are pushed to `<url>/events` as memento events
  (`instance_type` `vola_file` / `vola_share` / `vola_key` / `vola_tenant`, `actor_id` =
  `X-User-Id` or `key:<prefix…last4>`, `cli:<user>` from the CLI; payloads of ids, size,
  MIME, kind and tenant slug — never a token, password, key, nor the `filename` of an
  encrypted file). Delivery: an `audit` BullMQ job (5 tries, exponential backoff; a `4xx`
  other than 408/429 is dropped at once) the worker pushes when Redis is configured, one
  direct fire-and-forget push with a 2 s timeout otherwise; a request never waits for memento
  and never fails because of it; without the variables one INFO line and nothing else. The
  worker takes the same two variables. `TenantContext` gains `apiKeyLabel`
  (`vola_live…k3Qz`). `@vola/core`: `TransferRequestSchema`, `TransferResultSchema`,
  `TransferInstanceSchema`, `TRANSFER_MAX_INSTANCES`; `@vola/server`: `services/transfer.ts`
  (`transferInstances`, `mapUsers`, `distinctInstances`), `adminRoutes`, `audit/memento.ts`
  (`AuditSink`, `MementoSink`, `NoopSink`, `AuditDeliveryError`, `fileAuditPayload`),
  `audit/log.ts` (`AuditLog`, `actorOf`, `createAuditSink`, `disabledAuditLog`),
  `AUDIT_JOB`, `AUDIT_MAX_ATTEMPTS`, `ProcessingQueue.enqueueAudit`,
  `ProcessingWorkerOptions.audit`, `VolaPluginOptions.audit`, `keyAuditPayload`,
  `shareAuditPayload`; `@vola/cli`: `transfer`, `readUserMap`, `transferLines`,
  `CliOptions.audit` / `actor` / `redisUrl`. New document `docs/AUDIT.md` (events, payloads,
  the memento-side vocabulary and template lines).
- Share links and statistics (plan 5.1). New table `vola_share_link` (migration
  `0006_shares_stats`: `tenant_id`, `file_id` XOR `folder_id` (CHECK), `token_hash` — the
  SHA-256 of a 32-byte base64url token, unique — `scope` (`ShareScopes`, v1 `PUBLIC_LINK`
  only), `password_hash` (argon2id, 19 MiB / t=2 / p=1), `expires_at`, `max_downloads`,
  `download_count`, `created_by`, `created_at`, `revoked_at`, and `fk_share_ct` bytea
  reserved for the share grant of phase 6.3). `POST /shares` (`shares:write`;
  `{file_id | folder: {instance_type, instance_id, path}, password?, expires_at?,
  max_downloads?, scope?}`) answers `201` with the token (this once) and the public `url`
  (built on `VOLA_PUBLIC_URL`, new, optional, or the request's origin); a scope other than
  `PUBLIC_LINK` is `501 not_implemented`, an encrypted file `409 encrypted_share_requires_grant`.
  `GET /shares[?file_id=|folder_id=][&include_revoked=1]`, `GET /shares/:id`,
  `DELETE /shares/:id` (revoke, idempotent). Anonymous `GET|HEAD /s/:token` (file: the
  download with `Range`/`ETag`/`Content-Disposition`; folder: a one-level JSON listing with
  paths relative to the shared folder) and `GET|HEAD /s/:token/path/*` (a file or subfolder
  inside a shared folder, never outside it). Password in `X-Share-Password` or `?password=`;
  missing or wrong → `401 share_password_required`, ten wrong ones per token in fifteen
  minutes → `429 too_many_password_attempts` (counter in Redis when configured, in memory
  otherwise); unknown token `404 share_not_found`; revoked or expired `410 share_gone`. Only
  a request that starts a download counts against `max_downloads` (`GET` without `Range` or
  from byte 0; atomic `UPDATE … WHERE download_count < max_downloads RETURNING`); `HEAD` and
  `Range` continuations never count and still answer once the limit is reached, so the last
  granted download can be resumed; starting another is `410`. Share answers carry
  `Cache-Control: private, no-store` and `X-Robots-Tag: noindex, nofollow`; an encrypted file
  inside a shared folder is invisible. New table `vola_tenant_stats` (same migration): one
  snapshot per `(tenant, scope tenant|instance, instance_type, instance_id)` with
  `total_files`, `total_bytes`, `by_kind` jsonb, `oldest_at`, `newest_at`, `computed_at`.
  `GET /stats/tenant[?recompute=1]`, `GET /stats/instance/:type/:id[?recompute=1]`
  (`files:read`; computed lazily on the first read, soft-deleted files never counted) and
  `GET /stats/storage` (`files:read`; the tenant's live files, logical bytes, distinct blobs
  and their bytes; an admin key adds `physical` — `blobs`, `derived`, `uploads` on disk — and
  without `X-Tenant-Slug` measures the whole deployment). The worker gains the repeatable
  `refresh-stats` job (scheduled by the server every half `VOLA_STATS_TTL_MIN`, new, default
  60): snapshots older than the TTL whose tenant had file activity since are recomputed;
  without a worker a read past the TTL recomputes instead. `@vola/core`: `SHARE_SCOPES`,
  `ShareCreateSchema`, `ShareInfoSchema`, `ShareCreatedSchema`, `SharedFolderListingSchema`,
  `SHARE_PASSWORD_HEADER`, `TenantStatsSchema`, `StorageStatsSchema`, `RECOMPUTE_QUERY`;
  `@vola/server`: `services/shares.ts`, `services/share-password.ts`
  (`MemorySharePasswordLimiter`, `RedisSharePasswordLimiter`), `services/stats.ts`,
  `shareRoutes`, `sharePublicRoutes`, `statsRoutes`, `StorageBackend.usage()`,
  `ProcessingQueue.scheduleStatsRefresh`, `REFRESH_STATS_JOB`. New dependency: `argon2`.
- OCR (plan 4.2). After every upload of a raster image (not SVG, not GIF) or a PDF with
  `encryption = none` the server also queues one `OCR` job (`VOLA_OCR_ENABLED` = `auto` /
  `1` / `0`); the worker runs the system `tesseract` — `tesseract <file> stdout -l <langs>`
  for an image, `pdftoppm -r 200 -png` into a temporary directory and tesseract per page for a
  PDF (at most `VOLA_OCR_MAX_PAGES` = 20 pages, the texts joined with `\f`), the tools spawned
  with an argument list and no shell, `VOLA_OCR_TIMEOUT_S` (120) per page, stdout capped at
  10 MiB, the temporary directory always removed — with the languages of `VOLA_OCR_LANGS`
  (`eng+srp+deu`, from the `OcrLanguages` vocabulary; an unknown or uninstalled one is a clear
  error at start). In `auto` mode the worker probes `tesseract --version` at its start and
  skips the jobs (`SKIPPED`, one WARN line) when it is missing; with `1` it refuses to start.
  New table `vola_file_metadata` (migration `0005_file_metadata`: `file_id` PK → `vola_file`
  cascade, `tenant_id`, `ocr_text`, `ocr_lang`, `ocr_pages`, `ocr_at`, `ocr_tsv` — a stored
  `tsvector` generated from the text with the `simple` configuration, GIN-indexed).
  `GET …/:fileId/info` gains `ocr: {status, lang, pages, text_preview}` (the first 500
  characters; `?ocr=full` adds `text`). The UDC `files` collection gains `ocr`: yes/no in the
  row and the view's "OCR" column, and as a filter `contains <words>` is a full-text search
  (`plainto_tsquery('simple', …)` over `ocr_tsv`), `eq true|false` / `is_null` /
  `is_not_null` the flag; a live `subscribe` with such a filter is matched in SQL, so the row
  arrives when its text is in. The worker publishes a `processing` event after every OCR job.
  `@vola/core`: `OCR_LANGUAGES`, `parseOcrLangs`, `ocrSupported`, `isOcrEligible`,
  `OcrInfoSchema`, `FileDetailSchema`, `OCR_TEXT_PREVIEW_LENGTH`, `OCR_PAGE_SEPARATOR`;
  `@vola/server`: `services/ocr.ts` (`runCapped`, `probeTesseract`, `extractText`,
  `saveOcrResult`, `ocrInfoOf`), `OCR_JOB`, `JobDispatcher.requestOcr`,
  `ProcessingWorker.ocrAvailability()`. CI installs `tesseract-ocr` (eng, srp, deu).
- Background jobs and thumbnails (plan 4.1). `@vola/server` gains a second process, the
  **worker** (`node dist/worker.js`, `pnpm start:worker`, the `vola-worker` compose service on
  the same image), consuming the BullMQ queue `vola-processing` on `VOLA_REDIS_URL` with
  `VOLA_WORKER_CONCURRENCY` (2) jobs at once and a graceful SIGTERM; `VOLA_QUEUE_PREFIX` (`vola`)
  namespaces the Redis keys. `VOLA_WORKER_ENABLED` = `auto` (default: async when Redis is set) /
  `1` (insist; one ERROR line and synchronous work without Redis) / `0` (always synchronous —
  thumbnails render inline on `/thumb`, OCR will not run; one INFO line per process, never an
  error). New table `vola_processing_job` (migration `0004_processing_jobs`: `id`, `tenant_id`,
  `file_id`, `kind`, `params`, `status`, `attempts`, `error`, `created_at`, `started_at`,
  `finished_at`; `(file_id, kind, params)` unique) and `processing_status` on every file info,
  the UDC `files` row and `…/info`: the worst status of the file's jobs wins (`FAILED` >
  `RUNNING` > `PENDING` > `DONE`, `SKIPPED` ignored, `null` without jobs). After every upload
  (plain, slug, version, resumable) of a raster image (not SVG) or PDF with `encryption = none`,
  four `THUMBNAIL` jobs (64 / 128 / 256 / 512, crop `cover`) are queued; the worker renders them
  with `sharp` (`rotate()` for EXIF, `cover` = centre crop, `fit` = contain, `attention`, WebP
  quality 80; a PDF's first page through `pdftoppm -f 1 -l 1 -r 72 -png`), 30 s per job, 3 tries
  then `FAILED` with a short `error`, and stores each as the derived file
  `thumb-<size>-<crop>.webp` next to the blob (shared across tenants, purged with it); after
  every job a `processing` event goes out, so a live `files` list updates.
  `GET|HEAD /files/:type/:id/:fileId/thumb/:size?crop=` (`files:read`): `400 invalid_size` /
  `invalid_crop`; `200` + `X-Thumbnail-Status: ready` + `Cache-Control: private, max-age=86400`
  + `ETag`/`304` when the rendition exists; **`202`** + a grey WebP placeholder (~50 B) +
  `X-Thumbnail-Status: generating` + `Cache-Control: no-cache` when it does not and the worker
  is on (the job row is written or refreshed); inline rendering and `200` without a worker (or
  when the queue cannot be reached); `200` placeholder + `X-Thumbnail-Status: failed` for a file
  that cannot be rendered; `404 no_thumbnail` for an unsupported type or an encrypted file. The
  expired-upload sweep moved to a repeatable BullMQ job in async mode (the in-process timer
  stays for deployments without a worker). `@vola/core`: `PROCESSING_KINDS`,
  `PROCESSING_STATUSES`, `aggregateProcessingStatus`, `THUMBNAIL_SIZES`, `THUMBNAIL_CROPS`,
  `thumbnailDerivedName`, `thumbnailSupported`, `THUMBNAIL_STATUS_HEADER`. New dependencies:
  `bullmq`, `sharp`, `pino`. The E2E stack starts the built worker next to the built server.

- Real-time `subscribe` (plan 3.2): `GET /udc/subscribe` upgrades to a WebSocket
  (`bearer.<key>` subprotocol next to `vola.v1`, or the usual headers; `files:read`; refusals
  are plain `401`/`403`/`400` before the upgrade; the key is never read from the URL). A
  client sends `udc.subscribe {collection: "files", filter}` with a `list`-style filter
  (top-level `instance_type` required, `instance_id`, `folder_path`, `include_deleted` and
  the rest as in `list`; up to 32 per connection) and receives `udc.row.upsert` (the row as
  `list` answers it, read back under the tenant and the same masking / `decorateRow`) or
  `udc.row.remove` (an id) whenever a file of that instance is uploaded, replaced by slug,
  versioned, completed by a resumable upload, moved, renamed, made (in)visible, soft-deleted,
  purged, or moved by a folder rename / deleted with a folder. `FileEventBus`
  (`@vola/server`): every writer publishes `{tenantId, instanceType, instanceId, folderId,
  fileId, kind}` after its commit — Redis pub/sub on `vola:files:<tenant id>` with
  `VOLA_REDIS_URL` (several server and worker processes), in-process without;
  `publishProcessingStatus` is the hook for the plan-4.1 worker. Heartbeat
  (`VOLA_WS_HEARTBEAT_MS`), slow-consumer close `4008` (`VOLA_WS_MAX_BUFFERED`), `1001` on
  shutdown, `1011` when the feed is down. `volaPlugin` takes `events` and `subscribe`
  (`false` switches either off); `@fastify/websocket` is registered unless the host did.
  Wire schemas in `@vola/core` (`ClientMessageSchema`, `ServerMessageSchema`,
  `SUBSCRIBE_CLOSE_CODES`, `FILE_EVENT_KINDS`). The `files` collection now reports
  `capabilities.subscribe: true`. Docs: `docs/REALTIME.md`.

- Lookups, translations and the UDC `files` collection (plan 3.1). `@vola/lookups` is now the
  full copy of `@memento/lookups` (YAML compiler and registry, CSV translations with a
  validator, candidate recorder, codegen) plus `promoteCandidates`; `lookups.yaml`
  (`FileKinds`, `ProcessingStatuses`, `ProcessingKinds`, `ShareScopes`, `OcrLanguages`,
  `EncryptionModes` — no `InstanceTypes`) and `i18n/translations.csv` (en, sr) live at the
  repository root. `GET /lookups?locale=en|sr` (no key; fallback en) serves terms, wire values
  and labels; `GET /instance-types` (`files:read`) the tenant's instance types with live-file
  counts. An upload whose `kind` / `encryption` the vocabulary does not know is recorded under
  `var/candidates` (`VOLA_LOOKUPS_PATH`, `VOLA_TRANSLATIONS_PATH`, `VOLA_RECORD_CANDIDATES`,
  `VOLA_CANDIDATES_DIR`); `vola lookup-promote`, `vola lookups validate|candidates` manage
  the queue. `@jsudc/server` 0.2.1 is mounted under `/udc` behind the API-key auth
  (in-protocol refusals, `files:read` to read, admin with `X-Tenant-Slug`) with the read-only
  `files` collection (`udc/files/view.yaml`): required top-level `instance_type` filter
  (empty list without it), optional `instance_id`, `folder_path` (one level, `""` root),
  `filename` (ilike), `mime_type`, `extension`, `kind`, `size`, `created_at`,
  `include_deleted`; sort by `created_at` / `filename` / `size`; keyset cursor paging with
  `id` tiebreak and exact `total`; `download_url` / `thumb_url` in rows; an encrypted row is
  masked (`<encrypted>`, no MIME/extension) in rows, filters, sorts and cursors, with a
  `decorateRow` hook for phase 6. `menu.yaml` is served as the `menu` collection
  (`VOLA_MENU_PATH`). The Docker image ships the vocabulary and menu under `/app/config`.
- Resumable uploads (`vola_upload`, migration `0003_uploads`): `OPTIONS|POST /uploads`,
  `HEAD|PATCH|DELETE /uploads/:id` speaking tus 1.0 core + `creation`, `termination`,
  `expiration`, implemented natively in `@vola/server` (no `@tus/server`) so `tus-js-client`
  works unchanged — verified by an e2e test that uses it. `Upload-Metadata` carries
  `instance_type`, `instance_id`, `filename` (required), `folder_path`, `parent_id`, `slug`,
  `content_type`/`filetype`, `metadata`; `Upload-Length` is required (`Upload-Defer-Length` →
  `400`, over `VOLA_MAX_UPLOAD_BYTES` → `413`). Partial bytes go to
  `VOLA_STORAGE_PATH/uploads/<id>.part` as they stream, the offset is committed only after
  `fsync`, a parallel PATCH is `409 upload_locked` (`FOR UPDATE NOWAIT`), a wrong offset
  `409 upload_offset_mismatch`, a client cut mid-body keeps what arrived. Completion goes
  through the same `finalizeUpload` as `POST /files` (hash, dedup, MIME, rename, folder,
  version, slug); the last PATCH and every later HEAD carry `Vola-File-Id`. An upload belongs to
  the tenant, not the key. `VOLA_UPLOAD_TTL_HOURS` (24): expired uploads are swept by a periodic
  job in the server process. `@vola/core` gains the tus header names and the `Upload-Metadata`
  codec (`encodeTusMetadata` / `decodeTusMetadata`).
- Folders, versions and visibility (`vola_folder`, migration `0002_folders`): virtual folders
  inside an instance (`POST|GET|PATCH|DELETE /folders/:type/:id/*path` — chain auto-create,
  one-level listing, rename and move with every descendant path rewritten in one
  transaction, recursive soft delete, `409 folder_exists` / `folder_not_empty`), paths of
  1–255-character segments (no `/`, `\`, control characters, `.` or `..`; 32 levels), uploads
  with `folder_path` / `folder_id`, `GET|HEAD …/path/*`, `PATCH …/:fileId` (move, rename with
  `409 file_exists`, `is_public`, `is_global_public`), versions through `parent_id`
  (`GET …/:fileId/versions`, purge of the whole chain), `is_public` readable by any
  authenticated tenant, and the anonymous `GET|HEAD /public/:fileId` for `is_global_public`
  files (`Cache-Control: public, max-age=300`; never an encrypted file —
  `409 encrypted_not_public`). `vola_file.folder_id` and `parent_id` are foreign keys now.
- Files (`vola_file`, migration `0001_files`): content-addressable storage on disk
  (`StorageBackend` / `FilesystemBackend`: `blobs/aa/bb/cc/<sha256>`, streamed through
  `tmp/` with SHA-256 on the fly, fsync, atomic link, dedup, derived files next to the blob,
  path-traversal safe), `POST /files/:type/:id` (streaming multipart, `413 file_too_large`
  over `VOLA_MAX_UPLOAD_BYTES`, MIME from magic bytes → extension → declared type, `kind`,
  collision rename `a (1).pdf`), `PUT …/slug/:slug` (upsert), `GET|HEAD …/:fileId` and
  `…/slug/:slug` (`Range`/`206`/`416`, `ETag`/`304`, `Content-Disposition` with RFC 5987
  names, `nosniff`, `?download=1`, `last_accessed_*`), `GET …/:fileId/info`, cursor list,
  soft delete and purge (blob removed only when no row of any tenant references it). The
  encryption columns (`encryption`, `enc_format`, `keyring_id`, `fk_ct`, `meta_ct`) are
  declared now and stay `none`/NULL until phase 6.
- Tenants and API keys (`vola_tenant`, `vola_apikey`, migration `0000_tenant_apikey`):
  keys are `vola_live_…` / `vola_test_…` / `vola_admin_…` (32 base62 characters), only
  their SHA-256 is stored, the plaintext is shown once. Scopes `files:read`, `files:write`,
  `folders:read`, `folders:write`, `shares:write`, `keys:write`, `keyrings:write`, `admin`.
- `@vola/server`: API-key auth on every route (`Authorization: Bearer`, `X-Api-Key`, or the
  `bearer.<key>` WebSocket subprotocol), `TenantContext` on `request.vola` and through
  `requireTenant()` (AsyncLocalStorage), route `config.scope` / `config.auth = "none"` /
  `config.tenant = "optional"`, admin keys selecting a tenant with `X-Tenant-Slug`,
  `X-User-Id` as the principal, `last_used_at` written at most once a minute per key.
  `POST|GET /keys`, `DELETE /keys/:id` (scope `keys:write`).
- `@vola/cli`: `vola migrate`, `create-tenant`, `create-key`, `create-admin-key`,
  `list-keys`, `revoke-key` (`--json` for machine output).
- Monorepo scaffold (pnpm workspaces, Turborepo, Biome, Vitest, TypeScript 5.9, Node 24):
  `@vola/core`, `@vola/lookups`, `@vola/server`, `@vola/cli`, `@vola/client`, `@vola/react`
  and the private `@vola/e2e` suite.
- `@vola/server`: `volaPlugin` (Fastify 5) mounted under `VOLA_PREFIX` (default `/vola`),
  Zod-validated `VOLA_*` configuration, `GET /health/live` and `GET /health/ready`
  (PostgreSQL, and Redis when configured), `X-Request-ID` echo/generation, the
  `{ error: { code, message } }` error envelope, Drizzle migrations (`pnpm db:migrate`).
- `compose.yaml` (PostgreSQL 16 + Redis 7 for development, with the `vola_test` database),
  `docker-compose.yaml` (the `vola` image + PostgreSQL + Redis), multi-stage `Dockerfile`
  with libvips, poppler-utils and tesseract (eng, srp, deu), GitHub Actions CI.

### Changed

- The examples stack moved to `/home/digital/sites/examples.stage.vol-a.com` and is reached only
  at `https://examples.stage.vol-a.com/`; `docs/EXAMPLES-SITE.md` has the real stage procedure,
  including `COMPOSE_PROJECT_NAME` on a shared machine and what rootless podman needs, and
  `docs/DEPLOYMENT.md` has a chapter on the website.
- `409 encrypted_share_requires_grant` now only for `caller` (without `fk_share_ct`) and
  `client` files; `/thumb` no longer answers `404` for encrypted files the request can open;
  `isOcrEligible` and `thumbnailable` are true for `tenant` files; `TENANT_DEFAULT_ENCRYPTIONS`
  includes `caller`; `TenantContext` gained `contentKey` and `browserOrigin`; `parseMode` takes
  `{client}`; `EncryptedStage.fk` is nullable (`client`).

### Fixed

- **The audit trail reaches memento.** `POST <VOLA_MEMENTO_URL>/events` carried a top-level
  `actor_type`, a field memento's strict `EventCreate` refuses with a `422`, so every audit event
  was dropped after one try with a WARN line. The kind of actor now travels as
  `payload.actor_type`. `docs/AUDIT.md`: its template lines are Handlebars now; memento refused
  the old syntax with a parse error.
- **Examples write proxy: a visitor can only change what that visitor made.** It only refused
  seeded rows, so any `X-User-Id: demo-…` could rename, delete or purge another visitor's file or
  folder, and list, read or revoke their shares. `created_by` must now equal `X-User-Id`, else
  `403 demo_forbidden`; `GET shares` lists the visitor's own. The same goes for the ways round it:
  an upload's `parent_id` (a planted version let a purge take a seeded file's whole chain), a
  resumable upload's `slug` (completing it replaced the file of that slug, the pack's are public),
  another visitor's resumable upload, and an own folder holding someone else's rows. `X-User-Id`
  is self-declared, so this stops accidents and casual edits, not an attacker
  (`docs/EXAMPLES-SITE.md`).
- The examples site's Share page: **Open in a new tab** and the `curl` of an encrypted file's link
  answered `401 share_secret_required`, since a tab never sends the part after `#`. Both now send
  `X-Share-Secret`, and the page says what a recipient needs.
- Docs that disagreed with themselves or the code: the examples routes' auth, the disk and Redis
  rows of `CRYPTO.md` § 5 and § 8.7, an encrypted thumbnail's `ETag`, which files get OCR, the job
  timeouts, the demo's type list (Markdown), and what the purge goes by (each row's `created_at`).
  The quick starts poll `/vola/health/ready`: `up --wait` fails on podman.

[Unreleased]: https://github.com/digital-cube/jsvola/compare/v1.7.0...HEAD
[1.7.0]: https://github.com/digital-cube/jsvola/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/digital-cube/jsvola/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/digital-cube/jsvola/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/digital-cube/jsvola/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/digital-cube/jsvola/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/digital-cube/jsvola/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/digital-cube/jsvola/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/digital-cube/jsvola/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/digital-cube/jsvola/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/digital-cube/jsvola/releases/tag/v1.0.0
