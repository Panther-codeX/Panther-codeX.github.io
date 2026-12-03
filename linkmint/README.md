# LinkMint

A Manus-hosted URL-shortening application. The initialized stack is React + TypeScript + Vite, Express, tRPC, Drizzle ORM, and the project's managed MySQL-compatible database. The backend and persistent data require a server-capable host; GitHub Pages alone is static-only and cannot run the app server or database.

## Current capabilities

- Manus OAuth-backed sign-in through the initialized platform session.
- Authenticated, owner-scoped link creation/listing/update/delete; random short codes and optional aliases; HTTP(S)-only destinations; expiry/click-limit enforcement.
- Server-rendered Open Graph and Twitter metadata at short URLs; recognized preview-crawler requests do not run ad flows or generate analytics.
- Custom preview-image upload to durable public Manus storage (JPEG/PNG/WEBP, signature-checked, max 5 MB).
- Human interstitial with destination disclosure and explicit Continue; configured owner ad code is placed in a sandboxed iframe and is never click-gated.
- Click analytics with daily keyed visitor pseudonyms, a 15-minute duplicate guard, and an in-memory Continue rate limit.
- Admin-only ad settings. Revenue is not estimated; connect a genuine network reporting integration before showing earnings.

## Development

The Manus project supplies `DATABASE_URL`, OAuth/session variables, and runtime storage credentials. Do not check secrets, live database content, user-uploaded assets, `.env` files, or generated credentials into Git.

```sh
pnpm install
pnpm db:migrate
pnpm dev
```

Type-check/tests/build:

```sh
pnpm check
pnpm test
pnpm build
```

For a non-Manus deployment, provision a compatible MySQL database, configure the Manus OAuth/domain callback requirements or implement a separately reviewed auth provider, configure the runtime storage API, and set `PORT`. Do not copy the managed database or server secrets into the public GitHub repository.

## Domain and GitHub

The intended hostname is `www.ogmail.tech`. Add it in the Manus project Dashboard under Settings → Domains and point its DNS to the exact CNAME target provided by that project's domain panel. A `CNAME` file in a GitHub Pages repo does not configure DNS or attach the hostname to Manus. GitHub Pages cannot run this full-stack app. The `Panther-codeX/Panther-codeX.github.io` repository is public; the current session has read access and may hold source code, but not database dumps or secrets. The Webdev canonical source and production runtime remain Manus-managed unless a supported canonical transfer completes.

## Important scope notes

Social platform cards depend on an externally reachable published host and may be cached by the platform. Ad-network approval, traffic compliance, supported placement behavior, and earnings-reporting credentials are separate provider responsibilities. Country-level analytics are not collected unless a trusted, reliable provider adds that information.
