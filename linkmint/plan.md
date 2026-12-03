# LinkMint — Implementation Plan

## Product and architecture

LinkMint will be a real, server-backed URL shortener and link-management application, built on the initialized Webdev `web-db-user` starter: React + TypeScript + Vite, Express, tRPC, Drizzle ORM, and the managed MySQL-compatible database. This intentionally follows the platform's provisioned stack rather than the brief's preferred Next.js/PostgreSQL pair: the managed resource is MySQL-compatible, while changing frameworks or selecting an unprovisioned PostgreSQL service would discard the working auth, server, database, deployment, and storage integration. The data layer will use Drizzle's MySQL schema and committed migrations.

Authentication will preserve the starter's real Manus OAuth and validated application sessions. Authenticated link ownership will be enforced in server procedures; the project owner is the admin, and admin-only procedures will protect advertisement placements and site settings. The existing idle-aware database connection pool is to be preserved. User-uploaded social images will be checked on the server and uploaded to the platform's durable public asset storage using a server-authorized presign flow; random immutable object keys and their stable public storage paths will be recorded with link metadata.

Short-link resolution will be implemented by Express before the SPA fallback. For valid link codes, the server will return crawler-readable HTML containing the stored Open Graph and Twitter metadata, canonical short URL, and accurate destination/redirect disclosure. Recognized preview bots will receive metadata without a click event or ad flow. Real browsers will see the branded interstitial, with an honest configured countdown and explicit Continue action. Unknown or ambiguous user agents must not be treated as authenticated traffic or allowed to bypass normal resolution; the fallback remains a safe metadata/landing response, not a forced ad click. Continue will use a server-validated link code/token and re-check status, expiry, and click limit before redirecting to a validated HTTP(S) destination. Link management will provide secure random codes, aliases, CRUD/enable/expiry/click-limit controls, image and metadata updates, sharing, QR codes, and search.

The analytics model will record legitimate redirect/interstitial activity separately from recognized crawler requests, with rate limiting and duplicate protection, and provide available aggregates by time, link, device, browser, referrer, and country only when reliably supplied. Privacy-conscious identifiers will be scoped and hashed; no ad impressions or clicks will be fabricated. Advertisement placements and countdown settings will be editable only by the owner/admin. User-authorized ad snippets may run only in their configured placement; they will never be click-gated or used to simulate traffic. The dashboard will show actual recorded link visits. Earnings will be absent/unavailable until a genuine ad-network reporting source is configured; ad snippet display alone is not an earnings feed.

## User experience and design

**Design Movement:** Contemporary editorial SaaS, balancing a precise data console with a calm, approachable link-creation workspace.

**Core Principles:** Make link creation immediate; make every redirect transparent; surface analytics without overstating certainty; keep administrative power clearly separated from routine link actions.

**Color Philosophy:** A warm, light neutral canvas provides focus for dense data; deep ink text and a distinctive mint-green accent signal trustworthy movement and successful links. Restrained violet is reserved for analytical highlights, not error or safety states.

**Layout Paradigm:** A persistent narrow left navigation anchors a spacious, left-aligned work area. The dashboard pairs a compact KPI rail with a dominant traffic visualization and a practical recent-links table; creation uses a focused split workspace with live preview alongside its form.

**Signature Elements:** A custom mint-link glyph formed from two offset rounded loops; a subtle mint-to-teal progress trace; compact domain/code chips that visually distinguish destination from short URL.

**Interaction Philosophy:** Forms validate inline, asynchronous actions show progress and recoverable errors, and copy/share/QR actions give immediate feedback. Countdown pages clearly explain why a visitor is waiting and never require an ad click.

**Animation:** Short, low-amplitude transitions for navigation, feedback, and chart entry; honor reduced-motion preferences. No motion that delays access or obscures ad disclosures.

**Typography System:** Use a clean, readable sans-serif hierarchy with semibold display headings and tabular numerals for metrics; preserve legible body sizing and strong contrast in light and dark themes.

**Brand Essence:** Trustworthy short links with transparent monetization and useful analytics; personality: precise, calm, candid.

**Brand Voice:** Headlines are specific and outcome-led; calls to action state exactly what happens. Examples: “One link. A clearer picture.” “Shorten, preview, and track—without hiding the destination.”

**Wordmark & Logo:** A custom two-loop mint glyph paired with a compact LinkMint wordmark, usable as an icon and full lockup.

**Signature Brand Color:** Mint green, used sparingly for the primary action, link glyph, and positive metrics.

## Project structure

- `client/src/pages/` — dashboard, links, link creation/editing, analytics, settings, interstitial, and policy pages.
- `client/src/components/` — responsive application shell, navigation, shared forms/tables, preview editor, charts, and theme-aware UI elements.
- `client/src/lib/` — typed tRPC client, formatting, validation helpers, and sharing/QR utilities.
- `server/_core/` — preserve starter authentication, request context, and server initialization.
- `server/routers.ts` and feature routers — typed authenticated/public procedures for links, analytics, ads, and settings.
- `server/` feature services — URL safety, code/token generation, image-upload authorization, crawler classification, click recording, and redirect resolution.
- `drizzle/schema.ts` and `drizzle/` — additive MySQL-compatible tables, indexes, and migrations for links, metadata, image references, click events, placements, and settings.
- `public/manus-routes.json` — source-of-truth page-route manifest for the managed Preview.
- `TODO.md` — approval-aligned deliverables and implementation progress.

## Delivery scope and material constraints

Implementation will proceed in coherent slices: responsive product shell and core short-link management; real OAuth-backed ownership and persisted schema; validated URL and image workflows with metadata-serving short links; transparent monetization interstitial and admin ad/settings controls; usable analytics and privacy disclosures; then diagnostics, build checks, HTTP-level flow verification, and checkpoint delivery. Link CRUD, click resolution, crawler metadata rendering, uploads, and dashboard controls will be wired to real server/database behavior rather than demo-only state.

This managed project includes MySQL-compatible durable database and Manus asset storage. It does not automatically provide an Adsterra account/API, ad-network earnings reporting, a custom production domain, or an S3 credential. Ad scripts and countdown can be configured by the owner in-app, but actual network policy compliance, approval, reporting, production social-platform cache refresh, public reachability, and domain-specific OAuth acceptance depend on external account/domain configuration. The project can be implemented and exercised in Preview; production access and successful WhatsApp/social unfurls require publishing and configuring a domain, and platform preview caches may delay updates. This implementation will not claim those external confirmations in advance.
