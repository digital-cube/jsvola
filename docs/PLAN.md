# JSVola: plan v1.0

> Root worktree chat, 2026-11-01. Kontekst je u `docs/ANALYSIS.md`, a odluke su iz questions tiketa
> TCKD7YDH3W. Model šifrovanja je iz `docs/notes-crypto-for-vola.md` (TCKMC6P9WP na projektu Thilo.AI,
> commit `83b89e508` na `thr1`; ovde je kopija). Svaki implementacioni tiket nosi svoju punu
> specifikaciju; ovaj dokument je mapa i ugovor koji im je zajednički.

## Odluke (TCKD7YDH3W)

| # | tema | odluka |
|---|---|---|
| 1 | API | **nov API, bez kompatibilnosti** sa vola-spp; potrošači prelaze na `@vol-a/client` |
| 2 | podaci | **čist start**, nema migracije iz vola-spp |
| 3 | stack | jsmemento 1:1: Node 24+, TS 5.9+, pnpm + Turbo, Biome, Vitest, Fastify 5, Drizzle + pg, ioredis, @jsudc/core + @jsudc/server, Commander.js, npm public, MIT |
| 4 | lookups | kopija u jsvola, `@vol-a/lookups`, isti format kao `@memento/lookups` |
| 5 | poslovi | **BullMQ** (Redis); worker je drugi proces iz `@vol-a/server` (`worker.ts`), ista slika |
| 6 | thumbnails | **sharp** → WebP 64/128/256/512 + crop režimi + **prva strana PDF-a** (pdftoppm); bez videa |
| 7 | OCR | v1.0, spawn `tesseract` + `pdftoppm` (binari u slici) |
| 8 | storage | samo lokalni FS, iza `StorageBackend` interfejsa |
| 9 | deploy | standalone kontejner (podman-compose) |
| 10 | scope | sve iz vola-spp + **šifrovani fajlovi** (PIN ili ključ, model thilo Notes) |
| 11 | upload | jedan multipart + **resumable upload u v1.0** |
| 12 | real-time | UDC subscribe preko WebSocket-a u v1.0 |
| 13 | audit | opciona memento integracija (`VOLA_MEMENTO_URL` + `VOLA_MEMENTO_API_KEY`) |
| 14 | examples | `apps/examples` + stage sa read-only demo ključem; hostname traži NON-AI tiket |
| 15 | paketi | `@vol-a/*` na npm; deploy ključ `github_jsvola` traži NON-AI tiket |

## Šifrovanje: usvojeno iz `notes-crypto-for-vola.md` §6

- **Ključ po fajlu (FK)**, nasumičnih 32 B, nikad ponovo korišćen. Sadržaj, izvedenice (thumbnail, OCR) i metapodaci (ime, MIME) su pod FK. Promena PIN-a, recovery, rotacija i crypto-shred menjaju samo umotani FK (`fk_ct`).
- **Tri wrap provider-a nad istim formatom bloba:** `tenant` (at-rest ključ iz `VOLA_KEY_FILE`, HKDF sa `tenant_id`), `keyring` (PIN: Argon2id 64 MiB / t=3 / p=1 + pepper → KEK → MK → FK, recovery ključ, kao Notes) i `caller` (32 B ključ u header-u `X-Vola-Content-Key` po zahtevu, server ga ne čuva; samo server-ka-serveru).
- **Server-side šifrovanje u v1.0.** Format mora da dozvoli `encryption: "client"` kasnije: nonce ne zavisi od serverske tajne, a AAD sadrži samo ono što klijent zna.
- **Segmentni format `JSV` v1:** header (magic, version, segment_size, nonce_prefix 8 B, plaintext_length) i segmenti od 1 MiB. Nonce je `prefix ∥ i`, AAD je `header ∥ file id ∥ i ∥ last`. Range/206 radi u plaintext koordinatama sa konstantnom memorijom, a resumable upload ide po segmentima. `v` se čita i dispečuje.
- **Keyring** je jedan po `(tenant, principal)`; principal je `X-User-Id`. Šifrovan folder je **politika** (podrazumevani keyring), ne poseban ključ.
- **Unlock token:** `token_urlsafe(32)` u Redis-u, klizni TTL (podrazumevano 150 s), header `X-Vola-Unlock`, index set za `drop_all`, `/status` ne klizi, beacon alias `/unlock/close`. MK je u Redis-u umotan pod key fajl.
- **Brute-force i recovery doslovno kao u Notes-u:** tabela 0/0/0/1 s/5 s/30 s×5/1 h pa dupliranje, `SET NX` mutex, `429` čak i za tačan PIN dok traje lock, recovery 8×4 base32 prikazan jednom, normalizacija `0→O 1→I`.
- **Šifrovan fajl:** nema dedup-a (CAS hash = hash šifrata, hash čistog teksta se nikad ne čuva), storage vidi `application/octet-stream`, `is_global_public` je zabranjen, odgovori imaju `no-store` + `nosniff`, `inline` samo za sniff-ovane slike. Worker preskače šifrovane fajlove. Thumbnail i OCR su šifrovani „sibling“ blobovi pod istim FK, napravljeni u zahtevu koji drži ključ.
- **Share šifrovanog fajla** je opt-in „share grant“: FK ponovo umotan pod tajnu `S` iz fragmenta linka (`/vola/s/<id>#<S>`). Opoziv je brisanje reda. Nije moguć u `caller` modu.
- **Greške:** integrity → `409 vola_integrity` (fiksna rečenica); svaki loš ili istekao token → `423 vola_locked`; zaključan keyring → `429` + `Retry-After`. Nikad ime, PIN, ključ ni token u logu, metapodacima, memento događaju ili URL-u.

## Zajednički ugovor API-ja (svi tiketi ga poštuju)

Fastify plugin `volaPlugin` montira sve pod prefiks `/vola` (konfigurabilan); `server.ts` ga montira
standalone. Greške su `{error: {code, message}}`; kodovi su snake_case i stabilni.

- **Auth:** `Authorization: Bearer <key>` ili `X-Api-Key`, WebSocket subprotocol `bearer.<key>` (kao jsmemento). Ključ je `vola_live_…` / `vola_test_…` / `vola_admin_…`; čuva se samo SHA-256. Admin ključ (bez tenant-a) bira tenant preko `X-Tenant-Slug`. `X-User-Id` je principal (atribucija, keyring).
- **Scope-ovi:** `files:read`, `files:write`, `folders:read`, `folders:write`, `shares:write`, `keys:write`, `keyrings:write`, `admin`.
- **Rute (v1):**
  - `GET /vola/health/live|ready`
  - `POST|GET /vola/keys`, `DELETE /vola/keys/:id`
  - `POST /vola/files/:type/:id` (multipart), `PUT /vola/files/:type/:id/slug/:slug`
  - `GET|HEAD /vola/files/:type/:id/:fileId` (Range), `…/path/*`, `…/slug/:slug`, `…/:fileId/info` (+ `ocr` block, `?ocr=full`, 4.2), `…/:fileId/thumb/:size?crop=` (200 ready / 202 generating, 4.1)
  - `PATCH /vola/files/:type/:id/:fileId` (`{folder_path?, is_public?, is_global_public?, filename?}`), `DELETE …/:fileId` (soft), `DELETE …/:fileId/purge`
  - `POST|GET|PATCH|DELETE /vola/folders/:type/:id/*path`
  - `POST /vola/uploads`, `HEAD|PATCH|DELETE /vola/uploads/:uploadId` (tus 1.0 core semantika, implementirana nativno)
  - `POST|GET /vola/shares`, `GET|DELETE /vola/shares/:id`, `GET|HEAD /vola/s/:token[/path/*]` (bez auth-a; 5.1)
  - `GET|HEAD /vola/public/:fileId`
  - `GET /vola/stats/tenant|storage`, `GET /vola/stats/instance/:type/:id`, `GET /vola/instance-types`, `GET /vola/lookups`
  - `POST /vola/admin/transfer`
  - `/vola/keyrings…` (faza 6.2)
  - `/vola/udc/*` (`@jsudc/server` plugin) i `GET /vola/udc/subscribe` (WS subscribe; `@jsudc/server` 0.26 (kao ni 0.2 i 0.3) nema transport za `capabilities.subscribe`, pa je transport vola-in, `docs/REALTIME.md`)
- **Tabele** imaju prefiks `vola_`. Drizzle migracije su u gitu (`packages/server/drizzle`).

## Faze i tiketi

Redom, jedan runner, na jsvola worktree-u. Brojevi su `<faza>.<deo>`; svaki tiket nabraja od čega zavisi.

| # | tiket | suština |
|---|---|---|
| 1.1 | TCKW73Q7EJ | Scaffold monorepo, compose, Dockerfile, CI, health, config |
| 1.2 | TCKMP7M57K | Tenant, API ključevi, auth, scope-ovi, CLI, `/vola/keys` |
| 2.1 | TCK5HPYMY2 | CAS storage, streaming upload, download sa Range/HEAD, slug, soft delete, purge |
| 2.2 | TCKM5DHJTH | Folderi, move, verzije, visibility, `/vola/public` |
| 2.3 | TCKNPKC9XY | Resumable upload (`/vola/uploads`) |
| 3.1 | TCKUHMFRRQ | `@vol-a/lookups`, UDC kolekcija `files`, instance-types |
| 3.2 | TCKFQMCFDT | Real-time: UDC subscribe preko WebSocket-a |
| 4.1 | TCKXQCJ2YY | BullMQ worker, processing jobs, thumbnails (slike + PDF) |
| 4.2 | TCKPK3YTKR | OCR (tesseract + pdftoppm), `vola_file_metadata` |
| 5.1 | TCKKQHMDJT | Share linkovi + statistika |
| 5.2 | TCK59T5P65 | Admin transfer + memento audit |
| 6.1 | TCKK5UTHJX | Šifrovanje I: format `JSV`, FK, `tenant` provider, šifrovan upload/download/Range |
| 6.2 | TCKFT692JH | Šifrovanje II: keyring (PIN), unlock, brute-force, recovery, reset, šifrovani folderi |
| 6.3 | TCKQ7JWCRJ | Šifrovanje III: `caller` provider, šifrovan resumable, šifrovani thumbnail/OCR, share grant |
| 7.1 | TCKX7RMHKF | `@vol-a/client` SDK |
| 7.2 | TCK9NUHWW6 | `@vol-a/react` |
| 8.1 | TCKKR2PUDE | `apps/examples` + stage compose |
| 8.2 | TCKT9JUU59 | Dokumentacija + npm release |
| 9.1 | TCKQQ7PD5C | `apps/website`: prezentacioni sajt (Astro + Starlight) na `stage.vol-a.com`, `deploy/website/stage.sh`; examples samo na `examples.stage.vol-a.com` |
| 9.2 | TCKCKM59YF | Produkcija I: `vol-a.com` je prezentacioni sajt (`apps/website`) na VM-u `digitalcube-production-websites` (edge `hetzner2`), `deploy/website/prod.sh` i `deploy/website/nginx/vol-a.com.conf`; „coming soon“ vhost sačuvan kao `vol-a.com.coming-soon` |
| 9.3 | TCKWJCYTYU | Produkcija II: `examples.vol-a.com` je examples stack nativno na istom VM-u (bez kontejnera): systemd user unit-i `vola-prod` i `vola-prod-worker`, PostgreSQL 18 i Redis sa VM-a, `deploy/examples/prod.sh`, `deploy/examples/nginx/examples.vol-a.com.conf`; `EXAMPLE_URL` default na produkciju, `vol-a.com` ponovo deployovan |
| 10.1 | TCKPFK56W2 | Release `v1.0.0`: merge na `main`, CHANGELOG, tag, slika `ghcr.io/digital-cube/jsvola:1.0.0` i GitHub release (npm preskočen, nije bilo `NPM_TOKEN`) |
| 10.3 | TCKRMHJ9HJ | npm scope `@vola` → `@vol-a` (organizacija `vol-a`; `vola` je zauzet), verzija `1.0.1`, tag `v1.0.1` (npm opet preskočen, nije bilo `NPM_TOKEN`); tutorijal i video tiketi na novim imenima |
| 11.1–11.4 | TCKXKRRF3Y, TCK93PXDDR, TCKHJE99TW, TCKC6FYCUY | SQLite kao opcija baze: jedan dialect seam (`db/dialect.ts`), SQLite fajl (jedan server proces), OCR i OCR pretraga na SQLite (FTS5, worker na istom hostu), vodič [SQLITE.md](SQLITE.md) |
| 11.5 | TCK22QUN5X | Release `v1.1.0` (SQLite, minor: API se samo proširuje; `DatabaseHandle`/`Database` za ugrađeni server menjaju tip, u CHANGELOG-u pod *Breaking for code that embeds the server*, a pošto `@vol-a/*` dotad nisu bili na npm, ostaje minor): fast-forward `jsvola` → `main`, tag, slike `ghcr.io/digital-cube/jsvola:1.1.0` / `1.1` / `1` / `latest` i GitHub release; npm samo uz `NPM_TOKEN` (TCK2J3WUWW) |
| 11.6 | TCKK65FFMJ | Release `v1.1.1`, prvo izdanje na npm: `@jsudc/*` 0.3, `pnpm test:full`, footer sa izdanjem i build-om, produkcija `vol-a.com` i `examples.vol-a.com`; merge `jsvola` → `main`, tag, slika `ghcr.io/digital-cube/jsvola:1.1.1`, GitHub release i šest `@vol-a/*` paketa na npm (`NPM_TOKEN` iz TCK2J3WUWW); oba sajta ponovo deployovana sa `main` |
| 12.1 | TCKXRCP96M | Token pristupa vezan za REDOVE fajlova (ne za sadržaj): opseg `access:grant`, `POST`/`DELETE /access-tokens`, tabela `vola_access_token` (oba dijalekta), token čita samo `GET|HEAD …/:fileId` i `…/thumb/:size`; `VOLA_FILE_DOWNLOADED` uz `VOLA_AUDIT_DOWNLOADS`; `@vol-a/client` na tokenu (`accessToken`, `getAccessToken`, `accessTokens.create/revoke`); testovi koji zaključavaju adresiranje po sadržaju; verzija `1.2.0` (bez objavljivanja) |
| 13.1 | TCKJMTFEJ6, TCKTNRHKNY, TCKTJDUJDR | Izdanje `1.3.0` (tag `v1.3.0` na `6aad4a9`, 2026-12-12; šest `@vol-a/*` paketa na npm): `@jsudc/*` 0.16.0 (bili 0.3.x), peer opseg `@vol-a/react` `^0.16.0` (0.2 i 0.3 se više ne prihvataju), `mutate_many` traži `files:write`, Node 26 LTS za build, CI i sliku (`engines.node` ostaje `>=24`; testovi na Node 24 i 26) |
| 13.2 | TCKMM55YND, TCKDRTNJFD | Izdanje `1.4.0`, priprema na grani `jsvola`: `@jsudc/*` 0.19.0 (bili 0.16.0; prvo pripremljeno na 0.18.0, pa pre objave podignuto na 0.19.0), peer opseg `@vol-a/react` `^0.19.0` (0.16 se više ne prihvata), verzija `1.4.0` u svim paketima, CHANGELOG, tutorijal na 0.19 sa `@vol-a/*` 1.4.0 tarball-ima; bez izmene koda vola (0.17 i 0.18 diraju samo planner i kanban, 0.19 dodaje opcije view-a i data view-a koje `files` ne koristi). Tag `v1.4.0` postoji na `9fb5cc0`, ali izdanje nije stiglo na npm: Release run je pao na arm64 slici pod QEMU-om, pa su GitHub release i objava preskočeni (npm `latest` je ostao 1.3.0); sve iz 1.4.0 izlazi u 1.5.0 |
| 13.3 | TCKTN5P726, TCKFN9CTEX, TCKF3E9NCK | Izdanje `1.5.0`, priprema na grani `jsvola`: `@jsudc/*` 0.21.0 (bili 0.19.0), peer opseg `@vol-a/react` `^0.21.0` (0.19 i 0.16 se više ne prihvataju), verzija `1.5.0` u svim paketima, CHANGELOG, tutorijal na 0.21 sa `@vol-a/*` 1.5.0 tarball-ima; bez izmene koda vola (0.20 i 0.21 su aditivni). Novo na žici: akcija `distinct` iz `@jsudc` 0.20 (`POST /vola/udc/distinct`, `files:read`; `menu` odgovara, `files` odbija sa `unsupported_op`). U izdanju su i arm64 slika na arm64 runner-u, `tesseract` sa jednim OpenMP thread-om i E2E čekanje sličice po uslovu. Objavljeno: tag `v1.5.0`, npm |
| 13.4 | TCKUHCDMX6 | Izdanje `1.6.0`, priprema na grani `jsvola`: `@jsudc/*` 0.25.0 (bili 0.21.0), peer opseg `@vol-a/react` `^0.25.0` (0.21 se više ne prihvata), verzija `1.6.0` u svim paketima, CHANGELOG, tutorijal na 0.25 sa `@vol-a/*` 1.6.0 tarball-ima; bez izmene TypeScript koda paketa (0.22 do 0.25 su aditivni, `@jsudc/server` je isti kod, ništa novo na žici); `@vol-a/react/styles.css` definiše `--color-border-strong`, koju `@jsudc/react/styles.css` od 0.24 čita a ne definiše (ivica dugmeta Filter). U izdanju je i ispravka sajta sa primerima: polje za ključ zadržava ono što je uneto čim se forma pojavi (test koji je zbog toga povremeno padao obojio je CI na `main` u crveno). Objavljeno: tag `v1.6.0`, npm |
| 13.5 | TCK6EE76KY | Izdanje `1.7.0`, priprema na grani `jsvola`: `@jsudc/*` 0.26.0 (bili 0.25.0), peer opseg `@vol-a/react` `^0.26.0` (0.25 se više ne prihvata), verzija `1.7.0` u svim paketima, CHANGELOG, tutorijal na 0.26 sa `@vol-a/*` 1.7.0 tarball-ima; bez izmene koda vola (0.26 dira samo planner iz `@jsudc/react`, koji vola ne koristi; `@jsudc/core` i `@jsudc/server` su isti kod, ništa novo na žici). `--color-border-strong` u `@vol-a/react/styles.css` ostaje: `@jsudc/react/styles.css` 0.26 je i dalje čita a ne definiše (TCKR2FCXEK). Merge u `main`, tag, npm i deploy idu posle pregleda |

NON-AI: TCK3X3K3UM (deploy ključ `github_jsvola`), TCK9D5KENM (stage hostname, DNS i `.env` za examples), TCK2J3WUWW (npm organizacija `vol-a` sa scope-om `@vol-a`, jer je `vola` zauzet; `NPM_TOKEN`; tag `v1.0.0`).

Stanje (2026-11-16): `main` = tag `v1.1.1`, svi paketi i slika su na `1.1.1`. Od 1.1.1 su `@vol-a/core`, `lookups`, `server`, `client`, `react` i `cli` na npm (TCK2J3WUWW dao je `NPM_TOKEN`); 1.0.0, 1.0.1 i 1.1.0 postoje samo kao tagovi, slike i GitHub release-ovi. `vol-a.com`, `stage.vol-a.com` i produkcioni examples su posle izdanja ponovo izgrađeni sa `main` (TCKK65FFMJ).

## Stage (2026-11-02)

Faze 1–8 su spojene u `main` i podignute: `https://stage.vol-a.com` (edge `hetzner4` → VM `igor.digitalcube.work`,
checkout `/home/digital/sites/stage.vol-a.com`, compose projekat `jsvola-stage`). Detalji i postupak za redeploy su u
komentaru na TCK9D5KENM. Posle 9.1 `stage.vol-a.com` je prezentacioni sajt, a examples ostaje samo na `examples.stage.vol-a.com`.
Od 9.2 (TCKCKM59YF, 2026-11-16) isti sajt je i produkcija: `https://vol-a.com` gradi `deploy/website/prod.sh` na VM-u
`digitalcube-production-websites` (edge `hetzner2`, `/home/digital/sites/vol-a.com`); examples na produkciji je „Produkcija II“ (TCKWJCYTYU): od 9.3 `https://examples.vol-a.com` gradi `deploy/examples/prod.sh`
na istom VM-u (`/home/digital/sites/examples.vol-a.com`, systemd user unit-i, PostgreSQL i Redis sa VM-a), a `vol-a.com` linkuje na njega.

2026-11-15 (TCKHJFU2P3): oba stage sajta su na `v1.1.0` — `main` u `92179c3` (merge, isto stablo kao tag `a71f7a9`).
`stage.vol-a.com` je `releases/92179c3` (stranice za SQLite, changelog 1.1.0); `examples.stage.vol-a.com` je slika
`localhost/jsvola-stage:latest` izgrađena iz `92179c3`, i dalje na PostgreSQL-u (isti volume, nijedna nova migracija:
1.1.0 ne menja PostgreSQL šemu). Pre toga `pg_dump` u `/home/digital/sites/backups/examples.stage.vol-a.com/` i
prethodna slika kao `localhost/jsvola-stage:pre-1.1.0-bad0090`. Smoke test kroz javni hostname (health, demo paket,
upload, Range, thumbnail, share, šifrovani fajl, OCR pretraga `plainto_tsquery`, real-time u drugom tabu) i
`packages/e2e` sa `VOLA_E2E_URL` su prošli.
