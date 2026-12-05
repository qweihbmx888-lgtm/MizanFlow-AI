# MizanFlow Creator Studio

A bilingual (Arabic/English), mobile-first prototype for a YouTube creator growth workspace.

## What works in this first build

- Responsive creator dashboard with **honest empty states** (no fabricated channel statistics).
- Gemini-powered idea generation, video-concept review, and title/description drafting.
- Manual revenue estimator for ads, sponsorships, and other income.
- Arabic RTL and English LTR interface.
- Gemini key is entered by the user at runtime and kept in the current browser tab's session storage. It is not included in this repository.

## What is not connected yet

- YouTube OAuth and private channel analytics.
- YouTube revenue / AdSense data.
- Automatic competitor data collection.
- Video-file upload and full audiovisual analysis.
- Server-side protection for the Gemini key.

The app clearly labels these limitations. Do not represent estimates or AI recommendations as actual YouTube analytics or guaranteed growth.

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Gemini prototype security

This prototype calls the Gemini Developer API directly from the browser using a key the user enters in Settings. That is suitable only for private testing with a restricted, low-quota test key. Browser-side keys can be inspected by the browser user. Before any public launch, move this call to a server-side endpoint and keep the API key in server environment variables.

The current model target is `gemini-3.5-flash-lite`. Model availability and quotas depend on the user's Google AI Studio project.

## Product status

Independent project; not affiliated with Google or YouTube. Channel connection requires a separate official OAuth implementation and any required Google verification.
