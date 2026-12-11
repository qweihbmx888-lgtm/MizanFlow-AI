# MizanFlow Creator Studio — Replit Agent Instructions

## Product truth
- This repository is a bilingual Arabic/English, mobile-first YouTube creator workspace prototype.
- Read the README and inspect the current implementation before making changes.
- Preserve existing working behavior, routes, and visual patterns unless the requested change requires otherwise.
- Never fabricate channel statistics, views, subscribers, revenue, RPM, audience demographics, competitor metrics, OAuth status, or video-analysis results.
- Distinguish authorized platform data, user-entered data, estimates, demo fixtures, and AI suggestions in both UI and data model.
- The README is the source of truth for known limitations. Update it whenever verified implementation changes those limitations.

## Design quality
- Build mobile-first and support Arabic RTL plus English LTR.
- Establish consistent typography, spacing, color roles, component states, icon style, and motion rules.
- Avoid generic AI-looking gradients, excessive cards, decorative charts, and inconsistent icons.
- Every visible control must perform a real action. No dead buttons, fake progress, or success messages before the operation succeeds.
- Provide loading, empty, error, retry, disabled, and success states.

## Engineering and security
- Prefer small, reviewable changes. Do not replace the whole app for a focused feature.
- Keep API keys and OAuth credentials out of source control and client bundles. Use server-side secret storage for production.
- Use official platform APIs and granted permissions for private creator data. Do not bypass platform restrictions.
- Avoid adding dependencies unless necessary; check maintenance, license, compatibility, and bundle size.

## Completion gate
- Run the production build and relevant tests after changes.
- Exercise the changed workflow in a running app where possible, including Arabic and English layouts.
- State exactly which tests were run, which were not run, and what limitations remain.
- A visual mockup or stub is not a completed feature.


## Project skills
- Reusable project skills are stored in `/.agents/skills/<skill-name>/SKILL.md`.
- Before a task, read the descriptions in the relevant skill files and use only those that match the requested work.
- For substantial changes, combine architecture, UI, domain-specific engineering, security, and independent review skills as appropriate.
- Do not claim a skill was loaded unless you actually inspected its file.
