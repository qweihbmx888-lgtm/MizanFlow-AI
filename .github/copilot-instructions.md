# Copilot instructions for MizanFlow AI

Read the root `AGENTS.md` before changing code. It is the source of truth for product scope, architecture, safety, accessibility, and definition of done.

Project facts:
- React 18 + Vite, JavaScript/JSX.
- App entry: `src/main.jsx`; dashboard: `src/App.jsx`; design editor: `src/CreativeStudio.jsx`.
- Main app styles: `src/styles.css`; editor styles: `src/CreativeStudio.css`.
- Build command: `npm run build`.

Work rules:
- Work on a dedicated branch and open a pull request; do not push directly to `main`.
- Keep changes scoped and explain the user-visible behavior changed.
- Preserve Arabic RTL, English LTR, and Android phone responsiveness.
- Never fabricate analytics or claim a platform is connected unless official authorization and real data access work.
- Never put API keys, tokens, or secrets in source code or commits.
- Do not add paid dependencies/services without explicit justification and a free fallback.
- Test every changed interaction; run `npm run build`; report actual command output and any failures.
- Do not mark incomplete features as complete.