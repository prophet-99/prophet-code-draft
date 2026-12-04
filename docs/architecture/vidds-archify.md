# VIDDS Architecture Diagram

## Purpose

The VIDDS case study uses a single curated, interactive architecture diagram for the journey from camera capture to incident monitoring. It is not a dependency graph and intentionally omits internal implementation detail that does not help a technical portfolio reader understand the system. The site serves the self-contained Archify HTML locally and retains a local SVG for visitors without scripting. The technical trade-off is included in the narrative technical-decisions section rather than repeated as a separate card below the diagram.

## Evidence boundary

The diagram was checked against these public repositories at the pinned revisions below:

- `https://github.com/prophet-99/drowsiness-app-vidds` at `a40e04c0b335c15942df7b05e10e46bc6890847c`: camera capture, MediaPipe/EAR evaluation, local alarm, and incident POST.
- `https://github.com/prophet-99/drowsiness-app-backend` at `e30e3c6846e550c46a76deb94b1930e860c03dec`: incident endpoint, MongoDB configuration, and STOMP topic notification.
- `https://github.com/prophet-99/drowsiness-app-frontend` at `1eee168769e0a431607c7839bebc9d6406bac019`: SockJS/STOMP subscription and the monitoring view refresh.

Do not add providers, deployment infrastructure, client data, private URLs, credentials, or components that are not supported by these sources or the public case-study content. The public core currently contains a simulated GPS manager, so the diagram refers only to incident coordinates rather than asserting a production GPS provider.

## Regenerate the diagram

1. In a Codex session, load Archify without a persistent installation:

   ```bash
   npx skills use tt-a1i/archify@archify --agent codex
   ```

2. Update both architecture candidates at `.archify/architecture-vidds-20261204-120000/candidate.json` and `.archify/architecture-vidds-20261204-120000/candidate.es.json` using the evidence boundary above. Keep their component IDs and connections equivalent while retaining their localized labels.
3. Deliver each candidate as a self-contained local HTML artifact:

   ```bash
   node <archify-skill-root>/bin/archify.mjs deliver architecture .archify/architecture-vidds-20261204-120000/candidate.json public/projects/drowsiness-project/vidds-architecture.en.html --quality showcase --json
   node <archify-skill-root>/bin/archify.mjs deliver architecture .archify/architecture-vidds-20261204-120000/candidate.es.json public/projects/drowsiness-project/vidds-architecture.es.html --quality showcase --json
   ```

4. Keep `public/projects/drowsiness-project/vidds-architecture.svg` synchronized as the no-script fallback. The portfolio renderer appends Archify's supported `theme=light` or `theme=dark` parameter and the native `present=1` parameter to the local HTML URL according to the active portfolio theme; do not hard-code either state into an artifact. `present=1` makes Archify use Presentation Stage inside the bounded iframe, where it hides its supporting cards; it does not invoke browser fullscreen.
5. Review the interactive HTML and fallback at desktop and narrow widths in both case-study routes before replacing committed assets. Confirm that the local-warning branch, incident API, MongoDB persistence, STOMP notification, and dashboard read path remain legible, that Archify is the only visible diagram title, Presentation Stage has no supporting cards or internal vertical scroll, and that light and dark themes match the surrounding page.
6. Run `pnpm test` and then `pnpm build` before committing.

The original generation passed Archify validation, delivery, and artifact checks. Its automated Chrome browser-check could not run in this environment because the local Chrome DevTools pipe closed before inspection. If that recurs, do not treat it as a successful browser check: use an environment where Archify can complete its browser inspection, or obtain approval before changing the generation approach.

## Scope guardrails

- Keep Archify local to the generation session.
- Do not connect GitHub, create a GitHub App, create tokens, change permissions, or publish an Archify artifact externally without explicit authorization.
- Embed only the locally served Archify HTML in the portfolio. The renderer uses a lazy iframe sandboxed with `allow-scripts` and exposes the local SVG in no-script markup; it never loads an external Archify viewer.
