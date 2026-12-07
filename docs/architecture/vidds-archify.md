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

4. Keep `public/projects/drowsiness-project/vidds-architecture.svg` and `vidds-architecture.es.svg` synchronized as localized static fallbacks. For the Spanish fallback, extract the main trace SVG from the Spanish HTML, copy the embedded fallback style from the English SVG into it, and add the SVG namespace on the root. Preserve the Spanish title, labels, and viewBox from the generated artifact. The portfolio renderer appends Archify's supported `theme=light` or `theme=dark` parameter and the native `present=1` parameter to the local HTML URL according to the active portfolio theme; do not hard-code either state into an artifact. `present=1` makes Archify use Presentation Stage inside the bounded iframe, where it hides its supporting cards; it does not invoke browser fullscreen.
5. Apply the local presentation lock to both generated HTML files: in `Archify.presentation`, after `next = Boolean(next);`, add `if (!next && active()) return true;`. After `render(active());`, set `btn.hidden = true;` and `btn.style.display = 'none';`. This local adaptation is reapplied after each export, hides the misleading exit button and prevents the controller's exit/toggle paths (including F and Escape) from leaving an active Presentation Stage. It does not change Archify itself or browser fullscreen permissions.
6. In each artifact's `Archify.motionGovernor`, remove its `archify-motion` storage key, `readStored` and `writeStored` functions, and the `writeStored` call in `setPaused`. Replace `readerPaused = readStored() !== 'live';` with `readerPaused = false;`. Register a `pageshow` listener that calls `setPaused(false)` when `event.persisted` is true. This starts Live by default and resets the pause after a history cache restoration without persisting preferences; the native reduced-motion and visibility controls remain active.
7. Retain the local `vidds-visibility` message listener at the end of each artifact. It accepts boolean visibility messages only from `window.parent` and uses the governor's `suspend('stage-offscreen')` release function, preserving the reader's manual pause. The portfolio observes the iframe and sends its visibility again after each load.
8. Retain the final `vidds-ready` message after viewer initialization. The portfolio accepts it only from the corresponding iframe and keeps the local SVG visible until then, including without JavaScript or after an eight-second readiness timeout started near the viewport. A late valid message still reveals the viewer.
9. Ensure the standalone SVG root contains `xmlns="http://www.w3.org/2000/svg"`; otherwise browsers cannot display the exported markup as an image.
10. Review the interactive HTML and fallback at desktop and narrow widths in both case-study routes before replacing committed assets. Confirm that the local-warning branch, incident API, MongoDB persistence, STOMP notification, and dashboard read path remain legible, that Archify is the only visible diagram title, Presentation Stage has no supporting cards or internal vertical scroll, and that light and dark themes match the surrounding page.
11. Run `pnpm test` and then `pnpm build` before committing.

## Video poster privacy

The field-test and dashboard posters are local WebP assets generated from the source videos. The dashboard source frame is at 0 seconds. The field-test request is at 5 seconds; AVFoundation returned the closest frame at 4.9716667 seconds. The dashboard crop removes the browser address bar, and fixed white masks cover incident locations, avatars, names and contact controls. The project owner confirmed that the addresses shown in the original MP4 are fictitious; the original video has not been edited.

To reproduce the posters on macOS, use Swift/AVFoundation and a temporary Pillow installation (no project dependencies are changed):

```bash
python3 -m pip install --target /tmp/vidds-pillow Pillow==13.0.0
swift scripts/extract-vidds-frame.swift public/projects/drowsiness-project/frontend-tracker.mp4 0 /tmp/vidds-tracker-frame.png
swift scripts/extract-vidds-frame.swift public/projects/drowsiness-project/vidds-demo.mp4 5 /tmp/vidds-field-frame.png
PYTHONPATH=/tmp/vidds-pillow python3 scripts/render-vidds-posters.py
```

Review both resulting posters for framing and confidential information before publishing. The masks use coordinates specific to the current dashboard frame; if that video or extraction time changes, update and review them rather than assuming they still cover the sensitive areas.

The original generation passed Archify validation, delivery, and artifact checks. Its automated Chrome browser-check could not run in this environment because the local Chrome DevTools pipe closed before inspection. If that recurs, do not treat it as a successful browser check: use an environment where Archify can complete its browser inspection, or obtain approval before changing the generation approach.

## Scope guardrails

- Keep Archify local to the generation session.
- Do not connect GitHub, create a GitHub App, create tokens, change permissions, or publish an Archify artifact externally without explicit authorization.
- Embed only the locally served Archify HTML in the portfolio. The renderer uses a lazy iframe sandboxed with `allow-scripts` and exposes the local SVG in no-script markup; it never loads an external Archify viewer.
