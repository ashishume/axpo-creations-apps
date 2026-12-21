# Axpo Labs landing page

The Axpo Labs website uses React, Vite, TypeScript, and Tailwind v4.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Family invite links use `/open/family/invite/:token`. The landing route opens
`axpo-expense://family/invite/:token` in the installed app and otherwise shows
the invite code with a link to download AXPO.

Splitter group invitations use `/open/splitter/invite/:token`. This page opens
`axpo-expense://splitter/invite/:token`, preserves the case-sensitive token, and
provides a copyable invitation link plus the `/axpo` app download route. After
installing or signing in, return to the invitation and tap **Open in App**. The
native iOS app also accepts pasted links in **Splitter → Join group**.

The landing page does not read the database or accept invitations itself. The
signed-in app uses the backend API, so database migrations do not require a new
landing-page database connection. App-side Splitter link handling and retaining
invitations through sign-in are still required for automatic joining.

## Build

Run the same checks as GitHub Actions from the repository root:

```bash
npm run test:figureout
npm run test:axpofit
npm run build
npm run test:seo
```

`npm run build` also pre-renders the app landing pages (`/axpo-fitness`, `/expense-tracker-app`, `/collagemagik`)
so crawlers that do not run JavaScript get the full page, its own title and description, and its JSON-LD. Their
search metadata and FAQ text live in `src/seo/apps.ts`. Check them with `npm run preview` (the dev server shows the
client-rendered version).

Output is in `dist/`. Preview with:

```bash
npm run preview
```

## Deploy on Vercel

The Vercel project uses the repository root and deploys pushes to `main` to
production through its GitHub integration. The root `vercel.json` defines the
build command, output directory, and routes. GitHub Actions runs the legal-page
tests and the production build on pull requests and pushes to `main`.

The former monorepo layout, including billing, the backend, and the school app,
is preserved on `archive/full-stack`.


## AxpoFit store link and Google Ads conversions

Share `https://www.axpocreation.com/download-axpofit-app`. iPhone and iPad go to
the App Store, Android goes to Google Play, and desktop shows both buttons. Add
`?store=ios` or `?store=android` to pick a store. The link asks for the store app
itself (an Android intent; `itms-apps://` inside iOS in-app browsers) and falls
back to the store web page. If a browser blocks that, the page asks for a tap. `utm_*` and `gclid` are passed
to Google Play as the install referrer. The store buttons at the end of
`/axpo-fitness` go through this link too.

To turn on conversion tracking, create two website conversion actions in Google
Ads (iOS store click and Android store click, counting **One** per click) and put
the tag ID and the two labels in `public/download-axpofit-app/redirect.js`. Until
then the link redirects without loading anything from Google.

- These conversions count store visits, not installs or sign-ins. Those need
  analytics inside the apps.
- Google Ads can disapprove an ad whose final URL redirects to another domain
  ("destination mismatch"). Use `/axpo-fitness` as the ad's final URL and keep
  the redirect link for sharing.

## Mindstrike App Store pages

Mindstrike was removed from the App Store in December 2026 and is no longer promoted on
the site. Keep its pages for existing players: privacy, support and account deletion.

Mindstrike has its own static pages, separate from Axpo Tracker's policies:

- Marketing: https://www.axpocreation.com/mindstrike
- Privacy: https://www.axpocreation.com/mindstrike/privacy
- Terms: https://www.axpocreation.com/mindstrike/terms
- Support: https://www.axpocreation.com/mindstrike/support
- Deletion / privacy choices: https://www.axpocreation.com/mindstrike/delete-account

Edit `public/mindstrike/*.html` and the shared `site.css`. These pages use local
assets and system fonts; they do not load the main SPA's AdSense script, analytics,
external fonts or optional cookies. They are readable without JavaScript.
`vercel.json` maps the clean URLs to HTML before the SPA fallback; the Vite plugin
mirrors those routes during development and preview. The footer uses a normal
anchor so navigation leaves the SPA. Do not replace it with a client-side Link.

Before publishing, run `npm run build`, check all five routes with `npm run preview`,
and keep their content aligned with the shipped app. Account deletion is provided
through authenticated Supabase request/status RPCs in the iOS app. Requests store
account details and a seven-day completion deadline for manual processing; they do
not erase accounts immediately. This is separate from the expense app's web API. The MathsArena repository contains deployment instructions and
the App Store submission checklist. Do not claim the app is ready for review until
native sign-in, actual manual deletion, Apple token revocation and completion
confirmation have been exercised in production.
