# LinkMint Cloudflare Deployment Export

This folder is the non-secret export of the production Cloudflare Worker configuration for `https://www.ogmail.tech`.

## Production Worker

- Worker name: `linkmint-ogmail-prod`
- Entrypoint: `worker.bundle.js`
- Readable source: `worker.js`
- Compatibility date: `2026-12-03`
- Compatibility flag: `nodejs_compat`
- Production hostname: `www.ogmail.tech`

## Uploaded files

- `worker.js`: readable Worker source, inline dashboard HTML/CSS/JS, authentication, APIs, redirects, previews, image handling, QR generation, and analytics.
- `worker.bundle.js`: bundled/minified ES module uploaded to Cloudflare.
- `schema.sql`: D1 schema for users, short links, click events, and ad settings.
- `wrangler.toml`: Worker, D1, and KV binding configuration.
- `README.md`: Cloudflare runtime notes.
- `CLOUDFLARE_DEPLOYMENT_EXPORT.md`: this export manifest.

## Resource bindings

| Worker binding | Type | Production resource |
| --- | --- | --- |
| `DB` | D1 | Database `linkmint-prod`; ID `9f03c0c2-6510-4fdb-bd6a-02d9cc74fdf1` |
| `MEDIA` | KV namespace | ID `c0af4fb458c9463a8791bb6af93c6d25` |

The KV namespace stores uploaded social-preview images under the `img/` key prefix and supports the current best-effort rate counter path.

## Cloudflare secret bindings

The following secret names are required in production. Their values are intentionally not included in this export:

- `ADMIN_SETUP_CODE`
- `OWNER_EMAIL`
- `SESSION_SECRET`

Never commit secret values, database dumps, session cookies, or user-uploaded files.

## Production behavior included

- Public signup disabled.
- Admin-only client account creation and deletion.
- Admin display label `Admin Panel` instead of visible owner email.
- Password changes requiring the old password and confirmation.
- Short-link aliases, expiry, click limits, edit, pause, and deletion.
- Direct human `303` redirects.
- Crawler-only social metadata responses.
- Social preview image uploads and KV serving.
- QR SVG generation for existing links.
- Account-scoped analytics and today/yesterday history.
- Admin-only reset of admin-owned click counts and event history.
- Link deletion cleanup for click events and images.
- Client deletion cleanup for linked data and images.

## Build command

Run from the `linkmint/` directory:

```sh
pnpm install --frozen-lockfile
pnpm exec esbuild cloudflare/worker.js \
  --bundle \
  --platform=browser \
  --format=esm \
  --target=es2022 \
  --minify \
  --legal-comments=none \
  --outfile=cloudflare/worker.bundle.js
pnpm check
pnpm test
```

## Deployment warning

A deployment must preserve both resource bindings and the existing secret bindings. Replacing the Worker without `DB`, `MEDIA`, or the three secrets will make authentication, links, analytics, or image previews fail.

The production D1 database and KV namespace are live resources. This package contains configuration identifiers and code, not a production data backup.
