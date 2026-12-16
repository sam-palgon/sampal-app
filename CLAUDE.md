# sampal.app

Sam's personal landing page for every app Sam builds. Static site, no build step, hosted as a Cloudflare Worker with static assets (connected to this repo; config in `wrangler.toml`).

- All content lives in `public/apps.js` (site info, apps, upcoming teasers). Adding an app = adding an entry there; the surf timeline, buoy and postcard are generated from it.
- The maker is **Sam** — never use any other name in site copy.
- Theme: Miami beach day (morning hero → surf timeline → shore/about → low tide sand writing → tiki bar menu + tip jar → boardwalk arcade → sunset contact), plus beach secrets (easter eggs) in `main.js`: a resident shark that patrols the swell under the postcards and stalks the board, coconuts that drop from the hero palms,, all listed with "Try it" buttons in the floating Beach secrets panel. Tip jar items in `apps.js` take Stripe Payment Link URLs; null shows "Soon". Each app's postcard keeps that app's own branding via its `brand` fields; the site itself must not restyle apps.

## Releasing

Merging to `main` deploys automatically: Cloudflare Workers Builds (connected 2026-12-16) runs `npx wrangler deploy` on every push to `main`, uploading `public/` to the `sampal-app` Worker, which serves sampal.app. Other branches don't build.

1. Preview locally: `npm run dev` (http://localhost:4321) and check the change.
2. Merge to `main` (only when Sam asks to ship).
3. Confirm the Workers Builds check on the commit passes, then open https://sampal.app.

Fallback if builds are down: `npm run deploy` from Sam's machine (Wrangler logged in via `npx wrangler login`).
