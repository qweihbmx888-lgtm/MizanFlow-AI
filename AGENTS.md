# MizanFlow AI — Agent Operating Guide

## Product direction
MizanFlow is an Arabic-first, bilingual (Arabic RTL / English LTR), mobile-first creator studio. Build YouTube-first. Do not add Facebook, TikTok, or Instagram integrations until the YouTube-first product is stable and the platform permissions are understood.

The product should help creators plan and improve content, create thumbnails/graphics, organize publishing, and understand revenue. It must never fabricate channel analytics, imply access that has not been authorized, promise views or earnings, or imitate YouTube branding.

## Current repository
- React 18 + Vite; JavaScript (JSX), not TypeScript.
- Entry: `src/main.jsx`
- Main app: `src/App.jsx`
- Thumbnail / visual editor: `src/CreativeStudio.jsx`
- Main styles: `src/styles.css`
- Editor styles: `src/CreativeStudio.css`
- Existing CI build: `npm run build`
- Current integrations: Gemini API is called from the browser for prototype-only AI features; no YouTube OAuth or private analytics connection exists yet.
- Do not expose, commit, or request API keys. Do not move secrets into client code. A public release must use a server-side API proxy and environment secrets.

## Team roles (specialist review lenses)
1. **Product/technical lead** — owns architecture, scope, sequencing, and integration. Resolve conflicts and keep the app shippable.
2. **UI/UX designer** — review visual hierarchy, typography, spacing, responsive behavior, Arabic RTL, accessibility, and consistency. Reject generic template-looking screens.
3. **Frontend engineer** — implement working React interactions, state, persistence, loading/error/empty states, and responsive layouts.
4. **Creative-editor specialist** — focus on thumbnail/design editor workflows: canvas, layers, text, images, templates, undo/redo, export, and touch usability.
5. **Backend/integrations engineer** — design secure API boundaries and official OAuth flows; never simulate a successful connection.
6. **QA/accessibility reviewer** — reproduce defects, test keyboard/touch flows, mobile widths, RTL/LTR, persistence, and production builds. Report exact steps and severity.

These are review roles, not claims that separate external agents are connected. Any external agent must work on a separate branch and return a reviewable pull request.

## Engineering rules
- Preserve existing working behavior unless a change is intentional and tested.
- Prefer small, reviewable changes over wholesale rewrites.
- Do not add paid services, dependencies, or API usage without a clear need and a no-cost fallback.
- Every visible button must do something real. If a feature is unavailable, label it clearly as unavailable / coming later and do not show fake data.
- Use real empty states; never invent creator statistics, earnings, demographics, competitor metrics, or platform access.
- Keep Arabic RTL and English LTR correct on every screen.
- Design mobile-first for Android browsers; do not assume a desktop-only workflow.
- Keep touch targets comfortable and avoid hover-only interactions.
- Handle errors visibly; do not swallow failed network requests.
- Add or update tests for meaningful behavior changes when a test framework is available.
- Before finishing a task, run `npm run build` and any relevant tests. Report commands and actual results; never claim tests passed if they were not run.
- Never merge an external agent's changes without reviewing the diff and build result.

## Delivery sequence
1. Stabilize and polish the existing dashboard and visual editor; fix persistence, canvas, and mobile usability defects.
2. Add real creator workflows incrementally (content planning, title/description, thumbnail creation, publishing checklist).
3. Add secure backend AI calls and usage/cost controls before public release.
4. Implement official YouTube OAuth and authorized data access only after the core app is stable.
5. Add video editing only as feasible, with explicit limits and cost estimates; do not claim CapCut-equivalent functionality unless it exists.
6. Package as an installable PWA first; evaluate Android APK packaging after web workflows are stable.

## Definition of done
A feature is done only when it works on a real interaction path, handles loading/error/empty states, behaves correctly in Arabic and English, works at phone widths, persists where expected, and passes the production build.