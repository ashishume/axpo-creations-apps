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

Each store redirect (automatic, or a tap on a store button) also sends an ntfy
phone alert through `api/axpofit-visit.js`: device and OS (the Android model comes
from client hints), browser or in-app browser, store, approximate location and IP
from Vercel, screen, language, time zone, referrer and `utm_*`. Set `NTFY_TOPIC` in
the Vercel project's environment variables (optionally `NTFY_URL` and
`NTFY_TOKEN`) and redeploy; without it no alert is sent. Desktop visitors who stay
on the page send nothing. Put `?utm_source=qr` in a QR code's link to tell scans
apart from shared links in the alert.

- These conversions count store visits, not installs or sign-ins. Those need
  analytics inside the apps.
- Google Ads can disapprove an ad whose final URL redirects to another domain
  ("destination mismatch"). Use `/axpo-fitness` as the ad's final URL and keep
  the redirect link for sharing.
