# LinkMint on Cloudflare

This directory contains the Cloudflare Workers runtime for `www.ogmail.tech`. It is separate from the legacy Manus Express/tRPC runtime so the existing Manus project remains intact. The Worker is intended to use only the dedicated resources listed in `wrangler.toml`: D1 database `linkmint-prod` and KV namespace `LinkMint Preview Images`. It does not bind the existing `curly-term-147c` Worker or `ali-gmail-db` database.

## Build and deploy

From the repository root, install the existing lockfile dependencies and bundle the Worker:

```sh
pnpm install --frozen-lockfile
pnpm exec esbuild cloudflare/worker.js --bundle --platform=browser --format=esm --target=es2022 --outfile=cloudflare/worker.bundle.js
```

The Worker module imports the repository's existing `qrcode` package and is built into one module before upload. `cloudflare/wrangler.toml` identifies the Worker, D1 binding, and KV binding; use `wrangler --config cloudflare/wrangler.toml deploy`. The production hostname is only `www.ogmail.tech`; never attach the zone apex `ogmail.tech`.

For a future deployment using Wrangler, authenticate to the same Cloudflare account, then create/set `SESSION_SECRET`, `ADMIN_SETUP_CODE`, and `OWNER_EMAIL` with `wrangler secret put` before running `wrangler deploy`. The setup code should be a fresh random value and shared privately with the site owner, not committed to Git. Keep the owner email and session secret out of source control. The actual API-driven deployment can also be performed through Cloudflare account tooling without placing credentials in this directory.

## Database and storage

`schema.sql` defines the SQLite/D1 tables for accounts, links, continuation events, and ad settings. The current runtime stores preview images (JPEG, PNG, or WEBP; maximum 5 MiB) in the dedicated KV namespace and serves them from the Worker under `/media/`. KV is being used because R2 is not enabled in the connected account. It is suitable for the current low-volume 5 MiB image path, but it is not a drop-in replacement for a purpose-built object store at higher upload volumes; enable R2 and migrate keys before scale requires it.

D1 stores link metadata and analytics. KV also supplies a best-effort request rate counter; the uniqueness key and D1 rows are used to avoid recording repeated visits in a 15-minute window. Country is read only from Cloudflare's request location metadata and is not presented as a precise user location.

## Authentication transition

Manus OAuth is not part of this Worker. It uses a new username-or-owner-email/password login with a 12-character minimum and a signed, seven-day secure session cookie. Public self-signup is disabled. The configured owner email can claim the initial admin role once, with the one-time `ADMIN_SETUP_CODE`. The code is stored as a Worker secret, not in this repository. After owner setup, only the owner can create client accounts and assign each client a username and password; clients cannot create accounts.

The old Manus database was inspected using read-only counts: one user row, zero links, zero click events, and zero ad-settings rows. The old account email did not match the connected Cloudflare account identity, so the identity was deliberately not imported or reassigned. No user link or analytics records existed to transfer. The legacy Manus project and database remain unchanged.

## Features and operational caveats

The Worker supports account signup/sign-in, owned link create/list/edit/pause/delete, aliases, expiry and click limits, image uploads with byte-signature checks, server-rendered Open Graph/Twitter metadata, crawler exclusion, human disclosure and Continue, per-link monetization, admin-only ad placement/countdown settings, QR SVG generation, privacy-aware event summaries, and privacy/terms pages. Ad revenue is explicitly unavailable because no reporting integration is configured.

The redirect and page flows re-check a link before sending a visitor to its validated HTTP(S) destination. KV-based rate limiting is eventually consistent, so it should not be treated as a strict abuse-prevention boundary. User registration is unverified by email, so review a production identity/email-verification integration before promoting this public signup system for high-risk use. The analytics store coarse metadata and rotating keyed visitor pseudonyms; the site owner should review the included privacy text before commercial use.
