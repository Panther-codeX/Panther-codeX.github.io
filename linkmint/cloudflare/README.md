# LinkMint on Cloudflare

This directory contains the production Cloudflare Workers runtime for LinkMint. The live site is **https://www.ogmail.tech**. The zone apex `ogmail.tech` was deliberately left unchanged. The Worker is `linkmint-ogmail-prod`, with dedicated D1 database `linkmint-prod` (`DB`) and KV namespace `LinkMint Preview Images` (`MEDIA`). It does not bind or modify the unrelated `curly-term-147c` Worker or `ali-gmail-db` database.

## Build and deploy

From the repository root, install the existing lockfile dependencies and bundle the Worker:

```sh
pnpm install --frozen-lockfile
pnpm exec esbuild cloudflare/worker.js --bundle --platform=browser --format=esm --target=es2022 --minify --legal-comments=none --outfile=cloudflare/worker.bundle.js
```

The bundle is uploaded as a module Worker. `cloudflare/wrangler.toml` identifies the Worker, D1 binding, and KV binding; for a future CLI deployment, authenticate to the correct Cloudflare account and use `wrangler --config cloudflare/wrangler.toml deploy`. Production secrets are managed in Cloudflare, not in this repository. Never commit secret values or local credential files. The deployed custom domain is `www.ogmail.tech` only; do not attach the zone apex.

The current production Worker was deployed through Cloudflare's API and verified at `https://www.ogmail.tech`: the landing page and `/api/health` both returned HTTP 200, with health reporting Cloudflare D1 and KV. The source is maintained in this repository under `cloudflare/`; the live service is hosted by the Cloudflare Worker, not GitHub Pages.

## Database and storage

`schema.sql` defines the SQLite/D1 tables for accounts, links, continuation events, and ad settings. The current runtime stores preview images (JPEG, PNG, or WEBP; maximum 5 MiB) in the dedicated KV namespace and serves them from the Worker under `/media/`. KV is being used because R2 is not enabled in the connected account. It is suitable for the current low-volume 5 MiB image path, but it is not a drop-in replacement for a purpose-built object store at higher upload volumes; enable R2 and migrate keys before scale requires it.

D1 stores link metadata and analytics. KV also supplies a best-effort request rate counter; the uniqueness key and D1 rows are used to avoid recording repeated visits in a 15-minute window. Country is read only from Cloudflare's request location metadata and is not presented as a precise user location.

## Authentication and account provisioning

Manus OAuth is not part of this Worker. It uses a username-or-owner-email/password login with a 12-character minimum and a signed, seven-day secure session cookie. Public self-signup is disabled. The initial admin account has been provisioned in production. Public self-signup and the one-time owner setup endpoint are now disabled. Only the owner can create client accounts and assign each client a username and password; clients cannot create accounts themselves. Production setup codes and secrets are stored in Cloudflare and must never be committed.

The previous Manus database was inspected using read-only counts: one user row, zero links, zero click events, and zero ad-settings rows. The old account email did not match the connected Cloudflare account identity, so the identity was deliberately not imported or reassigned. No user link or analytics records existed to transfer. The legacy Manus project and database remain unchanged.

## Features and operational caveats

The Worker supports sign-in, owner-provisioned client accounts, owned link create/list/edit/pause/delete, aliases, expiry and click limits, image uploads with byte-signature checks, server-rendered Open Graph/Twitter metadata, crawler exclusion, human disclosure and Continue, per-link monetization, admin-only ad placement/countdown settings, QR SVG generation, privacy-aware event summaries, and privacy/terms pages. Ad revenue is explicitly unavailable because no reporting integration is configured.

The redirect and page flows re-check a link before sending a visitor to its validated HTTP(S) destination. KV-based rate limiting is eventually consistent, so it should not be treated as a strict abuse-prevention boundary. The analytics store coarse metadata and rotating keyed visitor pseudonyms; the site owner should review the included privacy text before commercial use.
