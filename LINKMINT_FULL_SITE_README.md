# LinkMint / www.ogmail.tech — Full Site README

## 1. Project overview

LinkMint is a Cloudflare Worker-based branded short-link service for **https://www.ogmail.tech**. It creates short URLs, serves social-preview metadata and uploaded images, redirects human visitors directly to validated destinations, generates QR codes, and provides privacy-conscious click analytics.

The production runtime is the Cloudflare Worker **`linkmint-ogmail-prod`**. The application source and deployment configuration are maintained in `linkmint/cloudflare/`. The rest of the repository contains the initialized application structure, shared types, tests, migrations, and project configuration.

This README describes the current production architecture and the behavior implemented in the deployed Worker.

## 2. Production architecture

| Component | Production value |
| --- | --- |
| Public site | `https://www.ogmail.tech` |
| Worker | `linkmint-ogmail-prod` |
| Worker entrypoint | `linkmint/cloudflare/worker.bundle.js` |
| Human short-link behavior | Direct HTTP `303` redirect to the validated destination |
| Database | Cloudflare D1 database `linkmint-prod` |
| D1 binding | `DB` |
| Preview image storage | Cloudflare KV namespace |
| KV binding | `MEDIA` |
| Database schema | `linkmint/cloudflare/schema.sql` |
| Worker configuration | `linkmint/cloudflare/wrangler.toml` |

The production site is hosted by Cloudflare Workers. GitHub Pages is not the full-stack runtime and cannot run the Worker API or D1 database by itself.

## 3. Main features

### Authentication and account provisioning

- Public signup is disabled.
- Only the site owner/admin can create client accounts.
- Clients sign in with the username and password shared by the owner.
- Admins and clients can change their password after entering the current password.
- Passwords are stored as salted hashes; existing passwords cannot be recovered from the database.
- Password inputs include visibility controls in the deployed UI.
- The admin dashboard displays the friendly label **“Admin Panel”** instead of exposing the owner email in the visible workspace UI. The actual owner email remains available internally for authentication and is not changed by this display-only label.

### Short links

- Create a short link with a random code or a custom alias.
- Destination URLs must use `http://` or `https://`.
- Edit destination, alias, title, description, expiry, click limit, and monetization settings.
- Pause or reactivate links.
- Delete a link from the dashboard.
- Deleting a link also deletes its click events and uploaded preview image.
- Link ownership is enforced at the API level.
- Expiry dates and maximum continuation limits are checked when a link is visited.

### Direct redirects

Human visitors are redirected directly to the validated destination with HTTP `303`. There is no intermediate “Continue to destination” page for normal human clicks, and a click does not require permission from the visitor.

Recognized preview crawlers receive metadata HTML instead of being redirected, so social platforms can read the title, description, canonical URL, and preview image. Crawler requests do not count as human visits.

### Social preview images

- JPEG, PNG, and WEBP uploads are supported.
- Uploads are limited to 5 MiB.
- Large browser uploads are compressed client-side to approximately 1200 px maximum side and JPEG quality `.78` when compression is beneficial.
- Uploaded images are stored in the `MEDIA` KV namespace.
- Preview metadata includes `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:alt`, and `twitter:image`.
- Social networks may cache old cards; a new alias or platform cache refresh may be required when testing metadata changes.

### QR codes

The dashboard provides a QR link for every existing short link. QR generation works for paused or expired records as well; scanning the QR code still follows the link’s current availability rules.

### Analytics and click history

Analytics are account-scoped. A client can see only events belonging to links owned by that client. The owner/admin sees only events for admin-owned links through the normal analytics API; client data remains separated.

The Analytics page includes:

- Today’s date and click records.
- Yesterday’s date and click records.
- Per-link today and yesterday totals.
- A Today/Yesterday filter.
- A per-link filter.
- Detailed event time, link code, device, browser, and referrer.
- Aggregate daily, browser, device, and top-link views.
- A maximum of 500 detailed history rows per filtered request.

The admin settings page also has **“Reset all counts to 0”**. This owner-only action:

1. Deletes click-event history for admin-owned links.
2. Sets the `short_links.clicks` values for admin-owned links to zero.
3. Keeps links, aliases, destinations, expiry settings, QR links, and images intact.
4. Does not reset or delete client histories.
5. Requires a browser confirmation because the history deletion cannot be undone.

## 4. Admin dashboard

The admin-only area contains:

- Client account creation.
- One-time display of the newly entered client password.
- Client list and link counts.
- Full client deletion.
- Ad placement and countdown settings.
- Admin-owned analytics reset.

Deleting a client removes the user account, linked short links, click events through database cascades, and uploaded images through KV cleanup. The action is irreversible.

## 5. API route summary

### Public routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/` | `GET` | Login or authenticated dashboard |
| `/:code` | `GET` | Social-preview HTML for crawlers or direct `303` redirect for humans |
| `/media/:key` | `GET` | Serve an uploaded preview image from KV |
| `/api/health` | `GET` | Worker, D1, and KV health check |
| `/api/login` | `POST` | Username/email and password login |
| `/api/logout` | `POST` | Clear the secure session cookie |
| `/api/qr?code=...` | `GET` | Generate an SVG QR code for an existing link |
| `/api/ad/:code` | `GET` | Serve the configured sandboxed ad placement when enabled |
| `/privacy` | `GET` | Privacy page |
| `/terms` | `GET` | Terms page |

### Authenticated routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/me` | `GET` | Current account and role |
| `/api/links` | `GET` | List links owned by the current account |
| `/api/links` | `POST` | Create an owned short link |
| `/api/links/:id` | `PATCH` | Edit or pause an owned link |
| `/api/links/:id` | `DELETE` | Delete an owned link, events, and image |
| `/api/image` | `POST` | Upload a social-preview image |
| `/api/analytics` | `GET` | Account-scoped aggregate analytics |
| `/api/history` | `GET` | Today/yesterday detailed account-scoped history |
| `/api/account/password` | `POST` | Change password using the current password |

### Admin-only routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/admin/clients` | `GET` | List client accounts |
| `/api/admin/clients` | `POST` | Create a client account |
| `/api/admin/clients/:id` | `DELETE` | Fully delete a client and associated data |
| `/api/admin/settings` | `GET` | Read ad placement settings |
| `/api/admin/settings` | `POST` | Update ad placement settings |
| `/api/admin/analytics/reset` | `POST` | Delete admin-owned event history and set admin-owned link counts to zero |

All protected routes return an authorization error when the session is missing. Admin routes also reject non-admin users.

## 6. Database model

The D1 schema is in `linkmint/cloudflare/schema.sql`.

### `users`

Stores account IDs, login identifiers, salts, password hashes, roles, and creation timestamps. Roles are `admin` and `user`.

### `short_links`

Stores owner ID, short code, destination, title, description, image key, enabled state, monetization flag, expiry, click limit, click counter, and timestamps. The owner foreign key cascades when a client is deleted.

### `click_events`

Stores link ID, coarse device and browser family, referrer host, optional country metadata, a rotating visitor pseudonym, a deduplication window bucket, and timestamp. Raw IP addresses are not stored.

### `ad_settings`

Stores the administrator-controlled ad placement flag, countdown seconds, placement HTML, and update timestamp.

## 7. Source tree

Important files:

```text
linkmint/
├── cloudflare/
│   ├── worker.js              # readable Worker source and inline dashboard UI
│   ├── worker.bundle.js       # production ES module bundle
│   ├── schema.sql             # Cloudflare D1 schema
│   ├── wrangler.toml          # Worker name and DB/KV bindings
│   └── README.md              # Cloudflare-specific notes
├── drizzle/                   # initialized application migrations/schema
├── server/                    # initialized application server and tests
├── shared/                    # shared types and constants
├── package.json
├── pnpm-lock.yaml
├── TODO.md
└── README.md
```

The Cloudflare Worker is the production runtime for `www.ogmail.tech`. The initialized React/Express/Drizzle files remain part of the repository but are not the deployed Cloudflare Worker entrypoint.

## 8. Local validation and Worker build

From `linkmint/`:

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

The current validation suite passes type checking and **8/8 tests**.

For a normal Wrangler deployment, authenticate to the correct Cloudflare account and use:

```sh
wrangler --config cloudflare/wrangler.toml deploy
```

Production deployment must preserve the D1 binding `DB`, KV binding `MEDIA`, and the existing Cloudflare secrets. The current deployment was performed through the Cloudflare API.

## 9. Cloudflare bindings and secrets

The public configuration contains resource identifiers for the D1 and KV bindings. Secret values must never be committed or included in a source archive.

Expected production secret names:

- `ADMIN_SETUP_CODE`
- `OWNER_EMAIL`
- `SESSION_SECRET`

The secret values are managed inside Cloudflare. They are not included in this repository, README, or ZIP packages.

## 10. Security and privacy notes

- Public signup is disabled.
- Passwords are salted and hashed.
- Sessions use a signed secure cookie with a limited lifetime.
- Link ownership is checked on every account-scoped query and mutation.
- Admin-only actions are role checked server-side.
- Destination URLs are restricted to HTTP(S).
- Preview crawler traffic is separated from human click traffic.
- Raw visitor IPs are not stored.
- Analytics are coarse and should be reviewed against the site owner’s privacy obligations before commercial use.
- Ad placement HTML is sandboxed and should only contain provider-approved code.
- The application does not calculate or claim ad earnings without a genuine reporting integration.
- KV rate limiting is eventually consistent and is not a complete abuse-prevention boundary.

## 11. Operational notes

Social preview platforms cache metadata. If an updated image does not appear immediately, test the URL with a fresh alias or use the platform’s official cache debugger where available.

The custom hostname is `www.ogmail.tech`. The zone apex `ogmail.tech` is intentionally not attached by this Worker configuration. A custom alias means the path segment after the domain, for example:

```text
https://www.ogmail.tech/my-custom-alias
```

A separate custom domain requires DNS and Cloudflare custom-domain configuration; it is not the same as a short-link alias.

## 12. Repository and deployment history

The repository is:

```text
Panther-codeX/Panther-codeX.github.io
```

The current implementation includes admin-only client provisioning, image social previews, direct redirects, QR generation, password management, client/link deletion, account-scoped history, admin display labeling, and admin analytics reset.

Before commercial launch, review the privacy text, terms, abuse handling, destination policy, image retention policy, and ad-network compliance requirements.
